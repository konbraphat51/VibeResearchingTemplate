# Decision entry

Japanese version: [DecisionEntry.ja.md](DecisionEntry.ja.md)

Add one row to the "Decisions" table in `ResearchNotes/ResearchOverview.md`. When a decision changes later, keep the old row, add a new one and put the old ID in "Replaces".

## Format

```markdown
| DEC-NNN | YYYY-MM-DD | <what was decided (one sentence)> | <reason (1–2 sentences)> | user / delegated / via another agent | <documents, RQs, themes affected> | <DEC-ID replaced, or —> |
```

## Columns

- **Decided by**
  - `user`: the user decided in the chat. A short quote of their words is fine.
  - `delegated`: the user left the decision to Claude ("I leave it to you" and the like) and Claude decided. Always give the reason.
  - `via another agent`: from the "Decisions" list of a request the user pasted.
- **Affects**: the documents and entries rewritten because of this decision.

## Example

```markdown
| DEC-004 | 2026-12-11 | Limit the main data to YouTube Live comments; use the Twitch results only as a source of hypotheses | The Twitch corpus selected its games arbitrarily | user | ResearchOverview §Data, T02, RQ001–RQ250 | — |
```
