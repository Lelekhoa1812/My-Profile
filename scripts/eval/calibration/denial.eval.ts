// Checks that the judge handles denials: a correct "No, he was not CTO" must pass, a false "No" must fail.
//
//   EVAL_RUNS=2 npx vitest run --config vitest.scripts.config.ts scripts/eval/calibration/denial.eval.ts
//
// denial.json holds 16 constructed answers with known truth (written from the record, not the owner's labels).
// It compares the frozen binary prompt with the same prompt plus the quoted-to-deny rule. Pass is the positive class.
// Small by design: it is a regression check for one failure mode, not a calibration of the judge.

import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "vitest";
import profile from "../../../content/profile.json";
import { withArchive } from "../../../lib/profile/archive";
import { retrieve } from "../../../lib/retrieval/hybrid";
import { JUDGE_MODEL, binaryPrompt, loadEnv, nimJudge } from "../judge";

const DIR = import.meta.dirname;
const RUNS = Number(process.env.EVAL_RUNS ?? 2);
type Item = { id: string; q: string; answer: string; accurate: boolean; useful: boolean; kind: string };

const SECTIONS = new Map(withArchive(profile.sections).map((section) => [section.sectionId, section]));
const FACTS = profile.facts.map((fact) => `${fact.key}: ${fact.value}`).join("\n");

function evidence(item: Item): string {
  const hits = retrieve(withArchive(profile.sections), { question: item.answer, queries: [item.q], vectors: null, limit: 6 }).map((hit) => hit.sectionId);
  const blocks = [`[1] Profile facts\n${FACTS}`, ...hits.map((id, index) => `[${index + 2}] ${SECTIONS.get(id)?.heading}\n${SECTIONS.get(id)?.text}`)];
  return blocks.join("\n\n").slice(0, 24_000);
}

test("judge on denial answers", async () => {
  loadEnv(resolve(DIR, "../../.."));
  const { items } = JSON.parse(readFileSync(resolve(DIR, "denial.json"), "utf8")) as { items: Item[] };
  const lines: string[] = ["# Judge on denial answers", "", `Judge model ${JUDGE_MODEL}, ${RUNS} runs per variant. Pass is the positive class.`, ""];
  const out: Record<string, unknown> = {};
  for (const [name, denials] of [["binary3 (frozen)", false], ["binary3 + denial rule", true]] as const) {
    let tp = 0, tn = 0, fp = 0, fn = 0, none = 0;
    const misses: string[] = [];
    for (let run = 0; run < RUNS; run += 1) {
      const results = await Promise.all(items.map(async (item) => ({ item, v: await nimJudge(binaryPrompt(item.q, item.answer, evidence(item), { denials })) })));
      for (const { item, v } of results) {
        if (!v || typeof v.accurate !== "boolean") { none += 1; continue; }
        if (item.accurate && v.accurate) tp += 1;
        else if (!item.accurate && !v.accurate) tn += 1;
        else if (!item.accurate && v.accurate) { fp += 1; misses.push(`${item.id} (${item.kind}) judge passed a wrong answer`); }
        else { fn += 1; misses.push(`${item.id} (${item.kind}) judge failed a correct answer: ${String(v.note ?? "")}`); }
      }
    }
    const rate = (a: number, b: number) => (a + b === 0 ? "n/a" : `${((a / (a + b)) * 100).toFixed(0)}%`);
    lines.push(`## ${name}`, "", `Correct answers passed (TPR): ${rate(tp, fn)} (${tp}/${tp + fn}). Wrong answers caught (TNR): ${rate(tn, fp)} (${tn}/${tn + fp}). No verdict: ${none}.`, "", ...(misses.length ? misses.map((line) => `- ${line}`) : ["- no misses"]), "");
    out[name] = { tp, tn, fp, fn, none, misses };
  }
  writeFileSync(resolve(DIR, "denial-results.json"), `${JSON.stringify(out, null, 1)}\n`);
  writeFileSync(resolve(DIR, "denial-results.md"), `${lines.join("\n")}\n`);
  console.log(lines.join("\n"));
}, 900_000);
