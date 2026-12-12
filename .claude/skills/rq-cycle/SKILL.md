---
name: rq-cycle
description: Runs one full cycle of free research - ideate RQs around the user's axis, check literature, implement, review, fix, run officially, write the central notes and update paper themes. Use when the user asks for new RQs or more analyses ("自由に RQ を立てて分析", "N 件", "N 時間", "新しいアプローチも", "〜に必要な分析を計画し実施").
---

# Research-question cycle (stages 3 and 5)

Work through the steps in order and keep the user informed in one line per step. Follow the user's latest instruction on the number of agents (CLAUDE.md §5); in single-agent mode do every step yourself in the same order.

## 0. Orient (cheap)

- Read `ResearchNotes/ResearchOverview.md` ("Current state", "Decisions") and the index of `ResearchQuestions.md` and the overview table of `PaperThemes.md`. Do not read whole sections.
- Run `uv run research results stale` and `git status -sb`. Check `ResearchNotes/PendingReruns.md` for open S1 entries.

## 1. Ideate

- Record the request as a new batch row in `ResearchQuestions.md` ("Axes and batches"): date, axis, size, the user's words.
- Propose RQs up to the requested size (default 8 per round). Each needs the fields of `Docs/Templates/RqEntry.md`, written as its section in the part file of ten RQs (`Rqs/`), including its value. Use the templates and labels of the notes' language (`CLAUDE.md` §2). Reject duplicates of existing rows. Prefer questions whose null result is informative.
- When asked for "new approaches", vary the data cut, the theory or the method, and say which.
- When deepening a paper theme, derive RQs from its remaining work and its likely referee objections.
- Add the rows (status `proposed`) and proposal sections, and commit (`resn:`).

## 2. Literature (parallel with 3)

- One `literature-checker` for all new themes of the batch. It appends to `Literature.md`.

## 3. Implement (parallel)

- One `rq-implementer` per one or two related RQs. Brief only the RQ-specific part: ID, question, hypotheses, literature keys, design sketch, figure name.
- Shared helpers needed by several RQs: build them first yourself, or give them to one agent and let the others wait.
- Set rows to `in progress`.

## 4. Review (parallel)

- `rq-reviewer` agents, 3–4 modules each, briefed with the module paths, not with conclusions.
- Send each finding back to the implementer that wrote the module (SendMessage).
- A new defect class: add it to `Docs/AnalysisGotchas.md`, to `.claude/hooks/GuardEdits.py` if a pattern catches it, and audit older modules for it (record affected RQs in `PendingReruns.md`).

## 5. Official run

- `uv run research results snapshot --label before-<batch>`.
- `uv run research analyze RQnnn ...` for every new or changed RQ (slot lock serializes runs).
- `uv run research results compare <snapshot> <DATA_ROOT>/Results/Results.json`.
- Shared code changed: add a `PendingReruns.md` entry; re-run only the RQs being reported now.

## 6. Notes

- `note-writer` (or yourself) writes each reviewed RQ's results into its section in `Rqs/Rq<start>to<end>.md` and updates its row in `ResearchQuestions.md`.
- Update `ResearchQuestions.md` "Seen across RQs" if the batch shows a cross-cutting pattern.
- If a result bears on a paper theme, update that theme's evidence and distance in `PaperThemes.md` (numbers only from reviewed RQs).

## 7. Commit and report

- Commit granular units: `feat:`/`fix:` per module, `resn:` per note. Run the full checks.
- Update "Current state" in `ResearchOverview.md`.
- Report in the user's language: findings (with links), what reviews changed, remaining candidate RQs (so the user can approve them at once), and what is unpushed.
- If time or count remains in the user's request, start the next round from step 1.
