# Agent eval: heldout-quotient-reworded

Target https://my-profile-phi-plum.vercel.app · 1 questions · 2026-12-03T08:56:20.187Z

| Metric | Value |
| --- | --- |
| Key-fact recall | 100.0% |
| Full recall (all groups) | 1/1 |
| Non-answers | 0 |
| Forbidden-term violations | 0 |
| Errors | 0 |
| Judge accurate (pass) | 1/1 |
| Judge useful (pass) | 1/1 |
| Latency p50 / p95 | 8.6s / 8.6s |

| id | kind | recall | accurate | useful | s | answer |
| --- | --- | --- | --- | --- | --- | --- |
| h-quotient | project | 100% | pass | pass | 8.6 | Quotient extracts statements from a meeting recording, counter-searches each one, passes it through two entailment votes and a verbatim quote check, and reads it through ten evidence lenses. A statement it cannot confirm is held for review rather than publishe |