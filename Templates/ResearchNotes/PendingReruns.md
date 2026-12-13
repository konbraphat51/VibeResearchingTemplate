# Pending reruns

A register of shared-code fixes whose dependent RQs have not yet been re-run into the official results. Re-running everything after each fix takes too long, so reruns are batched.

Format and severity: [Docs/Templates/RerunEntry.md](../../Docs/Templates/RerunEntry.md).

## Policy

1. Commit a fix with tests and a check that results outside its scope do not change.
2. Add an item under "Open" below. Tell the user when an S1 item is added.
3. Do not start a full rerun on your own. Re-run only the RQs being reported now.
4. The full rerun of all open items is done once, in one batch, when the user orders it.
5. After the rerun, compare with `uv run research results compare`, record changed conclusions in the RQs' `Corrections`, and move the item to "Done".

Until then, treat the numbers of affected RQs as provisional and add the item's ID when quoting them.

## Open

## Done
