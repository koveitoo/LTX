#!/usr/bin/env python3
"""Early-exit gate for the scheduled LTX sync workflow.

liqman's daily snapshot is normally published at 00:20-00:50 UTC
(08:20-08:50 Beijing time).  An early scheduled run before that window can
only process the previous day's snapshot; if it commits anything, the daily
commit guard would then block every later run and today's snapshot would
wait until tomorrow.  Schedule events are therefore skipped before 09:00
Beijing time, and after that they run only when the current Beijing date has
no automatic dataset commit yet.
"""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
import os
import subprocess

BEIJING = timezone(timedelta(hours=8))
SYNC_WINDOW_START_HOUR = 9
AUTO_COMMIT_SUBJECT = "chore: 同步 LTX 目录快照"


def last_auto_commit_epoch() -> int | None:
    output = subprocess.check_output(
        ["git", "log", "-1", "--format=%ct", "--grep=^" + AUTO_COMMIT_SUBJECT],
        text=True,
    ).strip()
    return int(output) if output else None


def should_skip(event_name: str, last_auto_epoch: int | None, now: datetime) -> tuple[bool, str]:
    """Return whether a sync run should early-exit, plus a human-readable reason."""
    now = now.astimezone(BEIJING)
    if event_name != "schedule":
        return False, f"non-schedule trigger ({event_name or 'unknown'}): no time or commit check"
    if now.hour < SYNC_WINDOW_START_HOUR:
        return True, (
            f"before daily sync window (Beijing {now:%H:%M}); "
            f"liqman snapshot is expected before {SYNC_WINDOW_START_HOUR:02d}:00"
        )
    if last_auto_epoch is not None:
        last_day = datetime.fromtimestamp(last_auto_epoch, BEIJING).date()
        if last_day == now.date():
            return True, f"today's auto commit exists ({last_day.isoformat()})"
    return False, f"inside daily sync window ({now:%H:%M} Beijing) with no automatic commit today"


def main() -> int:
    event_name = os.environ.get("EVENT_NAME", "")
    last_auto_epoch = last_auto_commit_epoch() if event_name == "schedule" else None
    skip, reason = should_skip(event_name, last_auto_epoch, datetime.now(BEIJING))
    print(f"sync-gate: {'skip' if skip else 'run'}: {reason}")
    output = os.environ.get("GITHUB_OUTPUT")
    if output:
        with open(output, "a", encoding="utf-8") as handle:
            handle.write("skip=" + ("true" if skip else "false") + "\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
