# Scrutiny from a reviewer's standpoint

Japanese version: [RefereeReview.ja.md](RefereeReview.ja.md)

Create as `ResearchNotes/Papers/<ThemeId>/RefereeReview.md`. Scrutinize a paper draft or draft material from the standpoint of an external reviewer and record the objections and responses. Have the scrutiny done by an agent other than the one that wrote the draft (or by another model the user provides), and give it the files, not the conclusions. When the user pastes an external review, record it in this form too, and keep its original text in the file. Give the reviewer only this folder, the code and the official results; anything the reviewer cannot follow from these is itself a self-containment defect (see [README.md](README.md)).

## Format

```markdown
# Reviewer scrutiny of T01

- **Target**: <files and commit>
- **Reviewed by**: <agent name and model / external review pasted by the user>
- **Date**: YYYY-MM-DD

## Objections

### F1: <summary of the objection (one line)>

- **Weight**: claim may collapse / claim remains but weakens / wording problem
- **Content**: what is wrong; which claim and which numbers it concerns.
- **Check**: how to reproduce or test it with existing official methods (do not put rough estimates into documents).
- **Result of the check**: <numbers in full: `estimate [lower, upper]`, n, results key, commit; a link to the analysis is only a pointer>
- **Response**: <design changed / document corrected / rebuttal (reason) / on hold (awaiting the user's decision)>
- **Applied to**: <files changed>

## Points that need the user's decision

- What needs deciding, with the options and the consequence of each.

## Responses

| Objection | Weight | Check | Response | Status |
| --- | --- | --- | --- | --- |
```

## Rules

- Put into documents only what the checks confirmed.
- Always check for hypotheses that reach the same conclusion whatever the result, and for comparisons whose result is fixed by the definition of a word list.
- Do not favour any direction of the claims; when an objection turns out not to hold, say so.
