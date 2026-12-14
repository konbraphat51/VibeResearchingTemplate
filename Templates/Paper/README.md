# Paper package index

Japanese version: [README.ja.md](README.ja.md)

Create as `ResearchNotes/Papers/<ThemeId>/README.md`. It gathers in one folder the material for turning one paper theme (a T ID in `PaperThemes.md`) into a paper. When there are several versions, such as a preliminary report and a full paper, use folders named `<ThemeId>_<Version>` (e.g. `T01_Preliminary`).

## Self-containment

Every file in a package folder must be auditable by someone who has only this folder, the code (`Src/`), and the official results (`uv run research results show`, `Results.json`). This rule overrides "one fact lives in one place" of `CLAUDE.md`.

- **Copy, do not refer.** Do not rely on other notes (`Rqs/`, `PaperThemes.md`, `Literature.md`, `DataSources.md`, `ResearchOverview.md`, `Background/`, other packages) for meaning. Write into the file what the reader needs: the question, data, unit, n, definitions (word lists, codes, thresholds), method, numbers with interval and n, review status, corrections and limitations; for works, the full citation, DOI/URL and verification route. Redundancy between files of the package is accepted.
- **Source pointer.** Each copied block ends with `Source pointer: <document#anchor>, copied YYYY-MM-DD, commit <SHA>`. It is for tracing and refreshing only; the text must be readable and checkable without following it. A bare ID or key whose meaning is defined only elsewhere is a defect.
- **Same folder is fine.** Links between files of the package are allowed.
- **Evidence is the primary source.** The auditor checks numbers against the official results and the notebook, and works against the registry or the full text, not against the notes. A copied block is a claim to verify.
- **Refresh.** When a central entry that a package copied changes (a correction, a review result, a rerun), update the copy and its source pointer, and add a line to History.

## Format

```markdown
# T01: <title>

- **Theme**: T01. Theme question: <copied in full>. Value, novelty and distance to submission when copied: <copied, with the date>.
- **Source pointer**: [PaperThemes.md#t01](../../PaperThemes.md#t01), copied YYYY-MM-DD, commit `<SHA>`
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
| `Figures/` | figure files for the paper (output by the notebook; embedded in `PaperFlow.md`) | |

## Analyses used

| RQ | Role in the paper | Status |
| --- | --- | --- |
| RQ001 | main result / robustness / supplement | reviewed |

One block per RQ, readable without the RQ's own section.

### RQ001: <title>

- **Question**: <copied>
- **Data and unit**: source, period, unit, n, exclusions.
- **Method and fixed definitions**: model, baseline; word lists, codes and thresholds in full (or file path and commit if long); what differs from the original method.
- **Result**: key numbers as `estimate [lower, upper]`, n and unit; results key (`results show RQ001`), commit and run date.
- **Review**: reviewed / provisional; reviewer, date, commit; defects found and how they were fixed.
- **Corrections and open reruns**: past corrections of the numbers; open items of the rerun list affecting this RQ.
- **Limitations and what this does not show**: <copied>
- **Source pointer**: [Rqs/Rq001to010.md#rq001](../../Rqs/Rq001to010.md#rq001), copied YYYY-MM-DD, commit `<SHA>`

## History

- YYYY-MM-DD: <created, scope changed, claims changed>
```
