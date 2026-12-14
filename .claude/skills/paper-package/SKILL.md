---
name: paper-package
description: Builds the paper package for one paper theme in ResearchNotes/Papers/<ThemeId>/ - re-checked related literature, a detailed bulleted paper flow with a figure and table plan and the figures and tables themselves attached, and a reproduction notebook that makes them in the notes' language stressing each analysis's purpose and interpretation. Use when the user asks to turn a theme into a paper draft ("論文案 X について文献調査・Jupyter Notebook・文案を作成", "速報版/学会誌版の構成").
---

# Paper package (stage 6)

Arguments: the theme ID (e.g. `T03`) and, if given, the version and format (e.g. preliminary report, 6 pages, Japanese two-column).

## 0. Self-containment (applies to every step)

- The package must be auditable alone: someone with only `Papers/<ThemeId>/`, the code and the official results must be able to check it. Follow `Templates/Paper/README.md` ("Self-containment").
- Never write "see `Rqs/...`", "as in `PaperThemes.md`" or a bare key defined elsewhere. Copy what the reader needs into the file, even if it repeats text from the central documents or from another file of the package. Keep a `Source pointer` (document#anchor, copy date, commit) beside each copy, for tracing only.
- Links to other files of the same package are fine. Links outside the folder appear only as source pointers.

## 1. Scope

- Read the theme's section in `PaperThemes.md` and the sections of its RQs, then copy into the README the theme question, the claims' basis and, for each RQ used, its question, data, fixed definitions, key results, review status and corrections (README "Analyses used"). Take numbers from `uv run research results show RQnnn`, not from the notes.
- Create `ResearchNotes/Papers/<ThemeId>[_<Version>]/README.md` from `Templates/Paper/README.md`. Use the templates and labels of the notes' language (`CLAUDE.md` §2). Fix the 1–3 claims of this version; list what is moved out and where.
- If the user splits versions (e.g. a 6-page preliminary report and a 12-page journal article), propose the structure of each first and agree on which claims go where.
- Note whether the data is exploratory; if size or period was never justified, say so in the README.

## 2. Related literature

- `literature-checker` re-surveys the theme: verify every work, read full texts for works that carry claims, record what each source does not claim.
- Write `RelatedLiterature.md` from `Templates/Paper/RelatedLiterature.md`, with the related-work storyline written as claim-first paragraphs.
- Write the full bibliographic data (authors, year, title, venue), DOI/URL and verification route and date of every work into the file itself; `Literature.md` is only a source pointer. The hand-fetch table also carries full citations and links.
- Give the user a linked table of works to fetch by hand.

## 3. Strengthen the analyses

- If the claims need refined analyses or a data-collection design, plan them and run them through `/rq-cycle` (new RQ IDs), before writing numbers.

## 4. Paper flow draft and figure plan

- Write `PaperFlow.md` from `Templates/Paper/PaperFlow.md`: section by section, paragraph by paragraph. State data, variables and definitions in the Method section itself; cite works by keys defined in this package's `RelatedLiterature.md`.
- Plan every figure and table now: placement (section, after which paragraph), width, the claim it supports, and the page budget ("Figure and table plan"). Drop items that support no claim. Numbers are filled in only after step 5.
- Plain wording: no catchy phrases, no coined terms as field terms. Method section: cite the original method and state only what differs.

## 5. Notebook

- Write `AnalysisNotebook.ipynb` following `Templates/Paper/AnalysisNotebook.md`: purpose and interpretation for every analysis, real example rows, and every planned figure (`Figures/Fig<NN>_<Name>.png`) and table (printed in Markdown). Print the definitions (word lists, codes, thresholds, exclusions) and the review status of each RQ in the notebook; do not point to the notes for them.
- Execute it (`uv run jupyter nbconvert --to notebook --execute --inplace <path>`; add `jupyter` with `uv add --dev jupyter` if missing) and commit it with outputs.
- Look at each saved figure (read the image file) and check readability, labels, units, n and that it supports its planned claim; fix the notebook, not the image.

## 6. Attach figures and tables, fill in numbers

- In `PaperFlow.md`, embed each figure (`![Figure N: caption](Figures/FigNN_Name.png)`), write each table in full, and add caption, reference sentence, output cell, commit and run date ("Attached figures and tables"). Set the plan's status to `attached`; revise the plan if the notebook could not make an item.
- Fill in every number of the flow from the notebook output. After any notebook change, regenerate and re-attach.

## 7. Review

- Ask a separate agent (fresh context, given only the files of this package, the code and the official results, not your conclusions) for a referee-style review; anything it cannot follow from those is a self-containment defect to fix; record it in `RefereeReview.md` from `Templates/Paper/RefereeReview.md` and address each point.

## 8. Commit and report

- Update the theme's status in `PaperThemes.md` (`packaging`) and the table in `ResearchNotes/Papers/README.md`. Commit each file (`resn:`).
- Report: the claims, the figures and tables (placement and status), open weaknesses, works to fetch by hand, and whether a confirmatory plan is advisable (`/confirmatory-plan`).
- Never edit the user's manuscript files.
