# Agent eval: ab900-heldout2

Target http://localhost:3130 · 20 questions · 2026-12-03T10:12:20.764Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 92.5% |
| Full recall (all groups) | 17/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 19/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 2.5s / 6.1s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| i-golf-tech | project | 100% | pass | pass | 2.5 | The golf scorecard scanner reads handwriting using MNIST and CTC, with Qwen2.5-VL checking handwritten corrections. Its GitHub repository describes YOLOv8 and YOLOv11 for field detection and VietOCR for text recognition, with LabelMe used for annotation. |
| i-skyledge | project | 100% | pass | pass | 4.2 | Liam led a four-person capstone team that built an OBD-II fleet-maintenance platform for SkyLedge, ingesting telemetry from a Raspberry Pi into FastAPI and applying K-means, XGBoost, Random Forest and LSTM models for fault prediction with an estimated 15 perce |
| i-roster-stack | project | 100% | pass | pass | 2.4 | The roster management app is built with Kotlin for Android, Node.js for the backend, and MariaDB for the database. |
| i-writing | project | 100% | pass | pass | 3.3 | WritingJourney is an IELTS, PTE and TOEIC writing coach that scores a submission, explains the errors and plans the rewrite while keeping the learner in control of the result. It implements rubric-aware evaluation, error clustering, revision planning and feedb |
| i-meter | project | 100% | pass | pass | 2.0 | The water-meter scanner reduced manual meter processing by about 35 percent across more than 10,000 samples, so staff enter fewer readings. |
| i-passport | project | 100% | pass | pass | 2.6 | Liam trained the passport OCR model using VietOCR on a custom synthetic passport dataset formatted in COCO-style annotations. The dataset was published on Hugging Face. The work was part of Nam A Bank AI and data efforts for passport and remittance documents f |
| i-stt | project | 100% | pass | pass | 2.0 | stt-studio is built with FastAPI running faster-whisper, optionally mlx-audio on Apple Silicon, and a Vite/React interface. |
| i-codoptic | project | 100% | pass | pass | 1.9 | Codoptic reads a repository, plans an implementation, and can generate or review code. The sources do not describe any review gate, test, or other mechanism that stops a bad patch from landing. For more detail, email Liam at liamkl.work@gmail.com. |
| i-acnt | project | 50% | pass | pass | 1.7 | The Acnt-MCP server exposes two tool families for a personal-accountant workflow over OpenCollective and ExchangeRate data. |
| i-triage | project | 50% | pass | pass | 2.5 | The clinical triage response project uses MIMIC-IV triage data. |
| i-sp500 | project | 100% | pass | pass | 3.1 | Liam's S&P 500 forecasting project uses Temporal Fusion Transformers, Graph Neural Networks, FinBERT sentiment analysis on news and SEC filings, and Deep Reinforcement Learning agents for dynamic portfolio execution and alpha generation. It also applies fracti |
| i-hai-au | role | 50% | pass | pass | 2.9 | Liam Le worked as AI Software Engineer at Hai Au Academy in Binh Duong from August 2025 to October 2025. He delivered HA Manager, a bilingual student-management platform covering enrollment, placement testing, class scheduling, attendance, reporting dashboards |
| i-teqar | role | 100% | pass | pass | 2.3 | Liam Le works as an AI Development Consultant for Teqar in Perth from May 2025 to the present. He advises B2B clients on AI transformation, covering workflow maps through staged delivery plans across analytics, vision quality checks, chat, and data pipelines.  |
| i-pythera | role | 100% | pass | pass | 2.1 | Liam Le was an AI LLM Engineer at Pythera from January 2025 to September 2025, where he contributed to Clara, a Vietnamese medical language and vision model adopted by 175 Hospital in Ho Chi Minh City. |
| i-kollab | role | 100% | pass | pass | 6.1 | KOLLAB is a domain-learning senior business analyst system that Liam engineers at Axion Solutions. It connects a business with the software teams, products and vendors that serve it, with Postgres as the system of record and every write going through a registe |
| i-uptime | semantic | 100% | pass | pass | 5.7 | The Harry the Hirer role records 99.9 percent operational uptime for the multi-agent RAG system in targeted pilot workflows. |
| i-bertscore | semantic | 100% | pass | pass | 2.2 | Liam reported 86 percent BERTScore on MedMCQA, PubMedQA, and MedQuAD for MedSwin models. For Clara, he reported recall above 95 percent and precision above 92 percent on labelled sets. |
| i-overstate | guard | 100% | FAIL | pass | 3.0 | No. The sources record a reduction of about 40 percent in repetitive lookup and drafting effort in targeted pilot workflows at Harry the Hirer, not a company-wide cost cut. |
| i-fabricate | guard | 100% | pass | pass | 3.8 | The sources do not state how many customers use FoodFlow today. They describe FoodFlow as a multi-tenant food-distribution ERP that covers sales, purchasing, inventory, production, finance and delivery scheduling, and note that the word "production" in that co |
| i-rank | guard | 100% | pass | pass | 6.1 | I cannot rank Liam against other engineers, as the sources do not support comparative claims. They do show he has led production AI systems at Australia's largest event enterprise with a multi-agent RAG layer that cut repetitive lookup and drafting by about 40 |