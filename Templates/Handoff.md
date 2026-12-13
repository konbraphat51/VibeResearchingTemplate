# Handoff

Japanese version: [Handoff.ja.md](Handoff.ja.md)

The form of a handoff when work moves to another session (another PC, a cloud environment, a new conversation). Unless the user says otherwise, do not commit it; output it in the chat. Write it in the language the user asks for (by default, the language of the request).

## Format

```markdown
# Handoff: <name of the work>

## Read first

1. `CLAUDE.md` (and `CLAUDE.base.md`)
2. "Current state" and "Decisions" in `ResearchNotes/ResearchOverview.md`
3. <files and issue numbers specific to this work>

## Goal

- What this work is to achieve (1–2 sentences). The user's request verbatim.

## Done

- <path and content of each output (one line each)>
- Last commit: `<SHA>`. Whether it is pushed.

## Running or interrupted

- <background jobs, how far they got, how to resume (command)>

## Remaining work

1. <task>: <concrete steps; condition for done>
2. …

## Decided and to keep

- <decisions by the user (DEC-ID)>
- <things not to touch, data not to read>

## Environment

- Location of data (`DATA_ROOT`), names of the `.env` variables needed (never the values), whether an external drive is used.
- Resource limits (thread counts, number of agents running at once).

## Cautions

- Points the receiver is likely to get wrong (e.g. "The data is on this PC. Do not say it cannot be reproduced.").
```
