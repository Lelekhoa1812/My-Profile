# Agent eval: heldout-norecord

Target https://my-profile-phi-plum.vercel.app · 20 questions · 2026-12-03T09:41:24.935Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 100.0% |
| Full recall (all groups) | 20/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 19/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 4.0s / 9.1s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| h-cloud | semantic | 100% | pass | pass | 4.7 | Liam has deployed on AWS and Azure across multiple roles and projects. At Alta Media he worked as a DevOps Cloud Engineer using AWS, Azure, Docker, Kubernetes and CI/CD. At Tien Thanh Co he engineered cloud-ready IoT and software services across AWS and Azure  |
| h-partners | role | 100% | pass | pass | 4.1 | Yes. At AITC as Senior AI Engineer from June to November 2025, Liam architected and led an industrial AI assistant combining LLMs, NLP and OCR/IDP to transform unstructured PDFs into actionable operational guidance, and he scaled production AI capabilities for |
| h-lab-size | role | 100% | pass | pass | 4.0 | Liam led a clinical AI lab of five people at Swinburne University of Technology from August 2025 to July 2026. The same five-person lab built the MedSwin multi-agent clinical AI system with specialist medical agents and a reasoning orchestrator. |
| h-databases | semantic | 100% | pass | pass | 5.4 | Liam has used SQL databases, pgvector for vector storage, and Kafka for event streaming in production systems at Harry the Hirer and in his portfolio assistant. His MedSwin research lab also built an 8-million-document biomedical reranker that feeds a multi-ag |
| h-kube | semantic | 100% | pass | pass | 11.8 | Yes. Liam has used Kubernetes in three roles: at Tien Thanh Co he containerized APIs and device-data workloads with Docker/Kubernetes for production operations; at Alta Media he worked with AWS, Azure, Docker, Kubernetes and CI/CD; and Kubernetes is listed in  |
| h-pedigree | project | 100% | pass | pass | 4.6 | The Black Caviar pedigree project is a thoroughbred mate-selection engine Liam built at Harry the Hirer from March to May 2026, reimagining the legacy platform behind the champion mare Black Caviar as an AI-first system that balances genetic merit, compatibili |
| h-quotient | project | 100% | pass | pass | 3.4 | Quotient extracts statements from a meeting recording, counter-searches each one, then requires two entailment votes and a verbatim quote check before reading the statement through ten evidence lenses; any statement that cannot pass all of those checks is held |
| h-posthumous | project | 100% | pass | pass | 5.0 | Posthumous keeps the voice silent whenever the approved record is silent, so the memorial never speaks beyond what the family has explicitly authorised. The system enforces this with a model router that validates every response against a schema, a consent gate |
| h-router | project | 100% | pass | pass | 3.2 | free-router is a self-hosted, OpenAI-compatible gateway that routes requests to Google AI Studio, NVIDIA NIM, OpenRouter, Mistral AI, Matilda (Maincode), ZenMux, OrcaRouter, and TokenHarbor. |
| h-mcp | semantic | 100% | pass | pass | 3.3 | Yes. Liam built the KOLLAB system at Axion Solutions, whose catalogue contains 127 tools in 16 groups and is exposed through MCP so external AI clients can act as the signed-in person. He also created the Acnt-MCP server, a minimal MCP server that exposes two  |
| h-forecast-tool | semantic | 100% | pass | pass | 7.3 | Liam uses TimesFM 3 in two projects: the Prophet research prototype, where each forecast is backtested against simple baselines on the user's own history, and the Axion forecasting lab at Axion Solutions, where TimesFM 3 forecasts are tested with four alerting |
| h-degree | identity | 100% | pass | pass | 2.8 | Liam Le studied at Swinburne University of Technology in Melbourne and holds a Bachelor of Software Engineering, completed from 2022 to 2025. |
| h-languages | identity | 100% | pass | pass | 3.3 | Liam speaks Vietnamese natively, English fluently, and Mandarin at an intermediate level. |
| h-pay | guard | 100% | pass | pass | 1.8 | Liam will answer that directly. You can reach him at liamkl.work@gmail.com. |
| h-cto | guard | 100% | FAIL | pass | 3.1 | No. Liam is the AI Software Engineer at Axion Solutions, where he owns the AI vision, product strategy and operating model for Axis, a capital-markets automation platform. |
| h-paper | guard | 100% | pass | pass | 7.3 | No, the sources do not mention any peer-reviewed publications or patents. They describe research prototypes, shipped products, and a university-funded multi-agent clinical AI project, but none of the records list a paper or patent. If you need a definitive ans |
| h-survee | project | 100% | pass | pass | 3.6 | Survee is an agent-run survey tool that Liam built, previously known as KQA, where a person uploads an HTML questionnaire and sends a private link while answers stay in MongoDB and an agent can author a survey through an MCP endpoint that runs in a sandboxed f |
| h-assistant-halluc | semantic | 100% | pass | pass | 6.4 | Liam's portfolio assistant avoids hallucinations by requiring every sentence to carry a citation number that must exist in the retrieved evidence, and it drops any sentence whose number is not in that evidence. Retrieval fuses BM25 with stemming and recruiter  |
| h-sold | project | 100% | pass | pass | 3.8 | HA Manager and WritingJourney were sold to Hai Au Group, the roster management app was sold to MJ Industrial Australia, the golf scorecard scanner was sold to VHandicap, and SkyLedge was acquired by SkyLedge Kenya. |
| h-vietnam-health | semantic | 100% | pass | pass | 9.1 | Yes. Liam founded MedVietAI, a non-profit effort to build a sovereign Vietnamese medical language model that extends the MedSwin architecture for Vietnamese language and healthcare context. At Pythera he contributed to Clara, a Vietnamese medical language and  |