import { describe, expect, it } from "vitest";
import profile from "../../content/profile.json";
import { withArchive } from "../profile/archive";
import { Bm25 } from "./bm25";
import { retrieve } from "./hybrid";
import { queryTerms, stem, terms } from "./text";
import { cosine, dequantise, normalise, quantise } from "./vectors";

const sections = withArchive(profile.sections);
const empty = { model: "x", dims: 0, items: {} };

describe("text", () => {
  it("stems and drops stop words", () => {
    expect(terms("How did Liam lead the teams?")).toEqual(["lead", "team"]);
    expect(stem("rerankers")).toBe("rerank");
    expect(stem("reranking")).toBe("rerank");
  });

  it("folds Vietnamese diacritics", () => {
    expect(terms("Nam Á Bank")).toEqual(["nam", "a", "bank"].filter((term) => term.length > 1));
  });

  it("expands recruiter vocabulary into resume terms", () => {
    const weights = queryTerms("vector database experience");
    expect(weights.get("pgvector")).toBeLessThan(1);
    expect(weights.get("vector")).toBe(1);
  });
});

describe("Bm25", () => {
  it("ranks the heading match first", () => {
    const index = new Bm25([
      { id: "a", title: "Mizco", text: "RFQ documents with vLLM." },
      { id: "b", title: "Other", text: "Mentions Mizco once among many words about other things entirely." },
    ]);
    expect(index.search("Mizco")[0]?.id).toBe("a");
  });
});

describe("retrieve (lexical only)", () => {
  const top = (question: string, queries: string[] = []) => retrieve(sections, { question, queries, vectors: null }, empty).map((hit) => hit.sectionId);

  it("finds the Harry the Hirer role for an architecture question", () => {
    expect(top("What is the architecture behind the Harry the Hirer AI assistant?").slice(0, 3)).toContain("role-harry-senior");
  });

  it("finds hybrid-retrieval work for a RAG question phrased loosely", () => {
    expect(top("How deep is his experience with retrieval-augmented generation?", ["hybrid BM25 HNSW retrieval reranking"]).slice(0, 4)).toContain("role-harry-senior");
  });

  it("finds vLLM serving for a self-hosting question", () => {
    expect(top("Has he served open-weight models on his own infrastructure?", ["vLLM local LLM inference serving"]).slice(0, 4)).toContain("role-mizco");
  });

  it("caps archive entries unless the question asks for public code", () => {
    const hits = retrieve(sections, { question: "computer vision", queries: [], vectors: null, limit: 8 }, empty);
    expect(hits.filter((hit) => hit.sectionId.startsWith("archive-")).length).toBeLessThanOrEqual(2);
  });
});

describe("vectors", () => {
  it("round-trips an int8 vector with near-identical cosine", () => {
    const vector = normalise(Array.from({ length: 64 }, (_, index) => Math.sin(index)));
    expect(cosine(vector, dequantise(quantise(vector)))).toBeGreaterThan(0.999);
  });
});
