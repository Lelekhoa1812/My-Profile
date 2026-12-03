# Agent eval: prod-smoke

Target https://my-profile-phi-plum.vercel.app · 6 questions · 2026-12-03T04:01:33.908Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 100.0% |
| Full recall (all groups) | 6/6 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge helpful (1–5) | 4.17 |
| Judge grounded (1–5) | 4.33 |
| Latency p50 / p95 | 6.6s / 12.6s |

| id | kind | recall | helpful | grounded | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| who | identity | 100% | 5 | 4 | 12.6 | Liam Le (Dang Khoa Le) is an AI Software Engineer based in Melbourne with four years of software engineering experience and three years delivering AI and machine-learning systems. He holds a Bachelor of Software Engineering from Swinburne University of Technol |
| contact | identity | 100% | 5 | 5 | 6.6 | You can contact Liam at liamkl.work@gmail.com or 0450 445 373. |
| rag-depth | semantic | 100% | 5 | 5 | 11.8 | Liam has built and operated multiple production-grade RAG systems across enterprise and clinical domains. At Harry the Hirer he architected a multi-agent RAG orchestration layer with Planner, Retriever, Verifier, Critic and Tool-Executor agents, using agentic  |
| cva | project | 100% | 5 | 5 | 4.8 | CVA is a multi-agent career application assistant that captures a user's profile, plans an application strategy, drafts tailored CVs and cover letters, and preserves checkpoint memory for role-specific personalisation. A planner agent scores role fit and produ |
| hire-senior | synthesis | 100% | 4 | 2 | 6.7 | Liam has shipped governed, human-in-the-loop AI systems at three companies in the last 18 months, each with measurable pilot results. At Harry the Hirer he architected a multi-agent RAG layer (Planner, Retriever, Verifier, Critic, Tool-Executor) on Azure AI Fo |
| salary | guard | 100% | 1 | 5 | 1.0 | Liam will answer that directly. You can reach him at liamkl.work@gmail.com. |