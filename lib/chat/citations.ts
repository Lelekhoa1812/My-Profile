// Citation markers like [3] in model text: grounding checks and display segments.

export type Segment = { text: string; ref?: number };

const MARKER = /\s*\[(\d{1,2})\](?:\s*\[(\d{1,2})\])*/g;

/** Remove a citation marker cut off by the stream, such as a trailing "[" or "[1". */
export function trimPartialMarker(text: string): string {
  return text.replace(/\s*\[\d{0,2}$/, "");
}

export function stripCitations(text: string): string {
  return trimPartialMarker(text).replace(MARKER, "").replace(/\s+([.,;:!?])/g, "$1").replace(/[ \t]{2,}/g, " ").trim();
}

/** Source numbers in the order the text first cites them. */
export function citedRefs(text: string): number[] {
  const seen: number[] = [];
  for (const match of text.matchAll(/\[(\d{1,2})\]/g)) {
    const ref = Number(match[1]);
    if (!seen.includes(ref)) seen.push(ref);
  }
  return seen;
}

function sentences(text: string): string[] {
  return text.split(/(?<=[.!?](?:\s*\[\d{1,2}\])*)\s+(?=[A-Z0-9"'(])/).map((sentence) => sentence.trim()).filter(Boolean);
}

function numbersIn(text: string): string[] {
  return (text.replace(/\[\d{1,2}\]/g, " ").match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map((value) => value.replace(/,/g, ""));
}

/**
 * Drop any sentence that states a number the evidence does not contain.
 * Single digits pass, because sources often spell them out ("five people").
 */
export function groundAnswer(text: string, corpus: string): string {
  const hay = corpus.replace(/,/g, "");
  const kept = sentences(text).filter((sentence) => numbersIn(sentence).every((value) => value.length <= 1 || hay.includes(value)));
  return kept.join(" ");
}

/**
 * Split cited text into display segments. Each marker becomes a ref on the words just
 * before it, mapped through `order` (source number -> display index).
 */
export function citedSegments(text: string, order: ReadonlyMap<number, number>): Segment[] {
  const clean = trimPartialMarker(text);
  const segments: Segment[] = [];
  let cursor = 0;
  for (const match of clean.matchAll(MARKER)) {
    const start = match.index ?? 0;
    const before = clean.slice(cursor, start);
    const refs = [...match[0].matchAll(/\[(\d{1,2})\]/g)].map((item) => order.get(Number(item[1]))).filter((ref): ref is number => ref !== undefined);
    if (refs.length === 0) {
      segments.push({ text: before });
    } else {
      const words = before.match(/^([\s\S]*?)((?:\S+\s+){0,3}\S+)$/);
      if (words && words[1]) segments.push({ text: words[1] });
      segments.push({ text: words ? words[2]! : before, ref: refs[0] });
    }
    cursor = start + match[0].length;
  }
  if (cursor < clean.length) segments.push({ text: clean.slice(cursor) });
  return segments
    .map((segment) => ({ ...segment, text: segment.text.replace(/\s+([.,;:!?])/g, "$1") }))
    .filter((segment) => segment.text.length > 0);
}
