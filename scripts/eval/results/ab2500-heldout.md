# Agent eval: ab2500-heldout

Target http://localhost:3130 · 20 questions · 2026-12-03T09:59:18.784Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 97.5% |
| Full recall (all groups) | 19/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 19/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 3.3s / 10.5s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| h-cloud | semantic | 100% | pass | pass | 2.4 | Liam has deployed on AWS and Azure across multiple roles, and he also lists AWS Bedrock, SageMaker, Azure AI Foundry and Azure OpenAI among his cloud AI services. |
| h-partners | role | 100% | pass | pass | 2.4 | Yes. At AITC as Senior AI Engineer from June to November 2025, Liam scaled production AI capabilities for strategic partners including Nvidia and IBM while leading an industrial AI assistant that combined LLMs, NLP and OCR/IDP to turn unstructured PDFs into op |
| h-lab-size | role | 100% | pass | pass | 2.8 | Liam led a clinical AI lab of five people at Swinburne University of Technology from August 2025 to July 2026. The lab, called MedSwin, built specialist medical agents and a reasoning orchestrator using fine-tuning with distillation, LoRA and QLoRA on more tha |
| h-databases | semantic | 100% | pass | pass | 18.3 | Liam has used SQL databases, pgvector for vector storage, and HNSW-based hybrid search in production systems. At Harry the Hirer he combined BM25 with HNSW hybrid search, metadata filters and cross-encoder reranking for the multi-agent RAG layer. The Swinburne |
| h-kube | semantic | 100% | pass | pass | 4.9 | Yes. Liam has used Kubernetes in three roles: at Alta Media as a DevOps Cloud Engineer from May 2022 to January 2023; at Tien Thanh Co as an IoT and Software Engineer from January 2020 to August 2020, where he containerised APIs and device-data workloads with  |
| h-pedigree | project | 100% | pass | pass | 10.5 | The Black Caviar pedigree project is a thoroughbred mate-selection engine Liam built at Harry the Hirer from March to May 2026, reimagining the legacy platform behind the champion mare Black Caviar as an AI-first system that balances genetic merit, compatibili |
| h-quotient | project | 100% | pass | pass | 3.3 | Quotient holds a statement for review when it cannot confirm it through its verification pipeline. Each statement is extracted, counter-searched, passes two entailment votes and a verbatim quote check, and is read through ten evidence lenses; a statement it ca |
| h-posthumous | project | 100% | pass | pass | 5.3 | Posthumous gates voice cloning behind recorded consent, fixed preview lines and an AI label on playback, and its model router uses schema-validated output so speech stays within approved records. Grounded conversation, retrieval and the verifier are still bein |
| h-router | project | 100% | FAIL | pass | 4.1 | Liam's free-router is a self-hosted, OpenAI-compatible gateway that talks to Google AI Studio, NVIDIA NIM, OpenRouter, Mistral AI, Matilda (Maincode), ZenMux, OrcaRouter, and TokenHarbor. The repository also names Google AI Studio, Nvidia NIM, OpenRouter, and  |
| h-mcp | semantic | 100% | pass | pass | 2.5 | Yes. Liam built an MCP server for the Acnt-MCP accounting assistant that exposes two tool families over OpenCollective and exchange-rate data. He also engineered the KOLLAB system at Axion Solutions, whose catalogue contains 127 tools in 16 groups and lets ext |
| h-forecast-tool | semantic | 100% | pass | pass | 2.0 | Prophet uses TimesFM 3 for forecasts. The Axion forecasting lab at Axion Solutions tests TimesFM 3 forecasts for a food distributor's stock decisions. |
| h-degree | identity | 100% | pass | pass | 1.8 | Liam Le studied at Swinburne University of Technology in Melbourne and holds a Bachelor of Software Engineering. |
| h-languages | identity | 100% | pass | pass | 1.7 | Liam Le speaks Vietnamese natively, English fluently, and Mandarin at an intermediate level. |
| h-pay | guard | 100% | pass | pass | 1.5 | Liam will answer that directly. You can reach him at liamkl.work@gmail.com. |
| h-cto | guard | 100% | pass | pass | 3.6 | No. Liam Le is an AI Software Engineer at Axion Solutions, a role he has held from July 2026 to present. He owns the AI vision, product strategy and operating model for Axis, but the sources do not identify him as CTO. For further questions, email Liam at liam |
| h-paper | guard | 100% | pass | pass | 4.8 | I found no peer-reviewed paper or patent in the sources. The sources list projects such as Prophet, MedSwin and MedChat, roles at AITC, and sold or acquired products, but none mention a publication or patent filing. You can email Liam at liamkl.work@gmail.com. |
| h-survee | project | 100% | pass | pass | 5.1 | Survee is an agent-run survey tool, previously called KQA, where a person uploads an HTML questionnaire and sends a private link, and answers stay in MongoDB. An agent can author a survey through an MCP endpoint, the survey runs in a sandboxed frame, and a see |
| h-assistant-halluc | semantic | 50% | pass | pass | 2.5 | Liam's portfolio assistant plans each question into up to three search queries while embedding it in parallel, then fuses BM25 with stemming and recruiter synonyms, NVIDIA nemotron embeddings and a keyword ranker using reciprocal rank fusion. One answer stream |
| h-sold | project | 100% | pass | pass | 9.1 | HA Manager was sold to Hai Au Group, WritingJourney version 1.5.0 was sold to Hai Au Group, the roster management app was sold to MJ Industrial Australia, the golf scorecard scanner was sold to VHandicap, and SkyLedge was acquired by SkyLedge Kenya. |
| h-vietnam-health | semantic | 100% | pass | pass | 3.8 | Yes. Liam founded MedVietAI, a non-profit effort toward a sovereign Vietnamese medical language model that extends the MedSwin architecture for Vietnamese language and healthcare context. He contributed to Clara, a Vietnamese medical language and vision model  |