# Related literature (paper package)

Japanese version: [RelatedLiterature.ja.md](RelatedLiterature.ja.md)

Create as `ResearchNotes/Papers/<ThemeId>/RelatedLiterature.md`. Re-check the literature this theme's paper cites, raise its certainty and state its relation to this study. This file must be checkable alone (see "Self-containment" in [README.md](README.md)): write the full bibliographic data and verification status of every work here. `ResearchNotes/Literature.md` is only a source pointer. Keys are defined in the works table below.

## Format

```markdown
# Related literature for T01

- **Scope searched**: sources used (Crossref, Semantic Scholar, J-STAGE, CiNii, etc.), search terms, date.
- **Read in full text**: n / abstract only: n / not obtained: n (added to the hand-fetch list)

## Works cited

| Key | Full citation (authors, year, title, venue) | DOI / URL | Verified (registry or full text, date) | Read |
| --- | --- | --- | --- | --- |
| Simonsohn2018 | | | Crossref, YYYY-MM-DD | full text / abstract |

- Source pointer: [Literature.md](../../Literature.md), copied YYYY-MM-DD. A work not verified is not cited.

## Line of related work

Describe the gap this paper fills as a line of 2–4 paragraphs. Each paragraph opens with the review's claim and then names individual studies (not a list of one sentence per study).

- Example: "Studies showing that easier tasks motivate monotonically include Key1 and Key2. On the other hand, …"

## Relation of each work

| Key | What the study did (one sentence) | Relation to this study | Use in the paper |
| --- | --- | --- | --- |
| Simonsohn2018 | | method borrowed / supports / conflicts / closest prior work | introduction / method / discussion |

## Differences from the closest prior work

- For each key, how data, method, question and results differ.

## What the sources do not say

- Points that summaries tend to strengthen, with the source's page or figure/table number (e.g. "Flow theory gives no value for the probability of success").

## Works to fetch by hand

| Key | Full citation | Link | Why it could not be fetched |
| --- | --- | --- | --- |

- Also added to the hand-fetch list in `Literature.md` (source pointer).
```
