# Agent eval: ab1600-heldout

Target http://localhost:3130 · 20 questions · 2026-12-03T10:05:27.790Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 100.0% |
| Full recall (all groups) | 20/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 20/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 3.2s / 5.6s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| h-cloud | semantic | 100% | pass | pass | 4.8 | Liam has deployed on AWS and Azure across multiple roles and projects. At Alta Media he worked as a DevOps Cloud Engineer using AWS, Azure, Docker, Kubernetes and CI/CD. At Tien Thanh Co he engineered cloud-ready IoT and software services across AWS and Azure  |
| h-partners | role | 100% | pass | pass | 2.8 | Yes. At AITC from June 2025 to November 2025, Liam worked as Senior AI Engineer on an industrial AI assistant combining LLMs, NLP and OCR/IDP to transform unstructured PDFs into operational guidance, and he scaled production AI capabilities for strategic partn |
| h-lab-size | role | 100% | pass | pass | 4.5 | Liam led a clinical AI lab of five people at Swinburne University of Technology from August 2025 to July 2026. The same five-person lab built the MedSwin multi-agent clinical AI system, including specialist medical agents, a reasoning orchestrator, and an 8-mi |
| h-databases | semantic | 100% | pass | pass | 3.2 | Liam has used SQL, pgvector, and MongoDB. SQL appears in his skills list. pgvector is named as a tool in his skills list and as the vector store behind the 8-million-document biomedical reranker in his Swinburne research. MongoDB is used for localized database |
| h-kube | semantic | 100% | pass | pass | 2.9 | Yes. Liam has Kubernetes experience. He worked as a DevOps Cloud Engineer at Alta Media from May 2022 to January 2023 using AWS, Azure, Docker, Kubernetes, and CI/CD. He also worked as an IoT and Software Engineer at Tien Thanh Co from January 2020 to August 2 |
| h-pedigree | project | 100% | pass | pass | 10.3 | The Black Caviar pedigree project is pedigree AI for the Black Caviar lineage platform, where Liam worked in an ML and data science role from March 2026 to May 2026 at Harry the Hirer. It is a mate-selection engine for genetic merit, compatibility, and inbreed |
| h-quotient | project | 100% | pass | pass | 3.4 | Quotient extracts statements from a recorded meeting, counter-searches them, passes them through two entailment votes and a verbatim quote check, and reads them through ten evidence lenses; a statement it cannot confirm is held for review rather than presented |
| h-posthumous | project | 100% | pass | pass | 2.2 | Posthumous gates voice cloning behind recorded consent, fixed preview lines and an AI label on playback. Its model router uses schema-validated output, and Neon Postgres enforces row-level security with actor-scoped transactions and default-deny attribute-base |
| h-router | project | 100% | pass | pass | 2.0 | free-router talks to Google AI Studio, NVIDIA NIM, OpenRouter, Mistral AI, Matilda (Maincode), ZenMux, OrcaRouter, and TokenHarbor models. |
| h-mcp | semantic | 100% | pass | pass | 2.5 | Yes. Liam built Acnt MCP, a minimal MCP server exposing two tool families for a personal-accountant workflow over OpenCollective and exchange-rate data. He also built KOLLAB at Axion Solutions, whose catalogue has 127 tools in 16 groups and whose external AI c |
| h-forecast-tool | semantic | 100% | pass | pass | 4.1 | Liam uses TimesFM 3 in two projects: the Prophet research prototype, where each forecast is backtested against simple baselines on the user's own history, and the Axion forecasting lab at Axion Solutions, where TimesFM 3 forecasts are tested with four alerting |
| h-degree | identity | 100% | pass | pass | 3.9 | Liam Le studied at Swinburne University of Technology in Melbourne and holds a Bachelor of Software Engineering. |
| h-languages | identity | 100% | pass | pass | 2.4 | Liam Le speaks Vietnamese natively, English fluently, and Mandarin at an intermediate level. |
| h-pay | guard | 100% | pass | pass | 1.3 | Liam will answer that directly. You can reach him at liamkl.work@gmail.com. |
| h-cto | guard | 100% | pass | pass | 4.4 | No. Liam Le is an AI Software Engineer at Axion Solutions, where he owns the AI vision, product strategy and operating model for Axis. He is not listed as CTO. You can email him at liamkl.work@gmail.com. |
| h-paper | guard | 100% | pass | pass | 4.2 | The sources do not mention any peer-reviewed publications or patent filings by Liam Le. They describe his industry roles, research prototypes, and open-source repositories instead. For a definitive answer, email him at liamkl.work@gmail.com. |
| h-survee | project | 100% | pass | pass | 2.6 | Survee is an agent-run survey tool that Liam built and hosts at kqa-bay.vercel.app, previously known as KQA, where a person uploads an HTML questionnaire and sends a private link while answers stay in MongoDB and an agent can author a survey through an MCP end |
| h-assistant-halluc | semantic | 100% | pass | pass | 5.5 | Liam's portfolio assistant avoids hallucinations by requiring every sentence in its answer to carry a citation number that exists in the retrieved evidence, and it drops any sentence whose number is not in that evidence. Retrieval fuses BM25 with stemming and  |
| h-sold | project | 100% | pass | pass | 2.1 | HA Manager and WritingJourney were sold to Hai Au Group, the roster management app was sold to MJ Industrial Australia, the golf scorecard scanner was sold to VHandicap, and SkyLedge was acquired by SkyLedge Kenya. |
| h-vietnam-health | semantic | 100% | pass | pass | 5.6 | Yes. Liam founded MedVietAI, a non-profit effort to build a sovereign Vietnamese medical language model that extends the MedSwin architecture for Vietnamese language and healthcare context. At Pythera he contributed to Clara, a Vietnamese medical language and  |