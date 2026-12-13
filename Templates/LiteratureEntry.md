# Literature entry

Japanese version: [LiteratureEntry.ja.md](LiteratureEntry.ja.md)

Add one row to the "Works" table of `ResearchNotes/Literature.md`; for works whose content matters, add a section under "Key points". Do not cite works that are not verified.

## Works table row

```markdown
| <Key: Simonsohn2018> | <Author (Year). Title. Journal, Vol(No), pages.> | <DOI or URL> | <verified: yes / no> | <read: full text / abstract / not obtained> | <YYYY-MM-DD> | <used in: RQ012, T03> |
```

- **Key**: surname of the first author + year. Add `a`, `b` on collision. Romanize Japanese names.
- **Verified**: `yes` when author, year, title and venue match a registry record (Crossref, arXiv, DOI, J-STAGE, CiNii and the like). `no` if it rests only on the model's memory.
- **Read**: a claim that rests on the work needs `full text`. Do not make strong claims from a work read only as `abstract`.

## Hand-fetch table row

Works that cannot be fetched automatically (the publisher refuses automated access, a subscription is needed, etc.) go into the "Hand-fetch list". When the user has fetched one and put it at `Data/Papers/<Key>.pdf`, remove the row and update "read" in the works table.

```markdown
| <priority: 1–3> | <Key> | <Author (Year). Title.> | <link> | <why it is needed (one sentence)> |
```

## Key points section

```markdown
### Simonsohn2018

- **Question and method**: what was studied, with which data and method (1–2 sentences).
- **Main results**: in the source's own terms, with page or figure/table numbers.
- **Relation to this research**: supports / conflicts / method borrowed / closest prior work.
- **Caution**: what the source does not claim (to prevent rereading or overstatement).
```
