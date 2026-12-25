# Confirmatory plan (preregistration)

Japanese version: [ConfirmatoryPlan.ja.md](ConfirmatoryPlan.ja.md)

**Use only when the user explicitly asks for a confirmatory plan, preregistration or freeze** (`CLAUDE.md` §3 rule 8).

Create as `ResearchNotes/Papers/<ThemeId>/ConfirmatoryPlan.md`. A plan for testing hypotheses from exploration once, on data not yet read. Commit it **before** reading the confirmatory data; on the user's instruction, add a freeze tag (e.g. `t01-freeze`). The git commit time is the registration time. Only the user decides to add the freeze tag and to start collecting confirmatory data.

The plan must be auditable alone (see "Self-containment" in [README.md](README.md)): copy what it rests on instead of pointing to other notes; keep source pointers for tracing only.

## Format

```markdown
# Confirmatory plan for T01

- **Status**: draft / frozen (tag `<name>`, YYYY-MM-DD) / run
- **Basis**: every hypothesis and design choice in this plan comes from exploratory data (say so).

## 1. Claims and hypotheses

| ID | Hypothesis (with direction) | Primary / secondary | Explanation it supports | Explanation it does not support | Exploratory evidence (copied: RQ, question, data, n, estimate [interval], review status) |
| --- | --- | --- | --- | --- | --- |
| H1 | | primary | | | |

- Do not include hypotheses that reach the same conclusion whatever the result.
- It was checked that the word lists and definitions expressing a hypothesis do not fix the result by definition (say how).
- The word lists, codes and thresholds the hypotheses use, in full (or file path and commit).
- Full citations of works cited as the basis of a hypothesis. Source pointers: <document#anchor, copy date, commit>.

## 2. Data

- **Data source and range**: the confirmatory data root, or a fixed range of a random order. How it is separated from the exploratory data, and the reason (copy the decision; the `DEC-` ID is only a pointer).
- **Inclusion criteria**: unit, conditions for exclusion.
- **Expected counts**: per unit (mainly the number of units that determine precision).
- **Reading restrictions**: until the run condition is met, read nothing but counts. Check whether the condition is met by counts only.

## 3. Variables

- Outcome, predictors, covariates. The module and commit that fix their definitions.

## 4. Analysis

- Model, clusters, exact command (`uv run research analyze --data-root <confirmatory> RQnnn`), keys of the results.
- Code to freeze: module, class, commit. The `module_hash` at run time must match.

## 5. Inference criteria

- Significance level, one- or two-sided.
- Family of tests and correction (Holm by default). Number of tests in the family.
- Smallest effect size of interest (SESOI) and its basis.
- Verdict: **supported** (significant in the predicted direction after correction) / **equivalent to zero** (the 90% TOST interval lies inside the SESOI) / **inconclusive** (otherwise).

## 6. Power and run condition

- Exploratory estimate and standard error, expected confirmatory sample size, power for the effect itself and for half of it (estimated with unit clusters).
- **Condition for running**: <e.g. when N videos containing the target comments are reached>. Value and basis.
- Expected time when the condition is met.
- Run once. Do not stop or extend after looking at results.

## 7. Sensitivity analyses fixed in advance

- Concentration on a few units (drop the top units, one vote per unit).
- Other definitions, other baselines.

## 8. Reported as description (not tested)

- Changes over time and the like. How intervals are computed.

## 9. Lists for human reading

- How items whose meaning must be checked are exported (location, count, seed, masking). The user reads them.

## 10. Deviations

- Empty at registration. If the work departs from the plan after freezing, record date, content and reason, and report the affected tests as exploratory.
```
