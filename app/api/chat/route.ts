import type { UpdateFilter } from "mongodb";
import { createUIMessageStreamResponse, type UIMessage, type UIMessageChunk } from "ai";
import { runPipeline } from "../../../lib/agent/pipeline";
import type { HistoryTurn } from "../../../lib/agent/plan";
import { streamHeaders } from "../../../lib/chat/headers";
import { visitorCookie } from "../../../lib/session/cookie";
import { warmMongo } from "../../../lib/db/client";
import { emptyNimSlots, loadNimKeys } from "../../../lib/nim/keys";
import { getNimPool } from "../../../lib/nim/provider";
import { loadProfile } from "../../../lib/profile/load";
import { loadStoredTurns } from "../../../lib/session/load";
import { saveTraces } from "../../../lib/session/traces";
import { appendTurns } from "../../../lib/session/turns";

export const runtime = "nodejs";
export const maxDuration = 60;

warmMongo();

/** A stored session only matters when the browser sent no earlier turns, and it must never hold up the answer. */
const STORED_TURNS_MS = 1200;

export async function GET(request: Request): Promise<Response> {
  const visitor = readVisitor(request);
  const secure = new URL(request.url).protocol === "https:";
  // The page calls this on load, in the background. Finish reading the record here, before
  // answering, because a serverless instance may be frozen once the response is sent.
  const [, turns] = await Promise.all([
    loadProfile().catch(() => undefined),
    visitor.setCookie ? Promise.resolve([]) : loadStoredTurns(visitor.id, visitor.id),
  ]);
  return Response.json(
    { turns: turns.map((turn) => ({ role: turn.role, text: turn.text })) },
    { headers: visitor.setCookie ? { "set-cookie": visitorCookie(visitor.id, secure) } : undefined },
  );
}

export async function POST(request: Request): Promise<Response> {
  let payload: { messages?: UIMessage[]; threadId?: string };
  try {
    payload = await request.json() as { messages?: UIMessage[]; threadId?: string };
  } catch {
    return Response.json({ error: "Send the question as JSON." }, { status: 400 });
  }
  const messages = payload.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "Ask a question to start." }, { status: 400 });
  }
  if (loadNimKeys(process.env).length === 0) {
    return Response.json({ error: "The model keys are not configured." }, { status: 503 });
  }
  noteEmptySlots();

  const visitor = readVisitor(request);
  const threadId = cleanId(payload.threadId) ?? visitor.id;
  const question = lastUserText(messages).trim().slice(0, 1200);
  if (!question) return Response.json({ error: "Ask a question to start." }, { status: 400 });
  const needsStored = messages.length <= 1;
  const [record, stored] = await Promise.all([
    loadProfile(),
    needsStored ? withDeadline(loadStoredTurns(threadId, visitor.id), STORED_TURNS_MS, []) : Promise.resolve([]),
  ]);
  const history = historyOf(messages, stored);
  const pool = getNimPool();
  const secure = new URL(request.url).protocol === "https:";

  const stream = new ReadableStream<UIMessageChunk>({
    async start(controller) {
      const write = (chunk: UIMessageChunk) => {
        try {
          controller.enqueue(chunk);
        } catch {
          // The visitor closed the stream.
        }
      };
      try {
        const result = await runPipeline({ pool, record, question, history, write, signal: request.signal });
        console.log(JSON.stringify({
          event: "chat_answer",
          intent: result.plan.intent,
          planned: result.plan.planned,
          embedded: result.embedded,
          model: result.model,
          hits: result.hits.map((hit) => hit.sectionId),
          timings: result.timings,
          words: result.answer.split(/\s+/).filter(Boolean).length,
        }));
        void saveTraces(threadId, [
          { toolName: "plan_question", input: { question }, output: result.plan },
          { toolName: "search_record", input: { queries: [result.plan.standalone, ...result.plan.queries] }, output: { hits: result.hits.map((hit) => ({ sectionId: hit.sectionId, score: Number(hit.score.toFixed(5)), channels: hit.channels })), timings: result.timings } },
        ]);
        if (!request.signal.aborted && result.answer) {
          void saveTurn(threadId, visitor.id, question, result.answer).catch((error: unknown) => {
            const name = error instanceof Error ? error.name : "Error";
            console.error(`Session save failed: ${name}`);
          });
        }
      } catch (error) {
        const name = error instanceof Error ? error.name : "Error";
        if (name !== "AbortError") console.error(`Chat pipeline failed: ${name}`);
        write({ type: "error", errorText: "The assistant could not answer just now." });
      } finally {
        try {
          controller.close();
        } catch {
          // Already closed.
        }
      }
    },
  });
  return createUIMessageStreamResponse({
    stream,
    headers: streamHeaders(record.source, visitor.setCookie ? visitorCookie(visitor.id, secure) : undefined),
  });
}

