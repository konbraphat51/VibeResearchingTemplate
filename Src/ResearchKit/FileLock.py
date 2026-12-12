"""Cross-process file locks: machine-wide analysis slots and a short lock for writing results."""

import os
import time
from collections.abc import Generator
from contextlib import contextmanager
from pathlib import Path

import psutil

POLL_SECONDS = 5.0
"""Seconds between attempts while waiting for a lock."""


def try_acquire(lock_path: Path) -> bool:
    """Creates the lock file holding this process id; returns False if a live process holds it.

    A lock left by a dead process is removed and taken over.

    Args:
        lock_path: Path of the lock file.
    """
    lock_path.parent.mkdir(parents=True, exist_ok=True)
    for _ in range(2):
        try:
            descriptor = os.open(lock_path, os.O_CREAT | os.O_EXCL | os.O_WRONLY)
        except FileExistsError:
            if _holder_alive(lock_path):
                return False
            lock_path.unlink(missing_ok=True)
            continue
        with os.fdopen(descriptor, "w", encoding="utf-8") as handle:
            handle.write(str(os.getpid()))
        return True
    return False


def release(lock_path: Path) -> None:
    """Removes the lock file if this process holds it."""
    try:
        holder = lock_path.read_text(encoding="utf-8").strip()
    except FileNotFoundError:
        return
    if holder == str(os.getpid()):
        lock_path.unlink(missing_ok=True)


@contextmanager
def hold_lock(lock_path: Path, poll_seconds: float = POLL_SECONDS) -> Generator[None]:
    """Waits for one lock file and holds it for the duration of the block."""
    while not try_acquire(lock_path):
        time.sleep(poll_seconds)
    try:
        yield
    finally:
        release(lock_path)


@contextmanager
def hold_slot(locks_dir: Path, slots: int, poll_seconds: float = POLL_SECONDS) -> Generator[int]:
    """Waits for one of `slots` machine-wide analysis slots and yields its number.

    Args:
        locks_dir: Folder holding the slot lock files.
        slots: Number of analyses allowed to run at once on this machine.
        poll_seconds: Seconds between attempts.
    """
    announced = False
    while True:
        for slot in range(slots):
            lock_path = locks_dir / f"slot-{slot}.lock"
            if try_acquire(lock_path):
                try:
                    yield slot
                finally:
                    release(lock_path)
                return
        if not announced:
            print(f"Waiting for a free analysis slot ({slots} in use)...", flush=True)
            announced = True
        time.sleep(poll_seconds)


def _holder_alive(lock_path: Path) -> bool:
    """Returns True if the process id written in the lock file is running."""
    try:
        holder = int(lock_path.read_text(encoding="utf-8").strip())
    except (FileNotFoundError, ValueError):
        return False
    return psutil.pid_exists(holder)
