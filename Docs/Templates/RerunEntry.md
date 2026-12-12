# Pending rerun entry

Japanese version: [RerunEntry.ja.md](RerunEntry.ja.md)

When shared code (sample definitions, preprocessing, common helpers) is fixed, do not re-run every dependent RQ at once. Add a section under "Open" in `ResearchNotes/PendingReruns.md`. The full rerun is done in one batch when the user orders it.

## Severity

| Level | Meaning |
| --- | --- |
| S1 | The main sample or estimand was wrong and conclusions may reverse. Tell the user as soon as the entry is added. |
| S2 | Only a secondary sample changes, or numbers move but conclusions probably do not. |
| S3 | Only descriptive statistics or figures change. |

## Section format

```markdown
### R-YYYY-MM-DDa: <what was fixed (one line)> (S1 / S2 / S3)

- **Fix**: commit `<SHA>`. What was wrong and how it was fixed.
- **Size**: number and share of rows or units that change.
- **Affected RQs**: list of RQs (and how the dependency was found).
- **Compare against**: the pre-fix snapshot `<DATA_ROOT>/Results/Snapshots/<file name>`.
- **Status**: open / partly done (RQs done) / done (YYYY-MM-DD).
- **RQs whose conclusion changed**: written after the rerun. Also record them in each RQ's `Corrections`.
```

## Rules

- Commit a fix only after checking that results outside its scope do not change.
- When quoting numbers of an RQ affected by an open item, add the item's ID and treat the numbers as provisional.
- After the rerun, compare with `results compare` and move the section to "Done".
