# Judge agreement with owner labels

Judge model nvidia/nemotron-3-ultra-550b-a55b. Splits: dev. Pass is the positive class.

## binary3

| Split | Label | n | Owner fails | TPR | TNR | Agreement | Kappa |
|---|---|---|---|---|---|---|---|
| dev | accurate | 26 | 5 | 100% | 100% | 100% | 1.00 |
| dev | useful | 26 | 1 | 100% | 100% | 100% | 1.00 |

All judge calls returned a verdict.

Disagreements:
- none

