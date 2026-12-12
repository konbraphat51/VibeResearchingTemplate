# Analysis result entry

Japanese version: [AnalysisResultEntry.ja.md](AnalysisResultEntry.ja.md)

Add one section per RQ to `ResearchNotes/AnalysisResults.md`. Keep the sections in RQ ID order. Also add one row to the overview table at the top.

## Overview table row

```markdown
| [RQ001](#rq001) | <title> | <status: provisional / reviewed> | <verdict> | <main result in one sentence (estimate [interval], n)> | <YYYY-MM-DD> |
```

## Section format

```markdown
<a id="rq001"></a>

## RQ001: <title>

- **Status**: provisional / reviewed (YYYY-MM-DD, the review's main point in one line)
- **Analysis type**: exploratory / confirmatory (if confirmatory, link to the plan)
- **Proposal**: [ResearchQuestions.md#rq001](ResearchQuestions.md#rq001)
- **Code**: `Src/ResearchKit/Analyses/Rq001<Name>.py`, run with `uv run research analyze RQ001`
- **Source of the numbers**: RQ001 in `Results.json` (commit `<short SHA>`, YYYY-MM-DD)

### Design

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

### Interpretation

- Which hypotheses are supported and which are not.
- **What this does not show**: causation, generalization, interpretation of meaning and anything else this result does not license.
- Relation to other RQs (by link).

### Limitations

- Sample bias, validity of measurement, power, the fact that it is exploratory.

### Corrections

- YYYY-MM-DD: <what changed, from which value to which value; cause (fix commit, PendingReruns ID)>
```

## Rules for writing

- The status stays `provisional` until the review (`rq-reviewer`) passes. Do not put its numbers in `PaperThemes.md` or anywhere outward-facing.
- Copy numbers only from the output of `uv run research results show RQ001`.
- If word lists or definitions were changed after seeing results, report both versions and say that they changed.
