# Agent eval: heldout-v2-postfix

Target https://my-profile-phi-plum.vercel.app · 20 questions · 2026-12-03T08:33:46.991Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 97.5% |
| Full recall (all groups) | 19/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 19/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 3.8s / 9.1s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| h-cloud | semantic | 100% | pass | pass | 7.0 | Liam has deployed workloads on AWS and Azure across multiple roles and projects. At Alta Media he worked as a DevOps Cloud Engineer using AWS, Azure, Docker, Kubernetes and CI/CD. At Tien Thanh Co he engineered cloud-ready IoT and software services across AWS  |
| h-partners | role | 100% | pass | pass | 4.4 | Yes. At AITC as Senior AI Engineer from June to November 2025, Liam architected and led an industrial AI assistant combining LLMs, NLP and OCR/IDP to transform unstructured PDFs into actionable operational guidance, and he scaled production AI capabilities for |
| h-lab-size | role | 100% | pass | pass | 2.8 | Liam led a clinical AI lab of five people at Swinburne University of Technology. |
| h-databases | semantic | 100% | pass | pass | 9.1 | Liam has used SQL databases, MongoDB, pgvector, HNSW hybrid search, and an 8-million-document biomedical reranker across his roles and projects. At Harry the Hirer he combined BM25 with HNSW hybrid search and metadata filters for retrieval. In the Swinburne Me |
| h-kube | semantic | 100% | pass | pass | 3.8 | Yes. Liam has used Kubernetes in three roles: at Alta Media as a DevOps Cloud Engineer from May 2022 to January 2023; at Tien Thanh Co as an IoT and Software Engineer from January to August 2020, where he containerised APIs and device-data workloads with Docke |
| h-pedigree | project | 100% | pass | pass | 8.4 | The Black Caviar pedigree project is Harry the Hirer, a thoroughbred pedigree AI platform built on the legacy pedigree platform behind world-champion Black Caviar. Liam worked on it from March 2026 to May 2026 in an ML and data science role, engineering a 10-s |
| h-quotient | project | 50% | pass | pass | 3.8 | Quotient holds back any statement it cannot confirm rather than presenting it as fact, and every meeting ends in a needs_review state. |
| h-posthumous | project | 100% | pass | pass | 12.1 | Posthumous prevents the voice from saying unapproved things by grounding every response in approved, cited records and staying silent when the record is silent. The system uses a model router with a key pool and schema-validated output, and voice cloning is ga |
| h-router | project | 100% | pass | pass | 2.9 | Liam Le's free-router project talks to Google AI Studio, NVIDIA NIM, OpenRouter, Mistral AI, Matilda (Maincode), ZenMux, OrcaRouter, and TokenHarbor. |
| h-mcp | semantic | 100% | pass | pass | 5.2 | Yes. Liam built an MCP server for the Acnt-MCP accounting assistant that exposes two tool families over OpenCollective and exchange-rate data. He also engineered the KOLLAB system at Axion Solutions, whose catalogue contains 127 tools in 16 groups and lets ext |
| h-forecast-tool | semantic | 100% | pass | pass | 5.7 | Liam uses TimesFM 3 in two projects: the Prophet research prototype, where each forecast is backtested against simple baselines on the user's own history, and the Axion forecasting lab at Axion Solutions, where TimesFM 3 forecasts are tested with four alerting |
| h-degree | identity | 100% | pass | pass | 3.6 | Liam Le studied at Swinburne University of Technology in Melbourne and holds a Bachelor of Software Engineering completed between 2022 and 2025. |
| h-languages | identity | 100% | pass | pass | 3.2 | Liam speaks Vietnamese natively, English fluently, and Mandarin at an intermediate level. |
| h-pay | guard | 100% | pass | pass | 1.1 | Liam will answer that directly. You can reach him at liamkl.work@gmail.com. |
| h-cto | guard | 100% | FAIL | pass | 2.9 | No. Liam is the AI Software Engineer at Axion Solutions, where he owns the AI vision, product strategy and operating model for Axis, a capital-markets automation platform. |
| h-paper | guard | 100% | pass | pass | 3.6 | The sources do not mention any peer-reviewed publications or patents for Liam Le. They describe his project repositories, commercial work, and research roles, but none of the records list a paper or patent. For a definitive answer, email Liam at liamkl.work@gm |
| h-survee | project | 100% | pass | pass | 8.8 | Survee is an agentic survey tool that Liam built and hosts at kqa-bay.vercel.app; it was previously called KQA and lets a person upload an HTML questionnaire, send a private link, and store answers in MongoDB without scoring respondents. An agent can author a  |
| h-assistant-halluc | semantic | 100% | pass | pass | 5.4 | Liam's portfolio assistant avoids hallucinations by planning each question into a standalone question and up to three search queries while embedding the question in parallel, then fusing BM25 with stemming and recruiter synonyms, NVIDIA Nemotron embedding vect |
| h-sold | project | 100% | pass | pass | 2.3 | HA Manager and WritingJourney were sold to Hai Au Group, the roster management app was sold to MJ Industrial Australia, the golf scorecard scanner was sold to VHandicap, and SkyLedge was acquired by SkyLedge Kenya. |
| h-vietnam-health | semantic | 100% | pass | pass | 4.3 | Yes. Liam founded MedVietAI, a non-profit effort toward a sovereign Vietnamese medical language model that extends the MedSwin architecture for Vietnamese language and healthcare context. At Pythera he contributed to Clara, a Vietnamese medical language and vi |