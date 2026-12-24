# VibeResearchingTemplate

Japanese version: [README.ja.md](README.ja.md)

A template repository for research in which Claude Code does most of the work — collecting open data, writing and running analyses, reading literature and writing notes — while the researcher sets the direction, checks the output and writes the paper.

It packages the working pattern of several such projects:

- **A staged workflow** (setup → background → free exploration → paper themes → deepening → paper package → writing, with an optional confirmation stage run only on request), each stage with a Claude Code skill and document templates.
- **Central research documents**: one RQ index with the RQ sections in parts of ten, and one paper-themes document (plus literature, data sources, decisions and a rerun ledger), updated in place instead of dated copies.
- **Quality rules** learned the hard way: review before numbers, defect classes turned into checklists and hooks, no AI judgments of meaning as evidence, verified literature only. Preregistration, freezing and an exploratory/confirmatory split are off unless you explicitly ask for them.
- **A small Python kit** (`research` CLI) that discovers analysis modules, runs them under a machine-wide slot lock and stores results with provenance, snapshots and comparisons.
- **A document viewer** (`Viewer/`): a local web GUI with a file tree, outline, full-text search, English/Japanese switching and live reload for every Markdown file of the repository.

## Setup

Requirements: [uv](https://docs.astral.sh/uv/), git, and [Claude Code](https://claude.com/claude-code).

```bash
git clone <your repository created from this template>
cd <repository>
uv sync
cp .env.example .env        # then fill in DATA_ROOT and API keys
uv run pytest -q
```

Then start Claude Code in the repository and run `/research-init` with your research interest, for example:

```text
/research-init <your research interest>. Can this be explored with open data?
```

`/research-init` also fixes the language of the research notes (by default, the language of your prompt): it creates `ResearchNotes/` from the English or the Japanese skeletons in `Templates/ResearchNotes/` and removes the skeletons.

`CLAUDE.md` is the research extension of the base rules in `CLAUDE.base.md`; Claude Code reads both.

Optional: to read the documents in the viewer, install [Node.js](https://nodejs.org/) 22+ and [pnpm](https://pnpm.io/), then run `cd Viewer && pnpm install && pnpm start` (see [Viewer/README.md](Viewer/README.md)).

## Second run and later

```bash
uv sync                      # after pulling changes
uv run research results stale
```

Open Claude Code; the session-start hook prints the git state and the current research state from `ResearchNotes/ResearchOverview.md`.

To read the documents while Claude works, run `cd Viewer && pnpm start`; open documents reload when files change.

## Important commands

| Command | What it does |
| --- | --- |
| `uv run research list` | List discovered analyses (`Src/ResearchKit/Analyses/Rq*.py`) |
| `uv run research analyze RQ001 [RQ002 ...\|all]` | Run analyses under the slot lock and store results with provenance (`--data-root`, `--slots`) |
| `uv run research results show RQ001` | Print one stored result |
| `uv run research results snapshot --label <label>` | Save a copy of the results before a change |
| `uv run research results compare <old.json> <new.json>` | List sign flips, significance changes, large changes |
| `uv run research results stale` | List analyses whose result is missing or older than their code |
| `uv run black --check . && uv run ruff check . && uv run mypy && uv run pytest -q` | All checks |
| `cd Viewer && pnpm start` | Open the document viewer at http://127.0.0.1:5180/ |
| `cd Viewer && pnpm check` | Viewer checks (Prettier, ESLint, vue-tsc, Vitest) |

Claude Code skills: `/research-init`, `/rq-cycle`, `/new-rq`, `/literature-survey`, `/paper-themes`, `/paper-package`, `/confirmatory-plan` (only on explicit request), `/submission-check`, `/handoff`.

## Layout

| Path | Contents |
| --- | --- |
| `CLAUDE.md`, `CLAUDE.base.md` | Research extension and base rules for Claude Code |
| `Templates/ResearchNotes/` | Skeletons of the research notes in English and Japanese; `/research-init` copies one language to `ResearchNotes/` |
| `ResearchNotes/` | Created by `/research-init`: central research documents, background notes, paper packages (one language per project) |
| `Templates/` | Templates for every stage's documents, in English (`X.md`) and Japanese (`X.ja.md`), with the label table |
| `Docs/AnalysisGotchas.md` | Defect checklist for implementers and reviewers (Japanese: `.ja.md`) |
| `Docs/Architecture.md` | Code architecture |
| `Src/ResearchKit/` | Analysis runner, result store, CLI |
| `Tests/` | Tests |
| `Viewer/` | Document viewer (Vue + Vite); see [Viewer/README.md](Viewer/README.md) |
| `.claude/` | Subagents, skills, hooks and settings |
| `Data/` (git-ignored, or `DATA_ROOT`) | Raw data, caches, results, review lists, papers |

## Licence

See [LICENSE](LICENSE).
