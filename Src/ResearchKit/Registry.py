"""Discovers Analysis subclasses in a package, so no hand-written registry is shared between agents."""

import importlib
import inspect
import pkgutil
from types import ModuleType

from ResearchKit.Analysis import Analysis

DEFAULT_PACKAGE = "ResearchKit.Analyses"
"""Package scanned for analysis modules."""


def discover_analyses(package_name: str = DEFAULT_PACKAGE) -> dict[str, type[Analysis]]:
    """Returns every concrete Analysis subclass defined in the package, keyed by analysis_id in ID order.

    Args:
        package_name: Dotted name of the package to scan.

    Raises:
        ValueError: If two analyses share an ID or an analysis has no ID.
    """
    package = importlib.import_module(package_name)
    found: dict[str, type[Analysis]] = {}
    for module in _iter_modules(package):
        for _, member in inspect.getmembers(module, inspect.isclass):
            if not issubclass(member, Analysis) or inspect.isabstract(member) or member.__module__ != module.__name__:
                continue
            analysis_id = getattr(member, "analysis_id", "")
            if not analysis_id:
                raise ValueError(f"{member.__qualname__} in {module.__name__} has no analysis_id")
            if analysis_id in found:
                raise ValueError(f"Duplicate analysis_id {analysis_id}: {found[analysis_id].__module__} and {module.__name__}")
            found[analysis_id] = member
    return dict(sorted(found.items()))


def _iter_modules(package: ModuleType) -> list[ModuleType]:
    """Imports and returns every module below a package."""
    modules: list[ModuleType] = []
    for info in pkgutil.walk_packages(package.__path__, prefix=f"{package.__name__}."):
        modules.append(importlib.import_module(info.name))
    return modules
