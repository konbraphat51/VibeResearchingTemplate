# Paper theme entry

Japanese version: [PaperThemeEntry.ja.md](PaperThemeEntry.ja.md)

For each theme, add one row to the overview table and one section to `ResearchNotes/PaperThemes.md`. Themes are not limited to "ready to submit"; they include directions to grow through further analysis.

**A theme is a synthesis of the results of several RQs.** It is not one RQ under a new name. Pose a paper-level question that no single RQ can answer, and build a storyline in which each RQ answers it from a different angle (main result, mechanism, boundary condition, rival ruled out, robustness). Something supported by a single RQ is a "single finding": keep it in the "Findings" list, not as a theme.

## Findings row (material for themes)

```markdown
| [RQ012](AnalysisResults.md#rq012) | <the finding in one sentence> | <status: provisional / reviewed / rejected> | <key of the closest prior work> | <novelty of the finding> | <themes using it: T01, T03 / —> |
```

## Overview table row

```markdown
| [T01](#t01) | <title (plain)> | <claim in one sentence> | <value: ★★★ / ★★ / ★> | <novelty> | <distance to submission> | <supporting RQs> | <status> |
```

- **Value**: academic value only. Do not mix in progress or timing of submission.
  - ★★★: moves a received view of the field, or opens a new question.
  - ★★: adds new evidence or a new setting to a known debate.
  - ★: descriptive, or a report of a method.
- **Novelty**: `new` / `mostly new` / `partly new` / `known (replication)`. Judged against the closest prior work.
- **Distance to submission**: `near` (only extra checks) / `medium` (the analyses need strengthening) / `far` (redesign or new data needed) / `rejected` (fell apart under checking).
- **Status**: `candidate` / `deepening` / `packaging` (`Papers/<ID>/` exists) / `awaiting confirmation` / `writing` / `submitted` / `withdrawn`.

## Section format

```markdown
<a id="t01"></a>

## T01: <title>

- **Claim**: 1–2 sentences. What can be said when the RQs are taken together.
- **Research question**: the central question of the paper, at a level no single RQ answers.
- **Storyline**: 2–4 sentences. In which order the RQ results connect to answer the question (the same phenomenon from different angles / a chain A→B→C / conditions under which the effect appears or vanishes / one explanation that resolves conflicting results, etc.).
- **Supporting analyses and roles**:

  | RQ | Role in the paper | Main result | Status |
  | --- | --- | --- | --- |
  | [RQ012](AnalysisResults.md#rq012) | main result / mechanism / boundary condition / rival ruled out / robustness / description | <numbers only for reviewed RQs> | reviewed |

- **Missing analyses**: analyses the storyline needs but lacks; candidate RQs to add with `/rq-cycle`.
- **Closest prior work**: key (`Literature.md`) and how the theme's question as a whole differs.
- **Novelty and reason**: even if each finding is known, the combination can be new if it answers an open question. Give the reason.
- **Current strength of evidence**: exploratory or confirmatory, replicated or not, effect size and interval, sample.
- **Weaknesses and expected reviewer objections**: confounding, sample bias, measurement, points prone to overstatement.
- **Remaining work to submission**: analysis, data, literature, confirmation, in that order, concretely.
- **Intended venue**: conference or journal and format (e.g. domestic oral presentation, 6 pages; journal, 12 pages).
- **One claim per paper**: one central claim supported by several RQs (not one RQ per paper). If there are two central claims, split the theme or say which is primary.
- **History**: YYYY-MM-DD: <created / verdict changed / scope split (which claim moved to which theme)>
```

## Rules for writing

- A theme normally rests on three or more RQs in different roles. With only one, treat it as a single finding and propose RQs that would widen it.
- One RQ may serve several themes.
- Rate value (★) for the theme as a whole, not for its strongest RQ.
- Each time, review existing themes as well as new ones, and update their verdicts and distances.
- Do not delete dropped themes or claims; set the status to `withdrawn` and give the reason in the history (so the same idea is not revived later).
- When an analysis is removed from a claim, record in the history which theme it moved to.
