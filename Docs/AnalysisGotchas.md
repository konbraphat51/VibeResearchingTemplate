# Analysis gotchas

Japanese version: [AnalysisGotchas.ja.md](AnalysisGotchas.ja.md)

Checklist of defect classes that changed numbers in earlier Claude-driven research repositories. `rq-implementer` reads it before writing an analysis; `rq-reviewer` answers every numbered item for every module it reviews. When a review finds a new defect class, add it here (and to `.claude/hooks/GuardEdits.py` if a string pattern can catch it). Agents use this English version; the Japanese version is for human readers. Update both when adding an item.

## Review checklist

Answer each item with "ok", "n/a" or a finding.

### Samples

1. **Filters that filter nothing.** Does every filter actually remove rows? Check the value distribution of the column first (e.g. a "public match" flag that is the same on every row).
2. **Inherited filters.** Which filters do the shared tables and helpers already apply? Is the sample what the RQ says it is?
3. **Missing IDs.** Are null or empty IDs dropped, not merged into one entity? Are IDs normalized (case, whitespace) before joins?
4. **Asymmetric selection.** Are the compared groups (before/after, treated/control, A/B) selected by the same rule and the same time window?
5. **Ranks after filtering.** Are ranks, percentiles and z-scores computed on the population they are meant for, not on an already filtered subset?
6. **Concentration.** Do a few units (channels, stocks, players, videos) dominate? Report the result without the top units and with one vote per unit.

### Time

7. **Future information.** Are risk sets, baselines, helpers, covariates and group labels defined only from information available at decision time?
8. **Misaligned windows.** Do the treated and control windows start at comparable moments, with the same timestamp error?
9. **Look-ahead in stored values.** Are cumulative counters (likes, votes, follower counts) taken as of the event, not as of the scrape?

### Definitions

10. **Ambiguous outcomes.** Does the outcome mean exactly what the note will say (e.g. "survived" vs "left while alive", "kills" vs "conquests")?
11. **Definitional results.** Can the outcome be decided by the definitions alone? (E.g. a word list that excludes the very form it is compared on; a frame that includes the words it is tested against.) If so, the comparison is not a finding.
12. **Counting the right rows.** Is each row the event it is assumed to be (a reply is not a request; a quoted message is not the speaker's own)?
13. **Word lists fixed before counting.** Were lexicons, codebooks and thresholds committed before results were computed? If revised after, are both versions reported?

### Models and statistics

14. **Clustering.** Are standard errors clustered at the unit that carries the precision (video, game, player, stock), not at the message or row?
15. **Activity control.** In person-level comparisons, are people matched or stratified by activity (heavy users do everything more)?
16. **Controls that determine the predictor.** Is any control nearly a function of the main predictor (e.g. conversation share vs within-thread variance; concentration vs number of posters)?
17. **Noisy estimates in nonlinear summaries.** Are max/min/ratios of noisy per-unit estimates shrunk or bootstrapped, not taken at face value?
18. **Nested-model gains.** Is a likelihood or R² gain between nested models tested properly (it cannot go below zero, so a bootstrap interval of it is biased)?
19. **In-sample scoring.** Are classifier scores used for analysis produced out of sample (cross-fitted, held-out units), not on the rows the model was trained on?
20. **Reference category.** Is the comparison baseline the right one, and is it reported (e.g. ordinary messages vs hype messages give very different odds ratios)? Report both when in doubt.
21. **Multiplicity.** Is the family of tests stated and corrected (Holm by default) for any claim that will be carried to a paper?
22. **Original method.** Is a published method implemented as published? Are deviations listed with reasons?

### Reproducibility

23. **Seeded draws over unordered data.** Are rows sorted deterministically before any seeded random draw or group iteration?
24. **Stale caches.** Are derived caches invalidated when their source corpus, lexicon or parser changes?
25. **Provenance.** Was the official result produced by committed code (`dirty: false`) on the intended data root?

## Recurring environment pitfalls

- Windows consoles break UTF-8 output: `PYTHONUTF8=1` is set in `.claude/settings.json`; pass `encoding="utf-8"` to every file read and write.
- Bash heredocs can corrupt non-ASCII text and turn `\b` into a backspace character. Write scripts with the Write tool and run the file; after a scripted regex edit, check for `0x08` bytes.
- Git Bash `/tmp` and Windows Python `/tmp` are different folders. Use absolute Windows paths with forward slashes.
- `uv sync` fails while the project's console script is running (locked exe). Use `uv run --no-sync`.
- A pipe into `tail` hides the exit code of the command before it; check `; echo $?` when the result matters.
- Stopping a background shell does not always stop its child processes; kill the children by PID.
