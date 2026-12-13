---
name: research-init
description: Sets up a new research project from this template - records the user's research interest, evaluates what open data can answer, surveys data sources, renames the package and prepares collectors. Use at the start of a project or when the user asks "〜を軸にオープンデータで探索できそうですか？".
---

# Research project setup (stage 1)

Keep the user informed in one line per step.

## 0. Choose the notes language

Research notes are written in one language for the whole project. Default to the language of the user's prompt; ask only if the user's messages mix languages.

- The note skeletons live in `Templates/ResearchNotes/`, in English (`X.md`) and Japanese (`X.ja.md`). Copy the chosen language's set into `ResearchNotes/` (create it) with the same sub-folders. **Japanese:** copy each `X.ja.md` as `X.md`. **English:** copy each `X.md` and skip every `X.ja.md`. Notes then link each other as `X.md`.
- In the copies, shorten the template-relative links by one level: replace `](../../Templates/` with `](../Templates/` and `](../../../Templates/` with `](../../Templates/`.
- Then delete `Templates/ResearchNotes/` (`git rm -r`); keep the rest of `Templates/`, which holds the entry templates used all project long.
- From now on use the templates of that language (`Templates/X.ja.md` for Japanese) and the labels of that language from the label table in `Templates/README.md#labels`.
- Commit (`resn: create research notes in <language>`). Record the choice as `DEC-001` in step 1.

## 1. Record the interest

- Fill `ResearchNotes/ResearchOverview.md`: research interest (quote the user's words), field, intended output, scope. Leave unknowns as "undecided".
- Add `DEC-001` for the notes language, and further `DEC-` entries for starting decisions the user stated (scope, data policy).

## 2. Evaluate feasibility

- Answer the user's question directly first: what the interest could be studied with, what open data cannot answer (needs experiments, surveys, private data), and the main risks (selection bias, terms of use, size).
- Ask only for decisions that change what to build (e.g. qualitative vs quantitative data, languages, period); propose a default for each.

## 3. Survey data sources

- For each candidate source add an entry to `ResearchNotes/DataSources.md` (template `Templates/DataSourceEntry.md`, or `.ja.md`): access method, period, size, limits, terms of use, sampling bias.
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
