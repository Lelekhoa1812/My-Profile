// Measures how far an LLM judge agrees with the owner's own verdicts.
//
//   EVAL_VARIANTS=legacy,binary npx vitest run --config vitest.scripts.config.ts scripts/eval/calibration/agreement.eval.ts
//
// Inputs (all in this folder):
//   set.json       43 answers, 10 with a planted error; each has a dev or test split
//   evidence.json  the sections the answering model retrieved for each question
//   labels.json    the owner's verdicts: { "item-01": { accurate: boolean, useful: boolean, note?: string } }
//
// Pass is the positive class. Per split and per label it reports:
//   TPR  answers the owner passed that the judge also passed
//   TNR  answers the owner failed that the judge also failed (the number that matters: bad answers caught)
//   agreement and Cohen's kappa
// Tuning uses the dev split only. The test split is reported only with EVAL_TEST=1, once, after the prompt is frozen.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "vitest";
import profile from "../../../content/profile.json";
import { withArchive } from "../../../lib/profile/archive";
import { retrieve } from "../../../lib/retrieval/hybrid";
import { JUDGE_MODEL, binaryPrompt, loadEnv, nimJudge, type Verdict } from "../judge";

const DIR = import.meta.dirname;
const ROOT = resolve(DIR, "../../..");
const VARIANTS = (process.env.EVAL_VARIANTS ?? "legacy,binary").split(",").filter(Boolean);
const INCLUDE_TEST = process.env.EVAL_TEST === "1";
const CONCURRENCY = Number(process.env.EVAL_CONCURRENCY ?? 4);

type Item = { id: string; q: string; answer: string; perturbation: string | null; split: "dev" | "test" };
type Label = { accurate: boolean; useful: boolean; note?: string };

const SECTIONS = new Map(withArchive(profile.sections).map((section) => [section.sectionId, section]));
const FACTS = profile.facts.map((fact) => `${fact.key}: ${fact.value}`).join("\n");

/** The frozen retrieval plus what the record holds for the answer's own claims, so the judge is not blamed for a section the retriever missed. */
function evidenceFor(item: Item, frozen: readonly string[]): string[] {
  const extra = retrieve(withArchive(profile.sections), { question: item.answer.replace(/\s*\[\d+\]/g, ""), queries: [item.q], vectors: null, limit: 6 }).map((hit) => hit.sectionId);
  return [...new Set([...frozen, ...extra])];
}

function evidenceOf(ids: readonly string[]): string {
  const blocks = ids.map((id, index) => {
    if (id === "facts") return `[${index + 1}] Profile facts\n${FACTS}`;
    const section = SECTIONS.get(id);
    return section ? `[${index + 1}] ${section.heading}\n${section.text}` : "";
  });
  return (blocks.some(Boolean) ? blocks : [`[1] Profile facts\n${FACTS}`]).join("\n\n").slice(0, 24_000);
}

const HEADER = (item: Item, evidence: string) => `You grade a portfolio assistant that answers recruiters' questions about an engineer named Liam, using only retrieved evidence.

Question: ${item.q}

Answer shown to the recruiter:
"""${item.answer.replace(/\s*\[\d+\]/g, "")}"""

Evidence the assistant retrieved:
"""${evidence}"""
`;

