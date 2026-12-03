# Agent eval: ab900-heldout4

Target http://localhost:3130 · 20 questions · 2026-12-03T10:14:02.799Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 94.2% |
| Full recall (all groups) | 18/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 20/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 2.3s / 4.7s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| k-cg-nogen | project | 100% | pass | pass | 2.7 | Yes. Liam built an enterprise document search prototype for enterprise document sets where the answer path has no generative model, returning deterministic findings of supported, evidence, conflict or insufficient. It uses hybrid retrieval with BM25 on SQLite  |
| k-cg-bench | project | 100% | pass | pass | 1.8 | The benchmark contains 122 questions, of which 96 are answerable and 26 are unanswerable. |
| k-cg-rerank | semantic | 100% | pass | pass | 2.2 | The cross-encoder reranker bge-reranker-v2-m3 is kept off by default because it costs 570 MB and about 0.8 seconds per query. |
| k-workflows-email | project | 100% | pass | pass | 2.0 | No. The Axion workflow engine has a separate recipe that emails founders, but that recipe does not send email on its own. The draft recipe does not send email, and the export does not send a message. |
| k-poptech-models | role | 33% | pass | pass | 1.8 | Liam used Temporal Fusion Transformer, XGBoost and Deep Q-Network forecasting models at PopTech. |
| k-namea | role | 100% | pass | pass | 4.7 | Liam Le worked at Nam Á Bank in two roles. From April 2023 to June 2024 he was a Software Engineer, building Java Vert.x backend services and Android screens with REST and asynchronous requests, authentication on the customer data path, and mobile service acce |
| k-aitc-partners | role | 100% | pass | pass | 1.6 | The AITC industrial AI assistant served strategic partners including Nvidia, HPA, IBM, Juniper and Cisco Vietnam. |
| k-inet | role | 100% | pass | pass | 5.8 | At iNet Solution, Liam led an LLM-powered analytics pipeline that processed news text for sentiment analysis, fact-checking and summarisation to generate business insights from large document and article collections, using Obsei and Transformers on a cloud arc |
| k-ericsson-anomaly | project | 100% | pass | pass | 3.6 | The Ericsson 5G digital twin detects anomalies using a deep autoencoder trained on tower telemetry, and it monitors model drift with the population stability index. |
| k-estatefolio | project | 100% | pass | pass | 2.1 | EstateFolio predicts home prices in Ho Chi Minh City and Hanoi using a spatio-temporal graph network for district links and a transformer for listing text, bond updates, and regulatory notes, with drift detection in the pipeline. |
| k-hf-models | project | 100% | pass | pass | 3.6 | Liam Le has published models under his khoaliamle account including garbage detection, garbage classification, MNIST numeric recognition, a CTC MNIST model, graffiti detection, Vietnamese passport field recognition, an S&P 500 series, water-meter segmentation, |
| k-medchat-deployed | guard | 100% | pass | pass | 1.9 | No. MedChat is a prototype and the resume does not describe it as a deployed clinical system. |
| k-salle | project | 100% | pass | pass | 2.4 | Liam led a software team of five on Sall-e, an autonomous robot for oceanic garbage collection that detects and localises waste using computer vision, sensor fusion, and navigation. Perception uses CNN and Transformer models with object tracking and route plan |
| k-medvietai | project | 100% | pass | pass | 2.3 | MedVietAI is Liam's non-profit effort toward a sovereign Vietnamese medical language model, extending the MedSwin architecture for Vietnamese language and healthcare context. Vietnam's National Data Association sponsored the initiative. |
| k-prophet-backtest | semantic | 50% | pass | pass | 3.5 | Prophet backtests each forecast against simple baselines on your own history so you can see whether the model beats a naive guess. The demo figures come from synthetic files and are not observed results. |
| k-haiau | role | 100% | pass | pass | 2.4 | Liam delivered HA Manager, a bilingual student-management platform covering enrollment, placement testing, class scheduling, attendance, reporting dashboards and role-based access control for multi-campus school operations, using API-driven modules. He also in |
| k-poptech-team | followup | 100% | pass | pass | 1.6 | Liam led a four-person team at PopTech. |
| k-prophet-real | followup | 100% | pass | pass | 2.4 | No. Prophet's repository demo figures come from synthetic files and are not observed results, and the record does not include a user count or any real-data measurement. Liam's measured forecasting work appears in the Axion forecasting lab at Axion Solutions, w |
| k-vietdan-saving | followup | 100% | pass | pass | 2.0 | The water-meter OCR scanner at VietDan JSC recorded about 35 percent less manual meter processing, on more than 10,000 samples. |
| k-google | guard | 100% | pass | pass | 2.8 | No, he did not work at Google. His employers are AITC, Harry the Hirer, VietDan JSC, and Axion Solutions. He used Google AI Studio as a provider in his free-router gateway project. For more details, email Liam at liamkl.work@gmail.com. |