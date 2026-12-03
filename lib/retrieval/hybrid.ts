// Hybrid retrieval over the profile record: BM25 + dense vectors + the hand-tuned
// keyword ranker in lib/profile/store.ts, fused with reciprocal rank fusion.

import vectorFile from "../../content/embeddings.json";
import { searchSections, type ProfileSection } from "../profile/store";
import { Bm25, type Ranked } from "./bm25";
import { contentHash, cosine, dequantise, type VectorFile } from "./vectors";

export type Hit = {
  sectionId: string;
  heading: string;
  sourceType: string;
  text: string;
  score: number;
  channels: string[];
};

export type RetrievalInput = {
  question: string;
  queries: readonly string[];
  /** Query vectors in the same order as [question, ...queries]; null when embedding failed. */
  vectors: readonly Float32Array[] | null;
  limit?: number;
};

const RRF_K = 60;
const ARCHIVE_ASK = /\b(repo|repos|repositor|github|hugging ?face|model card|dataset|space|open[- ]source|public code|archive|side project|personal project|hobby|game)/i;

export function passageText(section: ProfileSection): string {
  const aliases = (section.aliases ?? []).filter((alias) => alias && alias !== section.heading).join(", ");
  return `${section.heading}${aliases ? ` (${aliases})` : ""}. ${section.text}`;
}

type Index = {
  sections: ProfileSection[];
  byId: Map<string, ProfileSection>;
  bm25: Bm25;
  dense: Map<string, Float32Array>;
};

let cached: { key: string; index: Index } | undefined;

export function buildIndex(sections: readonly ProfileSection[], vectors: VectorFile = vectorFile as VectorFile): Index {
  const visible = sections.filter((section) => (section.visibility ?? "public") === "public");
  const key = visible.map((section) => `${section.sectionId}:${section.text.length}`).join("|");
  if (cached?.key === key) return cached.index;
  const dense = new Map<string, Float32Array>();
  for (const section of visible) {
    const stored = vectors.items[section.sectionId];
    if (stored && stored.hash === contentHash(passageText(section))) dense.set(section.sectionId, dequantise(stored));
  }
  const index: Index = {
    sections: visible,
    byId: new Map(visible.map((section) => [section.sectionId, section])),
    bm25: new Bm25(visible.map((section) => ({ id: section.sectionId, title: `${section.heading} ${(section.aliases ?? []).join(" ")}`, text: section.text }))),
    dense,
  };
  cached = { key, index };
  return index;
}

function denseSearch(index: Index, vector: Float32Array, limit: number): Ranked[] {
  const scored: Ranked[] = [];
  for (const [id, passage] of index.dense) scored.push({ id, score: cosine(vector, passage) });
  return scored.sort((left, right) => right.score - left.score).slice(0, limit);
}

function legacySearch(index: Index, question: string): Ranked[] {
  try {
    const found = searchSections(index.sections, question);
    if (!found.found || !("sections" in found)) return [];
    return found.sections.map((section, rank) => ({ id: section.sectionId, score: 1 / (rank + 1) }));
  } catch {
    return [];
  }
}

export function retrieve(sections: readonly ProfileSection[], input: RetrievalInput, vectors?: VectorFile): Hit[] {
  const index = buildIndex(sections, vectors);
  const limit = input.limit ?? 8;
  const asks = [input.question, ...input.queries.filter((query) => query.trim() && query.trim() !== input.question.trim())];
  const lists: { channel: string; weight: number; ranked: Ranked[] }[] = [];
  asks.forEach((ask, position) => {
    const weight = position === 0 ? 1 : 0.8;
    lists.push({ channel: "bm25", weight, ranked: index.bm25.search(ask, 20) });
    const vector = input.vectors?.[position];
    if (vector && index.dense.size > 0) lists.push({ channel: "dense", weight: weight * 1.1, ranked: denseSearch(index, vector, 20) });
  });
  lists.push({ channel: "keyword", weight: 0.9, ranked: legacySearch(index, input.question) });

  const fused = new Map<string, { score: number; channels: Set<string> }>();
  for (const list of lists) {
    list.ranked.forEach((item, rank) => {
      const entry = fused.get(item.id) ?? { score: 0, channels: new Set<string>() };
      entry.score += list.weight / (RRF_K + rank + 1);
      entry.channels.add(list.channel);
      fused.set(item.id, entry);
    });
  }

  const allText = asks.join(" ");
  const archiveCap = ARCHIVE_ASK.test(allText) ? 5 : 2;
  const ordered = [...fused.entries()].sort((left, right) => right[1].score - left[1].score);
  const hits: Hit[] = [];
  let archive = 0;
  for (const [id, entry] of ordered) {
    const section = index.byId.get(id);
    if (!section) continue;
    if (id.startsWith("archive-")) {
      if (archive >= archiveCap) continue;
      archive += 1;
    }
    hits.push({ sectionId: id, heading: section.heading, sourceType: section.sourceType, text: section.text, score: entry.score, channels: [...entry.channels] });
    if (hits.length >= limit) break;
  }
  return hits;
}
