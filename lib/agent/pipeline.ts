// The answer pipeline: plan -> hybrid retrieval -> one grounded, cited, streamed answer.
// Emits AI SDK UI message chunks so the page shows each step and the sources it read.

import type { UIMessageChunk } from "ai";
import { groundAnswer, stripCitations } from "../chat/citations";
import { createPlainWriter } from "../chat/plain";
import { postNimChat } from "../nim/fetch";
import { NIM_MODELS } from "../nim/models";
import type { NimPool } from "../nim/pool";
import { readDeltas } from "../nim/stream";
import type { ProfileRecord } from "../profile/load";
import { retrieve, type Hit } from "../retrieval/hybrid";
import { embedTexts } from "../retrieval/vectors";
import { planQuestion, type HistoryTurn, type Plan } from "./plan";
import { answerMessages, factsBlock } from "./prompt";

export type PipelineResult = {
  plan: Plan;
  hits: Hit[];
  raw: string;
  answer: string;
  timings: Record<string, number>;
  model: string;
  embedded: boolean;
};

export type SourceRow = { ref: number; sectionId: string; heading: string; sourceType: string; lead: string };

const PAY_ANSWER = (email: string) => `Liam will answer that directly. You can reach him at ${email}. [1]`;
const FIRST_TOKEN_MS = 6000;
// Dense search is a bonus on top of BM25 and the keyword ranker: give the query embedding only
// as long as the planner usually takes, then answer from the lexical channels.
const EMBED_BUDGET_MS = Number(process.env.EMBED_BUDGET_MS ?? 1600);

async function embedQuestion(pool: NimPool, question: string): Promise<Float32Array | null> {
  const slot = pool.acquire("embeddings");
  if (!slot.ok) return null;
  try {
    const vectors = await embedTexts([question], "query", pool.secretFor(slot.slot), { timeoutMs: EMBED_BUDGET_MS });
    return vectors?.[0] ?? null;
  } finally {
    pool.release(slot.slot);
  }
}

async function streamAnswer(
  pool: NimPool,
  model: string,
  messages: ReturnType<typeof answerMessages>,
  firstTokenMs: number,
  emit: (text: string) => void,
  signal?: AbortSignal,
): Promise<"streamed" | "failed"> {
  const controller = new AbortController();
  const onAbort = () => controller.abort();
  signal?.addEventListener("abort", onAbort);
  let started = false;
  const timer = setTimeout(() => {
    if (!started) controller.abort();
  }, firstTokenMs);
  try {
    const call = await postNimChat({ pool, models: [model], signal: controller.signal, body: { temperature: 0.2, max_tokens: 520, messages } });
    try {
      if (!call.response.ok) return "failed";
      await readDeltas(call.response, (delta) => {
        started = true;
        emit(delta);
      }, controller.signal);
      return started ? "streamed" : "failed";
    } finally {
      call.release();
    }
  } catch {
    return started ? "streamed" : "failed";
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  }
}

function lead(text: string): string {
  const sentence = text.split(/(?<=[.!?])\s+/)[0]?.trim() ?? "";
  return sentence.length <= 180 ? sentence : `${sentence.slice(0, 177).trim()}...`;
}

export function sourceRows(hits: readonly Hit[]): SourceRow[] {
  return [
    { ref: 1, sectionId: "facts", heading: "Profile facts", sourceType: "facts", lead: "Name, title, contact, education and languages." },
    ...hits.map((hit, index) => ({ ref: index + 2, sectionId: hit.sectionId, heading: hit.heading, sourceType: hit.sourceType, lead: lead(hit.text) })),
  ];
}

export function corpusOf(record: ProfileRecord, hits: readonly Hit[]): string {
  return `${factsBlock(record.facts)}\n${hits.map((hit) => `${hit.heading} ${hit.text}`).join("\n")}`;
}

