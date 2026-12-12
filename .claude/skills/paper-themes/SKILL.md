---
name: paper-themes
description: Bundles analysis results into paper theme proposals and reviews all themes against the literature - claim, closest prior work, novelty, value, distance to submission and remaining work - in ResearchNotes/PaperThemes.md. Use when the user asks for paper themes, academic value, novelty of findings, "投稿までの距離" or whether anything is publishable.
---

# Paper themes and novelty review (stage 4)

## 1. Collect

- Read the overview tables of `AnalysisResults.md` and `PaperThemes.md`, and the sections of the RQs that look promising (Grep `## RQnnn`).
- Group RQs by the claim they could support. One theme = one main claim; a result belongs to the theme whose lever is its explanatory variable.
- Include immature directions that more analysis could grow, if the user did not restrict to ready ones.
- If the user named a theme they want (e.g. a specific argument), include it and say honestly what the data can and cannot support.

## 2. Literature and novelty

- Brief one `literature-checker` (or do it yourself in single-agent mode) per cluster of themes: closest prior work, what is new, works that contradict.
- Judge novelty per theme: 新規 / 新規寄り / 部分的に新規 / 既知（追試）.

## 3. Rate

- Value (★★★/★★/★) on academic merit only. Distance to submission (近/中/遠/棄却) from the evidence: reviewed or not, replicated or not, exploratory or confirmatory, sample size, known weaknesses.
- Write the likely referee objections and the remaining work concretely (analyses, data, literature, confirmation).
- Check every number you cite comes from a reviewed RQ.

## 4. Write

- Update `ResearchNotes/PaperThemes.md` following `Docs/Templates/PaperThemeEntry.md`: overview table, maturity table, common issues, recommended path (separate value from scheduling), and one section per theme.
- Review all existing themes, not only new ones; update their verdicts and history. Never delete a theme: set `取り下げ` with the reason so it does not come back.
- Set each RQ's テーマ column in `ResearchQuestions.md`.
- Commit (`resn:`).

## 5. Report

In the user's language: the strongest themes and why, what changed since the last review, what would move each main theme closer to submission, and the analyses you suggest next.
