// Query planning: turn a (possibly follow-up) question into a standalone question and
// search queries phrased the way a resume states things.

import { postNimChat } from "../nim/fetch";
import type { NimPool } from "../nim/pool";
import { readDeltas } from "../nim/stream";

export const PLAN_MODELS = ["nvidia/nemotron-3.5-super-vl-120b-a12b", "nvidia/nemotron-3.5-lightning-30b-a3b"] as const;

export type Intent = "profile" | "pay" | "offtopic" | "greeting";
export type Plan = { standalone: string; queries: string[]; intent: Intent; planned: boolean };
export type HistoryTurn = { role: "user" | "assistant"; text: string };

const PLAN_PROMPT = `You plan searches over the career record of Liam Le (Dang Khoa Le), an AI engineer in Melbourne. The record holds his roles (Axion Solutions, Harry the Hirer, Mizco, Swinburne University research, Teqar, AITC, Pythera, Nam A Bank, VietDan and others), projects (MedSwin, MedVietAI, Clara, CVA, Codoptic, Quotient, Prophet, Posthumous, free-router, survee, stt-studio, WritingJourney, SkyLedge, Sall-e and more), public GitHub and Hugging Face work, skills, education and contact details. A short name such as CVA or MedSwin almost always means one of his projects.

Given the conversation and the new question, reply with JSON only:
{"standalone": "<the new question rewritten to stand alone, resolving pronouns like it/that/there from the conversation>", "queries": ["<1 to 3 short search queries>"], "intent": "profile|pay|offtopic|greeting"}

Write queries with the concrete words a resume would use: employer and product names, techniques (hybrid BM25 HNSW retrieval, reranking, LoRA fine-tuning, vLLM serving, OCR, YOLO, LangGraph agents, human approval), metrics and outcomes. Cover different angles of the question in different queries. intent is "pay" for salary or rate questions, "offtopic" when the question is not about Liam, his work, or how to reach him, and "greeting" for hello or thanks.`;

export function fallbackPlan(question: string): Plan {
  return { standalone: question, queries: [], intent: /\b(salary|pay|rate|compensation|package|wage)\b/i.test(question) ? "pay" : "profile", planned: false };
}

export function parsePlan(text: string, question: string): Plan {
  const match = text.replace(/<think>[\s\S]*?<\/think>/g, "").match(/\{[\s\S]*\}/);
  if (!match) return fallbackPlan(question);
  try {
    const raw = JSON.parse(match[0]) as { standalone?: unknown; queries?: unknown; intent?: unknown };
    const standalone = typeof raw.standalone === "string" && raw.standalone.trim().length > 3 ? raw.standalone.trim().slice(0, 400) : question;
    const queries = Array.isArray(raw.queries)
      ? raw.queries.filter((query): query is string => typeof query === "string" && query.trim().length > 1).map((query) => query.trim().slice(0, 200)).slice(0, 3)
      : [];
    const intent: Intent = raw.intent === "pay" || raw.intent === "offtopic" || raw.intent === "greeting" ? raw.intent : "profile";
    return { standalone, queries, intent, planned: true };
  } catch {
    return fallbackPlan(question);
  }
}

export async function planQuestion(pool: NimPool, question: string, history: readonly HistoryTurn[], signal?: AbortSignal, timeoutMs = 3500): Promise<Plan> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const onAbort = () => controller.abort();
  signal?.addEventListener("abort", onAbort);
  const conversation = history.slice(-4).map((turn) => `${turn.role === "user" ? "Visitor" : "Assistant"}: ${turn.text.slice(0, 500)}`).join("\n");
  try {
    const call = await postNimChat({
      pool,
      models: PLAN_MODELS,
      signal: controller.signal,
      body: {
        temperature: 0,
        max_tokens: 220,
        messages: [
          { role: "system", content: PLAN_PROMPT },
          { role: "user", content: `${conversation ? `Conversation so far:\n${conversation}\n\n` : ""}New question: ${question}` },
        ],
      },
    });
    try {
      if (!call.response.ok) return fallbackPlan(question);
      const { text } = await readDeltas(call.response, () => undefined, controller.signal);
      return parsePlan(text, question);
    } finally {
      call.release();
    }
  } catch {
    return fallbackPlan(question);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  }
}
