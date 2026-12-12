---
name: paper-package
description: Builds the paper package for one paper theme in ResearchNotes/Papers/<ThemeId>/ - re-checked related literature, a detailed bulleted paper flow with figures and tables, and a reproduction notebook in the notes' language stressing each analysis's purpose and interpretation. Use when the user asks to turn a theme into a paper draft ("論文案 X について文献調査・Jupyter Notebook・文案を作成", "速報版/学会誌版の構成").
---

# Paper package (stage 6)

Arguments: the theme ID (e.g. `T03`) and, if given, the version and format (e.g. preliminary report, 6 pages, Japanese two-column).

## 1. Scope

- Read the theme's section in `PaperThemes.md` and the sections of its RQs.
- Create `ResearchNotes/Papers/<ThemeId>[_<Version>]/README.md` from `Docs/Templates/Paper/README.md`. Use the templates and labels of the notes' language (`CLAUDE.md` §2). Fix the 1–3 claims of this version; list what is moved out and where.
- If the user splits versions (e.g. a 6-page preliminary report and a 12-page journal article), propose the structure of each first and agree on which claims go where.
- Note whether the data is exploratory; if size or period was never justified, say so in the README.

## 2. Related literature

- `literature-checker` re-surveys the theme: verify every work, read full texts for works that carry claims, record what each source does not claim.
- Write `RelatedLiterature.md` from `Docs/Templates/Paper/RelatedLiterature.md`, with the related-work storyline written as claim-first paragraphs.
- Give the user a linked table of works to fetch by hand.

## 3. Strengthen the analyses

- If the claims need refined analyses or a data-collection design, plan them and run them through `/rq-cycle` (new RQ IDs), before writing numbers.

## 4. Notebook

- Write `AnalysisNotebook.ipynb` following `Docs/Templates/Paper/AnalysisNotebook.md`: purpose and interpretation for every analysis, real example rows, figures saved to `Figures/`.
- Execute it (`uv run jupyter nbconvert --to notebook --execute --inplace <path>`; add `jupyter` with `uv add --dev jupyter` if missing) and commit it with outputs.

## 5. Paper flow

- Write `PaperFlow.md` from `Docs/Templates/Paper/PaperFlow.md`: section by section, paragraph by paragraph, with every number from the notebook and every figure and table listed.
- Plain wording: no catchy phrases, no coined terms as field terms. Method section: cite the original method and state only what differs.

## 6. Review

- Ask a separate agent (fresh context, given the files not your conclusions) for a referee-style review; record it in `RefereeReview.md` from `Docs/Templates/Paper/RefereeReview.md` and address each point.

## 7. Commit and report

- Update the theme's status in `PaperThemes.md` (`packaging`) and the table in `ResearchNotes/Papers/README.md`. Commit each file (`resn:`).
- Report: the claims, the figures, open weaknesses, works to fetch by hand, and whether a confirmatory plan is advisable (`/confirmatory-plan`).
- Never edit the user's manuscript files.
