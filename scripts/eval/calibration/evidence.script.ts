// Freezes the evidence each calibration answer was written from.
//
//   EVAL_URL=http://localhost:3100 npx vitest run --config vitest.scripts.config.ts scripts/eval/calibration/evidence.script.ts
//
// For every item in set.json it asks the live agent the item's question and records which sections the
// retriever returned (the `search_record` tool output). agreement.eval.ts rebuilds the full evidence text
// from those ids so a judge sees what the answering model saw. Perturbed items share their source
// question's evidence; the judge has to notice the answer no longer matches it.

import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "vitest";

const DIR = import.meta.dirname;
const URL_BASE = process.env.EVAL_URL ?? "http://localhost:3000";

type Item = { id: string; q: string };

async function sectionIds(question: string): Promise<string[]> {
  const response = await fetch(`${URL_BASE}/api/chat`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      threadId: `cal${crypto.randomUUID().replaceAll("-", "")}`,
      messages: [{ id: crypto.randomUUID(), role: "user", parts: [{ type: "text", text: question }] }],
    }),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const text = await response.text();
  const ids: string[] = [];
  for (const line of text.split("\n")) {
    if (!line.startsWith("data: ")) continue;
    try {
      const chunk = JSON.parse(line.slice(6)) as { type?: string; output?: { sections?: { sectionId: string }[] } };
      if (chunk.type === "tool-output-available") for (const row of chunk.output?.sections ?? []) ids.push(row.sectionId);
    } catch {
      // Not a JSON chunk.
    }
  }
  return [...new Set(ids)];
}

test("freeze evidence for the calibration set", async () => {
  const { items } = JSON.parse(readFileSync(resolve(DIR, "set.json"), "utf8")) as { items: Item[] };
  const byQuestion = new Map<string, string[]>();
  const out: Record<string, string[]> = {};
  for (const item of items) {
    if (!byQuestion.has(item.q)) byQuestion.set(item.q, await sectionIds(item.q));
    out[item.id] = byQuestion.get(item.q)!;
  }
  writeFileSync(resolve(DIR, "evidence.json"), `${JSON.stringify(out, null, 1)}\n`);
  // Pay questions short-circuit before retrieval, so their evidence is the profile facts alone.
}, 600_000);
