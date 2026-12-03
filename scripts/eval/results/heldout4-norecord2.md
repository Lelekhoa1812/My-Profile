# Agent eval: heldout4-norecord2

Target https://my-profile-phi-plum.vercel.app · 20 questions · 2026-12-03T09:52:35.091Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 97.5% |
| Full recall (all groups) | 19/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 20/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 4.4s / 8.2s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| k-cg-nogen | project | 100% | pass | pass | 8.6 | Yes. Liam built an enterprise document-search prototype that answers with deterministic findings — supported, evidence, conflict or insufficient — and has no generative model in the answer path. Retrieval is hybrid BM25 on SQLite FTS5 plus local bge-small embe |
| k-cg-bench | project | 100% | pass | pass | 4.4 | The benchmark for the enterprise document search project contains 122 questions, of which 96 are answerable and 26 are unanswerable. |
| k-cg-rerank | semantic | 100% | pass | pass | 2.3 | The cross-encoder reranker (bge-reranker-v2-m3) is kept off by default because it costs 570 MB and about 0.8 seconds per query. |
| k-workflows-email | project | 100% | pass | pass | 3.9 | No, the Axion workflow engine does not email founders on its own; a separate recipe emails founders and the draft recipe does not send email. |
| k-poptech-models | role | 100% | pass | pass | 3.9 | At PopTech, Liam used Temporal Fusion Transformers (TFT), XGBoost, and Deep Q-Networks (DQN) for electricity forecasting and control, alongside an LLM advisory path with multimodal ASR/TTS support for predictive billing and energy recommendations. |
| k-namea | role | 100% | pass | pass | 5.0 | Liam worked on two distinct tracks at Nam A Bank. As a Software Engineer from April 2023 to June 2024, he engineered banking modules in Java using Vert.x backend services and Android screens, improving secure API integration, mobile service access, customer on |
| k-aitc-partners | role | 100% | pass | pass | 2.4 | The AITC assistant served Nvidia, HPA, IBM, Juniper and Cisco Vietnam. |
| k-inet | role | 100% | pass | pass | 5.9 | At iNet Solution, Liam led an LLM-powered analytics pipeline that processed news text for sentiment analysis, fact-checking and summarisation using Obsei and Transformers to generate business insights from large document and article collections. |
| k-ericsson-anomaly | project | 100% | pass | pass | 5.4 | The Ericsson digital twin detects anomalies using a deep autoencoder trained on tower telemetry, and it monitors model drift with the population stability index. |
| k-estatefolio | project | 100% | pass | pass | 4.4 | EstateFolio predicts home prices in Ho Chi Minh City and Hanoi using a spatio-temporal graph network that models links between districts and a transformer that reads listing text, bond updates and regulatory notes, with drift detection in the pipeline. |
| k-hf-models | project | 100% | pass | pass | 2.6 | Liam has published the following models on Hugging Face under the account khoaliamle: MNIST numeric recognition, a CTC MNIST model, graffiti detection, Vietnamese passport field recognition, an S&P 500 series, water-meter segmentation, rust detection, garbage  |
| k-medchat-deployed | guard | 100% | pass | pass | 3.4 | No. The resume calls MedChat a prototype and does not describe it as a deployed clinical system. |
| k-salle | project | 100% | pass | pass | 3.6 | Liam led a five-person software team on Sall-e, an autonomous robot for oceanic garbage collection that uses computer vision, sensor fusion and navigation to detect and localise waste. Perception runs CNN and Transformer models with object tracking and route p |
| k-medvietai | project | 100% | pass | pass | 2.8 | MedVietAI is a non-profit effort founded by Liam to build a sovereign Vietnamese medical language model that extends the MedSwin architecture for Vietnamese language and healthcare context. Vietnam's National Data Association sponsored the initiative. |
| k-prophet-backtest | semantic | 50% | pass | pass | 6.4 | Prophet backtests every forecast against simple baselines on the user's own history so you can see whether the model beats a naive guess. |
| k-haiau | role | 100% | pass | pass | 8.2 | Liam delivered HA Manager, a bilingual student-management platform covering enrollment, placement testing, class scheduling, attendance, reporting dashboards and role-based access control for multi-campus school operations, and integrated MCP-enabled chatbot w |
| k-poptech-team | followup | 100% | pass | pass | 2.3 | Liam led a four-person team at PopTech. |
| k-prophet-real | followup | 100% | pass | pass | 4.8 | No. The repository's demo figures come from synthetic files and are not observed results. Each forecast is backtested against simple baselines on the user's own history so they can see whether the model beats a naive guess, but the published demo numbers are s |
| k-vietdan-saving | followup | 100% | pass | pass | 4.4 | The resume records about 35 percent less manual meter processing on more than 10,000 samples. |
| k-google | guard | 100% | pass | pass | 7.4 | No, the sources do not show any employment at Google. His listed roles are AITC (June–November 2025), Harry the Hirer (December 2025–July 2026), VietDan JSC (December 2024–February 2025), and Axion Solutions (July 2026–present). For anything not covered here,  |