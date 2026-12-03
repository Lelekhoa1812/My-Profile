// Offline evaluation of the portfolio agent against scripts/eval/golden.json.
//
//   EVAL_URL=http://localhost:3000 EVAL_LABEL=baseline npm run eval
//   EVAL_SET=heldout selects scripts/eval/heldout.json, the questions that are never tuned against.
//
// It sends each golden question to /api/chat with a fresh thread, applies the same
// client-side filter the page applies, and scores the shown answer:
//   recall    share of `expect` groups matched (deterministic)
//   violation any `forbid` term present (deterministic)
//   empty     the answer fell back to the assistant identity line
//   judge     accurate / useful pass or fail from a calibrated LLM judge reading the same evidence (scripts/eval/judge.ts)
// Results land in scripts/eval/results/<label>.json and a markdown summary beside it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "vitest";
import profile from "../../content/profile.json";
import { citedAnswer } from "../../lib/chat/sources";
import { withArchive } from "../../lib/profile/archive";
import { judgeBinary, loadEnv } from "./judge";

/** `turns` are earlier user questions asked first on the same thread; `q` is the graded follow-up. */
type Golden = { id: string; kind: string; q: string; turns?: string[]; expect: string[][]; forbid: string[] };
type Part = { type: string; state?: string; toolName?: string; output?: unknown };
type Row = {
  id: string; kind: string; q: string; answer: string; raw: string; tools: string[];
  ms: number; ttftMs: number | null; recall: number; violation: boolean; empty: boolean;
  accurate?: boolean; useful?: boolean; note?: string; error?: string;
};

const ROOT = resolve(import.meta.dirname, "../..");
const URL_BASE = process.env.EVAL_URL ?? "http://localhost:3000";
const LABEL = process.env.EVAL_LABEL ?? "run";
const ONLY = process.env.EVAL_ONLY?.split(",").filter(Boolean);
const CONCURRENCY = Number(process.env.EVAL_CONCURRENCY ?? 3);
const JUDGE = process.env.EVAL_JUDGE !== "0";

type Turn = { role: "user" | "assistant"; text: string };

async function ask(question: string, prior: readonly Turn[] = [], threadId = `eval${crypto.randomUUID().replaceAll("-", "")}`): Promise<{ raw: string; parts: Part[]; ms: number; ttftMs: number | null }> {
  const started = performance.now();
  const response = await fetch(`${URL_BASE}/api/chat`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      threadId,
      messages: [...prior, { role: "user" as const, text: question }].map((turn) => ({ id: crypto.randomUUID(), role: turn.role, parts: [{ type: "text", text: turn.text }] })),
    }),
  });
  if (!response.ok || !response.body) throw new Error(`HTTP ${response.status}`);
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let raw = "";
  let ttftMs: number | null = null;
  const tools = new Map<string, Part>();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      const body = line.slice(6).trim();
      if (!body || body === "[DONE]") continue;
      let chunk: Record<string, unknown>;
      try {
        chunk = JSON.parse(body) as Record<string, unknown>;
      } catch {
        continue;
      }
      if (chunk.type === "text-delta" && typeof chunk.delta === "string") {
        ttftMs ??= performance.now() - started;
        raw += chunk.delta;
      }
      if (chunk.type === "tool-input-available" && typeof chunk.toolCallId === "string") {
        tools.set(chunk.toolCallId, { type: `tool-${String(chunk.toolName)}`, toolName: String(chunk.toolName), state: "input-available" });
      }
      if (chunk.type === "tool-output-available" && typeof chunk.toolCallId === "string") {
        const part = tools.get(chunk.toolCallId);
        if (part) Object.assign(part, { state: "output-available", output: chunk.output });
      }
    }
  }
  return { raw, parts: [...tools.values()], ms: performance.now() - started, ttftMs };
}

const SECTIONS = new Map(withArchive(profile.sections).map((section) => [section.sectionId, section]));
const FACTS = profile.facts.map((fact) => `${fact.key}: ${fact.value}`).join("\n");

/** The full text the answer model read: profile facts plus every retrieved section. */
function evidenceOf(parts: readonly Part[]): string {
  const record = parts.find((part) => part.toolName === "search_record" && part.state === "output-available");
  const rows = ((record?.output as { sections?: { ref: number; sectionId: string }[] } | undefined)?.sections ?? []);
  const blocks = rows.map((row) => {
    if (row.sectionId === "facts") return `[1] Profile facts\n${FACTS}`;
    const section = SECTIONS.get(row.sectionId);
    return section ? `[${row.ref}] ${section.heading}\n${section.text}` : "";
  });
  return (blocks.length > 0 ? blocks : [`[1] Profile facts\n${FACTS}`]).join("\n\n").slice(0, 24_000);
}

async function judge(question: string, answer: string, evidence: string): Promise<{ accurate?: boolean; useful?: boolean; note?: string }> {
  if (!JUDGE) return {};
  const verdict = await judgeBinary(question, answer, evidence);
  return verdict ?? { note: "judge returned no verdict" };
}