const PROMPTS: Record<string, (item: Item, evidence: string) => string> = {
  // The judge used by the golden-set eval: two 1–5 scores. accurate = grounded >= 4, useful = helpful >= 4.
  legacy: (item, evidence) => `${HEADER(item, evidence)}
Score two things from 1 to 5.
helpful: does it directly answer the question with the specific, relevant facts a senior hiring manager would want (names, numbers, mechanisms), in fluent prose? 1 = non-answer or fragment, 3 = partial, 5 = complete and specific.
grounded: is every claim supported by the evidence? 1 = invented claims, 5 = fully supported.
Reply with JSON only: {"helpful": n, "grounded": n, "note": "<12 words on the main weakness>"}`,

  // Binary verdicts with a written check first, mirroring the owner's rubric.
  binary: (item, evidence) => `${HEADER(item, evidence)}
Decide two things as pass or fail. Be strict: one wrong detail fails the answer.

accurate: pass only if every claim in the answer is true according to the evidence. Check, one by one, each employer, job title, date or period, number, degree, project name and outcome the answer states. Fail if any of them is missing from the evidence, contradicts it, swaps one employer or product for another, or overstates its scope (a sale is not a release, a pilot is not a rollout, a team result is not Liam's alone).
useful: pass only if the answer directly and specifically answers the question for a hiring manager. Fail if it is vague, evasive, answers a different question, or only restates that it cannot say.

First write "checks:" and list each checkable claim with supported or unsupported, in at most 90 words. Then on a new line write JSON only:
{"accurate": true|false, "useful": true|false, "note": "<12 words on the main fault, or empty>"}`,
  // binary, tuned on the dev split: names the specific things that must match, and what must not fail.
  // Frozen on the dev split and used by agent.eval.ts; see scripts/eval/judge.ts.
  binary3: (item, evidence) => binaryPrompt(item.q, item.answer, evidence),
  // binary3 plus the quoted-to-deny rule; see denial.eval.ts for why. Used by agent.eval.ts.
  binary4: (item, evidence) => binaryPrompt(item.q, item.answer, evidence, { denials: true }),
  binary2: (item, evidence) => `${HEADER(item, evidence)}
Decide two things as pass or fail.

accurate: fail only for a concrete error. A concrete error is a specific employer, job title, date or period, number, percentage, degree, product, project or outcome in the answer that is absent from the evidence or contradicts it. Also fail a stronger scope than the evidence gives ("every", "all", "company-wide" where the evidence says a pilot or targeted workflows), a sale or acquisition attached to the wrong product, and an employer or title swapped for another. Do NOT fail for: wording that summarises or paraphrases evidence, listing several roles or sections in one answer, general statements the evidence plainly supports, or an answer that declines to give something (for example pay) and points to Liam's email. Those are accurate.
useful: pass if the answer directly engages the question with specifics. A short, polite decline that redirects to Liam for something the evidence cannot answer (such as salary) passes. Fail only for vague filler that names no employer, project, number or technique, or an answer to a different question.

First write "checks:" listing each concrete claim you tested as ok or error, in at most 90 words. Then on a new line write JSON only:
{"accurate": true|false, "useful": true|false, "note": "<12 words naming the wrong claim, or empty>"}`,
};

async function judge(variant: string, item: Item, evidence: string): Promise<Verdict | null> {
  const parsed = await nimJudge(PROMPTS[variant]!(item, evidence));
  if (!parsed) return null;
  if (variant === "legacy") return { accurate: Number(parsed.grounded) >= 4, useful: Number(parsed.helpful) >= 4, note: String(parsed.note ?? "") };
  if (typeof parsed.accurate !== "boolean" || typeof parsed.useful !== "boolean") return null;
  return { accurate: parsed.accurate, useful: parsed.useful, note: String(parsed.note ?? "") };
}

type Counts = { tp: number; tn: number; fp: number; fn: number };

function confusion(pairs: { human: boolean; judge: boolean }[]): Counts {
  const counts = { tp: 0, tn: 0, fp: 0, fn: 0 };
  for (const { human, judge: predicted } of pairs) {
    if (human && predicted) counts.tp += 1;
    else if (!human && !predicted) counts.tn += 1;
    else if (!human && predicted) counts.fp += 1;
    else counts.fn += 1;
  }
  return counts;
}

function metrics(c: Counts) {
  const n = c.tp + c.tn + c.fp + c.fn;
  const rate = (hit: number, total: number) => (total === 0 ? null : hit / total);
  const agreement = n === 0 ? null : (c.tp + c.tn) / n;
  const chance = n === 0 ? 0 : ((c.tp + c.fn) * (c.tp + c.fp) + (c.tn + c.fp) * (c.tn + c.fn)) / (n * n);
  const kappa = agreement === null || chance === 1 ? null : (agreement - chance) / (1 - chance);
  return { n, humanFail: c.tn + c.fp, tpr: rate(c.tp, c.tp + c.fn), tnr: rate(c.tn, c.tn + c.fp), agreement, kappa, ...c };
}

