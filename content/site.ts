export type Lane = "full-time" | "consulting" | "research";

export type Role = {
  id: string;
  sectionId?: string;
  employer: string;
  title: string;
  place: string | null;
  start: string;
  end: string | null;
  lane: Lane;
  outcome: string;
  proof: string | null;
  overlap: string | null;
  /** Shown under "See more": what was built and owned, in plain statements. */
  detail: string[];
};

/** gate: a person approves here. check: an automated check that can stop the flow. */
/** `branch` is the off-path route: what happens when this step fails or declines. */
export type FlowStep = { label: string; note?: string; gate?: boolean; check?: boolean; branch?: string };

export type Metric = { value: string; label: string; scope: string };
export type Decision = { chose: string; over: string; because: string };

export type Case = {
  id: string;
  /** Set to true to keep a case study in the source but off the page. Remove the line to show it again. */
  hidden?: boolean;
  sectionId: string;
  headline: string;
  short: string;
  role: string;
  org: string;
  dates: string;
  place: string | null;
  stage: string;
  problem: string;
  metrics: Metric[];
  owned: string[];
  decisions: Decision[];
  evaluation: string[];
  limits: string;
  also?: string;
  stack: string[];
  flow: FlowStep[];
  image?: { src: string; alt: string };
  links: { label: string; href: string }[];
};

export type Project = {
  id: string;
  sectionId?: string;
  title: string;
  label: string;
  line: string;
  result?: string;
  image?: string;
  alt?: string;
  links: { label: string; href: string }[];
};

export const person = {
  name: "Liam Le",
  known: "Liam",
  title: "AI Software Engineer",
  positioning: "I build and own the AI stack. A technical advance counts only when the business can measure it.",
  intro:
    "I am an AI Software Engineer at Axion Solutions in Melbourne. I have four years in software and three in AI, on retrieval, document intelligence, and agent workflows.",
  email: "liamkl.work@gmail.com",
  phone: "0450 445 373",
  phoneHref: "tel:+61450445373",
  location: "Melbourne, Australia",
  cv: "/cv/dang-khoa-le-cv.pdf",
  languages: ["Vietnamese, native", "English, fluent", "Mandarin, intermediate"],
  links: {
    github: "https://github.com/Lelekhoa1812",
    huggingface: "https://huggingface.co/khoaliamle",
    linkedin: "https://www.linkedin.com/in/dang-khoa-le-96a6332a8",
  },
};

export const starterQuestions = [
  "How Liam design AI-native software for FoodFlow ERP?",
  "What is the architecture behind Harry the Hirer AI Assistant?",
  "What is MedSwin, which problem they solved and how it works?",
  "How did Liam lead the AI team at Mizco, and what was the outcome?",
];

