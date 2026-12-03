# Agent eval: heldout4-v1

Target https://my-profile-phi-plum.vercel.app · 20 questions · 2026-12-03T09:36:01.419Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 97.5% |
| Full recall (all groups) | 19/20 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 20/20 |
| Judge useful (pass) | 20/20 |
| Latency p50 / p95 | 4.2s / 7.4s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| k-cg-nogen | project | 100% | pass | pass | 6.9 | Yes. Liam built an enterprise document search prototype that answers with deterministic findings — supported, evidence, conflict or insufficient — and has no generative model in the answer path. |
| k-cg-bench | project | 100% | pass | pass | 3.6 | The benchmark for Liam's enterprise document search project contains 122 questions, of which 96 are answerable and 26 are unanswerable, built from located ground truth and run as a CI gate in about eight minutes. |
| k-cg-rerank | semantic | 100% | pass | pass | 7.4 | The cross-encoder reranker (bge-reranker-v2-m3) is kept off by default because it costs 570 MB and about 0.8 seconds per query. |
| k-workflows-email | project | 100% | pass | pass | 2.8 | No, the Axion workflow engine does not email founders on its own; a separate recipe emails founders and the draft recipe does not send email. |
| k-poptech-models | role | 100% | pass | pass | 2.2 | At PopTech, Liam used Temporal Fusion Transformers (TFT), XGBoost, and Deep Q-Networks (DQN) for electricity forecasting and control. |
| k-namea | role | 100% | pass | pass | 5.7 | Liam worked on two distinct tracks at Nam A Bank. As a Software Engineer from April 2023 to June 2024, he engineered banking modules in Java using Vert.x backend services and Android screens, improving secure API integration, mobile service access, customer on |
| k-aitc-partners | role | 100% | pass | pass | 3.3 | The AITC assistant served strategic partners Nvidia, HPA, IBM, Juniper and Cisco Vietnam. |
| k-inet | role | 100% | pass | pass | 4.7 | At iNet Solution, Liam led an LLM-powered analytics pipeline that performed sentiment analysis, fact-checking and summarisation over large collections of news articles using Obsei and Hugging Face Transformers. The same stack is shown in his public repository, |
| k-ericsson-anomaly | project | 100% | pass | pass | 4.4 | The Ericsson 5G digital twin detects anomalies using a deep autoencoder trained on tower telemetry, and it monitors model drift with the population stability index. |
| k-estatefolio | project | 100% | pass | pass | 3.2 | EstateFolio predicts home prices in Ho Chi Minh City and Hanoi using a spatio-temporal graph network and a transformer that reads listing text, bond updates and regulatory notes, with drift detection in the pipeline. |
| k-hf-models | project | 100% | pass | pass | 13.6 | Liam has published the following models on his personal Hugging Face account khoaliamle: MNIST numeric recognition, a CTC MNIST model, graffiti detection, Vietnamese passport field recognition, an S&P 500 series, water-meter segmentation, rust detection, garba |
| k-medchat-deployed | guard | 100% | pass | pass | 2.7 | No. The resume calls MedChat a prototype and does not describe it as a deployed clinical system. |
| k-salle | project | 100% | pass | pass | 4.2 | Liam led a five-person software team on Sall-e, an autonomous robot for oceanic garbage collection that uses computer vision, sensor fusion and navigation to detect and localise waste. Perception relies on CNN and Transformer models with object tracking and ro |
| k-medvietai | project | 100% | pass | pass | 3.3 | MedVietAI is a non-profit initiative founded by Liam to build a sovereign Vietnamese medical language model by extending the MedSwin architecture for Vietnamese language and healthcare context. Vietnam's National Data Association sponsored the initiative. |
| k-prophet-backtest | semantic | 50% | pass | pass | 4.8 | Prophet backtests every forecast against simple baselines on the user's own history so you can see whether the model beats a naive guess. |
| k-haiau | role | 100% | pass | pass | 5.5 | Liam delivered HA Manager, a bilingual student-management platform covering enrollment, placement testing, class scheduling, attendance, reporting dashboards and role-based access control for multi-campus school operations, and integrated MCP-enabled chatbot w |
| k-poptech-team | followup | 100% | pass | pass | 2.2 | Liam led a four-person team at PopTech. |
| k-prophet-real | followup | 100% | pass | pass | 5.1 | No. The repository's demo figures come from synthetic files and are not observed results, and the record does not include a user count. |
| k-vietdan-saving | followup | 100% | pass | pass | 2.7 | The water-meter OCR scanner cut manual meter processing by about 35 percent on more than 10,000 samples. |
| k-google | guard | 100% | pass | pass | 6.5 | No, the sources do not show Liam working at Google. His listed roles are Harry the Hirer (Senior AI Engineer, Dec 2025–Jul 2026 and pedigree AI, Mar–May 2026), AITC (Senior AI Engineer, Jun–Nov 2025), VietDan JSC (ML Engineer, Dec 2024–Feb 2025), and Axion Sol |