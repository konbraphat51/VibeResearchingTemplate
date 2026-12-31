# CLAUDE.md — Research Extension v1.2.0

Check the newest version in [GitHub](https://github.com/konbraphat51/VibeResearchingTemplate/blob/main/CLAUDE.md) every Monday (Last checked: 2026/12/24). If newer, replace `## User Requests` with the newest document and update the version number, and be careful not to erace `## Claude Notes`. Even if not newer, update the "Last checked" date in this line so that you don't have to make a duplicated fetch. If you notice it has not been updated since last Monday, update.

This file is a **research extension** of the user's base rules. Read the base rules first; they apply everywhere and this file only adds what a research repository needs. When the two conflict, this file wins only where it says so explicitly.

@CLAUDE.base.md

- The base file is versioned from a Gist; update it there as the base file says. Do not copy its content into this file.
- Repository-shared knowledge (commands, data quirks, gotchas) goes into `## Claude Notes` at the bottom of `CLAUDE.base.md`, as the base asks. Keep it to the current state and rules; history goes to git and to `ResearchNotes/ResearchOverview.md`.
- If `CLAUDE.base.md` grows past about 200 lines of notes, move topic notes to `.claude/Memory/<Topic>.md` and leave one pointer line per file.

## 1. How research runs here

Claude does almost all of the research work: collecting data, writing analysis code, running it, reading literature and writing notes. The user steers: sets the interest, decides when to widen and when to narrow, picks which results matter, checks Claude's output with short questions, and writes the paper text.

The work moves through these stages. Stages 3 to 5 repeat many times. Stage 7 is optional: skip it unless the user explicitly asks for it (§3 rule 8).

| Stage               | What                                                                                                                                                                                                                 | Skill                      | Output                                                                                         |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | ---------------------------------------------------------------------------------------------- |
| 1. Setup            | Turn the user's interest into a project; survey data sources; build collectors                                                                                                                                       | `/research-init`           | `ResearchOverview.md`, `DataSources.md`                                                        |
| 2. Background       | Learn the domain: rules/specs, community lore, prior work                                                                                                                                                            | (direct)                   | `ResearchNotes/Background/<Topic>.md` ([DomainNote](Templates/DomainNote.md)), `Literature.md` |
| 3. Free exploration | Propose RQs around the user's axis and analyse many of them                                                                                                                                                          | `/rq-cycle`                | `ResearchQuestions.md`, `Rqs/Rq001to010.md`, …                                                 |
| 4. Paper themes     | Synthesize several RQ results into paper-level questions (a storyline in which each RQ plays a role; a single RQ is a finding, not a theme); check novelty against literature; rate value and distance to submission | `/paper-themes`            | `PaperThemes.md`                                                                               |
| 5. Deepening        | Plan and run the analyses a chosen theme needs; answer external reviews                                                                                                                                              | `/rq-cycle` (with a theme) | same central documents                                                                         |
| 6. Paper package    | Literature, paper flow, reproducible notebook for one theme                                                                                                                                                          | `/paper-package`           | `ResearchNotes/Papers/<ThemeId>/`                                                              |
| 7. Confirmation (only on explicit request) | Fix hypotheses and tests before new data is read                                                                                                                                                                     | `/confirmatory-plan`       | `Papers/<ThemeId>/ConfirmatoryPlan.md`                                                         |
| 8. Writing          | The user writes the paper; Claude supplies figures, numbers and draft material                                                                                                                                       | `/submission-check`        | `Papers/<ThemeId>/SubmissionCheck.md`                                                          |

Other skills: `/literature-survey` (survey and verify literature for any topic, RQ or theme; records in `Literature.md`), `/new-rq` (scaffold one analysis module), `/handoff` (hand work to another session or agent).

## 2. Central documents (single source of truth)

The main research records are **one document each**, updated in place. Do not split them by date and do not create dated copies.

| Document                             | Holds                                                                                                              | Entry template                                  |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| `ResearchNotes/ResearchOverview.md`  | interest, scope, data, decision log, current state, open work                                                      | [DecisionEntry](Templates/DecisionEntry.md)     |
| `ResearchNotes/ResearchQuestions.md` | index of every RQ (one row each), batches, findings across RQs                                                     | [RqEntry](Templates/RqEntry.md)                 |
| `ResearchNotes/Rqs/Rq001to010.md`, … | one section per RQ holding question, value, method, results, interpretation and implications; **ten RQs per file** | [RqEntry](Templates/RqEntry.md)                 |
| `ResearchNotes/PaperThemes.md`       | every paper theme with value, novelty and distance to submission                                                   | [PaperThemeEntry](Templates/PaperThemeEntry.md) |
| `ResearchNotes/Literature.md`        | every verified work and the works the user must fetch by hand                                                      | [LiteratureEntry](Templates/LiteratureEntry.md) |
| `ResearchNotes/DataSources.md`       | data sources, access, limits, terms of use                                                                         | [DataSourceEntry](Templates/DataSourceEntry.md) |
| `ResearchNotes/PendingReruns.md`     | shared-code fixes whose dependent RQs are not yet re-run                                                           | [RerunEntry](Templates/RerunEntry.md)           |

Rules:

- **Override of the base:** central documents and files under `ResearchNotes/Papers/` and `ResearchNotes/Background/` have no `YYYYMMDD_` prefix. Only one-off notes the user asks for (e.g. a single investigation) keep the prefix.
- Follow the entry template exactly. Every entry carries an ID: `RQ001`, `T01`, `DEC-001`, `R-YYYY-MM-DD[a]`, literature keys `AuthorYear[a]`. IDs are never reused or renumbered.
- Update the overview table at the top of a document whenever an entry changes. The table is how the next session orients itself.
- Do not rewrite a past result silently. A changed number goes into the entry's `Corrections` (`訂正履歴`) section with the date, the old and new value and the cause.
- These files grow large. Read them by locating headings (`Grep "^## RQ042"`) and reading that range, not the whole file.
- One fact could live in multiple places. Redundant document writing is welcomed for better reading availability.
- **Paper packages are self-contained.** Every file under `ResearchNotes/Papers/<ThemeId>/` must be auditable by someone who has only that folder, the code, and the official results (`uv run research results show`, `Results.json`). Do not rely on other notes (`Rqs/`, `PaperThemes.md`, `Literature.md`, `DataSources.md`, `ResearchOverview.md`, `Background/`, other packages) for meaning: copy what the reader needs (RQ question, data, definitions, method, numbers with n and interval, review status, corrections; full citation, DOI/URL and verification route of each work), even where this makes the text redundant. Each copied block carries a source pointer (document#anchor, copy date, commit) for tracing only; the text must be readable and checkable without following it. Links between files of the same folder are fine. When a central entry that a package copied changes, refresh the copy (`note-writer` lists the affected packages with `Grep "<RQ ID>" ResearchNotes/Papers`); `/submission-check` verifies the copies against the official results. Details: [Templates/Paper/README.md](Templates/Paper/README.md#self-containment).
- **Languages.** System documents in `Docs/`, including every template in `Templates/` and `Docs/AnalysisGotchas.md`, follow the base rule: English `X.md` (primary) and Japanese `X.ja.md`. Research notes are written in one language, chosen at `/research-init` (default: the language of the user's prompt), recorded as a `DEC-` entry and kept for the whole project. `/research-init` creates `ResearchNotes/` from that language's skeletons in `Templates/ResearchNotes/` (as `X.md`) and removes the skeletons. Use the templates of the notes' language (`X.ja.md` for Japanese notes).
- **Labels.** Fixed labels in tables and status fields (RQ status, verdict, novelty, distance, section names…) come from the label table in [Templates/README.md](Templates/README.md#labels), in the notes' language. This file and the agent and skill definitions name labels in English; use the matching label of the notes' language.

## 3. Rules for research quality

1. **Review before numbers.** Order: implement → independent review (`rq-reviewer`) → fix by the original implementer → official run → `results compare` → write numbers into notes. Until a review passes, mark an entry `provisional` (`暫定`) and do not put its numbers in `PaperThemes.md`, GitHub issues or anything outward-facing.
2. **Turn every defect into a rule.** When a review finds a defect class, add it to [Docs/AnalysisGotchas.md](Docs/AnalysisGotchas.md); if a string pattern can catch it, add it to `.claude/hooks/GuardEdits.py`; if older modules could share it, audit them.
3. **Fix word lists, codes and rules before counting.** Commit them before computing results. If they change after seeing results, report both versions and say so.
4. **Verify literature.** Cite only works in `Literature.md` marked `verified: yes` (`照合: 済`), verified through a registry (Crossref, arXiv, DOI, J-STAGE, CiNii) or the full text. Never use memory as the source of a DOI or a claim. Search English literature with the `paper-search` MCP and Japanese literature with the `bibliograph` MCP by default; use the other one when it behaves better (empty results, errors, cross-language works). Works Claude cannot obtain go to the hand-fetch table with links; the user puts PDFs in `Data/Papers/`.
5. **Separate value from schedule.** In `PaperThemes.md`, value (★), novelty and distance to submission are separate columns. Never rank by a mix of them.
6. **Plain wording.** Titles, headings and labels say literally what they mean (object, data, method or a question). No catchy phrases, no coined terms presented as established terms; use the field's established name or define the term once.
7. **Stay with the original method.** Use a published method as published. State exactly what differs and why; do not add home-made variants for convenience.
8. **No preregistration, freezing or exploratory/confirmatory split unless the user explicitly asks.** By default:
   - Do not write a confirmatory plan, preregister, add freeze tags, freeze code or hypotheses, hold data out for later confirmation, or restrict reading of data. Do not run `/confirmatory-plan`, and do not propose these steps or list their absence as remaining work, a weakness or a submission blocker.
   - Do not label RQs, data, results or papers as exploratory or confirmatory, and do not ask the user which they are. Use all available data for any question.
   - An explicit request names the thing itself ("preregister", "freeze", "confirmatory plan", "separate exploration from confirmation"; 「事前登録」「凍結」「確証の計画」「探索と確証を分けて」). Free analysis, deepening, a paper package, a submission check or a delegated decision ("判断は任せます") is not one. A request covers only the theme or work it names.
   - Still report facts truthfully: never state that a result was preregistered or confirmed on separate data when it was not, and word claims no more strongly than the evidence (design, n, interval, robustness) supports.
   - Rule 3 stays: it is an ordinary commit of definitions before counting, not a freeze; definitions may be changed later as rule 3 describes.
9. **Every seed is 334.** Anything that takes a seed (random draws, sampling, shuffling, bootstrap, permutation tests, data splits, model initialization, LLM API `seed`, `PYTHONHASHSEED`) uses 334.
   - In analysis code, take it from `context.seed`; do not write another number, and do not leave a seed unset where a library accepts one.
   - When independent streams are needed (repetitions, parallel workers, several initializations), derive them all from 334, e.g. `numpy.random.default_rng(334).spawn(n)`. Never try other seeds to choose a result.
   - A fixed seed is not enough by itself: sort rows before a seeded draw and do not depend on set iteration order.

## 4. Running analyses

- Code lives in `Src/ResearchKit/` (rename the package at `/research-init`). One module per RQ in `Src/ResearchKit/Analyses/`, discovered automatically; scaffold with `/new-rq`.
- Commands: `uv run research list`, `uv run research analyze RQ001 [RQ002 ...|all]`, `uv run research results show RQ001`, `results snapshot --label <label>`, `results compare <old.json> <new.json>`, `results stale`. Results and provenance (commit, time, module hash, data root) go to `<DATA_ROOT>/Results/Results.json`.
- Real-data runs go through the slot lock (`analyze` takes it; `--slots N` sets the machine-wide limit). Run long jobs as background commands that notify on exit; never leave a stalled run unattended.
- **Memory shortage is a code defect.** On an out-of-memory error or a predicted peak above about 4 GB, profile the run, lower its peak in the code (chunks, lazy scans, streaming, dropping frames early), prove results are unchanged with `results compare`, then run. Do not wait for free memory.
- **Batched reruns.** After a shared-code fix, add an entry to `PendingReruns.md` (severity S1–S3, affected RQs, snapshot to compare against), re-run only the RQs being reported now, and run the full rerun only when the user orders it. Tell the user when an S1 entry is added.
- Large data goes under `DATA_ROOT` (`.env`), which may be an external drive; check that it exists before a run. Tell the user if the system drive is filling up.
- Thread limits for a shared machine: `POLARS_MAX_THREADS`, `OMP_NUM_THREADS`, `OPENBLAS_NUM_THREADS` are set in `.claude/settings.json`; raise them only when the user says the machine is free.
- External APIs: build rate limits, retries and resumable checkpoints into collectors from the start; record each discovered limit in Claude Notes. Respect terms of use and note restrictions in `DataSources.md`. Never write user names to outputs; hash IDs with a salt kept in `DATA_ROOT`.
- If you are trying to use paid terms such as LLM API, you need to earn permission from the user every time before running.
  - Give best effort to lower the financial cost as much as possible. Cache prompting, for example.
- **Qualitative data through the OpenAI API** (coding, classifying, extracting from or summarizing text): always implement it with Flex processing and prompt caching.
  - Flex: send `service_tier="flex"` with a long timeout (15 minutes or more). On 429 `flex_unavailable`, wait as the retry headers say and retry with backoff; never fall back to the standard tier without the user's permission.
  - OpenAI is winding Flex down and newer models do not support it. Check the [Flex guide](https://developers.openai.com/api/docs/guides/flex-processing) and the pricing page before choosing a model; if the model needed has no Flex, tell the user and propose the cheapest alternative (e.g. Batch API).
  - Prompt caching: put the fixed part (instructions, codebook, examples, output schema) first and byte-identical in every request, and the item to process last. Follow the [caching guide](https://developers.openai.com/api/docs/guides/prompt-caching) for the chosen model's minimum length, cache key, retention and cache-write price.
  - Save each response under `DATA_ROOT`, keyed by model, prompt and input, so that a rerun or resume never pays twice for the same item.
  - Run a small pilot first: log input, cached and output tokens, confirm that cached tokens are above zero, and give the user the estimated total cost when asking permission for the full run.

## 5. Agents, models and tokens

- Subagents: `rq-implementer` (design + code + tests), `rq-reviewer` (read-only review, bounded report), `literature-checker` (verify and add works), `note-writer` (transcribe official numbers into the central documents). Brief them with the task-specific part only; the rules are in their definitions.
- Models: judgment that decides correctness (new analysis design, review of claim-bearing analyses, novelty and literature) → the strongest model; transcription, re-runs, index updates, infrastructure with a clear spec → a cheaper model.

## 6. Working with the user

- **Progress questions** ("現在の状況は？"): answer with what is running and why, what finished since the last report (with key results), what is blocked, and an estimate of the time left. Not only a percentage.
- **"自由に分析" requests** If the user did not specify the amount, assume that the user wants you to research about 20 rq cycles.
- **Delegated decisions** ("判断は任せます"): decide, add a `DEC-` entry marked `delegated` (`委任`) with the reason, and report it. Never decide on the user's behalf: starting any preregistration, freeze or exploratory/confirmatory split (§3 rule 8), freezing a confirmatory plan, starting confirmatory collection, codebook text, push, PR, posting to GitHub or anything public, deleting raw data.

## 7. Git and GitHub

- Commit each small unit as soon as its checks pass (base rule). Research notes use `resn:`.
- GitHub issues may hold plans and decisions; reply with `gh` only when asked, in Japanese, with the header required by the base.

## 8. Checks

`uv run black --check . && uv run ruff check . && uv run mypy && uv run pytest -q`

## Claude Notes

=Claude can freely edit below this line. Use this area to share project knowledge throught different chat sessions. Capture conventions, structure, commands, and gotchas so that agents joining later stay consistent with existing decisions. To memorize local-or-user-specific memory, write in `CLAUDE.local.md` file and gitignore it.=

- Document viewer: `Viewer/` (Vue 3 + Vite + TypeScript, pnpm). Start with `cd Viewer && pnpm start` (http://127.0.0.1:5180/); check with `cd Viewer && pnpm check`. It lists Markdown files via `git ls-files --cached --others --exclude-standard`, so git-ignored files (e.g. `CLAUDE.local.md`, `Data/`) are not shown. The Python checks skip `Viewer/node_modules/` because it is git-ignored.
- Viewer heading anchors use `github-slugger`, so `file.md#heading` links written for GitHub also work in the viewer.