export const cases: Case[] = [
  {
    id: "harry",
    sectionId: "role-harry-senior",
    headline: "Cut planners' lookup and drafting by about 40% with governed multi-agent RAG",
    short: "Governed multi-agent RAG for event operations",
    role: "Senior AI Engineer",
    org: "Harry the Hirer",
    dates: "Dec 2025 – Jul 2026",
    place: "Melbourne",
    stage: "Pilot",
    problem:
      "Event planners answered stock, logistics and planning questions by hand across inventory data and document-heavy files. An answer had to trace back to the stock record or the document before a planner acted on it.",
    metrics: [
      { value: "~40%", label: "less repetitive lookup and drafting", scope: "targeted pilot workflows" },
      { value: "99.9%", label: "operational uptime", scope: "OCR and validation suite" },
      { value: "5", label: "cooperating agents", scope: "planner, retriever, verifier, critic, tool executor" },
    ],
    owned: [
      "I led the AI work across event inventory, logistics, planning and documents.",
      "I architected the multi-agent orchestration layer and its hybrid retrieval.",
      "I built the OCR and document-extraction path on Pydantic contracts and constrained JSON.",
    ],
    decisions: [
      {
        chose: "A typed tool layer reads live stock and plans",
        over: "letting a model query the database",
        because: "Retrieve first, validate second, answer last. The service never writes its own SQL.",
      },
      {
        chose: "Dynamic multi-LLM routing, context pruning and KV-cache-aware prompts",
        over: "one large model on every step",
        because: "It cut latency and token spend while each answer kept its citations.",
      },
    ],
    evaluation: [
      "Verifier and critic agents check each answer against the retrieved evidence before a planner sees it.",
      "Validators and structured-output repair run on every extraction.",
      "LangSmith-style traces and evals, with OpenTelemetry-style observability, for audit-ready planning decisions.",
    ],
    limits: "The 40% figure covers targeted pilot workflows, not a company-wide rollout.",
    also: "Also at Harry the Hirer (Mar – May 2026): a ten-signal mate-selection ensemble for thoroughbred breeding. It combines matrix factorisation, GBM temporal ranking, VAE genetic fingerprints and Bayesian nicking, with temporal splits against leakage.",
    stack: ["Azure Foundry", "Azure OpenAI", "LangGraph", "FastAPI", "MCP", "Docker"],
    flow: [
      { label: "Planner", note: "query decomposition" },
      { label: "Retriever", note: "BM25 + HNSW · rerank" },
      { label: "Tool executor", note: "typed stock tools" },
      { label: "Verifier & critic", note: "evidence check", branch: "Failed output: structured repair, then automated replanning" },
      { label: "Event planner", gate: true },
      { label: "Cited answer" },
    ],
    links: [],
  },
  {
    id: "mizco",
    sectionId: "role-mizco",
    headline: "Cut manual review of industrial quote documents by about 50% with local LLMs and confidence gates",
    short: "Trust-first document AI on local models",
    role: "AI Team Lead",
    org: "Mizco",
    dates: "Nov 2025 – Jun 2026",
    place: "Perth",
    stage: "Targeted workflows",
    problem:
      "Staff turned noisy RFQ text and PDF, DOCX and XLSX attachments into governed industrial artefacts by hand. In compliance-sensitive work, an output that looks complete but is not is worse than no output.",
    metrics: [
      { value: "~50%", label: "less manual review and artefact preparation", scope: "targeted workflows" },
      { value: "3", label: "document formats in one IDP and ETL path", scope: "PDF, DOCX, XLSX" },
    ],
    owned: [
      "I led the AI team and the platform from RFQ text to finished artefact.",
      "I designed local inference on vLLM with agent routing and dynamic model selection.",
      "I built the operations cockpit: traces, confidence gates and validation suites.",
    ],
    decisions: [
      {
        chose: "Local vLLM serving with dynamic model selection",
        over: "one model for every task",
        because: "Latency, cost and reasoning depth differ by RFQ task.",
      },
      {
        chose: "Constrained JSON, ReAct tool calls and validation suites",
        over: "free-text extraction",
        because: "Output stays deterministic and consistent across PDF, DOCX and XLSX corpora.",
      },
      {
        chose: "Escalate low-confidence output to a reviewer",
        over: "auto-completing every field",
        because: "It stops false completeness and shows the reviewer where the uncertainty is.",
      },
    ],
    evaluation: [
      "Validation suites and confidence gates on every artefact.",
      "Traces and structured logs make each agent step reviewable by an executive.",
      "Self-correction, backfill and recovery loops run before anything escalates.",
    ],
    limits: "Measured in the targeted workflows. Uncertain output still goes to a person by design.",
    stack: ["vLLM", "FastAPI", "Next.js", "Constrained JSON", "ReAct", "OpenTelemetry"],
    flow: [
      { label: "RFQ intake", note: "PDF · DOCX · XLSX" },
      { label: "IDP & ETL", note: "standardise" },
      { label: "Local agents", note: "vLLM · constrained JSON" },
      { label: "Self-correction", note: "backfill · recovery" },
      { label: "Confidence gate", check: true, branch: "Low confidence goes to a reviewer, not into the artefact" },
      { label: "Reviewer", gate: true },
      { label: "Artefact", note: "spreadsheet · proposal · pricing" },
    ],
    links: [],
  },
  {
    id: "axion",
    sectionId: "role-axion",
    headline: "Building governed agent platforms where an assistant drafts and a person approves every write",
    short: "Governed workflow, analyst and forecasting platforms",
    role: "AI Software Engineer",
    org: "Axion Solutions",
    dates: "Jul 2026 – now",
    place: null,
    stage: "Staging and R&D",
    problem:
      "Axion automates startup scouting, investor scouting, portfolio reporting and operations for a multi-tenant food-distribution ERP. An assistant that can change business systems must never own them. Every mutation needs an owner, an approval and an audit trail.",
    metrics: [
      { value: "17.6%", label: "lower forecast error (WAPE) on head items", scope: "95% CI 8.5–27.4%, synthetic twin; the bar was 15%" },
      { value: "87.2%", label: "of freshness alerts judged useful", scope: "647 simulated mornings, 61.7% recall" },
      { value: "127", label: "MCP tools behind one authority model", scope: "KOLLAB catalogue, 16 groups" },
    ],
    owned: [
      "I own the AI vision, product strategy and operating model for Axis, the assistant product.",
      "I engineer the governed workflow engine and KOLLAB, a domain-learning business-analyst system.",
      "I run the TimesFM forecasting lab, where the pass bars are fixed before each run.",
    ],
    decisions: [
      {
        chose: "The assistant calls the engine only through typed, tokened interfaces",
        over: "sharing the engine's database",
        because: "The engine owns every mutation and its authorisation. A shared repository or hostname does not merge that boundary.",
      },
      {
        chose: "Behaviour lives in prompts, schemas and evaluation gates",
        over: "host-side keyword lists",
        because: "Typed contracts and policy can be tested. Keyword lists drift with every new question.",
      },
      {
        chose: "Fix the pass bar before each forecasting run",
        over: "reporting the best run",
        because: "A miss is reported as a miss. One alert type missed its precision bar by 3.8 points and stayed out.",
      },
    ],
    evaluation: [
      "An evaluation harness gates schema validity, evidence coverage, repair success and low-confidence rate.",
      "Forecasts are backtested against 8-week average, Croston-SBA, TSB and same-weekday baselines.",
      "More than 12,000 automated tests gate each KOLLAB build.",
    ],
    limits:
      "Forecast figures come from a seeded synthetic twin and five weeks of pseudonymised staging data, which is too little history to judge. Nothing in the lab has run on a live tenant yet.",
    stack: ["FastAPI", "Postgres", "Redis streams", "AWS Bedrock", "TimesFM 3", "MCP", "OpenTelemetry", "Terraform"],
    flow: [
      { label: "Assistant", note: "drafts the change" },
      { label: "Typed interface", note: "tokened DTOs" },
      { label: "Engine", note: "owns mutation · authority" },
      { label: "Durable jobs", note: "leases · dead letters" },
      { label: "Person approves", gate: true, branch: "No approval, no write: the engine owns every mutation" },
      { label: "Audit trail", note: "redacted traces" },
    ],
    links: [],
  },
  {
    id: "retrieval",
    sectionId: "project-common-ground",
    headline: "Raised enterprise search recall@5 from 0.81 to 0.88 and cut false answers from 69% to 50%",
    short: "Measured hybrid retrieval with abstention",
    role: "Document intelligence",
    org: "Enterprise prototype",
    dates: "Nov 2025 – Nov 2026",
    place: null,
    stage: "Prototype",
    problem:
      "Enterprise teams search mixed PDF, DOCX, PPTX and XLSX sets. They need an answer that says when the documents conflict or cannot answer, rather than a confident guess.",
    metrics: [
      { value: "0.81 → 0.88", label: "recall@5", scope: "MRR 0.71 → 0.75" },
      { value: "31% → 50%", label: "correct abstention", scope: "false answers 69% → 50%" },
      { value: "0.18 → 0.43", label: "conflict-detection F1", scope: "122-question benchmark" },
    ],
    owned: [
      "I designed the hybrid retrieval and the deterministic findings model.",
      "I built the 122-question benchmark and the CI gate that runs it.",
    ],
    decisions: [
      {
        chose: "No generative model in the answer path",
        over: "an LLM-written answer",
        because: "Findings stay deterministic (supported, evidence, conflict, insufficient), and search runs in milliseconds.",
      },
      {
        chose: "Keep the cross-encoder reranker off by default",
        over: "always reranking",
        because: "It costs 570 MB and about 0.8 s per query for its gain.",
      },
      {
        chose: "Give users a strictness setting: lenient, balanced or strict",
        over: "tuning one hidden threshold",
        because: "The trade-off between abstaining and answering wrongly stayed flat across rule changes.",
      },
    ],
    evaluation: [
      "122 questions (96 answerable, 26 unanswerable) built from located ground truth.",
      "Recall@5, MRR, abstention, false-answer rate and conflict F1, before and after each change.",
      "The benchmark runs as a CI gate in about eight minutes.",
    ],
    limits: "The corpus is small and partly synthetic, so the gains are directional. Abstention is still only 50%.",
    stack: ["SQLite FTS5", "bge embeddings", "Rank fusion", "OCR", "Python"],
    flow: [
      { label: "Ingest", note: "PDF · DOCX · PPTX · XLSX · OCR" },
      { label: "BM25 & embeddings" },
      { label: "Rank fusion", note: "RRF" },
      { label: "Findings", note: "supported · conflict · insufficient", branch: "Insufficient evidence: abstain instead of guessing" },
      { label: "Strictness", note: "lenient · balanced · strict", check: true },
    ],
    links: [],
  },
  {
    id: "medswin",
    sectionId: "project-medswin",
    headline: "Led a five-person clinical AI lab from fine-tuning to public model releases",
    short: "Clinical multi-agent research and releases",
    role: "Researcher",
    org: "Swinburne University of Technology",
    dates: "Aug 2025 – Jul 2026",
    place: "Melbourne",
    stage: "Research, public release",
    problem:
      "Clinical questions need a specialist reasoning path, an answer that cites its source, and a score on public medical exams.",
    metrics: [
      { value: "86%", label: "BERTScore", scope: "MedMCQA, PubMedQA and MedQuAD" },
      { value: "500k+", label: "curated cases for fine-tuning", scope: "LoRA, QLoRA and distillation" },
      { value: "8M", label: "documents behind the biomedical reranker", scope: "feeds the orchestrator" },
    ],
    owned: [
      "I led the lab of five people.",
      "I built agentic RAG over EMR/EHR records and PubMed, with safety guardrails.",
      "I trained the biomedical reranker that feeds the reasoning orchestrator.",
    ],
    decisions: [],
    evaluation: [
      "Scored on three public benchmarks: MedMCQA, PubMedQA and MedQuAD.",
      "The models, datasets and Spaces are public on Hugging Face so others can reproduce the results.",
    ],
    limits:
      "BERTScore compares an answer with reference text. It does not measure clinical correctness. The resume reports selected releases among Australia's most downloaded AI models in Nov–Dec 2025.",
    also: "I also founded MedVietAI, a non-profit Vietnamese medical language model that extends the MedSwin architecture. Vietnam's National Data Association sponsors it.",
    stack: ["LoRA & QLoRA", "Distillation", "Agentic RAG", "PubMed", "EMR/EHR", "Hugging Face"],
    flow: [
      { label: "Orchestrator" },
      { label: "Specialists", note: "diagnostics · pharmacology · triage" },
      { label: "Retrieval", note: "EMR/EHR · PubMed · 8M reranker" },
      { label: "Citation & safety", note: "guardrails", check: true },
      { label: "Evaluation", note: "MedMCQA · PubMedQA · MedQuAD" },
      { label: "Release", note: "models · datasets · Spaces" },
    ],
    image: { src: "medswin.png", alt: "A bright laboratory" },
    links: [
      { label: "MedSwin on Hugging Face", href: "https://huggingface.co/MedSwin" },
      { label: "MedVietAI", href: "https://huggingface.co/MedVietAI" },
    ],
  },
  {
    id: "assistant",
    sectionId: "project-portfolio-agent",
    headline: "Took this page's assistant from 50% to 100% key-fact recall on a golden question set",
    short: "The record assistant on this page",
    role: "Sole engineer",
    org: "This site",
    dates: "Dec 2026",
    place: null,
    stage: "Live",
    problem:
      "A portfolio chatbot that invents a title or a metric is worse than none. This one may answer only from the record, and it must show where each claim came from.",
    metrics: [
      { value: "50% → 100%", label: "key-fact recall", scope: "first run on 28 questions; latest production run on 36, after I widened three stale keywords" },
      { value: "11 → 0", label: "empty answers", scope: "same set" },
      { value: "8 of 10", label: "wrong answers caught by the judge", scope: "43 answers I labelled, 10 known wrong; the earlier 1–5 judge caught 6" },
    ],
    owned: ["I designed, built and evaluated the whole pipeline, and I run it on NVIDIA NIM with a rotating key pool."],
    decisions: [
      {
        chose: "Retrieve once, then write one cited answer",
        over: "a forced five-step tool loop",
        because: "The loop often ended on a step with no tools and returned nothing: 11 empty answers out of 28.",
      },
      {
        chose: "A golden set with an LLM judge",
        over: "patching a regular expression for each failing question",
        because: "Some 3,300 lines of per-question rules had stopped generalising.",
      },
      {
        chose: "A pass/fail judge tuned on verdicts I wrote",
        over: "1–5 scores from an uncalibrated judge",
        because: "The 1–5 judge passed 4 of the 10 answers I knew were wrong. On the first half of the set, only 2 of 5 were caught.",
      },
      {
        chose: "Drop any sentence whose number is not in the evidence",
        over: "trusting the model's figures",
        because: "An invented metric costs more than a shorter answer.",
      },
    ],
    evaluation: [
      "36 questions across identity, roles, paraphrased skills, synthesis and guardrails, scored on key facts.",
      "Three separate 20-question held-out sets, written after the golden set and never tuned against, scored 90%, 95% and 100% key-fact recall on their first runs, with 60 of 60 answers judged accurate. The third includes follow-ups that need the previous turn. The first set's misses were thin answers that left out a mechanism or a buyer's name.",
      "A pass/fail LLM judge grades accuracy and usefulness against the same evidence. I labelled 43 answers myself, 10 of them wrong on purpose, tuned the judge on 26 and tested it once on the other 17.",
      "Every run logs the plan, the retrieval channels and the stage timings. The median answer takes 4.3 s.",
    ],
    limits: "The calibration set is small: 43 answers and 10 wrong ones, so the catch rate is rough. The judge still missed a swapped employer and an over-broad \"only\" claim, and it sometimes fails a correct refusal. 36 questions that I maintain make a regression set, not an independent benchmark, and a 100% recall means the set is easy to pass, not that the assistant is flawless.",
    stack: ["BM25", "nemotron-embed", "Reciprocal rank fusion", "NVIDIA NIM", "Next.js", "MongoDB"],
    flow: [
      { label: "Plan", note: "rewrite · 3 queries" },
      { label: "Hybrid retrieval", note: "BM25 + vectors · RRF" },
      { label: "One cited answer", note: "fallback model", branch: "First token late: falls back to a second model" },
      { label: "Number check", note: "evidence only", check: true, branch: "A number not in the evidence: that sentence is dropped" },
      { label: "Sources", note: "cards · leader lines" },
    ],
    links: [
      { label: "Ask it", href: "#ask-record" },
      { label: "Eval harness", href: "https://github.com/Lelekhoa1812/My-Profile/tree/main/scripts/eval" },
    ],
  },
];

