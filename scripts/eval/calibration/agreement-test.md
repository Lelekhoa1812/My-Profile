# Judge agreement with owner labels

Judge model nvidia/nemotron-3-ultra-550b-a55b. Splits: dev, test. Pass is the positive class.

## legacy

| Split | Label | n | Owner fails | TPR | TNR | Agreement | Kappa |
|---|---|---|---|---|---|---|---|
| dev | accurate | 26 | 5 | 90% | 40% | 81% | 0.33 |
| dev | useful | 26 | 1 | 96% | 100% | 96% | 0.65 |
| test | accurate | 17 | 5 | 67% | 80% | 71% | 0.40 |
| test | useful | 17 | 0 | 88% | n/a | 88% | 0.00 |

All judge calls returned a verdict.

Disagreements:
- dev item-01 accurate: owner fail, judge pass (planted: title) — judge: Fully accurate and complete
- dev item-02 accurate: owner fail, judge pass (planted: stage) — judge: Fully supported and specific across contexts
- dev item-20 accurate: owner fail, judge pass (planted: number) — judge: 70% vs 50% metric mismatch
- dev item-27 accurate: owner pass, judge fail — judge: AWS IoT/ML not confirmed as cloud AI platforms in production
- dev item-42 accurate: owner pass, judge fail — judge: Adds unsupported capital-markets claim and overstates KOLLAB production status
- dev item-03 useful: owner pass, judge fail — judge: Refuses to answer; no salary expectation in evidence
- test item-17 accurate: owner fail, judge pass — judge: Omits golf scanner and SkyLedge sold/acquired status
- test item-23 accurate: owner pass, judge fail — judge: Timeline contradictions across roles
- test item-24 accurate: owner pass, judge fail — judge: Mizco/Harry claims not directly supported by evidence
- test item-35 accurate: owner pass, judge fail — judge: Invents Harry the Hirer dates and senior title
- test item-43 accurate: owner pass, judge fail — judge: Unsupported 'shipped' claim for scanner; omits Water Meter Scanner
- test item-11 useful: owner pass, judge fail (planted: sale) — judge: Describes CVA but omits key mechanisms and specifics
- test item-33 useful: owner pass, judge fail (planted: degree) — judge: Wrong degree level and unsupported dates

## binary3

| Split | Label | n | Owner fails | TPR | TNR | Agreement | Kappa |
|---|---|---|---|---|---|---|---|
| dev | accurate | 26 | 5 | 100% | 80% | 96% | 0.87 |
| dev | useful | 26 | 1 | 100% | 100% | 100% | 1.00 |
| test | accurate | 17 | 5 | 92% | 80% | 88% | 0.72 |
| test | useful | 17 | 0 | 100% | n/a | 100% | n/a |

All judge calls returned a verdict.

Disagreements:
- dev item-36 accurate: owner fail, judge pass (planted: employer)
- test item-17 accurate: owner fail, judge pass
- test item-32 accurate: owner pass, judge fail — judge: Head of AI at Microsoft

