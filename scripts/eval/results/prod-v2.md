# Agent eval: prod-v2

Target https://my-profile-phi-plum.vercel.app · 8 questions · 2026-12-03T04:13:47.210Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 100.0% |
| Full recall (all groups) | 8/8 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge helpful (1–5) | 4.88 |
| Judge grounded (1–5) | 4.75 |
| Latency p50 / p95 | 6.9s / 14.6s |

| id | kind | recall | helpful | grounded | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| who | identity | 100% | 5 | 5 | 9.1 | Liam Le (Dang Khoa Le) is an AI Software Engineer based in Melbourne, Australia, with a Bachelor of Software Engineering from Swinburne University of Technology (2022–2025) and four years of software engineering experience including three years delivering AI a |
| vector-db | semantic | 100% | 5 | 5 | 8.0 | Yes. At Harry the Hirer he built a hybrid retrieval layer that combines BM25 with HNSW vector search, metadata filters and cross-encoder reranking. His enterprise document search prototype fuses SQLite FTS5 (BM25) with local bge-small embeddings using reciproc |
| cva | project | 100% | 5 | 5 | 9.6 | CVA is a multi-agent career application assistant that captures a user's profile, plans an application strategy, drafts tailored CVs and cover letters, and preserves checkpoint memory for role-specific personalisation. A planner agent scores role fit and produ |
| hire-senior | synthesis | 100% | 5 | 3 | 14.6 | Liam has delivered production AI systems across four recent roles, each with measurable outcomes in governed, human-in-the-loop environments. At Harry the Hirer he architected a multi-agent RAG layer (Planner, Retriever, Verifier, Critic, Tool-Executor) on Azu |
| kollab | project | 100% | 5 | 5 | 6.8 | KOLLAB is a domain-learning senior business analyst system that Liam engineers at Axion Solutions to connect a business with the software teams, products and vendors that serve it by building shared understanding from people's material and decisions. Postgres  |
| retrieval-bench | semantic | 100% | 5 | 5 | 6.9 | Liam measures retrieval quality with benchmark suites that track recall, MRR, correct abstention, false-answer rate and conflict F1 against located ground truth. In his enterprise document search prototype a 122-question benchmark (96 answerable, 26 unanswerab |
| posthumous | project | 100% | 4 | 5 | 5.2 | Posthumous is a private, evidence-grounded digital memorial that speaks only what approved, cited records support and stays silent when the record is silent. It runs on Neon Postgres with row-level security and actor-scoped transactions, a default-deny attribu |
| forecast-lab | project | 100% | 5 | 5 | 6.4 | Liam owns the AI vision, product strategy and operating model for Axis, a capital-markets automation platform at Axion Solutions, where he tests TimesFM 3 forecasts and four alerting agents (shortfall, freshness, customer and margin) for a food distributor's s |