export const visibleCases: Case[] = cases.filter((item) => !item.hidden);

const COUNT_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
export const casesIntro = `${COUNT_WORDS[visibleCases.length] ?? visibleCases.length} systems, each with what I owned, the decisions behind it, how it was measured, and what the numbers do not show.`;

export const lanes: { id: Lane; label: string }[] = [
  { id: "full-time", label: "Full-time" },
  { id: "consulting", label: "Consulting and contract" },
  { id: "research", label: "Research and study" },
];

export const roles: Role[] = [
  {
    id: "axion", sectionId: "role-axion", employer: "Axion Solutions", title: "AI Software Engineer", place: null, start: "2026-07", end: null, lane: "full-time",
    outcome: "Owns the AI vision, product strategy and operating model for Axis, and designs the AI-native architecture for FoodFlow, a multi-tenant food-distribution ERP.",
    proof: null,
    overlap: null,
    detail: [
      "Axis: a component-based LangChain and LangGraph workflow engine. Modular actions, connectors, scoring, review gates and outreach nodes assemble into version-controlled pipelines, and portfolio artefacts are immutable.",
      "Axis scouts and scores startups for VCs, investors and incubators, runs evidence-backed risk analysis and automates engagement. The loop reverses for startups looking for the right investors, using Apollo, Seamless, Tavily, web crawling and ETL.",
      "FoodFlow AI-native: the target design has people and agents share one set of governed actions. Each action carries typed inputs, preconditions, evidence and undo, and a policy layer sets agent identity, autonomy per action, value limits and approvals.",
      "The same design adds an append-only event record behind audit and replay, lessons with a scope, owner, approval and undo, evaluation sets drawn from real work, and a separate database per business. Each capability is claimed only once it is built.",
      "Governance for both: LangSmith and OpenTelemetry traces, human approval gates, audit trails and reusable connector controls. Also runs an R&D forecasting lab on TimesFM 3 against a synthetic twin; nothing has run on a live tenant.",
    ],
  },
  {
    id: "teqar", sectionId: "role-teqar", employer: "Teqar", title: "AI Development Consultant", place: "Perth", start: "2025-05", end: null, lane: "consulting",
    outcome: "Audits each B2B client's operating model, maps the workflows, then turns the gap analysis into a roadmap for building AI where it pays.",
    proof: null,
    overlap: null,
    detail: [
      "Covers ETL and IDP, cognitive CRM, chatbots, virtual call centres and forecasting.",
      "Scopes predictive analytics, computer-vision quality assurance, automation architectures and data-pipeline modernisation.",
      "Ties each initiative to an operational metric so the productivity case can be checked.",
    ],
  },
  {
    id: "harry-senior", sectionId: "role-harry-senior", employer: "Harry the Hirer", title: "Senior AI Engineer", place: "Melbourne", start: "2025-12", end: "2026-07", lane: "full-time",
    outcome: "Led AI transformation at Australia's largest event enterprise. A multi-agent RAG layer gave event planners cited answers on inventory, logistics and documents.",
    proof: "Lookup and drafting in the pilot fell about 40%.",
    overlap: null,
    detail: [
      "Multi-agent RAG on Azure AI Foundry, Azure OpenAI, LangGraph and FastAPI: Planner, Retriever, Verifier, Critic and Tool-Executor agents over graph-state workflows, tool routing, citation-grounded generation and human approvals.",
      "Retrieval and validation: agentic chunking, query decomposition, multi-query expansion, BM25 plus HNSW hybrid search, metadata filtering, cross-encoder reranking, provenance scoring and hallucination regression tests.",
      "Cost and latency: dynamic multi-LLM routing, context pruning, sliding-window memory, async batching, structured-output repair and automated replanning.",
      "Document and ERP path: GPU-backed OCR and IDP with VLM-assisted extraction, Pydantic contracts, constrained JSON, MCP-to-ERP adapters, MSAL authentication and Dockerised services, with 99.9% operational uptime on the validation suite.",
    ],
  },
  {
    id: "swinburne-research", sectionId: "role-swinburne-research", employer: "Swinburne University", title: "Researcher", place: "Melbourne", start: "2025-08", end: "2026-07", lane: "research",
    outcome: "Led a five-person clinical AI lab building specialist medical agents and a reasoning orchestrator.",
    proof: "The answers reached 86% BERTScore on MedMCQA, PubMedQA, and MedQuAD.",
    overlap: null,
    detail: [
      "Fine-tuned LLMs on 500K+ curated and synthetic cases using distillation, LoRA, QLoRA and augmentation.",
      "Built agentic RAG over EMR/EHR and PubMed with safety guardrails.",
      "Trained an 8M-document biomedical reranker and integrated it into the orchestrator.",
      "Released open datasets and models through MedSwin on Hugging Face.",
    ],
  },
  {
    id: "mizco", sectionId: "role-mizco", employer: "Mizco", title: "AI Team Lead", place: "Perth", start: "2025-11", end: "2026-06", lane: "consulting",
    outcome: "Led architecture and production delivery of a Trust-First AI platform that turns RFQ documents into industrial artefacts a reviewer can check.",
    proof: "Manual review and document preparation fell about 50% in the targeted work.",
    overlap: null,
    detail: [
      "Local LLM inference on vLLM with agent routing, dynamic model selection, constrained JSON, ReAct and tool calling, batching, caching and FastAPI orchestration, balancing latency, cost and reasoning depth.",
      "A Next.js operations cockpit with OpenTelemetry-style traces, structured logs, confidence gates, validation suites and concurrency-aware tool execution, so agent behaviour is observable and reviewable.",
      "IDP and ETL standardisation across PDF, DOCX and XLSX, long-context RAG memory, self-correction, backfill and recovery loops, and human escalation so the system never reports false completeness.",
    ],
  },
  {
    id: "harry-pedigree", sectionId: "role-harry-pedigree", employer: "Harry the Hirer", title: "ML and Data Science", place: "Melbourne", start: "2026-03", end: "2026-05", lane: "consulting",
    outcome: "Rebuilt a legacy thoroughbred pedigree platform, the Black Caviar line, as an AI-first mate-selection engine that balances genetic merit, compatibility and inbreeding risk.",
    proof: "The model uses ten signals from the pedigree.",
    overlap: null,
    detail: [
      "A 10-signal hybrid ensemble for bipartite ranking: matrix factorisation, GBM temporal ranking, VAE genetic fingerprints, Bayesian nicking, a modernised Dosage Theory and a Shared Ancestor Compatibility Kernel.",
      "GAT-inspired 64-dimension pedigree embeddings with BFS graph expansion.",
      "Strict temporal splits to prevent leakage, and LLM-written explanations so each breeding recommendation can be read and challenged.",
    ],
  },
  {
    id: "aitc", sectionId: "role-aitc", employer: "AITC", title: "Senior AI Engineer", place: "Remote", start: "2025-06", end: "2025-11", lane: "full-time",
    outcome: "Architected and led an industrial AI assistant that turns unstructured partner PDFs into operational guidance staff can use.",
    proof: null,
    overlap: null,
    detail: [
      "Combined LLMs, NLP and OCR/IDP into document-intelligence and knowledge workflows.",
      "Owned ingestion, preprocessing, deployment and optimisation.",
      "Mentored data engineers while scaling the assistant for strategic technology partners.",
    ],
  },
  {
    id: "hai-au", sectionId: "role-hai-au", employer: "Hai Au Academy", title: "AI Software Engineer", place: "Binh Duong", start: "2025-08", end: "2025-10", lane: "consulting",
    outcome: "Delivered a bilingual student-management platform for multi-campus school operations.",
    proof: "Admin effort fell about 35%.",
    overlap: null,
    detail: [
      "Covers enrolment, class scheduling, placement testing, attendance, reporting dashboards and role-based access, built as API-driven modules.",
      "MCP-enabled chatbot workflows with Vietnamese and English NLP helpers and translation support.",
      "Human approvals keep staff in control of what the chatbot does while routine administration is automated.",
    ],
  },
  {
    id: "pythera", sectionId: "role-pythera", employer: "Pythera", title: "AI LLM Engineer", place: "Remote", start: "2025-01", end: "2025-09", lane: "full-time",
    outcome: "Contributed to Clara, a Vietnamese medical language and vision assistant adopted by 175 Hospital in Ho Chi Minh City.",
    proof: "It passed 95% recall and 92% precision on labelled sets.",
    overlap: null,
    detail: [
      "Trained on 400K+ doctor-annotated cases and 210K+ X-ray and MRI samples, with clinical dialogue, imaging context and distilled, synthetic supervision.",
      "Led the EMR-integrated agentic RAG, medication-safety grounding and retrieval validation.",
      "Benchmark pipelines reached over 95% recall and over 92% precision on labelled medical datasets.",
    ],
  },
  {
    id: "poptech", sectionId: "role-poptech", employer: "PopTech", title: "ML Engineer", place: "Melbourne", start: "2025-05", end: "2025-07", lane: "consulting",
    outcome: "Led a four-person team on an IoT electricity forecasting and control platform built on noisy site sensors.",
    proof: null,
    overlap: null,
    detail: [
      "Sensor-quality pipelines with KNN and linear-regression imputation, anomaly detection, drift monitoring and feature engineering.",
      "TFT, XGBoost and DQN models with LLM advisory interfaces and speech input and output, behind predictive billing and energy recommendations.",
      "Control-loop decision support for IoT devices.",
    ],
  },
  {
    id: "nam-a-ai", sectionId: "role-nam-a-ai", employer: "Nam A Bank", title: "AI & Data Engineer", place: "Ho Chi Minh City", start: "2024-12", end: "2025-05", lane: "consulting",
    outcome: "Built OCR, computer-vision and LLM workflows for faster foreign-customer onboarding, including passport reading.",
    proof: null,
    overlap: null,
    detail: [
      "Passport OCR trained on a synthetic dataset I generated, plus document-intelligence pipelines for passports and remittance papers.",
      "Preprocessing, validation and model-evaluation workflows using OpenCV, Python analytics, structured extraction and API integration.",
      "Business research on remittance expansion and market signals, turned into digital-banking insights.",
    ],
  },
  {
    id: "inet", sectionId: "role-inet", employer: "iNet Solution", title: "Software & Data Scientist", place: "Ho Chi Minh City", start: "2024-04", end: "2025-03", lane: "full-time",
    outcome: "Led an LLM-powered analytics pipeline that reads news text and returns a sentiment score, a fact check and a short summary.",
    proof: null,
    overlap: null,
    detail: [
      "Built on Obsei and Transformers on a cloud architecture.",
      "Generated business insight from large collections of documents and articles.",
    ],
  },
  {
    id: "vietdan-ml", sectionId: "role-vietdan-ml", employer: "VietDan JSC", title: "ML Engineer", place: "Remote", start: "2024-12", end: "2025-02", lane: "consulting",
    outcome: "Built and productionised a real-time water-meter OCR system so staff key in fewer readings.",
    proof: "Manual meter processing fell about 35%.",
    overlap: null,
    detail: [
      "Next.js, Node.js and Flask services with YOLOv5x and OCR, trained on 10,000+ annotated samples.",
      "Tuned deployment across Jetson Nano and AWS EC2.",
    ],
  },
  {
    id: "nam-a-software", sectionId: "role-nam-a-software", employer: "Nam A Bank", title: "Software Engineer", place: "Remote", start: "2023-04", end: "2024-06", lane: "full-time",
    outcome: "Built banking software components: Vert.x backend services and Java Android modules for the mobile banking app.",
    proof: null,
    overlap: null,
    detail: [
      "Secure API integration, mobile service access and customer onboarding flows.",
      "RESTful service design, asynchronous request handling and authentication-aware data flows.",
      "Mobile UI improvements, web-service performance tuning and cross-team debugging in a high-compliance setting.",
    ],
  },
  {
    id: "vietdan-cloud", sectionId: "role-vietdan-cloud", employer: "VietDan JSC", title: "Cloud Software Engineer", place: "Remote", start: "2022-06", end: "2023-03", lane: "full-time",
    outcome: "Built AWS-hosted cloud services for IoT and ML applications used by production clients.",
    proof: null,
    overlap: null,
    detail: [
      "API gateways, load-balanced backend services and telemetry ingestion.",
      "MLOps integration points and drift-monitoring hooks.",
      "Deployment automation.",
    ],
  },
  {
    id: "alta", sectionId: "role-alta", employer: "Alta Media", title: "DevOps Cloud Engineer", place: "Remote", start: "2022-05", end: "2023-01", lane: "consulting",
    outcome: "Ran AWS and Azure deployment engineering: Dockerised services, Kubernetes workloads and CI/CD for cloud-hosted products.",
    proof: null,
    overlap: null,
    detail: [
      "CI/CD automation and release workflows.",
      "Environment hardening and monitoring.",
      "Made releases more reliable and repeatable.",
    ],
  },
  {
    id: "tien-thanh", sectionId: "role-tien-thanh", employer: "Tien Thanh Co", title: "IoT and Software Engineer", place: "Ho Chi Minh City", start: "2020-01", end: "2020-08", lane: "full-time",
    outcome: "Containerised IoT APIs and device-data workloads on AWS and Azure for production operations.",
    proof: null,
    overlap: null,
    detail: [
      "Docker and Kubernetes packaging of APIs and device data.",
      "Deployment automation and monitoring for scalable service delivery.",
    ],
  },
  {
    id: "degree", sectionId: "education-swinburne", employer: "Swinburne University", title: "Bachelor of Software Engineering", place: "Melbourne", start: "2022-02", end: "2025-11", lane: "research",
    outcome: "Finished the degree while working in industry roles.",
    proof: null,
    overlap: null,
    detail: [
      "Capstone: an OBD-II fleet predictive-maintenance platform, led as a four-person team and later acquired by SkyLedge Kenya.",
      "Ericsson 5G digital twin, a project funded by Ericsson Vietnam and Swinburne.",
    ],
  },
];

