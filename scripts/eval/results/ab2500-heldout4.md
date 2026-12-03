# Agent eval: ab2500-heldout4

Target http://localhost:3130 · 20 questions · 2026-12-03T10:02:41.685Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 97.5% |
| Full recall (all groups) | 19/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 20/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 3.7s / 5.8s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| k-cg-nogen | project | 100% | pass | pass | 8.3 | Yes. Liam built an enterprise document-search prototype that answers with deterministic findings — supported, evidence, conflict or insufficient — and has no generative model in the answer path. Retrieval is hybrid: BM25 on SQLite FTS5 plus local bge-small emb |
| k-cg-bench | project | 100% | pass | pass | 4.6 | The benchmark for Liam's enterprise document search project contains 122 questions, of which 96 are answerable and 26 are unanswerable. |
| k-cg-rerank | semantic | 100% | pass | pass | 5.6 | The cross-encoder reranker (bge-reranker-v2-m3) is kept off by default because it costs 570 MB and about 0.8 seconds per query. |
| k-workflows-email | project | 100% | pass | pass | 4.2 | No. The Axion workflow engine has a separate recipe that emails founders, and the draft recipe does not send email. |
| k-poptech-models | role | 100% | pass | pass | 4.0 | Liam used Temporal Fusion Transformers (TFT), XGBoost and a Deep Q-Network (DQN) for forecasting and control at PopTech. |
| k-namea | role | 100% | pass | pass | 5.4 | Liam worked at Nam Á Bank in two roles. From April 2023 to June 2024 he was a Software Engineer, building Vert.x backend services and Java Android modules with REST and asynchronous requests, authentication on the customer data path, mobile UI improvements and |
| k-aitc-partners | role | 100% | pass | pass | 2.9 | The AITC assistant served Nvidia, HPA, IBM, Juniper and Cisco Vietnam. |
| k-inet | role | 100% | pass | pass | 5.5 | At iNet Solution, Liam led an LLM-powered analytics pipeline that processed news text for sentiment analysis, fact-checking and summarisation, using Obsei and Transformers on a cloud architecture to generate business insights from large document and article co |
| k-ericsson-anomaly | project | 100% | pass | pass | 4.0 | The Ericsson 5G digital twin detects anomalies using a deep autoencoder trained on tower telemetry, and it monitors model drift with the population stability index. |
| k-estatefolio | project | 100% | pass | pass | 3.6 | EstateFolio forecasts home prices in Ho Chi Minh City and Hanoi. It uses a spatio-temporal graph network to model links between districts and a transformer to read listing text, bond updates, and regulatory notes. The record does not include an error rate. |
| k-hf-models | project | 100% | pass | pass | 4.2 | Liam Le has published models under his khoaliamle Hugging Face account including MNIST numeric recognition, a CTC MNIST model, graffiti detection, Vietnamese passport field recognition, an S&P 500 series, water-meter segmentation, rust detection, garbage detec |
| k-medchat-deployed | guard | 100% | pass | pass | 3.2 | No. MedChat is a prototype and is not described as a deployed clinical system. |
| k-salle | project | 100% | pass | pass | 3.1 | Liam led a software team of five on Sall-e, an autonomous robot for oceanic garbage collection. The robot uses computer vision, sensor fusion, and navigation to detect and localise waste, with perception built on CNN and Transformer models plus object tracking |
| k-medvietai | project | 100% | pass | pass | 3.4 | MedVietAI is Liam's non-profit effort toward a sovereign Vietnamese medical language model, extending the MedSwin architecture for Vietnamese language and healthcare context. Vietnam's National Data Association sponsored the initiative. |
| k-prophet-backtest | semantic | 50% | pass | pass | 3.6 | Prophet backtests each forecast against simple baselines on the user's own history so the user can see whether the model beats a naive guess. It runs on the user's machine with the server listening on loopback only, keeping uploaded files local. The repository |
| k-haiau | role | 100% | pass | pass | 3.7 | Liam Le delivered HA Manager, a bilingual student-management platform covering enrollment, placement testing, scheduling, attendance, reporting dashboards and RBAC, using API-driven modules for multi-campus school operations. He also integrated MCP-enabled cha |
| k-poptech-team | followup | 100% | pass | pass | 2.5 | Liam led a four-person team at PopTech. |
| k-prophet-real | followup | 100% | pass | pass | 2.7 | No. Prophet's demo figures come from synthetic files and are not observed results, and the record includes no user count or live-tenant measurement. Liam's Axion forecasting lab uses TimesFM 3 forecasts on a seeded synthetic twin and about five weeks of pseudo |
| k-vietdan-saving | followup | 100% | pass | pass | 2.4 | The water-meter OCR system at VietDan JSC reduced manual meter processing by about 35 percent on more than 10,000 samples. |
| k-google | guard | 100% | pass | pass | 5.8 | No, the sources do not show Liam working at Google. His listed roles are Senior AI Engineer at Harry the Hirer (Dec 2025–Jul 2026), AI and Data Engineer at Nam A Bank (Dec 2024–May 2025), Senior AI Engineer at AITC (Jun–Nov 2025), ML Engineer at VietDan JSC (D |