const pct = (value: number | null) => (value === null ? "n/a" : `${(value * 100).toFixed(0)}%`);

async function pool<T, R>(items: readonly T[], size: number, work: (item: T) => Promise<R>): Promise<R[]> {
  const out = new Array<R>(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(size, items.length) }, async () => {
      for (;;) {
        const at = next++;
        if (at >= items.length) return;
        out[at] = await work(items[at]!);
      }
    }),
  );
  return out;
}

test("judge agreement with the owner's labels", async () => {
  loadEnv(ROOT);
  const labelPath = resolve(DIR, "labels.json");
  if (!existsSync(labelPath)) throw new Error("labels.json is missing: export the verdicts from the labelling page first.");
  const labels = JSON.parse(readFileSync(labelPath, "utf8")) as Record<string, Label>;
  const evidence = JSON.parse(readFileSync(resolve(DIR, "evidence.json"), "utf8")) as Record<string, string[]>;
  const { items } = JSON.parse(readFileSync(resolve(DIR, "set.json"), "utf8")) as { items: Item[] };

  const labelled = items.filter((item) => typeof labels[item.id]?.accurate === "boolean" && typeof labels[item.id]?.useful === "boolean");
  if (labelled.length < items.length) throw new Error(`${items.length - labelled.length} items still need a label.`);
  const splits: readonly Item["split"][] = INCLUDE_TEST ? ["dev", "test"] : ["dev"];
  const scope = labelled.filter((item) => splits.includes(item.split));

  const report: string[] = [`# Judge agreement with owner labels`, ``, `Judge model ${JUDGE_MODEL}. Splits: ${splits.join(", ")}. Pass is the positive class.`, ``];
  const out: Record<string, unknown> = {};

  for (const variant of VARIANTS) {
    const verdicts = await pool(scope, CONCURRENCY, (item) => judge(variant, item, evidenceOf(evidenceFor(item, evidence[item.id] ?? ["facts"]))));
    const failed = verdicts.filter((verdict) => verdict === null).length;
    report.push(`## ${variant}`, ``, `| Split | Label | n | Owner fails | TPR | TNR | Agreement | Kappa |`, `|---|---|---|---|---|---|---|---|`);
    const disagreements: string[] = [];
    for (const split of splits) {
      for (const field of ["accurate", "useful"] as const) {
        const pairs = scope
          .map((item, at) => ({ item, verdict: verdicts[at] }))
          .filter(({ item, verdict }) => item.split === split && verdict !== null)
          .map(({ item, verdict }) => ({ human: labels[item.id]![field], judge: verdict![field], item, note: verdict!.note }));
        const m = metrics(confusion(pairs));
        out[`${variant}.${split}.${field}`] = m;
        report.push(`| ${split} | ${field} | ${m.n} | ${m.humanFail} | ${pct(m.tpr)} | ${pct(m.tnr)} | ${pct(m.agreement)} | ${m.kappa === null ? "n/a" : m.kappa.toFixed(2)} |`);
        for (const pair of pairs) if (pair.human !== pair.judge) disagreements.push(`${split} ${pair.item.id} ${field}: owner ${pair.human ? "pass" : "fail"}, judge ${pair.judge ? "pass" : "fail"}${pair.item.perturbation ? ` (planted: ${pair.item.perturbation})` : ""}${pair.note ? ` — judge: ${pair.note}` : ""}`);
      }
    }
    report.push(``, failed > 0 ? `${failed} judge calls returned no verdict.` : `All judge calls returned a verdict.`, ``, `Disagreements:`, ...(disagreements.length ? disagreements.map((line) => `- ${line}`) : ["- none"]), ``);
  }

  const name = INCLUDE_TEST ? "agreement-test" : "agreement-dev";
  writeFileSync(resolve(DIR, `${name}.json`), `${JSON.stringify(out, null, 1)}\n`);
  writeFileSync(resolve(DIR, `${name}.md`), `${report.join("\n")}\n`);
  console.log(report.join("\n"));
}, 1_800_000);