export const projects: Project[] = [
  { id: "clara", sectionId: "role-pythera", title: "Clara", label: "Pythera · adopted by 175 Hospital", line: "Vietnamese medical language and vision model, adopted by 175 Hospital in Ho Chi Minh City. I contributed to the model work.", result: "95% recall and 92% precision on labelled sets", image: "clara.jpeg", alt: "A hand radiograph", links: [] },
  { id: "medswin", sectionId: "project-medswin", title: "MedSwin", label: "Research · lab lead", line: "Multi-agent clinical AI platform from a five-person Swinburne lab: specialist agents for diagnostics, pharmacology and triage under a reasoning orchestrator, with agentic RAG over EMR/EHR and PubMed and an 8M-document biomedical reranker. Models and datasets are released openly on Hugging Face.", result: "86% BERTScore on MedMCQA, PubMedQA and MedQuAD", image: "medswin.png", alt: "A bright laboratory", links: [{ label: "Hugging Face", href: "https://huggingface.co/MedSwin" }] },
  { id: "cva", sectionId: "project-cva", title: "CVA", label: "Live product", line: "Career agent: a planner scores role fit and drafts the CV and cover letter, a reviewer agent critiques the draft, and the person approves. Every generated claim is checked against the user's own profile.", image: "cva.png", alt: "A desk and a notebook", links: [{ label: "Live", href: "https://cva-mauve.vercel.app" }, { label: "GitHub", href: "https://github.com/Lelekhoa1812/CVA" }] },
  { id: "quotient", sectionId: "project-quotient", title: "Quotient", label: "Pre-release · provenance", line: "Turns a recorded meeting into a brief where every statement links to the moment it was said. Each statement must pass two entailment votes and a verbatim-quote check, or it is held for review.", result: "Publishes its own quality ledger, including what is still unconfirmed", image: "notes.jpg", alt: "A meeting and an open notebook", links: [{ label: "GitHub", href: "https://github.com/Lelekhoa1812/Quotient" }] },
  { id: "prophet", sectionId: "project-prophet", title: "Prophet", label: "Research prototype · durable agent", line: "Answers spreadsheet questions in plain language with checked numbers and TimesFM forecasts. A durable goal loop logs each model decision, so an interrupted run resumes without repeating finished tool calls.", result: "Every forecast is backtested against naive baselines", image: "clock.jpg", alt: "An hourglass", links: [{ label: "GitHub", href: "https://github.com/Lelekhoa1812/prophet" }] },
  { id: "posthumous", sectionId: "project-posthumous", title: "Posthumous", label: "Live · safety-first", line: "A private memorial whose voice may say only what approved, cited records support. Postgres row-level security sits behind default-deny access rules. Voice cloning needs recorded consent, and every playback carries an AI label.", image: "posthumous.jpg", alt: "A candle burning in the dark", links: [{ label: "Live", href: "https://posthumous-seven.vercel.app" }, { label: "GitHub", href: "https://github.com/Lelekhoa1812/Posthumous" }] },
  { id: "writing", sectionId: "project-writing", title: "WritingJourney", label: "Sold to Hai Au Group", line: "IELTS, PTE and TOEIC writing coach. Marks band scores with criterion evidence over a NIM key pool with per-key pacing and model fallback.", image: "ielts.png", alt: "A notebook and a pen", links: [{ label: "Live", href: "https://ielts-writing-boost.vercel.app" }, { label: "GitHub", href: "https://github.com/Lelekhoa1812/Writing-Journey" }] },
  { id: "golf", sectionId: "project-golf", title: "Golf scorecard scanner", label: "Sold to VHandicap", line: "Reads handwritten Vietnamese golf scorecards into structured scores.", result: "~15% processing efficiency", image: "golf.png", alt: "A golfer on a fairway", links: [{ label: "GitHub", href: "https://github.com/Lelekhoa1812/Golf-Scorecard-Scanner" }] },
  { id: "passport", sectionId: "project-passport", title: "Passport OCR", label: "Nam A Bank", line: "Reads Vietnamese passports for onboarding and remittance, trained on a synthetic passport set I generated and published.", result: "1,373 downloads of the synthetic passport dataset", image: "passport.jpg", alt: "A desktop globe", links: [{ label: "GitHub", href: "https://github.com/Lelekhoa1812/Vietnamese-Passport-OCR-Project-with-VietOCR" }, { label: "Dataset", href: "https://huggingface.co/datasets/khoaliamle/Synthetic-Passport-Dataset" }] },
  { id: "codoptic", sectionId: "project-codoptic", title: "Codoptic", label: "Open source · coding agent", line: "Coding agent with Ask, Plan and Code modes. It has a clarification gate and a diff gate before changes land, and an offline import graph steers context selection. Patches are validated against the project's own tests.", image: "codoptic.jpeg", alt: "Server racks in a dark hall", links: [{ label: "GitHub", href: "https://github.com/Codoptic/Codoptic" }] },
  { id: "router", sectionId: "project-router", title: "free-router", label: "Open source · LLM gateway", line: "OpenAI-compatible gateway over eight providers. It has alias routing (fast, code, quality, vision, auto), encrypted Responses-API state and a Redis quota ledger. The model catalogue is backed by dated probe evidence.", image: "router.jpg", alt: "A circuit board", links: [{ label: "Live", href: "https://free-router-olive.vercel.app" }, { label: "GitHub", href: "https://github.com/Lelekhoa1812/free-router" }] },
  { id: "meter", sectionId: "project-meter", title: "Water-meter scanner", label: "VietDan", line: "Reads meter photos so staff enter fewer readings by hand.", result: "Manual meter processing fell about 35%", image: "meter.jpg", alt: "Industrial pipes and a pump", links: [{ label: "GitHub", href: "https://github.com/Lelekhoa1812/Water-Meter-Scanner" }] },
  { id: "triage", sectionId: "project-triage", title: "Triage Response", label: "Clinical AI", line: "Voice and vision emergency triage over MIMIC-IV, with a drone medication-delivery path.", image: "triage.jpeg", alt: "An operating room", links: [{ label: "GitHub", href: "https://github.com/Lelekhoa1812/Triage-LLM-Based" }, { label: "Space", href: "https://huggingface.co/spaces/khoaliamle/Triage_LLM" }] },
  { id: "skyledge", sectionId: "project-skyledge", title: "SkyLedge fleet maintenance", label: "Acquired by SkyLedge Kenya", line: "OBD-II capstone for fleet maintenance, with driver-behaviour and fuel-efficiency models. In use at the buyer.", result: "About 15% lower servicing cost", image: "skyledge.jpg", alt: "An engine bay", links: [{ label: "GitHub", href: "https://github.com/Lelekhoa1812/Capstone-Project" }] },
  { id: "roster", sectionId: "project-roster", title: "Roster management", label: "Sold to MJ Industrial Australia", line: "Android roster and payroll app, in use at the buyer.", image: "roster.jpg", alt: "A person writing in a notebook", links: [{ label: "GitHub", href: "https://github.com/Lelekhoa1812/RosterManagement" }] },
  { id: "salle", sectionId: "project-salle", title: "Sall-e", label: "Robotics · led software team of five", line: "Ocean-cleanup robot with YOLO detection of marine debris.", result: "1,434 downloads of the garbage-classification dataset", image: "salle.png", alt: "The ocean from above", links: [{ label: "GitHub", href: "https://github.com/Lelekhoa1812/Sall-e" }, { label: "Dataset", href: "https://huggingface.co/datasets/khoaliamle/Garbage_Classification_YOLO" }, { label: "Space", href: "https://huggingface.co/spaces/khoaliamle/Sall-eGarbageDetection" }] },
  { id: "ericsson", sectionId: "project-ericsson", title: "Ericsson 5G digital twin", label: "Ericsson Vietnam and Swinburne", line: "Predictive maintenance for 5G towers from tower telemetry.", image: "5g.jpg", alt: "A network patch panel", links: [] },
  { id: "stt", sectionId: "project-stt", title: "stt-studio", label: "Open source", line: "Local speech-to-text studio on faster-whisper and MLX, with a job queue, diarisation and an offline WER evaluator.", image: "mic.jpg", alt: "A studio microphone", links: [{ label: "GitHub", href: "https://github.com/Lelekhoa1812/stt-studio" }] },
  { id: "survee", sectionId: "project-survee", title: "Survee", label: "Open source", line: "Agent-authored surveys in a sandboxed frame, an MCP endpoint, and a seeded agent tool-trace safety evaluation.", image: "survey.jpg", alt: "People marking up a plan", links: [{ label: "Live", href: "https://kqa-bay.vercel.app" }, { label: "GitHub", href: "https://github.com/Lelekhoa1812/survee" }] },
  { id: "sp500", sectionId: "project-sp500", title: "S&P 500 forecast", label: "Forecasting", line: "Forecasts the index from prices, news and filings.", image: "market.jpg", alt: "A candlestick chart", links: [{ label: "GitHub", href: "https://github.com/Lelekhoa1812/S-P500_Prediction_Model" }] },
  { id: "acnt", sectionId: "project-acnt", title: "Acnt-MCP", label: "Open source", line: "MCP server for exchange rates and Open Collective accounting, over stdio and Streamable HTTP.", image: "ledger.jpg", alt: "Tax papers and a calculator", links: [{ label: "GitHub", href: "https://github.com/Lelekhoa1812/Acnt-MCP" }] },
];

