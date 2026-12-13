# Data source entry

Japanese version: [DataSourceEntry.ja.md](DataSourceEntry.ja.md)

Add one section per data source to `ResearchNotes/DataSources.md`, and one row to its overview table. Add limits you discover (rate limits, spec changes, blocking) on the day you find them.

## Overview table row

```markdown
| <ID: S01> | <name> | <access (official API / unofficial / dump / scraping)> | <period and size> | <status: surveying / collecting / collected / not used> | [section](#s01) |
```

## Section format

```markdown
<a id="s01"></a>

## S01: <name of the data source>

- **Contents**: what can be obtained and in which unit (post, game, video…). Main columns.
- **Access**: endpoint, library, command (`uv run research ...`). Names of the `.env` variables needed for authentication (never the values).
- **Period and size**: the period available, counts, expected storage.
- **Relation to the research interest**: which questions it can answer; which it cannot.
- **Limits**: rate limit and a safe interval, conditions and length of blocking, spec changes (with dates).
- **Terms of use and ethics**: whether automated collection is allowed. If it is forbidden, say so and how the data is handled if used anyway (e.g. stated in the report). Handling of personal data (hashing, masking).
- **Bias**: arbitrariness in how the sample is selected (e.g. selected by search terms, only available in order of popularity).
- **Storage**: `<DATA_ROOT>/Raw/<Name>/`. Say so if it is external data used read-only.
- **Change log**: YYYY-MM-DD: <what was found>
```
