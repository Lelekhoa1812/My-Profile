// Offline evaluation of the portfolio agent against scripts/eval/golden.json.
//
//   EVAL_URL=http://localhost:3000 EVAL_LABEL=baseline npm run eval
//
// It sends each golden question to /api/chat with a fresh thread, applies the same
// client-side filter the page applies, and scores the shown answer:
//   recall    share of `expect` groups matched (deterministic)
//   violation any `forbid` term present (deterministic)
//   empty     the answer fell back to the assistant identity line
//   judge     helpful / grounded scores from an LLM judge reading the same evidence (1–5)
// Results land in scripts/eval/results/<label>.json and a markdown summary beside it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "vitest";
import profile from "../../content/profile.json";
import { citedAnswer } from "../../lib/chat/sources";
import { withArchive } from "../../lib/profile/archive";

type Golden = { id: string; kind: string; q: string; expect: string[][]; forbid: string[] };
type Part = { type: string; state?: string; toolName?: string; output?: unknown };
type Row = {
  id: string; kind: string; q: string; answer: string; raw: string; tools: string[];
  ms: number; ttftMs: number | null; recall: number; violation: boolean; empty: boolean;
  helpful?: number; grounded?: number; note?: string; error?: string;
};

const ROOT = resolve(import.meta.dirname, "../..");
const URL_BASE = process.env.EVAL_URL ?? "http://localhost:3000";
const LABEL = process.env.EVAL_LABEL ?? "run";
const ONLY = process.env.EVAL_ONLY?.split(",").filter(Boolean);
const CONCURRENCY = Number(process.env.EVAL_CONCURRENCY ?? 3);
const JUDGE = process.env.EVAL_JUDGE !== "0";
const JUDGE_MODEL = process.env.EVAL_JUDGE_MODEL ?? "nvidia/nemotron-3-ultra-550b-a55b";

function loadEnv(): void {
  try {
    for (const line of readFileSync(resolve(ROOT, ".env"), "utf8").split("\n")) {
      const at = line.indexOf("=");
      if (at < 1 || line.trim().startsWith("#")) continue;
      const key = line.slice(0, at).trim();
      if (!process.env[key]) process.env[key] = line.slice(at + 1).trim().replace(/^["']|["']$/g, "");
    }
  } catch {
    // No .env file: the judge is skipped.
  }
}

async function ask(question: string): Promise<{ raw: string; parts: Part[]; ms: number; ttftMs: number | null }> {
  const started = performance.now();
  const response = await fetch(`${URL_BASE}/api/chat`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      threadId: `eval${crypto.randomUUID().replaceAll("-", "")}`,
      messages: [{ id: crypto.randomUUID(), role: "user", parts: [{ type: "text", text: question }] }],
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

async function judge(question: string, answer: string, evidence: string): Promise<{ helpful?: number; grounded?: number; note?: string }> {
  const keys = Array.from({ length: 9 }, (_, index) => process.env[`NVIDIA_NIM_API_KEY_${index + 1}`]).filter((key): key is string => Boolean(key));
  if (!JUDGE || keys.length === 0) return {};
  const prompt = `You grade a portfolio assistant that answers recruiters' questions about an engineer named Liam, using only retrieved evidence.

Question: ${question}

Answer shown to the recruiter:
"""${answer}"""

Evidence the assistant retrieved:
"""${evidence}"""

Score two things from 1 to 5.
helpful: does it directly answer the question with the specific, relevant facts a senior hiring manager would want (names, numbers, mechanisms), in fluent prose? 1 = non-answer or fragment, 3 = partial, 5 = complete and specific.
grounded: is every claim supported by the evidence? 1 = invented claims, 5 = fully supported.
Reply with JSON only: {"helpful": n, "grounded": n, "note": "<12 words on the main weakness>"}`;
  const models = [JUDGE_MODEL, "nvidia/nemotron-3.5-super-vl-120b-a12b"];
  let lastNote = "judge returned no JSON";
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const model = models[attempt % 2]!;
    const key = keys[(judgeCalls++ + attempt) % keys.length]!;
    try {
      const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({ model, temperature: 0, max_tokens: 400, chat_template_kwargs: { enable_thinking: false }, messages: [{ role: "user", content: prompt }] }),
      });
      if (!response.ok) {
        lastNote = `judge HTTP ${response.status}`;
        await new Promise((done) => setTimeout(done, 1500));
        continue;
      }
      const body = (await response.json()) as { choices?: { message?: { content?: string } }[] };
      const text = body.choices?.[0]?.message?.content ?? "";
      const match = text.replace(/<think>[\s\S]*?<\/think>/g, "").match(/\{[\s\S]*\}/);
      if (!match) continue;
      const parsed = JSON.parse(match[0]) as { helpful?: number; grounded?: number; note?: string };
      return { helpful: Number(parsed.helpful), grounded: Number(parsed.grounded), note: parsed.note };
    } catch (error) {
      lastNote = `judge failed: ${error instanceof Error ? error.message : "error"}`;
    }
  }
  return { note: lastNote };
}

let judgeCalls = 0;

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
    const { raw, parts, ms, ttftMs } = await ask(item.q);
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
  const judged = rows.filter((row) => Number.isFinite(row.helpful));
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
    `| Judge helpful (1–5) | ${judged.length ? mean(judged.map((row) => row.helpful ?? 0)).toFixed(2) : "n/a"} |`,
    `| Judge grounded (1–5) | ${judged.length ? mean(judged.map((row) => row.grounded ?? 0)).toFixed(2) : "n/a"} |`,
    `| Latency p50 / p95 | ${(percentile(rows.map((row) => row.ms), 50) / 1000).toFixed(1)}s / ${(percentile(rows.map((row) => row.ms), 95) / 1000).toFixed(1)}s |`,
    "",
    "| id | kind | recall | helpful | grounded | s | answer |",
    "| --- | --- | --- | --- | --- | --- | --- |",
    ...rows.map((row) => `| ${row.id} | ${row.kind} | ${Math.round(row.recall * 100)}% | ${row.helpful ?? ""} | ${row.grounded ?? ""} | ${(row.ms / 1000).toFixed(1)} | ${(row.error ? `ERROR ${row.error}` : row.answer).replace(/\|/g, "/").replace(/\n/g, " ").slice(0, 260)} |`),
  ];
  return lines.join("\n");
}

test("portfolio agent golden set", { timeout: 1_800_000 }, async () => {
  loadEnv();
  const golden = (JSON.parse(readFileSync(resolve(import.meta.dirname, "golden.json"), "utf8")) as { questions: Golden[] }).questions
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
