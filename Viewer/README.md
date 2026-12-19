# Research Document Viewer

Japanese version: [README.ja.md](README.ja.md)

A local web GUI for reading the Markdown documents of this repository: research notes, templates, docs, agent and skill definitions. It runs on your machine only (`127.0.0.1`) and reads the files directly from the working tree.

## Features

- **File tree** of every Markdown file that git does not ignore (tracked and new files), filterable by name or path. Dot folders (`.claude`) come last; `README` comes first in each folder.
- **English/Japanese pairs**: `X.md` and `X.ja.md` show as one entry (badge `EN/JA`). The tree opens your preferred language; the switch above the document changes it and keeps you on the same section.
- **Rendering** close to GitHub: tables, task lists, syntax-highlighted code with a copy button, Mermaid diagrams (click a diagram to toggle its natural size), YAML front matter as a table, relative images.
- **Links between documents** stay inside the viewer, including heading anchors (`Templates/README.md#labels`). Links to folders open their README; links to other files open the raw file in a new tab.
- **Outline** of the headings, highlighting the section you are reading; long outlines (e.g. `Rqs/Rq001to010.md`) can be filtered.
- **Full-text search** (`/` to focus): lines containing every word, grouped by document; a hit opens the document at that line with the words marked.
- **RQ volume switching**: on a volume file such as `Rqs/Rq001to010.md`, the `←` / `→` keys open the previous / next volume (links also sit at the top of the document; the language being read is kept).
- **Pins**: pin or unpin a document with the button in its header. Pinned documents are listed at the top of the sidebar and open with `Alt+1`–`Alt+9`.
- **Live reload**: when Claude or you edit a file, the tree, the open document and search results update, keeping the scroll position.
- Light/dark theme (or follow the system); interface in English or Japanese. Preferences are kept in the browser.

## Setup

Requirements: [Node.js](https://nodejs.org/) 22 or later and [pnpm](https://pnpm.io/).

```bash
cd Viewer
pnpm install
pnpm start          # opens http://127.0.0.1:5180/
```

## Second run and later

```bash
cd Viewer
pnpm install        # only after pulling changes to package.json
pnpm start
```

To read another folder's documents, set `VIEWER_ROOT`, e.g. `VIEWER_ROOT=../../OtherRepo pnpm start`.

## Commands

| Command       | What it does                                  |
| ------------- | --------------------------------------------- |
| `pnpm start`  | Start the viewer and open it in the browser   |
| `pnpm dev`    | Start the viewer without opening a browser    |
| `pnpm check`  | All checks: Prettier, ESLint, vue-tsc, Vitest |
| `pnpm test`   | Unit tests only                               |
| `pnpm format` | Format every file with Prettier               |

## Architecture

The viewer is a Vue 3 single-page app served by Vite. A Vite plugin adds a small read-only API over the repository root (the parent folder), so no separate server is needed.

```mermaid
flowchart LR
  Files[("Repository<br/>*.md files")] --> Api["Server/DocumentApiPlugin<br/>/api/documents, /api/document,<br/>/api/search, /api/raw"]
  Watcher["Server/DocumentWatcher<br/>fs.watch (recursive)"] -- "Vite HMR event<br/>documents changed" --> Live["State/LiveUpdates"]
  Files --> Watcher
  Api --> Client["Api/DocumentApi"]
  Client --> Index["State/DocumentIndex<br/>groups (EN/JA), tree"]
  Live --> Index
  Index --> Sidebar["Components/Sidebar"]
  Client --> Page["Pages/DocumentPage"]
  Page --> Renderer["Markdown/MarkdownRenderer<br/>markdown-it, slugs, line markers"]
  Renderer --> Content["Components/Document/MarkdownContent<br/>DOMPurify, links, Mermaid"]
  Page --> Outline["Components/Document/OutlinePanel"]
```

Opening a search hit:

```mermaid
sequenceDiagram
  participant U as Reader
  participant S as SearchPage
  participant P as DocumentPage
  participant M as MarkdownContent
  U->>S: types "slot lock"
  S->>S: GET /api/search?q=slot lock
  U->>P: clicks hit (#/doc/Docs/Architecture.md?line=91&q=...)
  P->>P: GET /api/document, renderMarkdown (data-line on every block)
  P->>M: html, terms
  M->>M: sanitize, mark terms, draw diagrams
  M-->>P: rendered
  P->>P: scroll to the innermost block starting at or before line 91, flash it
```

| Folder                          | Contents                                                                                                                                                                         |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Server/`                       | Vite plugin: document listing (`git ls-files`, falls back to a folder walk), search, file watching, path guard (no access outside the root, to `.git`, `node_modules` or `.env`) |
| `Shared/`                       | Types and helpers used by both server and client                                                                                                                                 |
| `Src/Documents/`                | Pairing of `X.md`/`X.ja.md`, the folder tree and its filter                                                                                                                      |
| `Src/Markdown/`                 | Markdown rendering, link resolution, code highlighting, Mermaid, DOM helpers                                                                                                     |
| `Src/State/`                    | Reactive state shared by components: preferences, document index, live updates, sidebar focus                                                                                    |
| `Src/Navigation/`               | What a link inside a document does                                                                                                                                               |
| `Src/Components/`, `Src/Pages/` | Vue single-file components                                                                                                                                                       |
| `Src/I18n/`                     | Interface text in English and Japanese                                                                                                                                           |
| `Tests/`                        | Vitest unit tests of the server and the pure modules                                                                                                                             |

Routes use the URL hash, so every view can be bookmarked: `#/doc/<path>?h=<heading>`, `#/doc/<path>?line=<n>&q=<terms>`, `#/search?q=<terms>`.
