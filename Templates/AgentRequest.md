# Request to another agent

Japanese version: [AgentRequest.ja.md](AgentRequest.ja.md)

The form of a request when work is handed to another agent (another session, another model, a reviewer). It also works well when the user has another model scrutinize a design and pastes its output into Claude Code. A request is pasted into a chat, not saved as a file (unless the user says so).

## Format

```markdown
# Request: <what is wanted (one line)>

## Background

- Read first: <file paths>
- Known so far: <3–5 key points>
- Why this request is made.

## Decisions (made by the researcher)

1. <what was decided>. Reason: <one sentence>
2. …

## Tasks

### 1. <name of the task>

- **Problem**: <what is wrong>
- **Fix**: <what is wanted; whether alternatives may be proposed>
- **Check**: <how to verify>

### 2. …

## Shared rules

- **Data**: <data that may be used, data that is read-only, data that must not be read (confirmatory data)>
- **Baseline of comparison**: <primary and the ones reported alongside>
- **Judgments of meaning**: AI classifications are not evidence for claims. Where meaning must be checked, export a list (location, masking, seed).
- **Fixed**: <files, definitions and tags that must not change>
- **IDs**: <analysis IDs continue from RQnnn>
- **Neutrality**: do not favour any direction; report null results with the same weight.

## Report

- Files changed, analyses run and main results, what was not done and why, points that need the researcher's judgment.
```
