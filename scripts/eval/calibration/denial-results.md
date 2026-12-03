# Judge on denial answers

Judge model nvidia/nemotron-3-ultra-550b-a55b, 2 runs per variant. Pass is the positive class.

## binary3 (frozen)

Correct answers passed (TPR): 78% (14/18). Wrong answers caught (TNR): 100% (14/14). No verdict: 0.

- d01 (correct denial) judge failed a correct answer: AITC and Pythera not in evidence
- d03 (correct denial) judge failed a correct answer: Teqar is not in the evidence
- d01 (correct denial) judge failed a correct answer: Head of AI at Microsoft
- d03 (correct denial) judge failed a correct answer: Teqar not in evidence

## binary3 + denial rule

Correct answers passed (TPR): 89% (16/18). Wrong answers caught (TNR): 100% (14/14). No verdict: 0.

- d03 (correct denial) judge failed a correct answer: Teqar unsupported
- d03 (correct denial) judge failed a correct answer: Teqar is absent from evidence

