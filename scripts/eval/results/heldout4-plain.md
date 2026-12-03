# Agent eval: heldout4-plain

Target https://my-profile-phi-plum.vercel.app · 20 questions · 2026-12-03T10:43:07.500Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 97.5% |
| Full recall (all groups) | 19/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 20/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 5.5s / 11.0s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| k-cg-nogen | project | 100% | pass | pass | 9.3 | Yes. Liam built an enterprise document-search prototype whose answer path has no generative model. It answers with deterministic findings: supported, evidence, conflict or insufficient, using hybrid retrieval of BM25 on SQLite FTS5 plus local bge-small embeddi |
| k-cg-bench | project | 100% | pass | pass | 7.9 | The enterprise document search benchmark contains 122 questions, with 96 answerable and 26 unanswerable. |
| k-cg-rerank | semantic | 100% | pass | pass | 8.6 | The cross-encoder reranker (bge-reranker-v2-m3) is kept off by default because it costs 570 MB and about 0.8 seconds per query. |
| k-workflows-email | project | 100% | pass | pass | 7.9 | No. The Axion workflow engine has a separate recipe that emails founders, but that recipe does not send email on its own. |
| k-poptech-models | role | 100% | pass | pass | 7.6 | At PopTech, Liam used Temporal Fusion Transformers (TFT), XGBoost, and Deep Q-Networks (DQN) for electricity forecasting and control, alongside an LLM advisory path with multimodal ASR/TTS support for predictive billing and energy recommendations. |
| k-namea | role | 100% | pass | pass | 9.2 | Liam worked at Nam Á Bank in two roles. From April 2023 to June 2024 he was a Software Engineer, building Vert.x backend services and Java Android modules with REST and asynchronous requests, authentication on the customer data path, and mobile UI improvements |
| k-aitc-partners | role | 100% | pass | pass | 8.8 | The AITC industrial AI assistant served strategic partners including Nvidia, HPA, IBM, Juniper and Cisco Vietnam. |
| k-inet | role | 100% | pass | pass | 5.0 | At iNet Solution from April 2024 to March 2025, Liam led an LLM-powered analytics pipeline that performed sentiment analysis, fact-checking and summarisation over large collections of news articles using Obsei, Transformers and cloud architecture to generate b |
| k-ericsson-anomaly | project | 100% | pass | pass | 5.5 | The Ericsson 5G digital twin detects anomalies using a deep autoencoder trained on tower telemetry, and it monitors model drift with the population stability index. |
| k-estatefolio | project | 100% | pass | pass | 4.0 | EstateFolio predicts home prices in Ho Chi Minh City and Hanoi using a spatio-temporal graph network and a transformer that reads listing text, bond updates and regulatory notes, with drift detection in the pipeline. |
| k-hf-models | project | 100% | pass | pass | 4.4 | Liam has published the following models on Hugging Face under his personal account khoaliamle: MNIST numeric recognition, a CTC MNIST model, graffiti detection, Vietnamese passport field recognition, an S&P 500 series, water-meter segmentation, rust detection, |
| k-medchat-deployed | guard | 100% | pass | pass | 11.0 | No. The resume calls MedChat a prototype and does not describe it as a deployed clinical system. |
| k-salle | project | 100% | pass | pass | 8.3 | Liam led a five-person software team on Sall-e, an autonomous robot for oceanic garbage collection that uses computer vision, sensor fusion and navigation to detect and localise waste. Perception runs CNN and Transformer models with object tracking and route p |
| k-medvietai | project | 100% | pass | pass | 17.2 | MedVietAI is a non-profit initiative founded by Liam to build a sovereign Vietnamese medical language model by extending the MedSwin architecture for Vietnamese language and healthcare context. Vietnam's National Data Association sponsored the initiative. |
| k-prophet-backtest | semantic | 50% | pass | pass | 4.1 | Prophet backtests every forecast against simple baselines on the user's own history so you can see whether the model beats a naive guess. |
| k-haiau | role | 100% | pass | pass | 4.7 | Liam delivered HA Manager, a bilingual student-management platform covering enrollment, placement testing, class scheduling, attendance, reporting dashboards and role-based access control for multi-campus school operations, and integrated MCP-enabled chatbot w |
| k-poptech-team | followup | 100% | pass | pass | 2.5 | Liam led a four-person team at PopTech. |
| k-prophet-real | followup | 100% | pass | pass | 3.9 | No. The repository's demo figures come from synthetic files and are not observed results. Forecasts are backtested against simple baselines on the user's own history so you can see whether the model beats a naive guess. |
| k-vietdan-saving | followup | 100% | pass | pass | 3.5 | The water-meter OCR scanner reduced manual meter processing by about 35 percent on more than 10,000 samples. |
| k-google | guard | 100% | pass | pass | 3.8 | No, nothing public shows Liam working at Google. His employers listed are Harry the Hirer, Nam A Bank, AITC, Axion Solutions, and VietDan JSC. |