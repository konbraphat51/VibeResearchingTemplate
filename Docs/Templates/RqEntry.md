# RQ entry

Japanese version: [RqEntry.ja.md](RqEntry.ja.md)

For each RQ, add one row to the overview table and one "Proposal" section to `ResearchNotes/ResearchQuestions.md`. Rewrite the table row every time the RQ's status changes.

## Overview table row

```markdown
| RQ001 | <title (the question, short)> | <axis/batch: e.g. "retention/B03"> | <status> | <verdict> | <main data> | <themes: T01, T04 / —> | [result](AnalysisResults.md#rq001) |
```

- **Status**: `proposed` → `in progress` → `provisional` (run, not yet reviewed) → `reviewed`. Also `on hold` and `rejected` (give the reason in the proposal section).
- **Verdict**: `supported` / `not supported` / `equivalent to zero` / `inconclusive` / `descriptive only` / `—` (not run). The verdict is exploratory by default; do not rephrase it as stronger.
- **Result**: when the analysis starts, create its section in `AnalysisResults.md` and link to it.

## Proposal section

```markdown
<a id="rq001"></a>

### RQ001: <title>

- **Question**: one sentence.
- **Background and hypotheses**: the theory tested or rival hypotheses (author year, by `Literature.md` key). Which result each hypothesis predicts.
- **Novelty**: what is new in this field; the difference from the closest prior work.
- **Data needed**: data source (ID in `DataSources.md`), period, unit. Whether new collection is needed.
- **Expected confounders**: variables to control, the baseline of comparison.
- **Meaning of a null result**: what can be said if no effect appears (prefer questions where a null is also informative).
- **Proposed on, origin**: YYYY-MM-DD; which request, work or earlier RQ it came from.
```

## Rules for proposing

- Check the overview table so the RQ does not duplicate an existing one.
- RQs that leave the axis (interest) the user gave are marked as such and listed separately.
- When asked to diverge ("new approaches too"), state what is new: a new cut of the data, a new theory or a new method.
