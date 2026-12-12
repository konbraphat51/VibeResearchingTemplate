---
name: research-init
description: Sets up a new research project from this template - records the user's research interest, evaluates what open data can answer, surveys data sources, renames the package and prepares collectors. Use at the start of a project or when the user asks "〜を軸にオープンデータで探索できそうですか？".
---

# Research project setup (stage 1)

Keep the user informed in one line per step. Write notes in the user's language.

## 1. Record the interest

- Fill `ResearchNotes/ResearchOverview.md`: 研究の関心 (quote the user's words), 分野, ねらう成果, 範囲. Leave unknowns as 未定.
- Add `DEC-001` for the starting decision (scope, data policy) if the user stated one.

## 2. Evaluate feasibility

- Answer the user's question directly first: what the interest could be studied with, what open data cannot answer (needs experiments, surveys, private data), and the main risks (selection bias, terms of use, size).
- Ask only for decisions that change what to build (e.g. qualitative vs quantitative data, languages, period); propose a default for each.

## 3. Survey data sources

- For each candidate source add an entry to `ResearchNotes/DataSources.md` (template `Docs/Templates/DataSourceEntry.md`): access method, period, size, limits, terms of use, sampling bias.
- Probe each source with one small request before building a collector. Record rate limits as you find them.
- If credentials are needed, add the variable names to `.env.example` and ask the user to put the values in `.env`. Never read or print `.env` values.

## 4. Prepare the code

- Rename the package if the user wants a project name: `Src/ResearchKit` → `Src/<Name>`, `[project] name`, `[project.scripts]`, `[tool.hatch.build.targets.wheel]` in `pyproject.toml`, imports, and the command names in `CLAUDE.md`, `README.md`, `README.ja.md`, `Docs/Architecture*.md` and the skills. Run the checks.
- Set `DATA_ROOT` in `.env` if data should live on another drive.
- Build collectors in `Src/<Package>/Collectors/` with rate limits, retries and resumable checkpoints; expose them as CLI subcommands; write raw data under `<DATA_ROOT>/Raw/<Source>/`.
- Run long collections as background commands and tell the user how to resume after a restart.

## 5. Commit and report

- Commit each unit (`chore:`, `feat:`, `resn:`).
- Report: what can be studied, chosen sources and why, what is collecting now, and suggested next requests (background notes, a first free-exploration batch with an axis and a size).
