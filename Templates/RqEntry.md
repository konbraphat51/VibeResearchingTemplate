# RQ entry

Japanese version: [RqEntry.ja.md](RqEntry.ja.md)

Everything about one RQ — the question, its value, the method, the results, their interpretation and implications — is **one section**. The sections live in part files of ten RQs each, `ResearchNotes/Rqs/Rq001to010.md`, `Rq011to020.md`, …, so that no file grows too large. `ResearchNotes/ResearchQuestions.md` keeps one index row per RQ.

## Part files

- RQ number `n` goes to the part file of its block of ten: `RQ001`–`RQ010` → `Rq001to010.md`, `RQ011`–`RQ020` → `Rq011to020.md`, and so on. Create the part file when its first RQ is proposed.
- Keep the sections in ID order. Never move an RQ to another part; IDs are never reused or renumbered.
- A part file starts with the title, the link to the Japanese or English twin if any, a link to the index, and a summary table with one row per RQ (shown below). Update that row whenever the section changes.

```markdown
# RQ001–RQ010

Index and batches: [ResearchQuestions.md](../ResearchQuestions.md)

## Summary

| RQ | Question | Prediction from the literature | Finding | Verdict |
| --- | --- | --- | --- | --- |
| [RQ001](#rq001) | <the question in one sentence> | <what theory predicts, by `Literature.md` key> | <main finding in one sentence (estimate [lower, upper], n); — if not run> | <verdict> |
```

## Index row (in `ResearchQuestions.md`)

```markdown
| [RQ001](Rqs/Rq001to010.md#rq001) | <title (the question, short)> | <axis/batch: e.g. "retention/B03"> | <status> | <verdict> | <main data> | <themes: T01, T04 / —> | <finding in one sentence, or —> |
```

- **Status**: `proposed` → `in progress` → `provisional` (run, not yet reviewed) → `reviewed`. Also `on hold` and `rejected` (give the reason in the section).
- **Verdict**: `supported` / `not supported` / `equivalent to zero` / `inconclusive` / `descriptive only` / `—` (not run). Do not rephrase it as stronger.
- Rewrite the row every time the status, verdict or finding changes.

## Section format

Write the first part at proposal time, and add the rest as the work proceeds. Mark the parts not yet written as `—`.

```markdown
<a id="rq001"></a>

## RQ001: <title>

- **Status**: proposed / in progress / provisional / reviewed (YYYY-MM-DD, the review's main point in one line)
- **Code**: `Src/ResearchKit/Analyses/Rq001<Name>.py`, run with `uv run research analyze RQ001`
- **Source of the numbers**: RQ001 in `Results.json` (commit `<short SHA>`, YYYY-MM-DD)
- **Proposed on, origin**: YYYY-MM-DD; which request, work or earlier RQ it came from.

### Question and value

- **Question**: one sentence.
- **Background and hypotheses**: the theory tested or rival hypotheses (author year, by `Literature.md` key). Which result each hypothesis predicts.
- **Novelty**: what is new in this field; the difference from the closest prior work.
- **Value**: who would change a view, a decision or a design if the answer were known, and how. If the answer is null, what is learned (prefer questions where a null is also informative).
- **Data needed**: data source (ID in `DataSources.md`), period, unit. Whether new collection is needed.
- **Expected confounders**: variables to control, the baseline of comparison.

### Method

- **Data and sample**: data source, period, inclusion criteria, what was excluded, unit and count.
- **Outcome**: the definition as it is (no vague words).
- **Predictors and baseline**: what is compared with what; why that baseline.
- **Model**: method (as published, or what differs), controls, clusters, handling of multiple comparisons.
- **Robustness checks**: another sample, another definition, values without the top units, etc.
- **Fixed in advance**: word lists, decision rules, thresholds, and the SHA of the commit that fixed them.

### Results

- Estimate [95% interval], n (unit), one line per main comparison.
- Results of the robustness checks. Checks that failed get the same weight.
- Figure: `Figures/RQ001_<Name>.png` (if any)

### Interpretation and implications

- **Interpretation**: which hypotheses are supported and which are not.
- **What this does not show**: causation, generalization, interpretation of meaning and anything else this result does not license.
- **Implications**: what follows for the field, for the design or the decision named under Value, for other RQs and for paper themes (by link: RQ IDs, `T01`).

### Limitations

- Sample bias, validity of measurement, power.

### Corrections

- YYYY-MM-DD: <what changed, from which value to which value; cause (fix commit, PendingReruns ID)>
```

## Rules for proposing

- Check the index table so the RQ does not duplicate an existing one.
- RQs that leave the axis (interest) the user gave are marked as such and listed separately.
- When asked to diverge ("new approaches too"), state what is new: a new cut of the data, a new theory or a new method.

## Rules for writing results

- Do not mark an RQ as exploratory or confirmatory. Only if the user explicitly asked for that split, add `- **Analysis type**: exploratory / confirmatory (link to the plan)` below **Status**.
- The status stays `provisional` until the review (`rq-reviewer`) passes. Do not put its numbers in `PaperThemes.md` or anywhere outward-facing.
- Copy numbers only from the output of `uv run research results show RQ001`.
- If word lists or definitions were changed after seeing results, report both versions and say that they changed.
