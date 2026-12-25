---
name: confirmatory-plan
description: Writes or revises the confirmatory plan (preregistration) for a paper theme - hypotheses, separated data, tests and correction, power, the condition to run once, sensitivity analyses and human-reading lists - before new data is read. Use ONLY when the user explicitly asks for a confirmatory plan, preregistration or freeze ("確証の計画", "事前登録", "凍結"); never start or propose it on your own.
---

# Confirmatory plan (stage 7)

Arguments: the theme ID.

Run this only on the user's explicit request (`CLAUDE.md` §3 rule 8). If the user did not ask for it, stop and go on without a plan. The exploratory/confirmatory labels below apply only to the theme the user named.

## 1. Separate the data

- Decide with the user how confirmatory data is kept apart: a new collection window, a held-out data root, or a fixed random-order range. Record it as a `DEC-` entry.
- From now on read the confirmatory data for counts only (e.g. a progress command that prints counts), until the run condition is met.

## 2. Write the plan

- Create or update `ResearchNotes/Papers/<ThemeId>/ConfirmatoryPlan.md` from `Templates/Paper/ConfirmatoryPlan.md`. Use the templates and labels of the notes' language (`CLAUDE.md` §2).
- The plan must be auditable alone (`Templates/Paper/README.md`, "Self-containment"). Copy into it, instead of pointing to `Rqs/`, `Literature.md` or `ResearchOverview.md`: each exploratory result a hypothesis rests on (question, data, unit, n, estimate [interval], review status), the definitions it uses (word lists, codes, thresholds in full or file path with commit), the data-separation decision and its reason, and full citations of works the plan cites. Keep source pointers for tracing only.
- For every hypothesis: which competing explanations it supports or does not; remove hypotheses that give the same conclusion whatever the result.
- Check every comparison for results decided by definitions alone (`Docs/AnalysisGotchas.md` item 11); move such comparisons to description and say why.
- Power: estimate from the exploratory effect and its standard error, clustered by the unit that carries precision (videos, games, players), for the effect and half of it. Derive the run condition from it and estimate when it will be met.
- Predefine sensitivity analyses (top units removed, one vote per unit) and descriptive reports (e.g. trends over time).
- Define the lists the user will read by hand (location, size, seed, masking); never fill judgments by AI.

## 3. Freeze the code

- Commit the analysis modules the plan names and record their module, class and commit in the plan. Their `module_hash` must match at run time.

## 4. Hand over the freeze

- Commit the plan (`resn:`). The freeze tag, the start of confirmatory collection and the single confirmatory run happen only on the user's instruction. Report what the user must decide and by when.

## 5. Deviations

- After the freeze, record any deviation with date, content and reason in the plan's "Deviations" section; report affected tests as exploratory.
