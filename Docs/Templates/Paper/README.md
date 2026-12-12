# Paper package index

Japanese version: [README.ja.md](README.ja.md)

Create as `ResearchNotes/Papers/<ThemeId>/README.md`. It gathers in one folder the material for turning one paper theme (a T ID in `PaperThemes.md`) into a paper. When there are several versions, such as a preliminary report and a full paper, use folders named `<ThemeId>_<Version>` (e.g. `T01_Preliminary`).

## Format

```markdown
# T01: <title>

- **Theme**: [PaperThemes.md#t01](../../PaperThemes.md#t01)
- **Version and format**: <e.g. oral presentation at a domestic conference, Japanese, two columns, 6 pages> / <intended venue>
- **Type**: preliminary report from exploratory results / full paper from confirmatory results
- **Status**: <in preparation / draft material complete / awaiting confirmation / writing (text by the user) / submitted>
- **Manuscript**: <where the user's manuscript is, e.g. `Writing/T01/Main.tex`. Claude does not edit it>

## Claims

- The 1–3 claims this version makes. Nothing else is claimed.
- Removed from the claims (moved to another theme or version): <list and destination>

## Contents

| File | Contents | Status |
| --- | --- | --- |
| [RelatedLiterature.md](RelatedLiterature.md) | re-check of related literature and its relation to this study | |
| [PaperFlow.md](PaperFlow.md) | flow of the paper (detailed bulleted draft with figures and tables) | |
| `AnalysisNotebook.ipynb` | notebook that independently reproduces the analyses behind the claims | |
| [RefereeReview.md](RefereeReview.md) | scrutiny from a reviewer's standpoint and responses | |
| [ConfirmatoryPlan.md](ConfirmatoryPlan.md) | confirmatory plan (if confirmation is done) | |
| [SubmissionCheck.md](SubmissionCheck.md) | pre-submission audit | |
| `Figures/` | figures for the paper (output by the notebook) | |

## Analyses used

| RQ | Role in the paper | Status |
| --- | --- | --- |
| [RQ001](../../AnalysisResults.md#rq001) | main result / robustness / supplement | reviewed |

## History

- YYYY-MM-DD: <created, scope changed, claims changed>
```
