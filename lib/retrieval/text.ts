// Tokenising, light stemming and domain synonyms for lexical retrieval.

const STOP = new Set([
  "a", "an", "the", "and", "or", "but", "for", "with", "what", "which", "who", "whom", "where", "when", "why", "how",
  "does", "did", "do", "done", "can", "could", "would", "should", "is", "are", "was", "were", "be", "been", "being",
  "has", "have", "had", "his", "him", "he", "she", "her", "they", "their", "them", "it", "its", "this", "that",
  "these", "those", "of", "in", "on", "at", "to", "from", "into", "by", "as", "about", "tell", "me", "you", "your",
  "any", "all", "some", "there", "liam", "le", "khoa", "dang", "please", "describe", "explain", "give", "show",
  "much", "many", "most", "more", "very", "also", "just", "than", "then", "so", "if", "not", "no", "yes", "i", "we",
  "our", "my", "own", "ever", "kind", "sort", "type", "thing", "things", "really", "get", "got",
]);

// Domain vocabulary a recruiter uses that the record states in other words.
// Each key expands to the listed terms (already in stemmed form where it matters).
const SYNONYMS: Record<string, string[]> = {
  rag: ["retrieval", "rerank", "hybrid", "bm25", "hnsw", "citation"],
  retrieval: ["rag", "rerank", "hybrid", "bm25", "hnsw", "search"],
  vector: ["pgvector", "hnsw", "faiss", "embedding", "semantic"],
  embedding: ["vector", "semantic", "pgvector", "hnsw"],
  search: ["retrieval", "bm25", "hnsw", "rerank"],
  vision: ["ocr", "yolo", "detection", "image", "camera", "scanner"],
  cv: ["ocr", "yolo", "detection", "vision"],
  ocr: ["document", "idp", "scanner", "passport", "extraction"],
  document: ["ocr", "idp", "pdf", "extraction"],
  finetun: ["lora", "qlora", "distillation", "train"],
  tun: ["lora", "qlora", "distillation"],
  train: ["lora", "qlora", "distillation", "fine"],
  health: ["clinical", "medical", "hospital", "triage", "pubmed"],
  healthcare: ["clinical", "medical", "hospital", "triage", "pubmed"],
  medic: ["clinical", "medical", "hospital", "triage", "pubmed"],
  leader: ["led", "lead", "team", "five", "people"],
  leadership: ["led", "lead", "team", "five", "people"],
  manag: ["led", "lead", "team"],
  fintech: ["bank", "banking", "remittance", "finance"],
  bank: ["banking", "remittance", "finance"],
  finance: ["bank", "banking", "accounting", "capital"],
  latency: ["routing", "cach", "batch", "throughput", "prun", "vllm"],
  cost: ["token", "routing", "cach", "spend", "budget"],
  token: ["cost", "routing", "cach", "prun"],
  eval: ["evaluation", "benchmark", "verifier", "validation", "bertscore", "score", "test"],
  evaluat: ["evaluation", "benchmark", "verifier", "validation", "bertscore"],
  reliab: ["uptime", "validation", "verifier", "trace", "observability", "guardrail"],
  observ: ["opentelemetry", "langsmith", "trace", "log"],
  monitor: ["opentelemetry", "langsmith", "trace", "drift"],
  safety: ["guardrail", "approval", "review", "verifier", "consent"],
  guardrail: ["safety", "approval", "verifier", "validation"],
  human: ["approval", "review", "person", "hitl", "reviewer"],
  approv: ["review", "person", "hitl", "gate"],
  agent: ["agentic", "planner", "tool", "langgraph", "orchestrat"],
  agentic: ["agent", "planner", "tool", "langgraph"],
  local: ["vllm", "open", "self", "host"],
  selfhost: ["vllm", "local"],
  host: ["vllm", "local", "deploy"],
  serv: ["vllm", "inference", "deploy", "nim"],
  open: ["vllm", "local", "public", "source"],
  cloud: ["azure", "aws", "bedrock", "sagemaker", "foundry"],
  azure: ["foundry", "openai"],
  aws: ["bedrock", "sagemaker"],
  forecast: ["timesfm", "time", "series", "prediction", "predict"],
  predict: ["forecast", "prediction"],
  speech: ["whisper", "stt", "transcription", "voice", "audio"],
  voice: ["whisper", "speech", "audio"],
  recent: ["2026"],
  latest: ["2026"],
  newest: ["2026"],
  live: ["shipped", "deploy", "production", "sold"],
  ship: ["shipped", "live", "sold", "acquired", "production"],
  production: ["shipped", "live", "deploy", "uptime"],
  sold: ["acquired", "shipped"],
  graph: ["langgraph", "knowledge"],
  mcp: ["tool", "server"],
  erp: ["foodflow", "axis", "inventory"],
  startup: ["scouting", "investor"],
  investor: ["scouting", "portfolio", "fundraising"],
  memory: ["session", "context"],
  privacy: ["security", "consent", "row"],
  security: ["privacy", "auth", "row", "consent"],
};

export function stem(word: string): string {
  let w = word;
  if (w.length <= 3) return w;
  for (const suffix of ["ational", "ization", "ations", "ation", "ments", "ment", "ings", "ing", "ies", "ers", "edly", "ed", "es", "s", "ly"]) {
    if (w.length - suffix.length >= 3 && w.endsWith(suffix)) {
      w = suffix === "ies" ? `${w.slice(0, -3)}y` : w.slice(0, -suffix.length);
      break;
    }
  }
  return w;
}

export function terms(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[áàảãạăắằẳẵặâấầẩẫậ]/g, "a")
    .replace(/[éèẻẽẹêếềểễệ]/g, "e")
    .replace(/[óòỏõọôốồổỗộơớờởỡợ]/g, "o")
    .replace(/[úùủũụưứừửữự]/g, "u")
    .replace(/[íìỉĩị]/g, "i")
    .replace(/đ/g, "d")
    .split(/[^a-z0-9&%]+/)
    .filter((word) => word.length > 1 && !STOP.has(word))
    .map(stem);
}

/** Query terms plus synonym expansions. Expansions carry a lower weight. */
export function queryTerms(text: string): Map<string, number> {
  const weights = new Map<string, number>();
  for (const term of terms(text)) weights.set(term, 1);
  for (const term of [...weights.keys()]) {
    const extra = SYNONYMS[term] ?? Object.entries(SYNONYMS).find(([key]) => term.startsWith(key) && key.length >= 4)?.[1];
    for (const synonym of extra ?? []) {
      const stemmed = stem(synonym);
      if (!weights.has(stemmed)) weights.set(stemmed, 0.35);
    }
  }
  return weights;
}
