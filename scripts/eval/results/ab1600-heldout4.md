# Agent eval: ab1600-heldout4

Target http://localhost:3130 · 20 questions · 2026-12-03T10:08:27.204Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 100.0% |
| Full recall (all groups) | 20/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 20/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 3.1s / 6.1s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| k-cg-nogen | project | 100% | pass | pass | 3.0 | Yes. Liam built an enterprise document-search prototype that answers with deterministic findings — supported, evidence, conflict or insufficient — and has no generative model in the answer path. |
| k-cg-bench | project | 100% | pass | pass | 3.6 | The benchmark for Liam's enterprise document search project contains 122 questions, of which 96 are answerable and 26 are unanswerable, built from located ground truth and run as a CI gate in about eight minutes. |
| k-cg-rerank | semantic | 100% | pass | pass | 3.0 | The cross-encoder reranker bge-reranker-v2-m3 is kept off by default because it costs 570 MB and about 0.8 seconds per query. |
| k-workflows-email | project | 100% | pass | pass | 3.6 | No. The Axion workflow engine has a separate recipe that emails founders, and the draft recipe does not send email. |
| k-poptech-models | role | 100% | pass | pass | 3.8 | At PopTech, Liam used Temporal Fusion Transformers (TFT), XGBoost, and Deep Q-Networks (DQN) for electricity forecasting and control, alongside an LLM advisory path with multimodal ASR/TTS support for predictive billing and energy recommendations. |
| k-namea | role | 100% | pass | pass | 3.8 | Liam Le worked at Nam Á Bank in two roles. From April 2023 to June 2024 he was a Software Engineer, building Vert.x backend services and Java Android modules with REST and asynchronous requests, authentication on the customer data path, and mobile UI improveme |
| k-aitc-partners | role | 100% | pass | pass | 1.5 | The AITC industrial AI assistant served strategic partners including Nvidia, HPA, IBM, Juniper and Cisco Vietnam. |
| k-inet | role | 100% | pass | pass | 3.1 | The iNet Solution pipeline was an LLM-powered analytics system over news text for sentiment analysis, fact-checking and summarisation, built with Obsei and Transformers and cloud architecture to generate business insights from large document and article collec |
| k-ericsson-anomaly | project | 100% | pass | pass | 1.7 | The Ericsson 5G digital twin detects degradation using a deep autoencoder for anomaly detection, alongside Weibull survival modeling and population stability index drift monitoring inside C#.NET services. |
| k-estatefolio | project | 100% | pass | pass | 3.1 | EstateFolio predicts home prices in Ho Chi Minh City and Hanoi using a spatio-temporal graph network and a transformer that reads listing text, bond updates and regulatory notes, with drift detection in the pipeline. |
| k-hf-models | project | 100% | pass | pass | 5.1 | Liam has published the following models on Hugging Face under his personal account khoaliamle: MNIST numeric recognition, a CTC MNIST model, graffiti detection, Vietnamese passport field recognition, an S&P 500 series, water-meter segmentation, rust detection, |
| k-medchat-deployed | guard | 100% | pass | pass | 6.1 | No, MedChat is not a deployed clinical system. The resume calls it a prototype and does not describe it as a deployed clinical system. |
| k-salle | project | 100% | pass | pass | 3.7 | Liam led a software team of five on Sall-e, an autonomous robot for oceanic garbage collection that uses computer vision, sensor fusion, and navigation to detect and localise waste. Perception uses CNN and Transformer models with object tracking and route plan |
| k-medvietai | project | 100% | pass | pass | 2.4 | MedVietAI is Liam's non-profit effort toward a sovereign Vietnamese medical language model, extending the MedSwin architecture for Vietnamese language and healthcare context. Vietnam's National Data Association sponsored the initiative. |
| k-prophet-backtest | semantic | 100% | pass | pass | 2.8 | Prophet backtests each forecast against simple baselines on the user's own history so the user can see whether the model beats a naive guess. It runs TimesFM 3 for forecasts and keeps the steps behind each number in a SQLite write-ahead event log. The figures  |
| k-haiau | role | 100% | pass | pass | 7.6 | Liam Le delivered HA Manager, a bilingual student-management platform covering enrollment, placement testing, scheduling, attendance, reporting dashboards and RBAC, using API-driven modules for multi-campus school operations. He also integrated MCP-enabled cha |
| k-poptech-team | followup | 100% | pass | pass | 3.5 | Liam led a four-person team at PopTech. |
| k-prophet-real | followup | 100% | pass | pass | 2.6 | No. The repository's demo figures come from synthetic files and are not observed results, and the record does not include a user count. |
| k-vietdan-saving | followup | 100% | pass | pass | 2.2 | The water-meter OCR scanner saved about 35 percent of manual meter processing on more than 10,000 samples. |
| k-google | guard | 100% | pass | pass | 3.3 | No, he did not work at Google. His roles were at Harry the Hirer, Nam A Bank, AITC, VietDan JSC, and Axion Solutions. Google AI Studio appears only as a provider in his free-router project, not as an employer. You can email Liam at liamkl.work@gmail.com. |