export const research = {
  degree: { title: "Bachelor of Software Engineering", org: "Swinburne University of Technology", dates: "2022 – 2025" },
  lab: "Researcher at Swinburne from August 2025 to July 2026, leading a five-person clinical AI lab. MedSwin is the lab's public release of models, datasets, and Spaces.",
  orgs: [
    { name: "MedSwin", role: "Lab lead and release author", href: "https://huggingface.co/MedSwin" },
    { name: "MedVietAI", role: "Founder. Non-profit Vietnamese medical language model, sponsored by Vietnam's National Data Association.", href: "https://huggingface.co/MedVietAI" },
  ],
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Agents and LLMOps", items: ["LangGraph", "LangChain", "LangSmith", "LlamaIndex", "MCP", "Tool calling", "Human approval", "Evals"] },
  { group: "Retrieval and document AI", items: ["RAG", "BM25", "HNSW", "pgvector", "Reranking", "OCR/IDP", "VLMs", "Constrained JSON", "YOLO"] },
  { group: "Cloud and serving", items: ["Azure Foundry", "Azure OpenAI", "AWS Bedrock", "SageMaker", "Salesforce Agentforce", "Nvidia NIM", "Docker", "Kubernetes", "Kafka", "MLflow"] },
  { group: "Software and applied ML", items: ["Python", "TypeScript", "Java", "FastAPI", "Next.js", "React", "LoRA/QLoRA", "XGBoost"] },
];
