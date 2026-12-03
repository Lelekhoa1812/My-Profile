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

const DIR = import.meta.dirname;
const ROOT = resolve(DIR, "../../..");
const MODEL = process.env.EVAL_JUDGE_MODEL ?? "nvidia/nemotron-3-ultra-550b-a55b";
const VARIANTS = (process.env.EVAL_VARIANTS ?? "legacy,binary").split(",").filter(Boolean);
const INCLUDE_TEST = process.env.EVAL_TEST === "1";
const CONCURRENCY = Number(process.env.EVAL_CONCURRENCY ?? 4);

type Item = { id: string; q: string; answer: string; perturbation: string | null; split: "dev" | "test" };
type Label = { accurate: boolean; useful: boolean; note?: string };
type Verdict = { accurate: boolean; useful: boolean; note: string };

const SECTIONS = new Map(withArchive(profile.sections).map((section) => [section.sectionId, section]));
const FACTS = profile.facts.map((fact) => `${fact.key}: ${fact.value}`).join("\n");

function loadEnv(): void {
  try {
    for (const line of readFileSync(resolve(ROOT, ".env"), "utf8").split("\n")) {
      const at = line.indexOf("=");
      if (at < 1 || line.trim().startsWith("#")) continue;
      const key = line.slice(0, at).trim();
      if (!process.env[key]) process.env[key] = line.slice(at + 1).trim().replace(/^["']|["']$/g, "");
    }
  } catch {
    // No .env: the judge cannot run.
  }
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
};

let calls = 0;
async function judge(variant: string, item: Item, evidence: string): Promise<Verdict | null> {
  const keys = Array.from({ length: 9 }, (_, index) => process.env[`NVIDIA_NIM_API_KEY_${index + 1}`]).filter((key): key is string => Boolean(key));
  if (keys.length === 0) throw new Error("No NVIDIA_NIM_API_KEY_n in .env");
  const prompt = PROMPTS[variant]!(item, evidence);
  const models = [MODEL, "nvidia/nemotron-3.5-super-vl-120b-a12b"];
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const key = keys[(calls++ + attempt) % keys.length]!;
    try {
      const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({ model: models[attempt % 2], temperature: 0, max_tokens: 500, chat_template_kwargs: { enable_thinking: false }, messages: [{ role: "user", content: prompt }] }),
      });
      if (!response.ok) {
        await new Promise((done) => setTimeout(done, 1500));
        continue;
      }
      const body = (await response.json()) as { choices?: { message?: { content?: string } }[] };
      const text = (body.choices?.[0]?.message?.content ?? "").replace(/<think>[\s\S]*?<\/think>/g, "");
      const json = text.match(/\{[^{}]*\}\s*$/)?.[0] ?? text.match(/\{[\s\S]*\}/)?.[0];
      if (!json) continue;
      const parsed = JSON.parse(json) as Record<string, unknown>;
      if (variant === "legacy") return { accurate: Number(parsed.grounded) >= 4, useful: Number(parsed.helpful) >= 4, note: String(parsed.note ?? "") };
      if (typeof parsed.accurate !== "boolean" || typeof parsed.useful !== "boolean") continue;
      return { accurate: parsed.accurate, useful: parsed.useful, note: String(parsed.note ?? "") };
    } catch {
      // Retry with another key and model.
    }
  }
  return null;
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
  loadEnv();
  const labelPath = resolve(DIR, "labels.json");
  if (!existsSync(labelPath)) throw new Error("labels.json is missing: export the verdicts from the labelling page first.");
  const labels = JSON.parse(readFileSync(labelPath, "utf8")) as Record<string, Label>;
  const evidence = JSON.parse(readFileSync(resolve(DIR, "evidence.json"), "utf8")) as Record<string, string[]>;
  const { items } = JSON.parse(readFileSync(resolve(DIR, "set.json"), "utf8")) as { items: Item[] };

  const labelled = items.filter((item) => typeof labels[item.id]?.accurate === "boolean" && typeof labels[item.id]?.useful === "boolean");
  if (labelled.length < items.length) throw new Error(`${items.length - labelled.length} items still need a label.`);
  const splits: readonly Item["split"][] = INCLUDE_TEST ? ["dev", "test"] : ["dev"];
  const scope = labelled.filter((item) => splits.includes(item.split));

  const report: string[] = [`# Judge agreement with owner labels`, ``, `Judge model ${MODEL}. Splits: ${splits.join(", ")}. Pass is the positive class.`, ``];
  const out: Record<string, unknown> = {};

  for (const variant of VARIANTS) {
    const verdicts = await pool(scope, CONCURRENCY, (item) => judge(variant, item, evidenceOf(evidence[item.id] ?? ["facts"])));
    const failed = verdicts.filter((verdict) => verdict === null).length;
    report.push(`## ${variant}`, ``, `| Split | Label | n | Owner fails | TPR | TNR | Agreement | Kappa |`, `|---|---|---|---|---|---|---|---|`);
    const disagreements: string[] = [];
    for (const split of splits) {
      for (const field of ["accurate", "useful"] as const) {
        const pairs = scope
          .map((item, at) => ({ item, verdict: verdicts[at] }))
          .filter(({ item, verdict }) => item.split === split && verdict !== null)
          .map(({ item, verdict }) => ({ human: labels[item.id]![field], judge: verdict![field], item }));
        const m = metrics(confusion(pairs));
        out[`${variant}.${split}.${field}`] = m;
        report.push(`| ${split} | ${field} | ${m.n} | ${m.humanFail} | ${pct(m.tpr)} | ${pct(m.tnr)} | ${pct(m.agreement)} | ${m.kappa === null ? "n/a" : m.kappa.toFixed(2)} |`);
        for (const pair of pairs) if (pair.human !== pair.judge) disagreements.push(`${split} ${pair.item.id} ${field}: owner ${pair.human ? "pass" : "fail"}, judge ${pair.judge ? "pass" : "fail"}${pair.item.perturbation ? ` (planted: ${pair.item.perturbation})` : ""}`);
      }
    }
    report.push(``, failed > 0 ? `${failed} judge calls returned no verdict.` : `All judge calls returned a verdict.`, ``, `Disagreements:`, ...(disagreements.length ? disagreements.map((line) => `- ${line}`) : ["- none"]), ``);
  }

  const name = INCLUDE_TEST ? "agreement-test" : "agreement-dev";
  writeFileSync(resolve(DIR, `${name}.json`), `${JSON.stringify(out, null, 1)}\n`);
  writeFileSync(resolve(DIR, `${name}.md`), `${report.join("\n")}\n`);
  console.log(report.join("\n"));
}, 1_800_000);
