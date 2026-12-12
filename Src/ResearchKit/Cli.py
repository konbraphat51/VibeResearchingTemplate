"""Command line: list and run analyses, and show, snapshot, compare and check results."""

import argparse
import json
import sys
from collections.abc import Sequence
from pathlib import Path

from ResearchKit.Analysis import Analysis, AnalysisContext
from ResearchKit.FileLock import hold_slot
from ResearchKit.Paths import figures_dir, locks_dir, resolve_data_root, results_dir
from ResearchKit.Registry import discover_analyses
from ResearchKit.Results import ResultStore, compare_results, load_results


def main(argv: Sequence[str] | None = None) -> int:
    """Entry point of `uv run research`; returns the process exit code."""
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    parser = _build_parser()
    arguments = parser.parse_args(argv)
    handler = getattr(arguments, "handler", None)
    if handler is None:
        parser.print_help()
        return 1
    code: int = handler(arguments)
    return code


def _build_parser() -> argparse.ArgumentParser:
    """Builds the argument parser with all subcommands."""
    parser = argparse.ArgumentParser(prog="research", description="Run research-question analyses and manage their results.")
    commands = parser.add_subparsers()

    listing = commands.add_parser("list", help="List discovered analyses.")
    listing.set_defaults(handler=_list)

    analyze = commands.add_parser("analyze", help="Run analyses and store their results.")
    analyze.add_argument("ids", nargs="+", help="Analysis IDs such as RQ001, or 'all'.")
    analyze.add_argument("--data-root", default=None, help="Data root to run on (default: DATA_ROOT or ./Data).")
    analyze.add_argument("--slots", type=int, default=1, help="Analyses allowed to run at once on this machine.")
    analyze.add_argument("--no-lock", action="store_true", help="Skip the slot lock (tests and synthetic data only).")
    analyze.add_argument("--seed", type=int, default=20260101, help="Seed passed to every analysis.")
    analyze.set_defaults(handler=_analyze)

    results = commands.add_parser("results", help="Inspect stored results.").add_subparsers()
    show = results.add_parser("show", help="Print the stored result of one analysis.")
    show.add_argument("id")
    show.add_argument("--data-root", default=None)
    show.set_defaults(handler=_show)

    snapshot = results.add_parser("snapshot", help="Copy Results.json before a change.")
    snapshot.add_argument("--label", required=True, help="Short label such as before-sample-fix.")
    snapshot.add_argument("--data-root", default=None)
    snapshot.set_defaults(handler=_snapshot)

    compare = results.add_parser("compare", help="List differences between two result files.")
    compare.add_argument("old", type=Path)
    compare.add_argument("new", type=Path)
    compare.set_defaults(handler=_compare)

    stale = results.add_parser("stale", help="List analyses whose result is missing or older than their code.")
    stale.add_argument("--data-root", default=None)
    stale.set_defaults(handler=_stale)
    return parser


def _list(arguments: argparse.Namespace) -> int:
    """Prints every discovered analysis."""
    for analysis_id, analysis in discover_analyses().items():
        print(f"{analysis_id}\t{analysis.title}\t{analysis.__module__}")
    return 0


def _analyze(arguments: argparse.Namespace) -> int:
    """Runs the requested analyses one by one under the slot lock and stores their results."""
    analyses = discover_analyses()
    selected = _select(analyses, arguments.ids)
    if selected is None:
        return 2
    data_root = resolve_data_root(arguments.data_root)
    store = ResultStore(results_dir(data_root))
    context = AnalysisContext(data_root=data_root, figures_dir=figures_dir(data_root), seed=arguments.seed)
    for analysis_id, analysis in selected.items():
        print(f"Running {analysis_id}: {analysis.title}", flush=True)
        if arguments.no_lock:
            values = analysis().run(context)
        else:
            with hold_slot(locks_dir(), arguments.slots):
                values = analysis().run(context)
        store.save_record(analysis, values, data_root)
        print(f"Stored {analysis_id} in {store.path}", flush=True)
    return 0


def _show(arguments: argparse.Namespace) -> int:
    """Prints one stored record."""
    record = ResultStore(results_dir(resolve_data_root(arguments.data_root))).load().get(arguments.id)
    if record is None:
        print(f"No stored result for {arguments.id}", file=sys.stderr)
        return 1
    print(json.dumps(record, ensure_ascii=False, indent=2))
    return 0


def _snapshot(arguments: argparse.Namespace) -> int:
    """Saves a snapshot of Results.json and prints its path."""
    print(ResultStore(results_dir(resolve_data_root(arguments.data_root))).snapshot(arguments.label))
    return 0


def _compare(arguments: argparse.Namespace) -> int:
    """Prints the differences between two result files."""
    changes = compare_results(load_results(arguments.old), load_results(arguments.new))
    if not changes:
        print("No differences.")
    for change in changes:
        print(f"[{change.kind}] {change.analysis_id} {change.key}: {change.old} -> {change.new}")
    return 0


def _stale(arguments: argparse.Namespace) -> int:
    """Prints analyses whose stored result is missing or was produced by other code."""
    outdated = ResultStore(results_dir(resolve_data_root(arguments.data_root))).stale(discover_analyses())
    print("\n".join(outdated) if outdated else "All results are current.")
    return 0


def _select(analyses: dict[str, type[Analysis]], ids: list[str]) -> dict[str, type[Analysis]] | None:
    """Returns the requested analyses, or None after printing the unknown IDs."""
    if [identifier.lower() for identifier in ids] == ["all"]:
        return analyses
    unknown = [identifier for identifier in ids if identifier not in analyses]
    if unknown:
        print(f"Unknown analysis IDs: {', '.join(unknown)}", file=sys.stderr)
        return None
    return {identifier: analyses[identifier] for identifier in ids}


if __name__ == "__main__":
    sys.exit(main())
