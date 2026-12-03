import { queryTerms, terms } from "./text";

export type Doc = { id: string; title: string; text: string };
export type Ranked = { id: string; score: number };

type Indexed = { id: string; tf: Map<string, number>; length: number };

const K1 = 1.2;
const B = 0.75;
const TITLE_BOOST = 3;

/** Okapi BM25 over heading (boosted) and body. */
export class Bm25 {
  private readonly docs: Indexed[];
  private readonly df = new Map<string, number>();
  private readonly avgLength: number;

  constructor(docs: readonly Doc[]) {
    this.docs = docs.map((doc) => {
      const tf = new Map<string, number>();
      const add = (term: string, by: number) => tf.set(term, (tf.get(term) ?? 0) + by);
      for (const term of terms(doc.title)) add(term, TITLE_BOOST);
      const body = terms(doc.text);
      for (const term of body) add(term, 1);
      return { id: doc.id, tf, length: body.length + TITLE_BOOST * terms(doc.title).length };
    });
    for (const doc of this.docs) for (const term of doc.tf.keys()) this.df.set(term, (this.df.get(term) ?? 0) + 1);
    this.avgLength = this.docs.reduce((total, doc) => total + doc.length, 0) / Math.max(1, this.docs.length);
  }

  search(query: string, limit = 20, filter?: (id: string) => boolean): Ranked[] {
    const weights = queryTerms(query);
    const n = this.docs.length;
    const scored: Ranked[] = [];
    for (const doc of this.docs) {
      if (filter && !filter(doc.id)) continue;
      let score = 0;
      for (const [term, weight] of weights) {
        const tf = doc.tf.get(term);
        if (!tf) continue;
        const df = this.df.get(term) ?? 0;
        const idf = Math.log(1 + (n - df + 0.5) / (df + 0.5));
        score += weight * idf * ((tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * doc.length) / this.avgLength)));
      }
      if (score > 0) scored.push({ id: doc.id, score });
    }
    return scored.sort((left, right) => right.score - left.score).slice(0, limit);
  }
}
