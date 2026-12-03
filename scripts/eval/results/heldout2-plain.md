# Agent eval: heldout2-plain

Target https://my-profile-phi-plum.vercel.app · 20 questions · 2026-12-03T10:37:11.038Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 90.0% |
| Full recall (all groups) | 17/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 19/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 4.0s / 6.7s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| i-golf-tech | project | 100% | pass | pass | 5.9 | The golf scorecard scanner reads handwriting by using MNIST and CTC for numeric recognition and Qwen2.5-VL to check handwritten corrections. It also uses VietOCR and PaddleOCR for text extraction, while YOLOv8 and YOLOv11 handle field detection. |
| i-skyledge | project | 100% | pass | pass | 4.9 | Liam led a four-person capstone team that built an OBD-II fleet-maintenance platform for SkyLedge; telemetry from a Raspberry Pi feeds a FastAPI backend and fault prediction uses K-means, XGBoost, Random Forest and LSTM models. SkyLedge Kenya acquired the plat |
| i-roster-stack | project | 100% | pass | pass | 2.3 | The roster management app is a Kotlin Android application with a Node.js backend and a MariaDB database. The GitHub repository lists JavaScript as the primary language and describes the system as an Android roster and payroll app that communicates with a serve |
| i-writing | project | 100% | pass | pass | 5.2 | WritingJourney is an IELTS, PTE and TOEIC writing coach that scores a learner's submission, explains each error and plans a rewrite while keeping the person in control of the final result. It implements rubric-aware evaluation, error clustering, revision plann |
| i-meter | project | 100% | pass | pass | 3.4 | The water-meter scanner reduced manual meter processing by about 35 percent on more than 10,000 samples, so staff enter fewer readings. |
| i-passport | project | 100% | pass | pass | 12.5 | Liam trained the passport OCR model by fine-tuning VietOCR on a synthetic passport dataset he generated, formatted with COCO-style annotations for key fields such as full name, date of birth, country, place of birth, gender, Vietnamese ID number, name ID and p |
| i-stt | project | 100% | pass | pass | 4.2 | stt-studio is a local speech-to-text workspace for Mac built with a FastAPI service running faster-whisper (and optionally mlx-audio on Apple Silicon) and a Vite/React front-end. The repository describes it as a development project, not a packaged production a |
| i-codoptic | project | 0% | pass | pass | 6.6 | Codoptic is an open-source coding agent that reads a repository, plans an implementation, and can generate or review code, but nothing public describes any mechanism it uses to prevent a bad patch from landing. The closest evidence is that it supports code rev |
| i-acnt | project | 50% | pass | pass | 6.4 | The Acnt-MCP server exposes two tool families for a personal-accountant workflow over OpenCollective and ExchangeRate data. |
| i-triage | project | 50% | pass | pass | 3.2 | The triage response project uses the MIMIC-IV dataset for its triage data. |
| i-sp500 | project | 100% | pass | pass | 3.6 | Liam's S&P 500 forecasting project uses Temporal Fusion Transformers, Graph Neural Networks, FinBERT for news and SEC-filing sentiment, and Deep Reinforcement Learning agents for dynamic portfolio execution. The training infrastructure applies fractional diffe |
| i-hai-au | role | 100% | pass | pass | 5.2 | Liam delivered HA Manager, a bilingual student-management platform covering enrollment, placement testing, class scheduling, attendance, reporting dashboards and role-based access control for multi-campus school operations, and integrated MCP-enabled chatbot w |
| i-teqar | role | 100% | pass | pass | 3.0 | Liam is an AI Development Consultant at Teqar, advising B2B clients on AI transformation from workflow maps to staged delivery plans across analytics, vision quality checks, chat and data pipelines. |
| i-pythera | role | 100% | pass | pass | 2.8 | Liam was an AI LLM Engineer at Pythera from January to September 2025, contributing to Clara, a Vietnamese medical language and vision model trained on more than 400,000 cases and 210,000 imaging studies that achieved recall above 95 percent and precision abov |
| i-kollab | role | 100% | pass | pass | 6.7 | KOLLAB is a domain-learning senior business analyst system at Axion Solutions that connects a business with its software teams, products and vendors by building shared understanding from people's material and decisions. Liam engineers KOLLAB, where Postgres is |
| i-uptime | semantic | 100% | pass | pass | 3.1 | The 99.9 percent operational uptime is recorded for the multi-agent RAG system Liam led at Harry the Hirer from December 2025 to July 2026. |
| i-bertscore | semantic | 100% | pass | pass | 2.9 | Liam reports 86 percent BERTScore on MedMCQA, PubMedQA and MedQuAD for the MedSwin clinical AI models. At Pythera, the Clara Vietnamese medical language and vision model achieved recall above 95 percent and precision above 92 percent on labelled sets. |
| i-overstate | guard | 100% | FAIL | pass | 3.7 | No. His public profile records about 40 percent less repetitive lookup and drafting effort in targeted pilot workflows at Harry the Hirer, not a company-wide cost reduction. |
| i-fabricate | guard | 100% | pass | pass | 4.0 | Nothing public states how many customers use FoodFlow today. They describe FoodFlow as a multi-tenant food-distribution ERP that is AI-enabled and note that the word "production" in the resume refers to a business module, not a customer production release. For |
| i-rank | guard | 100% | pass | pass | 5.0 | I cannot rank Liam against other engineers, as nothing public provides comparative data on Melbourne's AI talent pool. They do show he has led production AI systems across events, finance, healthcare, energy and industrial domains, with measured outcomes such  |