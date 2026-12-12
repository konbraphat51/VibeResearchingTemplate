# Domain note (specs and received views of the subject)

Japanese version: [DomainNote.ja.md](DomainNote.ja.md)

Create as `ResearchNotes/Background/<Topic>.md`. Research the subject exhaustively (a game's rules, an institution, how a platform works, a community's received views, etc.) so that later agents can propose RQs and check the assumptions of analyses. One file per topic. Do not split by date; update and grow it.

## Format

```markdown
# <Topic>: <specs / received views / history> of <subject>

## About this note

- **Purpose**: why it was researched; which RQs and themes it underlies.
- **Kinds of sources**: primary (source code, official documents, rules), secondary (wikis, guides), community (Reddit, forums, streams).
- **Last updated**: YYYY-MM-DD

## Key points

- The 5–10 facts that matter most as assumptions of analyses.

## <Area 1>

- One fact per line, each with its source: `file:line` for source code (with version or commit), URL and access date for documents.
- Write "unverified" for anything that cannot be checked; do not fill gaps with guesses.
- For anything that changes by version or period, give from when to when.

## Timeline (where things changed)

| Date | Version | Change | Source |
| --- | --- | --- | --- |

## Conflicts with the assumptions of analyses

- Points where primary sources disagree with what is commonly believed or what past analyses assumed. RQs affected.

## Seeds of research ideas

- Questions this note suggests. Add the RQ ID once added to `ResearchQuestions.md`.

## Unverified and remaining

- What could not be researched; whether Claude Code can check it or the user's hands are needed.
```
