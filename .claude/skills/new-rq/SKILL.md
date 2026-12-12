---
name: new-rq
description: Scaffolds one research-question analysis module and its synthetic-data test from the repository template, and adds the RQ's row to ResearchNotes/ResearchQuestions.md if missing. Use when starting a single new analysis by hand.
---

# New RQ scaffold

Arguments: `<RQnnn> <Name> "<title>"`, e.g. `RQ042 ReplyTiming "Reply timing after a loss"`.

1. Copy `.claude/skills/new-rq/Template.py` to `Src/ResearchKit/Analyses/Rq<nnn><Name>.py` (e.g. `Rq042ReplyTiming.py`). Replace `RQXXX` → `RQ042`, `rqxxx` → `rq042`, `TemplateName` → `Rq042ReplyTiming` (class name = module name), `TEMPLATE_TITLE` → the title.
2. Copy `.claude/skills/new-rq/TemplateTest.py` to `Tests/Rq<nnn><Name>Test.py`. Replace `RqXXXTemplateName` → `Rq042ReplyTiming` first, then the replacements of step 1.
3. If `ResearchNotes/ResearchQuestions.md` has no row for the ID, add one (status `proposed`) and a section in its part file `ResearchNotes/Rqs/Rq<start>to<end>.md` (ten RQs per file) following `Docs/Templates/RqEntry.md`. Use the templates and labels of the notes' language (`CLAUDE.md` §2).
4. Run `uv run research list` (the class is discovered automatically) and `uv run pytest -q Tests/Rq<nnn><Name>Test.py Tests/RegistryTest.py`.
5. Fill in the design following `Docs/AnalysisGotchas.md`, then commit (`feat:`).
