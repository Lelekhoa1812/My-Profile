# Denial rule against the frozen judge prompt

Why: the golden set kept showing correct denials ("No, he was not CTO") failing on the very claim they deny. The quoted-to-deny rule (`DENIAL_RULE` in `scripts/eval/judge.ts`) tells the judge not to treat a quoted, denied claim as one the answer makes.

**Denial set** (`denial.json`, 16 constructed answers with known truth, 2 runs each, `denial-results.md`):

| Prompt | Correct answers passed | Wrong answers caught |
|---|---|---|
| Frozen binary3 | 78% (14/18) | 100% (14/14) |
| Binary3 + denial rule | 89% (16/18) | 100% (14/14) |

**Owner-labelled set** (43 answers, 10 wrong, dev and test, 3 runs; the test split was re-run, so it is no longer a single-shot figure):

| Prompt | Wrong answers caught (of 10, per run) | Mean |
|---|---|---|
| Frozen binary3 | 9, 9, 10 | 9.3 |
| Binary3 + denial rule | 7, 8, 9 | 8.0 |

The rule misses more of the swapped-employer and swapped-sale errors (items 11 and 36) while fixing the "Head of AI" refusal only some of the time. A judge that fails a correct refusal is a nuisance; one that passes a wrong answer is the failure the judge exists to catch, so the frozen prompt stays the default. The rule remains available with `EVAL_JUDGE_DENIALS=1`.

Limits: 16 and 43 answers, 3 runs, a judge that is not deterministic at temperature 0. Treat a one-answer difference as noise.
