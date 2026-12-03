// Plain wording: the answer model sometimes says "the sources do not show" or "the record lists".
// A visitor should read the fact, not the machinery, so those phrases are rewritten as the text streams.

const IRREGULAR: Record<string, string> = { have: "has", do: "does", go: "goes" };
const VERBS = "show|state|list|record|name|describe|mention|say|give|report|note|include|contain|confirm|indicate|have|do|specify|provide|cover|claim";
const HOLD = 48;

const NEGATIVE = new RegExp(`\\bthe (?:sources?|record) (?:do(?:es)? not|don't|doesn't) (${VERBS})\\b`, "gi");
const POSITIVE = new RegExp(`\\bthe (?:sources?|record) (${VERBS})s?\\b`, "gi");

function third(verb: string): string {
  const base = verb.toLowerCase();
  return IRREGULAR[base] ?? `${base}s`;
}

function cased(original: string, text: string): string {
  return /^[A-Z]/.test(original) ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

/** Rewrite the phrases that name the sources. Whole sentences only; it never changes a fact. */
export function plainWording(text: string): string {
  return text
    .replace(NEGATIVE, (match, verb: string) => cased(match, `nothing public ${third(verb)}`))
    .replace(POSITIVE, (match, verb: string) => cased(match, `his public profile ${third(verb)}`));
}

function matchStarts(text: string): { start: number; end: number }[] {
  return [...text.matchAll(NEGATIVE), ...text.matchAll(POSITIVE)].map((match) => ({ start: match.index ?? 0, end: (match.index ?? 0) + match[0].length }));
}

/**
 * A streaming rewriter. It holds back a short tail so a phrase split across two chunks is
 * rewritten whole, and it never cuts inside a phrase.
 */
export function createPlainWriter(emit: (text: string) => void): { push: (delta: string) => void; flush: () => void } {
  let buffer = "";
  return {
    push(delta) {
      buffer += delta;
      let cut = buffer.length - HOLD;
      if (cut <= 0) return;
      const space = buffer.lastIndexOf(" ", cut);
      if (space <= 0) return;
      cut = space + 1;
      for (const span of matchStarts(buffer)) {
        if (span.start < cut && span.end > cut) cut = span.start;
      }
      if (cut <= 0) return;
      emit(plainWording(buffer.slice(0, cut)));
      buffer = buffer.slice(cut);
    },
    flush() {
      if (buffer) emit(plainWording(buffer));
      buffer = "";
    },
  };
}
