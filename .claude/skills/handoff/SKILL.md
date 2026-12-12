---
name: handoff
description: Writes a handoff for another session, machine or agent - what to read first, what exists, what is running, remaining work, decisions to keep and environment notes - following Docs/Templates/Handoff.md. Use when the user moves work to another session or cloud environment, or before a long break.
---

# Handoff

1. Stop or note anything running: background commands (what they do, progress, how to resume), held slots in `<DATA_ROOT>/.locks`.
2. Commit finished units. Do not push unless the user says so; say what is unpushed.
3. Update "Current state" and "Remaining work" in `ResearchNotes/ResearchOverview.md`.
4. Write the handoff from `Docs/Templates/Handoff.md` (or `Handoff.ja.md` for a Japanese handoff). Output it in the chat; do not commit it unless the user asks. Use the language the user asks for (default: the user's language).
5. Include the traps a new session falls into (e.g. data lives on a drive the new session may not look at; a collector that must not be stopped).
