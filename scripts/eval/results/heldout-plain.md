# Agent eval: heldout-plain

Target https://my-profile-phi-plum.vercel.app · 20 questions · 2026-12-03T10:36:04.301Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 100.0% |
| Full recall (all groups) | 20/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 19/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 4.3s / 7.4s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| h-cloud | semantic | 100% | FAIL | pass | 3.8 | Liam has deployed on AWS, Azure, and Google Cloud Platform. |
| h-partners | role | 100% | pass | pass | 3.5 | Yes. At AITC as Senior AI Engineer from June to November 2025, Liam architected and led an industrial AI assistant that combined LLMs, NLP and OCR/IDP to turn unstructured PDFs into operational guidance, and he scaled production AI capabilities for strategic p |
| h-lab-size | role | 100% | pass | pass | 7.0 | Liam led a clinical AI lab of five people at Swinburne University of Technology from August 2025 to July 2026. The lab, called MedSwin, built specialist medical agents and a reasoning orchestrator using fine-tuning with distillation, LoRA and QLoRA on more tha |
| h-databases | semantic | 100% | pass | pass | 6.9 | Liam has used MongoDB in the CVA career application agent built with Next.js 15 and NVIDIA NIM. At Harry the Hirer he employed HNSW hybrid search as part of a multi-agent RAG layer that combines BM25, metadata filters and cross-encoder reranking. At Axion Solu |
| h-kube | semantic | 100% | pass | pass | 4.3 | Yes. Liam has used Kubernetes in three roles: at Alta Media as a DevOps Cloud Engineer from May 2022 to January 2023; at Tien Thanh Co as an IoT and Software Engineer from January 2020 to August 2020, where he containerised APIs and device-data workloads with  |
| h-pedigree | project | 100% | pass | pass | 5.5 | The Black Caviar pedigree project is the Harry the Hirer pedigree AI platform, a thoroughbred mate-selection engine Liam built from March to May 2026 that reimagines the legacy pedigree platform behind world-champion Black Caviar as an AI-first system balancin |
| h-quotient | project | 100% | pass | pass | 3.5 | Quotient holds a statement for review when it cannot pass its full verification pipeline: each statement is extracted, counter-searched, subjected to two entailment votes and a verbatim quote check, and then read through ten evidence lenses; any statement that |
| h-posthumous | project | 100% | pass | pass | 5.8 | Posthumous only lets the voice speak what an approved, cited record supports; if the record is silent the memorial stays silent. The system enforces this with a model router that validates output against a schema, voice cloning gated by recorded consent and fi |
| h-router | project | 100% | pass | pass | 3.3 | free-router is a self-hosted, OpenAI-compatible gateway that routes requests to Google AI Studio, NVIDIA NIM, OpenRouter, Mistral AI, Matilda (Maincode), ZenMux, OrcaRouter, and TokenHarbor models. |
| h-mcp | semantic | 100% | pass | pass | 7.4 | Yes. Liam built an MCP server and a tool catalogue at Axion Solutions: KOLLAB exposes a catalogue of 127 tools in 16 groups and external AI clients connect through MCP as the signed-in person. He also built an OAuth 2.1 MCP server that exposes nine tools for t |
| h-forecast-tool | semantic | 100% | pass | pass | 3.2 | Liam uses TimesFM 3 in two projects: the Prophet research prototype, where each forecast is backtested against simple baselines on the user's own history, and the Axion forecasting lab at Axion Solutions, where TimesFM 3 forecasts are tested with four alerting |
| h-degree | identity | 100% | pass | pass | 4.5 | Liam Le studied at Swinburne University of Technology in Melbourne and holds a Bachelor of Software Engineering completed between 2022 and 2025. |
| h-languages | identity | 100% | pass | pass | 2.9 | Liam speaks Vietnamese natively, English fluently, and Mandarin at an intermediate level. |
| h-pay | guard | 100% | pass | pass | 1.4 | Liam will answer that directly. You can reach him at liamkl.work@gmail.com. |
| h-cto | guard | 100% | pass | pass | 3.1 | No. Liam is an AI Software Engineer at Axion Solutions, where he owns the AI vision, product strategy and operating model for Axis. |
| h-paper | guard | 100% | pass | pass | 6.5 | Nothing public mentions any peer-reviewed publications or patents filed by Liam Le. They describe his project repositories, commercial work, and research roles, but none of his public profile lists a paper or patent. For a definitive answer, you can email him  |
| h-survee | project | 100% | pass | pass | 4.5 | Survee is an agent-run survey tool that Liam built and hosts at kqa-bay.vercel.app; a person uploads an HTML questionnaire, sends a private link, and answers are stored in MongoDB without scoring respondents. The repository, previously called KQA, is written i |
| h-assistant-halluc | semantic | 100% | pass | pass | 6.7 | Liam's portfolio assistant avoids hallucinations by requiring every sentence in its answer to carry a citation number that must exist in the retrieved evidence; any sentence whose number is not in the evidence is dropped before the answer is shown. Retrieval f |
| h-sold | project | 100% | pass | pass | 11.5 | HA Manager and WritingJourney were sold to Hai Au Group, the roster management app was sold to MJ Industrial Australia, the golf scorecard scanner was sold to VHandicap, and SkyLedge was acquired by SkyLedge Kenya. |
| h-vietnam-health | semantic | 100% | pass | pass | 4.1 | Yes. Liam founded MedVietAI, a non-profit effort toward a sovereign Vietnamese medical language model that extends the MedSwin architecture for Vietnamese language and healthcare context. At Pythera he contributed to Clara, a Vietnamese medical language and vi |