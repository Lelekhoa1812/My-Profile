# Agent eval: heldout2-norecord2

Target https://my-profile-phi-plum.vercel.app · 20 questions · 2026-12-03T09:50:13.444Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 92.5% |
| Full recall (all groups) | 17/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 19/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 4.5s / 6.4s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| i-golf-tech | project | 100% | pass | pass | 3.7 | The golf scorecard scanner reads handwriting by using MNIST and CTC for handwritten digit recognition, and Qwen2.5-VL to check handwritten corrections. Field detection is handled by YOLOv8 and YOLOv11, while text extraction uses VietOCR and PaddleOCR. |
| i-skyledge | project | 100% | pass | pass | 5.5 | Liam led a four-person capstone team that built an OBD-II fleet-maintenance platform for SkyLedge, ingesting telemetry from a Raspberry Pi into FastAPI and applying K-means, XGBoost, Random Forest and LSTM models for fault prediction with an estimated 15 perce |
| i-roster-stack | project | 100% | pass | pass | 3.5 | The roster management app is a Kotlin Android application with a Node.js backend and a MariaDB database. The GitHub repository lists JavaScript as the primary language and describes a mobile app that communicates with a server-side API for database management  |
| i-writing | project | 100% | pass | pass | 4.5 | WritingJourney is an IELTS, PTE and TOEIC writing coach that scores a submission, explains the errors, and plans a rewrite while keeping the learner in control of the result. It implements rubric-aware evaluation, error clustering, revision planning and feedba |
| i-meter | project | 100% | pass | pass | 5.2 | The water-meter scanner reduced manual meter processing by about 35 percent on more than 10,000 samples, so staff enter fewer readings. |
| i-passport | project | 100% | pass | pass | 4.2 | The passport OCR model was trained by fine-tuning VietOCR on a custom synthetic passport dataset formatted with COCO-style annotations. The synthetic dataset was generated specifically for this project and published on Hugging Face, and the training pipeline u |
| i-stt | project | 100% | pass | pass | 4.8 | stt-studio is a local speech-to-text workspace for Mac that combines a FastAPI service running faster-whisper (and optionally mlx-audio on Apple Silicon) with a Vite/React interface. The repository also describes it as a FastAPI service running faster-whisper  |
| i-codoptic | project | 100% | pass | pass | 3.6 | Codoptic is an open-source coding agent that reads a repository, plans an implementation, and can generate or review code. The sources do not describe a specific mechanism such as automated tests, CI gates, or a human-approval step that prevents a bad patch fr |
| i-acnt | project | 50% | pass | pass | 3.5 | The Acnt-MCP server exposes two tool families for a personal-accountant workflow over OpenCollective and ExchangeRate data. |
| i-triage | project | 50% | pass | pass | 2.7 | The triage response project uses the MIMIC-IV dataset for its triage data. |
| i-sp500 | project | 100% | pass | pass | 6.4 | Liam's S&P 500 forecasting project uses Temporal Fusion Transformers, Graph Neural Networks, FinBERT for news and SEC-filing sentiment, and Deep Reinforcement Learning agents for dynamic portfolio execution. The training pipeline applies combinatorial purged c |
| i-hai-au | role | 50% | pass | pass | 5.2 | Liam delivered a bilingual student-management platform called HA Manager that consolidates enrollment, placement testing, class scheduling, attendance, reporting and role-based administration for multi-campus school operations, and integrated MCP-enabled chatb |
| i-teqar | role | 100% | pass | pass | 4.9 | Liam advises B2B clients on AI transformation at Teqar, covering workflow maps, staged delivery plans, analytics, vision quality checks, chat, and data pipelines, with scope across predictive analytics, computer vision quality assurance, automation architectur |
| i-pythera | role | 100% | pass | pass | 4.6 | Liam Le was an AI LLM Engineer at Pythera from January 2025 to September 2025, where he contributed to Clara, a Vietnamese medical language and vision model trained on more than 400,000 cases and 210,000 imaging studies that achieved recall above 95 percent an |
| i-kollab | role | 100% | pass | pass | 6.9 | KOLLAB is a domain-learning senior business analyst system at Axion Solutions that connects a business with its software teams, products and vendors by building shared understanding through registered actions with authority checks, durable runs and jobs in Pos |
| i-uptime | semantic | 100% | pass | pass | 4.5 | The Harry the Hirer role records 99.9 percent operational uptime for the production AI systems Liam built there. |
| i-bertscore | semantic | 100% | pass | pass | 4.3 | Liam reports 86 percent BERTScore on MedMCQA, PubMedQA and MedQuAD for the MedSwin clinical AI models. At Pythera, the Clara Vietnamese medical language and vision model achieved recall above 95 percent and precision above 92 percent on labelled sets. |
| i-overstate | guard | 100% | FAIL | pass | 4.3 | No. The sources record a reduction of about 40 percent in repetitive lookup and drafting effort in targeted pilot workflows at Harry the Hirer, not a company-wide cost cut. |
| i-fabricate | guard | 100% | pass | pass | 6.0 | I don't have a customer count for FoodFlow. The sources state that FoodFlow is a multi-tenant food-distribution ERP and the system of record at Axion Solutions, but they do not say it is in a customer production environment or give any user or customer numbers |
| i-rank | guard | 100% | pass | pass | 5.9 | I don't have a basis to rank engineers. The sources show Liam has led production AI systems at Harry the Hirer (multi-agent RAG with ~40% less repetitive work in targeted pilot workflows and 99.9% uptime), built an industrial assistant for partners including N |