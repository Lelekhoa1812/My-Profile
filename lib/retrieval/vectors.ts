// Dense vectors: int8-quantised passage embeddings shipped in content/embeddings.json,
// and query embeddings fetched from NVIDIA NIM at request time.

import { createHash } from "node:crypto";

export const EMBED_MODEL = "nvidia/nemotron-3.5-embed-8b";
export const EMBED_DIMS = 1024;
export const EMBED_URL = "https://integrate.api.nvidia.com/v1/embeddings";

export type VectorFile = {
  model: string;
  dims: number;
  items: Record<string, { hash: string; scale: number; q: string }>;
};

export function contentHash(text: string): string {
  return createHash("sha256").update(text).digest("hex").slice(0, 16);
}

export function normalise(vector: readonly number[]): Float32Array {
  const out = Float32Array.from(vector);
  let norm = 0;
  for (const value of out) norm += value * value;
  norm = Math.sqrt(norm) || 1;
  for (let index = 0; index < out.length; index += 1) out[index] = out[index]! / norm;
  return out;
}

export function quantise(vector: Float32Array): { scale: number; q: string } {
  let max = 0;
  for (const value of vector) max = Math.max(max, Math.abs(value));
  const scale = max / 127 || 1;
  const bytes = new Int8Array(vector.length);
  for (let index = 0; index < vector.length; index += 1) bytes[index] = Math.round(vector[index]! / scale);
  return { scale, q: Buffer.from(bytes.buffer).toString("base64") };
}

export function dequantise(item: { scale: number; q: string }): Float32Array {
  const bytes = new Int8Array(Buffer.from(item.q, "base64"));
  const out = new Float32Array(bytes.length);
  for (let index = 0; index < bytes.length; index += 1) out[index] = bytes[index]! * item.scale;
  return out;
}

export function cosine(left: Float32Array, right: Float32Array): number {
  let dot = 0;
  let a = 0;
  let b = 0;
  for (let index = 0; index < left.length; index += 1) {
    dot += left[index]! * right[index]!;
    a += left[index]! * left[index]!;
    b += right[index]! * right[index]!;
  }
  return dot / (Math.sqrt(a * b) || 1);
}

/** Embed texts with NIM. Returns null on any failure so callers fall back to lexical search. */
export async function embedTexts(
  texts: readonly string[],
  inputType: "query" | "passage",
  apiKey: string,
  options: { timeoutMs?: number; fetchImpl?: typeof fetch } = {},
): Promise<Float32Array[] | null> {
  if (texts.length === 0) return [];
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 4000);
  try {
    const response = await (options.fetchImpl ?? fetch)(EMBED_URL, {
      method: "POST",
      signal: controller.signal,
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({ model: EMBED_MODEL, input: texts, input_type: inputType, dimensions: EMBED_DIMS, encoding_format: "float", truncate: "END" }),
    });
    if (!response.ok) return null;
    const body = (await response.json()) as { data?: { index: number; embedding: number[] }[] };
    if (!body.data || body.data.length !== texts.length) return null;
    return [...body.data].sort((left, right) => left.index - right.index).map((row) => normalise(row.embedding));
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
