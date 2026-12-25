# Architecture

Japanese version: [Architecture.ja.md](Architecture.ja.md)

## Repository

```mermaid
flowchart LR
  User((Researcher)) -- requests, checks, decisions --> Claude[Claude Code]
  Claude -- skills --> Skills[".claude/skills"]
  Claude -- delegates --> Agents[".claude/agents<br/>rq-implementer / rq-reviewer<br/>literature-checker / note-writer"]
  Claude -- writes --> Notes["ResearchNotes/<br/>central documents"]
  Templates["Templates"] -. format .-> Notes
  Agents -- code --> Src["Src/ResearchKit/Analyses"]
  Src -- research analyze --> Results["DATA_ROOT/Results/Results.json"]
  Results -- results show --> Notes
  Hooks[".claude/hooks"] -. guard .-> Claude
```

## Python package `Src/ResearchKit`

| Module | Responsibility |
| --- | --- |
| `Analysis.py` | `Analysis` base class (one per RQ: `analysis_id`, `title`, `run(context) -> dict`) and `AnalysisContext` (data root, figure folder, seed) |
| `Analyses/` | One module per RQ (`Rq<nnn><Name>.py`), discovered automatically |
| `Registry.py` | `discover_analyses()`: imports every module below `Analyses`, returns concrete subclasses by ID, rejects duplicate IDs |
| `Results.py` | `ResultStore` (Results.json per data root with provenance: commit, dirty flag, time, module, module hash, data root), snapshots, `stale()`, and `compare_results()` |
| `FileLock.py` | Cross-process locks: machine-wide analysis slots (`hold_slot`) and the short lock used when writing Results.json (`hold_lock`); locks of dead processes are taken over |
| `Paths.py` | Repository root, `DATA_ROOT` (from `.env`, default `./Data`), results, figure and lock folders |
| `Cli.py` | `research` command: `list`, `analyze`, `results show/snapshot/compare/stale` |

```mermaid
classDiagram
  class Analysis {
    <<abstract>>
    +analysis_id: str
    +title: str
    +run(context) dict
  }
  class AnalysisContext {
    +data_root: Path
    +figures_dir: Path
    +seed: int
  }
  class ResultStore {
    +results_dir: Path
    +load() dict
    +save_record(analysis, values, data_root) dict
    +snapshot(label) Path
    +stale(analyses) list
  }
  class Change {
    +analysis_id: str
    +key: str
    +kind: str
  }
  Analysis ..> AnalysisContext
  ResultStore ..> Analysis
  ResultStore ..> Change : compare_results()
```

## Running an analysis

```mermaid
sequenceDiagram
  participant C as research analyze RQ001
  participant R as Registry
  participant L as FileLock
  participant A as Rq001Name
  participant S as ResultStore
  C->>R: discover_analyses()
  R-->>C: {RQ001: Rq001Name}
  C->>L: hold_slot(locks, slots)
  L-->>C: slot n (waits while all slots are held)
  C->>A: run(context)
  A-->>C: values
  C->>L: release slot
  C->>S: save_record(Rq001Name, values, data_root)
  S->>L: hold_lock(Results.json.lock)
  S-->>C: record with provenance
```

## Data layout under `DATA_ROOT`

| Path | Contents |
| --- | --- |
| `Raw/<Source>/` | Collected raw data |
| `Cache/` | Derived tables; delete when their source or definition changes |
| `Results/Results.json`, `Results/Snapshots/` | Official results and snapshots |
| `Review/<Topic>/` | Lists for the researcher to read (names masked, fixed seed) |
| `.locks/` | Analysis slot locks |

Literature PDFs go to the repository's git-ignored `Data/Papers/` (small, read by agents), whatever `DATA_ROOT` is.

Another data root can be passed with `--data-root`; its results are stored under its own `Results/`. A separate root for confirmatory data is used only when the user explicitly asks for one.

## Hooks

| Hook | Event | Does |
| --- | --- | --- |
| `SessionBrief.py` | SessionStart | Prints git state, held slots and the current research state |
| `GuardEdits.py` | PreToolUse (Edit/Write/Bash/PowerShell) | Blocks dated copies of central documents, force-push, `--no-lock` real runs, and project-specific defect patterns |
| `BlockLongHeredoc.py` | PreToolUse (Bash) | Blocks heredocs over 200 lines, or over 30 lines with non-ASCII text |
| `WarnUncommitted.py` | Stop | Reminds once about uncommitted changes |

Hooks use only the standard library and run with `uv run --no-project python`; they fail open.

## Document viewer `Viewer/`

A Vue 3 + Vite app for reading the repository's Markdown files. A Vite plugin (`Viewer/Server/`) serves a read-only API over the repository root and pushes file changes to the page; the app (`Viewer/Src/`) renders documents with markdown-it, pairs `X.md`/`X.ja.md`, and provides the file tree, outline and full-text search. It does not depend on the Python package. Details and diagrams: [Viewer/README.md](../Viewer/README.md#architecture).