/** Earlier turns for the planner and the answer model: the client messages, else the stored session. */
function historyOf(messages: readonly UIMessage[], stored: readonly { role: "user" | "assistant"; text: string }[]): HistoryTurn[] {
  const fromClient = messages.slice(0, -1).flatMap((message) => {
    if (message.role !== "user" && message.role !== "assistant") return [];
    const text = message.parts.map((part) => (part.type === "text" ? part.text : "")).join("").replace(/\s*\[\d{1,2}\]/g, "").trim();
    return text ? [{ role: message.role, text: text.slice(0, 1500) }] : [];
  });
  const turns = fromClient.length > 0 ? fromClient : stored.map((turn) => ({ role: turn.role, text: turn.text }));
  return turns.slice(-6);
}

let notedEmptySlots = false;

function noteEmptySlots(): void {
  if (notedEmptySlots) return;
  notedEmptySlots = true;
  const empty = emptyNimSlots(process.env);
  if (empty.length === 0) return;
  console.error(`NIM key slots are empty: ${empty.join(", ")}`);
}

function readVisitor(request: Request): { id: string; setCookie: boolean } {
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie.match(/(?:^|;\s*)visitor=([A-Za-z0-9_-]{16,80})/);
  if (match) return { id: match[1], setCookie: false };
  return { id: crypto.randomUUID().replaceAll("-", ""), setCookie: true };
}

function cleanId(value: string | undefined): string | undefined {
  if (!value || !/^[A-Za-z0-9_-]{8,80}$/.test(value)) return undefined;
  return value;
}

function lastUserText(messages: readonly UIMessage[]): string {
  const user = [...messages].reverse().find((message) => message.role === "user");
  if (!user) return "";
  return user.parts.map((part) => (part.type === "text" ? part.text : "")).join("");
}

async function saveTurn(threadId: string, visitorId: string, userText: string, assistantText: string): Promise<void> {
  if (!process.env.MONGODB_URI) return;
  const { getDb, markMongoDown, mongoIsQuiet } = await import("../../../lib/db/client");
  if (mongoIsQuiet()) return;
  const turns = appendTurns(userText, assistantText, new Date().toISOString());
  if (turns.length === 0) return;
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 48 * 60 * 60 * 1000);
  try {
    type SessionDoc = {
      threadId: string;
      visitorId: string;
      turns: typeof turns;
      createdAt: Date;
      updatedAt: Date;
      expiresAt: Date;
    };
    const collection = getDb().collection<SessionDoc>("sessions");
    const update: UpdateFilter<SessionDoc> = {
      $set: { updatedAt: now, expiresAt },
      $push: { turns: { $each: turns, $slice: -16 } },
      $unset: { messages: "" },
    };
    const owned = await collection.updateOne({ threadId, visitorId }, update);
    if (owned.matchedCount > 0) return;
    await collection.insertOne({ threadId, visitorId, turns, createdAt: now, updatedAt: now, expiresAt });
  } catch (error) {
    const code = typeof error === "object" && error !== null && "code" in error ? error.code : undefined;
    if (code === 11000) return;
    markMongoDown();
    throw error;
  }
}

function withDeadline<T>(work: Promise<T>, ms: number, fallback: T): Promise<T> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(fallback), ms);
    work.then((value) => resolve(value), () => resolve(fallback)).finally(() => clearTimeout(timer));
  });
}
