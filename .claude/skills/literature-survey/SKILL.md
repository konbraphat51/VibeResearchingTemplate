---
name: literature-survey
description: Surveys the literature on a topic, RQ, paper theme or claim - plans the search, searches English and Japanese sources, verifies every work through a registry, reads full texts where claims rest on them, and records works, key points and the hand-fetch list in ResearchNotes/Literature.md. Use when the user asks for a literature survey ("文献調査", "先行研究を調べて", "関連研究", "〜の新規性を文献で確認") at any stage.
---

# Literature survey (usable at any stage)

Goal: find what is already known about a topic, verify each work, and record it so that later stages (`/rq-cycle`, `/paper-themes`, `/paper-package`) can cite it. Rules: `CLAUDE.md` §3 rule 7 (verify literature), rule 10 (stay with the original method) and rule 9 (plain wording).

## 1. Fix the scope

Write down before searching (in the report, and in the `Used in` column later):

- **Target**: an RQ, a paper theme (`T03`), a claim, a method or a domain topic. Read its entry by locating its heading (`Grep "^## RQ042"`), not the whole file.
- **Purpose**: one of: (a) background for the domain, (b) closest prior work and novelty, (c) method choice, (d) support or contradiction for one claim, (e) related-work section for a paper.
- **Size**: number of works or hours, if the user gave one. Default: enough to answer the purpose, not exhaustive.
- Ask the user only when the target itself is unclear.

## 2. Plan the search

- Derive 5–15 queries from the target: the phenomenon, the measure, the population or data, the method, and synonyms used by neighbouring fields. Use the field's established terms (rule 9).
- Choose languages: English always; Japanese too when the topic, population or data is Japanese. For other regions, search in that region's language when it is likely to hold better material.
- Use three routes, not one: **keyword search**, **citation chasing** (references of the closest works, and works citing them), and **reviews or meta-analyses** first when they exist.
- Record queries, servers and dates (§6). A survey that cannot be repeated is not a survey.

## 3. Search

- English: `paper-search` MCP first. Japanese: `bibliograph` MCP first. Use the other when the preferred one is empty, errors, or the work is cross-language. Use web search for grey literature, preprints and community material, and mark it as such.
- Read `ResearchNotes/Literature.md` first. Reuse existing keys; do not duplicate.
- Prefer, in order: reviews and meta-analyses, peer-reviewed primary studies, preprints (marked), then others.

## 4. Verify and read

- Verify each work against a registry record (Crossref, arXiv, DOI, J-STAGE, CiNii): authors, year, title, venue. Never take a DOI or a claim from memory.
- Read the full text of every work a claim will rest on. A work read only as an abstract supports no strong claim.
- For each such work write what it claims, with page, figure or table numbers, and what it does not claim. Do not sharpen contrasts between works. If a work reports a method, note exactly how it differs from what this project does.
- Works that cannot be obtained (paywall, refused automated access) go to the hand-fetch list with a link and a one-line reason, by priority. Save legally obtained PDFs to `Data/Papers/<Key>.pdf`.

## 5. Synthesize

- Group works by what they answer, not by query: established findings, open disagreements, methods in use, gaps.
- Name the **closest prior work** (keys) and say what differs from the target. Give a novelty verdict (new / mostly new / partly new / known) only when the purpose is (b), with one-line reasons; unverified works cannot decide it.
- List works that **contradict** the expected result. They matter more than supporting ones.
- State the limits of the survey: what was not searched, what could not be read, which languages and databases were not covered.

## 6. Record

- Append to `ResearchNotes/Literature.md` following `Templates/LiteratureEntry.md` (or `.ja.md`, per the notes' language): works-table rows, hand-fetch rows, and a "Key points" section for each work a claim rests on. `verified: yes` only when checked in a registry. Fill `Used in` with the target ID.
- Put the search log (queries, server, date, hit counts, how works were screened) in the target's own entry, or for a domain topic in `ResearchNotes/Background/<Topic>.md` ([DomainNote](../../../Templates/DomainNote.md)). One fact lives in one place: other documents link to the keys.
- Do not copy the survey summary into `PaperThemes.md` or an RQ entry; link to the keys, and update novelty fields only through the owning skill (`/paper-themes`, `/rq-cycle`).
- Commit only the changed notes paths with `resn:`.

## 7. Delegation

- Default: hand one topic cluster to one `literature-checker` (strongest model; novelty and literature judgment need it). Brief it with the target, purpose and size only; its rules are in its definition.
- For several clusters, run up to the current agent limit in parallel, one cluster each. Never let two agents edit `Literature.md` at once: have them return rows and merge yourself, or run them in sequence.
- In single-agent mode, do the steps yourself.

## 8. Report (in the user's language)

- Target and purpose in one line.
- Main findings of the literature, with keys; closest prior work and how the target differs; contradicting works.
- Novelty verdict, when asked for.
- Works the user must fetch by hand, with links, by priority.
- Limits of the survey and suggested next searches.
- Sources: title and authors for every work the report relies on.
