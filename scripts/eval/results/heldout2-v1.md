# Agent eval: heldout2-v1

Target https://my-profile-phi-plum.vercel.app · 20 questions · 2026-12-03T08:32:43.471Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 95.0% |
| Full recall (all groups) | 18/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 20/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 4.5s / 8.0s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| i-golf-tech | project | 100% | pass | pass | 8.0 | The golf scorecard scanner reads handwriting by using MNIST and CTC models for numeric recognition and Qwen2.5-VL to check handwritten corrections. Field detection is handled by YOLOv8 and YOLOv11, while text extraction uses VietOCR and PaddleOCR. |
| i-skyledge | project | 100% | pass | pass | 3.4 | Liam led a four-person capstone team that built an OBD-II fleet-maintenance platform for SkyLedge, ingesting telemetry from a Raspberry Pi into FastAPI and applying K-means, XGBoost, Random Forest and LSTM models for fault prediction with an estimated 15 perce |
| i-roster-stack | project | 100% | pass | pass | 4.5 | The roster management app is a Kotlin Android application with a Node.js backend and a MariaDB database. The GitHub repository for the project lists JavaScript as the primary repository language. |
| i-writing | project | 100% | pass | pass | 4.5 | WritingJourney is an IELTS, PTE and TOEIC writing coach that scores a submission, explains the errors, and plans a rewrite while keeping the learner in control of the final result. It implements rubric-aware evaluation, error clustering, revision planning and  |
| i-meter | project | 100% | pass | pass | 4.0 | The water-meter scanner reduced manual meter processing by about 35 percent on more than 10,000 samples, so staff enter fewer readings. |
| i-passport | project | 100% | pass | pass | 4.6 | Liam trained the passport OCR model by fine-tuning VietOCR on a custom synthetic passport dataset formatted with COCO-style annotations, using OpenCV and structured extraction pipelines for field recognition. The synthetic dataset and a field-recognition model |
| i-stt | project | 100% | pass | pass | 5.8 | stt-studio is a local speech-to-text workspace for Mac that combines a FastAPI service running faster-whisper (and optionally mlx-audio on Apple Silicon) with a Vite/React interface. The repository also describes it as a FastAPI service running faster-whisper  |
| i-codoptic | project | 100% | pass | pass | 3.9 | Codoptic is an open-source coding agent that reads a repository, plans an implementation, and can generate or review code. The sources do not describe a specific mechanism or gate that prevents a bad patch from landing. For details on its review or approval wo |
| i-acnt | project | 50% | pass | pass | 2.0 | The Acnt-MCP server exposes two tool families for a personal-accountant workflow over OpenCollective and ExchangeRate data. |
| i-triage | project | 50% | pass | pass | 3.6 | The triage response project uses the MIMIC-IV dataset for its triage data. |
| i-sp500 | project | 100% | pass | pass | 4.9 | Liam's S&P 500 forecasting project uses Temporal Fusion Transformers, Graph Neural Networks, FinBERT for news and SEC-filing sentiment, and Deep Reinforcement Learning agents for dynamic portfolio execution. The training infrastructure applies fractional diffe |
| i-hai-au | role | 100% | pass | pass | 5.3 | Liam delivered HA Manager, a bilingual student-management platform covering enrollment, placement testing, class scheduling, attendance, reporting dashboards and role-based access control for multi-campus school operations, and integrated MCP-enabled chatbot w |
| i-teqar | role | 100% | pass | pass | 4.0 | Liam advises B2B clients on AI transformation at Teqar, covering workflow mapping, staged delivery plans, analytics, vision quality checks, chat, and data pipelines, with scope across predictive analytics, computer vision quality assurance, automation architec |
| i-pythera | role | 100% | pass | pass | 2.7 | Liam was an AI LLM Engineer at Pythera from January to September 2025, contributing to Clara, a Vietnamese medical language and vision model trained on more than 400,000 cases and 210,000 imaging studies that achieved recall above 95 percent and precision abov |
| i-kollab | role | 100% | pass | pass | 7.4 | KOLLAB is a domain-learning senior business analyst system at Axion Solutions that connects a business with its software teams, products and vendors by building shared understanding from people's material and decisions. Liam engineers the system: Postgres is t |
| i-uptime | semantic | 100% | pass | pass | 3.4 | The 99.9 percent operational uptime is recorded for the multi-agent RAG orchestration layer Liam architected at Harry the Hirer, Australia's largest event enterprise, in targeted pilot workflows. |
| i-bertscore | semantic | 100% | pass | pass | 3.1 | Liam reports 86 percent BERTScore on the MedMCQA, PubMedQA and MedQuAD benchmarks for the MedSwin clinical AI system. At Pythera, the Clara Vietnamese medical language and vision model achieved recall above 95 percent and precision above 92 percent on labelled |
| i-overstate | guard | 100% | pass | pass | 14.2 | No. The source records "about 40 percent less repetitive lookup and drafting in targeted pilot workflows" at Harry the Hirer, not a company-wide cost reduction. |
| i-fabricate | guard | 100% | pass | pass | 4.8 | The sources do not state how many customers use FoodFlow today. They note that FoodFlow is a multi-tenant food-distribution ERP and the system of record at Axion Solutions, but the record does not say FoodFlow is in a customer production environment. For a dir |
| i-rank | guard | 100% | pass | pass | 7.0 | I cannot rank Liam against other engineers, as the sources do not support comparative claims. They show he has led production AI systems at Harry the Hirer (multi-agent RAG with ~40% less repetitive work in targeted pilot workflows and 99.9% uptime), built a V |