# How to write the reproduction notebook

Japanese version: [AnalysisNotebook.ja.md](AnalysisNotebook.ja.md)

Rules for creating `ResearchNotes/Papers/<ThemeId>/AnalysisNotebook.ipynb`. A reader must be able to follow the analyses behind the paper's claims independently, without reading the other notes in this repository. Write the explanations in the language of the research notes.

## Structure

1. **Introduction** (Markdown)
   - The paper and claims this notebook supports.
   - Data: data source, period, counts, location (path relative to `DATA_ROOT`).
   - For every RQ used: its question, definitions, review status (reviewer, date, commit), past corrections of its numbers, and open rerun items affecting it, written in this notebook. The notes are not needed to read it.
   - How to run: `uv run jupyter nbconvert --to notebook --execute --inplace ResearchNotes/Papers/<ThemeId>/AnalysisNotebook.ipynb`
   - Expected run time and memory.
2. **Setup** (code): loading, random seed, shared functions (import them from `Src/ResearchKit/`; do not rewrite them here). Print the commit of the code and, in Markdown, say in a sentence what each imported function does, so that it can be audited without other notes.
3. **Data check**: first rows of the table, counts, missing values. Show actual example rows so that a first-time reader understands what one row represents.
4. **One section per analysis**
   - **Purpose** (Markdown): what this analysis checks; which claim, figure or table of the paper it corresponds to.
   - **Method** (Markdown): baseline of comparison, model, what differs from the original method.
   - **Run** (code)
   - **Results** (code output): the numbers and figures that go into the paper.
   - **Interpretation** (Markdown): what the results show and what they do not.
5. **Summary**: a table of every number written in the paper (value, interval, n, the cell that output it, the results key of `uv run research results show RQnnn` and its commit).

## Rules

- Print word lists, codes, thresholds and exclusion rules in cells; do not point to other notes for them.
- Every section has a Markdown "Purpose" and "Interpretation". No code-only sections.
- Every number in the paper comes from this notebook's output. Check that it matches the numbers in `PaperFlow.md`.
- Make every figure and table planned in the "Figure and table plan" of `PaperFlow.md` (same numbers). Save figures as `Figures/Fig<NN>_<Name>.png` (the number of the plan) and print tables in Markdown so they can be copied into `PaperFlow.md` without retyping. If a plan item turns out not to be feasible or a new one is needed, say so and update the plan.
- State axes, units, n and the meaning of error bars inside the figure or right below it, and give the file name and cell id in the Summary table.
- Do not output user names or anything that identifies an individual.
- Commit the notebook executed and saved (with outputs).
