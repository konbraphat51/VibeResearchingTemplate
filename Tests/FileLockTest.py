"""Tests for the cross-process file locks."""

from pathlib import Path

from ResearchKit.FileLock import hold_slot, release, try_acquire


def test_lock_is_exclusive_while_held_by_a_live_process(tmp_path: Path) -> None:
    lock = tmp_path / "a.lock"
    assert try_acquire(lock)
    assert not try_acquire(lock)
    release(lock)
    assert not lock.exists()


def test_lock_left_by_a_dead_process_is_taken_over(tmp_path: Path) -> None:
    lock = tmp_path / "a.lock"
    lock.write_text("999999999", encoding="utf-8")
    assert try_acquire(lock)
    release(lock)


def test_hold_slot_uses_the_next_free_slot(tmp_path: Path) -> None:
    assert try_acquire(tmp_path / "slot-0.lock")
    with hold_slot(tmp_path, slots=2, poll_seconds=0.01) as slot:
        assert slot == 1
    assert not (tmp_path / "slot-1.lock").exists()