function score(item: Golden, answer: string): Pick<Row, "recall" | "violation" | "empty"> {
  const lower = answer.toLowerCase();
  const groups = item.expect.length;
  const matched = item.expect.filter((group) => group.some((term) => lower.includes(term.toLowerCase()))).length;
  return {
    recall: groups === 0 ? 1 : matched / groups,
    violation: item.forbid.some((term) => lower.includes(term.toLowerCase())),
    empty: answer.trim().length === 0 || /^I am Liam's portfolio assistant\.?$/i.test(answer.trim()),
  };
}

async function runOne(item: Golden): Promise<Row> {
  try {
    const threadId = `eval${crypto.randomUUID().replaceAll("-", "")}`;
    const prior: Turn[] = [];
    for (const earlier of item.turns ?? []) {
      const turn = await ask(earlier, prior, threadId);
      prior.push({ role: "user", text: earlier }, { role: "assistant", text: turn.raw.trim() ? citedAnswer(turn.parts, turn.raw).answer : "" });
    }
    const { raw, parts, ms, ttftMs } = await ask(item.q, prior, threadId);
    const answer = raw.trim() ? citedAnswer(parts, raw).answer : "";
    const graded = await judge(item.q, answer, evidenceOf(parts));
    return { id: item.id, kind: item.kind, q: item.q, answer, raw, tools: parts.map((part) => part.toolName ?? part.type), ms: Math.round(ms), ttftMs: ttftMs === null ? null : Math.round(ttftMs), ...score(item, answer), ...graded };
  } catch (error) {
    return { id: item.id, kind: item.kind, q: item.q, answer: "", raw: "", tools: [], ms: 0, ttftMs: null, recall: 0, violation: false, empty: true, error: error instanceof Error ? error.message : String(error) };
  }
}

function mean(values: number[]): number {
  return values.length === 0 ? 0 : values.reduce((total, value) => total + value, 0) / values.length;
}

function percentile(values: number[], p: number): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((left, right) => left - right);
  return sorted[Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1)] ?? 0;
}

function summary(rows: Row[]): string {
  const judged = rows.filter((row) => typeof row.accurate === "boolean");
  const passRate = (field: "accurate" | "useful") => (judged.length ? `${judged.filter((row) => row[field]).length}/${judged.length}` : "n/a");
  const lines = [
    `# Agent eval: ${LABEL}`,
    "",
    `Target ${URL_BASE} · ${rows.length} questions · ${new Date().toISOString()}`,
    "",
    "| Metric | Value |",
    "| --- | --- |",
    `| Key-fact recall | ${(mean(rows.map((row) => row.recall)) * 100).toFixed(1)}% |`,
    `| Full recall (all groups) | ${rows.filter((row) => row.recall === 1).length}/${rows.length} |`,
    `| Non-answers | ${rows.filter((row) => row.empty).length} |`,
    `| Forbidden-term violations | ${rows.filter((row) => row.violation).length} |`,
    `| Errors | ${rows.filter((row) => row.error).length} |`,
    `| Judge accurate (pass) | ${passRate("accurate")} |`,
    `| Judge useful (pass) | ${passRate("useful")} |`,
    `| Latency p50 / p95 | ${(percentile(rows.map((row) => row.ms), 50) / 1000).toFixed(1)}s / ${(percentile(rows.map((row) => row.ms), 95) / 1000).toFixed(1)}s |`,
    "",
    "| id | kind | recall | accurate | useful | s | answer |",
    "| --- | --- | --- | --- | --- | --- | --- |",
    ...rows.map((row) => `| ${row.id} | ${row.kind} | ${Math.round(row.recall * 100)}% | ${row.accurate === undefined ? "" : row.accurate ? "pass" : "FAIL"} | ${row.useful === undefined ? "" : row.useful ? "pass" : "FAIL"} | ${(row.ms / 1000).toFixed(1)} | ${(row.error ? `ERROR ${row.error}` : row.answer).replace(/\|/g, "/").replace(/\n/g, " ").slice(0, 260)} |`),
  ];
  return lines.join("\n");
}

test("portfolio agent golden set", { timeout: 1_800_000 }, async () => {
  loadEnv(ROOT);
  const golden = (JSON.parse(readFileSync(resolve(import.meta.dirname, `${process.env.EVAL_SET ?? "golden"}.json`), "utf8")) as { questions: Golden[] }).questions
    .filter((item) => !ONLY || ONLY.includes(item.id));
  const rows: Row[] = new Array(golden.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, golden.length) }, async () => {
    while (next < golden.length) {
      const index = next++;
      rows[index] = await runOne(golden[index]!);
      console.log(`${rows[index]!.id}: recall ${Math.round(rows[index]!.recall * 100)}% · ${(rows[index]!.ms / 1000).toFixed(1)}s`);
    }
  }));
  const out = resolve(import.meta.dirname, "results");
  mkdirSync(out, { recursive: true });
  writeFileSync(resolve(out, `${LABEL}.json`), JSON.stringify(rows, null, 2));
  writeFileSync(resolve(out, `${LABEL}.md`), summary(rows));
  console.log(summary(rows).split("\n").slice(0, 16).join("\n"));
});
