---
name: paper-themes
description: Synthesizes the results of many RQ analyses into paper-level themes of academic value - a question no single RQ answers, a storyline in which each RQ plays a role, novelty against the literature, value, distance to submission and the analyses still missing - in ResearchNotes/PaperThemes.md. Use when the user asks for paper themes, academic value, novelty of findings, "投稿までの距離" or whether anything is publishable.
---

# Paper themes: synthesizing RQs into papers (stage 4)

The essence of this stage is **synthesis**. A paper theme is not an RQ with a new name. It is a paper-level question that several RQ results answer together, each from a different angle, so that the whole says more than any single result. Per-finding novelty is only the input.

## 1. Collect the findings (input)

- Read the index of `ResearchQuestions.md`, the overview table of `PaperThemes.md`, and the sections of the RQs that look promising in `Rqs/` (Grep `## RQnnn`).
- Fill or update the "Findings" table in `PaperThemes.md`: one line per finding (RQ, the finding in one sentence, status, closest prior work, per-finding novelty). Retracted or null findings stay in the list; they can bound a theme.

## 2. Synthesize (the main step)

- Look for connections between findings, across RQ batches and data sources:
  - **the same phenomenon seen from different angles** (other data, measures, populations, periods);
  - **a chain** (A leads to B, B to C) that suggests a mechanism;
  - **conditions** under which an effect appears, disappears or reverses (moderators, boundaries);
  - **tensions** between results that a single explanation must reconcile;
  - **a shared theoretical question** in the literature that several findings bear on.
- For each candidate, write the paper-level question and the storyline: which RQ is the main result, which shows the mechanism, which sets the boundary, which rules out the rival explanations, which checks robustness.
- Identify the gaps: the analyses the storyline still needs to hold. They are the theme's remaining work and the next RQs for `/rq-cycle`.
- A theme normally rests on three or more RQs in different roles. A theme resting on one RQ is a **single finding**, not a theme: either find or propose RQs that extend it into a storyline, or list it as material in "Findings" without presenting it as a paper.
- One RQ may serve several themes. "One claim per paper" means one central claim that the RQs support together, not one RQ per paper; if a candidate has two central claims, split it or choose one.
- Include immature directions that more analysis could grow, if the user did not restrict to ready ones.
- If the user named a theme they want (e.g. a specific argument), build its storyline from the findings and say honestly what the data can and cannot support.

## 3. Literature and novelty

- Brief one `literature-checker` (or do it yourself in single-agent mode) per cluster of themes: closest prior work for the theme's question as a whole, what is new, works that contradict.
- Judge novelty per theme: new / mostly new / partly new / known (replication). A theme built from individually known findings can still be new if their combination answers an open question; say why.

## 4. Rate

- Value (★★★/★★/★) on academic merit of the theme as a whole, not of its best single RQ. Distance to submission (near / medium / far / rejected) from the evidence: reviewed or not, replicated or not, sample size, known weaknesses.
- Write the likely referee objections and the remaining work concretely (analyses, data, literature). Do not list preregistration or a confirmatory study unless the user asked for one (`CLAUDE.md` §3 rule 8).
- Check every number you cite comes from a reviewed RQ.

## 5. Write

- Update `ResearchNotes/PaperThemes.md` following `Templates/PaperThemeEntry.md` (or `.ja.md`, per the notes' language): findings list, overview table, maturity table, common issues, recommended path (separate value from scheduling), and one section per theme with its storyline and the role of each RQ.
- Review all existing themes, not only new ones; update their verdicts and history. Never delete a theme: set `withdrawn` with the reason so it does not come back.
- Set each RQ's "Themes" column in `ResearchQuestions.md`.
- Commit (`resn:`).

## 6. Report

In the user's language: the strongest themes, the storyline that ties their RQs together and why the combination matters, what changed since the last review, what would move each main theme closer to submission, and the analyses that would fill the gaps.
