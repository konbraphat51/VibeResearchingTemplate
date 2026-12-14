# Pre-submission audit

Japanese version: [SubmissionCheck.ja.md](SubmissionCheck.ja.md)

Create as `ResearchNotes/Papers/<ThemeId>/SubmissionCheck.md`. Before submission, check every number and claim the paper draft rests on. List the items that block submission first and the items that are ready after them. Audit against primary sources (official results, code, registries, full texts), never against the notes; a copied block in the package is a claim to verify, not evidence.

## Format

```markdown
# Pre-submission audit of T01

- **Target**: <PaperFlow.md, manuscript files, commit>
- **Date**: YYYY-MM-DD

## Items that block submission

- <item>: <what is missing; what resolves it>

## Results of the audit

### 0. Self-containment

- For each file of the package, read it with only this folder: places that need another note to be understood ("see …", a bare ID or key, a link outside the folder with no copied content).
- Copies that disagree with their source pointer or with the official result (file, block, difference).

### 1. Numbers

| Place in the text | Number | Source (RQ / notebook cell) | Matches the official result | Not stale (`results stale`) |
| --- | --- | --- | --- | --- |

Figures and tables:

| No. | Embedded file or table in `PaperFlow.md` | Same as the notebook's current output | Caption states axes, units, n, error bars | Cited in the text |
| --- | --- | --- | --- | --- |

### 2. Review

- Whether every RQ used is `reviewed`, and whether the package states reviewer, date and commit of each review. RQs not yet reviewed.
- RQs affected by open items in `PendingReruns.md`.

### 3. Samples

- For each RQ, the units used, exclusions, counts. Claims resting on fewer than about 100 units.

### 4. Multiplicity

- The paper's families of tests, the correction method, the claims that survive correction.

### 5. Confirmation

- Whether each claim was tested on data other than the data that generated it. If not, whether it is stated as exploratory. Whether a confirmatory plan exists.

### 6. Citations

- Whether every cited work has its full citation, DOI/URL and verification route in `RelatedLiterature.md`, and was re-checked against the registry or the full text (route, date). Whether the works a claim rests on were read in full text.
- Whether the text says anything the sources do not say.

### 7. Wording

- Whether coined terms or clever phrases remain. Whether terms are the field's established names.
- Whether "confirmed" or "showed" is used for exploratory results.

### 8. Ethics and data

- Whether outputs, figures or text contain user names or anything that identifies an individual.
- Whether the handling of the terms of use is stated. Whether ethics review is needed.
- Whether quoted comments are in a form that lets the actual comment be identified directly.

## Items that are ready

- <item>
```
