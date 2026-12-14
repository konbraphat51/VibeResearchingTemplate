# Paper flow (bulleted draft)

Japanese version: [PaperFlow.ja.md](PaperFlow.ja.md)

Create as `ResearchNotes/Papers/<ThemeId>/PaperFlow.md`. Material from which the user writes the text. The flow also plans where figures and tables go, and carries the actual figures (embedded images) and tables (written out) made by the notebook. Following the paper's sections, list in detail what each paragraph says, including figures and tables. It need not be in the style of the final text, but the link between each claim and its evidence must be clear. It must be understandable alone (see "Self-containment" in [README.md](README.md)): state data, variables, definitions and numbers here, and cite works only by keys defined in [RelatedLiterature.md](RelatedLiterature.md) of this folder.

## Format

```markdown
# T01: <title> (paper flow)

- **Format**: <pages, columns, language>
- **Page budget for figures and tables**: <e.g. 3 figures and 2 tables in 6 pages>
- **Claims**: <1–3, the same as in the README>
- **Source of numbers**: all from the output of `AnalysisNotebook.ipynb` (commit `<SHA>`)

## 1. Introduction

- **Paragraph 1 (background)**: what it says; keys of the supporting works.
- **Paragraph 2 (gap)**: what prior work does not know.
- **Paragraph 3 (this study)**: the question and a preview of the main results.
- **Paragraph 4 (contributions)**: 2–3 contributions.

## 2. Related work

- Following "Line of related work" in RelatedLiterature.md, the claim and keys of each paragraph.

## 3. Method

- **Data**: data source, period, inclusion criteria, counts.
- **Variables**: definitions of outcome and predictors.
- **Analysis**: leave the parts that follow the original method to the citation; describe only what was changed, with the reason.
- **Confirmatory or exploratory**: if exploratory, say so.

## 4. Results

- **4.1 <result 1>**: what it says. Numbers (estimate [interval], n). The matching figure or table.
  - Figure 1 (placed after this paragraph; <one column / two columns>): <the message it supports; details in "Attached figures and tables">
  - Table 1 (placed after this paragraph): <columns and rows>
- **4.2 <result 2>**: …

## 5. Discussion

- Interpretation of the results; which hypotheses they support.
- **What this does not show**: causation, generalization, etc.
- Limitations.
- Future work (mention the confirmatory plan if there is one).

## 6. Conclusion

- The claims in 2–3 sentences.

## Figure and table plan

Decide the placement before the notebook is written, then update the status as figures are made and attached.

| No. | Placement (section, after which paragraph) | Width (one column / two columns / page) | Message (the claim it supports) | Cell that outputs it | File | Status (planned / made / attached) |
| --- | --- | --- | --- | --- | --- | --- |

- Layout within the page budget: <how many figures and tables fit, which go to the appendix or supplement>.

## Attached figures and tables

One block per item, in the order of appearance. Figures are the image files the notebook saved in `Figures/`; tables are written out in full here.

### Figure 1

![Figure 1: <caption>](Figures/Fig01_<Name>.png)

- **Caption**: <what it shows; axes, units, n, meaning of error bars>
- **Placement and reference sentence**: <section, paragraph; the sentence of the text that cites it>
- **Output by**: notebook cell <id>, commit `<SHA>`, run date <YYYY-MM-DD>

### Table 1

| <column> | <column> |
| --- | --- |
| <every row, with the numbers that go into the paper> | |

- **Caption**: <columns, rows, units, n>
- **Placement and reference sentence**: <section, paragraph; the sentence of the text that cites it>
- **Output by**: notebook cell <id>, commit `<SHA>`, run date <YYYY-MM-DD>

## Notes for the writer (the user)

- Points where wording may be hard, points reviewers are likely to attack, points prone to overstatement.
```

## Rules

- Write in plain words. Do not use coined terms as the paper's terms; use the field's established names.
- Do not write "see RQ…" or "as in the other notes"; write the content. Copy the word lists, codes and thresholds the Method needs.
- Do not tell the history of the research ("first we tried …"); write as papers do, as if it had been known from the start.
- Plan every figure and table (placement, width, message) in the first draft of the flow, before the notebook is written. Each one must support a stated claim; drop those that do not.
- Make every figure and table in the notebook (`Figures/Fig<NN>_<Name>.png`; tables as cells printed in Markdown). Do not draw or edit images by hand and do not type table numbers by hand: copy them from the notebook output.
- After the notebook is executed, embed each figure in "Attached figures and tables" with the image link and write every table in full, with caption and the output cell. When the notebook changes, regenerate and re-attach.
- Cite each figure and table in the text of the flow before it appears. No item is left at status `planned` when the flow is handed over.
