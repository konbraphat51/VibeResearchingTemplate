# Paper flow (bulleted draft)

Japanese version: [PaperFlow.ja.md](PaperFlow.ja.md)

Create as `ResearchNotes/Papers/<ThemeId>/PaperFlow.md`. Material from which the user writes the text. Following the paper's sections, list in detail what each paragraph says, including figures and tables. It need not be in the style of the final text, but the link between each claim and its evidence must be clear. It must be understandable alone (see "Self-containment" in [README.md](README.md)): state data, variables, definitions and numbers here, and cite works only by keys defined in [RelatedLiterature.md](RelatedLiterature.md) of this folder.

## Format

```markdown
# T01: <title> (paper flow)

- **Format**: <pages, columns, language>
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
  - Figure 1: <what it shows; axes, units, n, meaning of error bars>
  - Table 1: <columns and rows>
- **4.2 <result 2>**: …

## 5. Discussion

- Interpretation of the results; which hypotheses they support.
- **What this does not show**: causation, generalization, etc.
- Limitations.
- Future work (mention the confirmatory plan if there is one).

## 6. Conclusion

- The claims in 2–3 sentences.

## Figures and tables

| No. | File | Contents | Cell that outputs it |
| --- | --- | --- | --- |

## Notes for the writer (the user)

- Points where wording may be hard, points reviewers are likely to attack, points prone to overstatement.
```

## Rules

- Write in plain words. Do not use coined terms as the paper's terms; use the field's established names.
- Do not write "see RQ…" or "as in the other notes"; write the content. Copy the word lists, codes and thresholds the Method needs.
- Do not tell the history of the research ("first we tried …"); write as papers do, as if it had been known from the start.
