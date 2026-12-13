# Templates

Japanese version: [README.ja.md](README.ja.md)

Skeletons that `/research-init` turns into a project's files. They are not used after that, and `/research-init` deletes this folder.

| Folder | Contents | Becomes |
| --- | --- | --- |
| [ResearchNotes/](ResearchNotes/README.md) | skeletons of the central research documents and sub-folder READMEs, each in English (`X.md`) and Japanese (`X.ja.md`) | `ResearchNotes/`, in the language chosen at `/research-init` |

Formats of the entries written into these documents are in [Docs/Templates/](../Docs/Templates/README.md). Links inside the skeletons are written relative to this folder; `/research-init` shortens them by one level when it copies the files.
