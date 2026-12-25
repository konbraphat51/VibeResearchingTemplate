---
name: submission-check
description: Pre-submission audit of one paper - every number against official results, review status, samples, multiplicity, citations, wording and ethics - written to ResearchNotes/Papers/<ThemeId>/SubmissionCheck.md with blockers first. Use before the user submits or presents a paper.
---

# Submission check (stage 8)

Arguments: the theme ID (and the manuscript path if the user is writing one).

Audit against primary sources (official results, code, registries, full texts), never against the notes. Treat every copied block in the package as a claim to verify, not as evidence.

0. **Self-containment.** Read each file of the package using only that folder. List every place that needs another note to be understood ("see ...", a bare key or ID, a link outside the folder with no copied content), and every copy that disagrees with its source pointer or with the official result. These are blockers.

1. **Numbers.** List every number in `PaperFlow.md` and, if given, the manuscript. Check each against `uv run research results show RQnnn` or the notebook output. Run `uv run research results stale`.
2. **Review.** Every RQ used must be `reviewed` (`レビュー済`) in its section under `Rqs/` and in `ResearchQuestions.md`; the package must also state reviewer, date and commit of each review itself. Run `rq-reviewer` on any that is not. List open `PendingReruns.md` entries affecting them.
3. **Samples.** Per RQ: units, exclusions, n. Flag claims resting on fewer than about 100 units of the precision-carrying kind.
4. **Multiplicity.** State the paper's family of tests and apply Holm (or the plan's correction); list the claims that survive.
5. **Confirmation (only if the user asked for a confirmatory plan for this theme).** Check the run against the plan and its deviations. Otherwise skip this item and do not report the absence of a plan, preregistration or exploratory label as a problem (`CLAUDE.md` §3 rule 8); only check that the text does not claim a preregistration or separate-data confirmation that did not happen.
6. **Citations.** Every cited work carries its full citation, DOI/URL and verification route in `RelatedLiterature.md`, re-checked against the registry (Crossref, arXiv, DOI, J-STAGE, CiNii) or the full text, and is `verified: yes` (`照合: 済`) in `Literature.md`; works carrying claims were read in full; nothing attributes to a source what it does not claim.
7. **Wording.** No catchy phrases or coined terms; no claim worded more strongly than its evidence supports.
8. **Ethics and data.** No user names or identifiable quotes in outputs, figures or text; terms-of-use handling stated; whether ethics review is needed.

Write `ResearchNotes/Papers/<ThemeId>/SubmissionCheck.md` from `Templates/Paper/SubmissionCheck.md`, blockers first. Use the templates and labels of the notes' language (`CLAUDE.md` §2). Do not edit the user's manuscript: list the places to fix with file and line. Commit (`resn:`) and report the blockers.