/** Every multi-digit number in the evidence, so the browser can run the same grounding check. */
export function evidenceNumbers(corpus: string): string[] {
  return [...new Set((corpus.match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map((value) => value.replace(/,/g, "")).filter((value) => value.length > 1))];
}

export async function runPipeline(options: {
  pool: NimPool;
  record: ProfileRecord;
  question: string;
  history: readonly HistoryTurn[];
  write: (chunk: UIMessageChunk) => void;
  signal?: AbortSignal;
  today?: string;
}): Promise<PipelineResult> {
  const { pool, record, question, history, write, signal } = options;
  const timings: Record<string, number> = {};
  const started = performance.now();
  const mark = (name: string) => {
    timings[name] = Math.round(performance.now() - started);
  };
  const email = record.facts.find((fact) => fact.key === "email")?.value ?? "";

  write({ type: "start" });
  write({ type: "start-step" });
  write({ type: "tool-input-available", toolCallId: "plan", toolName: "plan_question", input: { question } });
  // Embed the visitor's own words while the planner rewrites the question: dense search
  // needs no plan, so it stays off the critical path.
  const embedding = embedQuestion(pool, question);
  const plan = await planQuestion(pool, question, history, signal);
  mark("plan");
  write({ type: "tool-output-available", toolCallId: "plan", output: { standalone: plan.standalone, queries: plan.queries, intent: plan.intent } });

  let hits: Hit[] = [];
  let embedded = false;
  if (plan.intent !== "pay") {
    const asks = [plan.standalone, ...plan.queries];
    write({ type: "tool-input-available", toolCallId: "search", toolName: "search_record", input: { queries: asks } });
    const vector = await embedding;
    embedded = vector !== null;
    mark("embed");
    hits = retrieve(record.sections, { question: plan.standalone, queries: plan.queries, vectors: vector ? [vector] : null, limit: 8 });
    mark("retrieve");
    write({ type: "tool-output-available", toolCallId: "search", output: { found: hits.length > 0, sections: sourceRows(hits), channels: hits.map((hit) => hit.channels.join("+")), numbers: evidenceNumbers(corpusOf(record, hits)) } });
  }
  write({ type: "finish-step" });
  write({ type: "start-step" });
  write({ type: "text-start", id: "answer" });

  let raw = "";
  let model = "";
  const out = (text: string) => {
    if (!raw && text) mark("ttft");
    raw += text;
    write({ type: "text-delta", id: "answer", delta: text });
  };
  // Phrases that name the sources are rewritten as the text streams, so the visitor reads the fact.
  const plain = createPlainWriter(out);
  const emit = (text: string) => plain.push(text);

  if (plan.intent === "pay") {
    emit(PAY_ANSWER(email));
    plain.flush();
  } else {
    const messages = answerMessages({ facts: record.facts, hits, history, question, standalone: plan.standalone, today: options.today ?? new Date().toISOString().slice(0, 10) });
    // Try each model in turn. A model that has not produced its first token within the
    // deadline is abandoned for the next one, so one slow upstream cannot stall the answer.
    for (const [attempt, candidate] of NIM_MODELS.entries()) {
      if (raw.trim() || signal?.aborted) break;
      const deadline = attempt < NIM_MODELS.length - 1 ? FIRST_TOKEN_MS : 20_000;
      const outcome = await streamAnswer(pool, candidate, messages, deadline, emit, signal);
      plain.flush();
      if (outcome === "streamed") model = candidate;
    }
    if (!raw.trim()) {
      emit(`The assistant could not reach its model just now. Please ask again, or write to Liam at ${email}. [1]`);
      plain.flush();
    }
  }
  mark("done");
  write({ type: "text-end", id: "answer" });
  write({ type: "finish-step" });
  write({ type: "finish", finishReason: "stop" });

  return { plan, hits, raw, answer: stripCitations(groundAnswer(raw, corpusOf(record, hits))), timings, model, embedded };
}
