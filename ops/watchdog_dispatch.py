#!/usr/bin/env python3
"""Local fallback trigger for the site's daily LTX sync workflow.

GitHub Actions `schedule` delivery for this repository has repeatedly been
delayed by many hours or skipped.  This watchdog is meant to be started by
Windows Task Scheduler on the user's machine.  It waits until 09:00 Beijing
time so the first successful run of a day follows liqman's daily snapshot
(normally 00:20-00:50 UTC, 08:20-08:50 Beijing).  If today's (UTC+8) automatic
dataset commit is still missing and no sync workflow is running, it sends a
`workflow_dispatch` to the site's own GitHub workflow.  The workflow still
owns all collection, validation, audit and deployment work.
"""
from __future__ import annotations

import datetime as dt
import json
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

LOG = Path(__file__).resolve().parents[2] / "_ltx_watchdog.log"
REPO = "msinc1228/my-ltx-hub"
WORKFLOW = "sync.yml"
GIT = r"C:\Program Files\Git\cmd\git.exe"
TZ = dt.timezone(dt.timedelta(hours=8))
AUTO_COMMIT_PREFIX = "chore: 同步 LTX 目录快照"
SYNC_WINDOW_START_HOUR = 9
ACTIVE_STATUSES = {"queued", "in_progress", "waiting", "requested", "pending"}
PROXY_URL = "http://127.0.0.1:7897"


def log(message: str) -> None:
    line = dt.datetime.now(TZ).strftime("%Y-%m-%d %H:%M:%S %z") + " " + message
    try:
        with LOG.open("a", encoding="utf-8") as fh:
            fh.write(line + "\n")
    except Exception:
        pass
    try:
        print(line)
    except Exception:
        pass


def github_token() -> str:
    proc = subprocess.run(
        [GIT, "credential", "fill"],
        input="protocol=https\nhost=github.com\n\n",
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        timeout=30,
    )
    for line in proc.stdout.splitlines():
        if line.startswith("password=") and len(line) > 9:
            return line.split("=", 1)[1].strip()
    raise RuntimeError("no github token from git credential helper")


def _api_json_once(proxy: str | None, method: str, path: str, token: str,
                   data: dict | None = None, timeout: int = 30):
    # Direct connection worked on this machine even without proxy env; use a
    # direct opener explicitly so a temporary local proxy outage cannot stop
    # the watchdog from reaching GitHub.
    proxies = {"http": proxy, "https": proxy} if proxy else {}
    opener = urllib.request.build_opener(urllib.request.ProxyHandler(proxies))
    headers = {
        "User-Agent": "ltx-local-watchdog",
        "Accept": "application/vnd.github+json",
        "Authorization": "Bearer " + token,
        "Accept-Encoding": "identity",
        "Connection": "close",
    }
    body = None
    if data is not None:
        headers["Content-Type"] = "application/json"
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        "https://api.github.com" + path, data=body, method=method, headers=headers
    )
    with opener.open(req, timeout=timeout) as resp:
        raw = resp.read()
        return (json.loads(raw) if raw else {}), resp.status


def api_json(method: str, path: str, token: str, data: dict | None = None, timeout: int = 30):
    if method != "GET":
        return _api_json_once(None, method, path, token, data, timeout)
    last = None
    for attempt in range(3):
        for proxy in (None, PROXY_URL):
            try:
                return _api_json_once(proxy, method, path, token, data, timeout)
            except Exception as exc:
                last = exc
        if attempt < 2:
            time.sleep(2 + attempt * 2)
    raise last if last else RuntimeError("GitHub API request failed")


def beijing_today() -> str:
    return dt.datetime.now(TZ).date().isoformat()


def beijing_day_start_utc(today: str) -> str:
    start = dt.datetime.fromisoformat(today).replace(tzinfo=TZ)
    return start.astimezone(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def beijing_date(iso_utc: str) -> str:
    stamp = iso_utc.replace("Z", "+00:00")
    return dt.datetime.fromisoformat(stamp).astimezone(TZ).date().isoformat()


def decide(token: str, today: str, now: dt.datetime | None = None) -> tuple[str, str]:
    """Return ('skip', reason) or ('dispatch', reason)."""
    now_bj = (now or dt.datetime.now(TZ)).astimezone(TZ)
    if now_bj.hour < SYNC_WINDOW_START_HOUR:
        return "skip", (
            f"before daily sync window (Beijing {now_bj:%H:%M}, "
            f"earliest {SYNC_WINDOW_START_HOUR:02d}:00)"
        )
    runs, _ = api_json(
        "GET", f"/repos/{REPO}/actions/workflows/{WORKFLOW}/runs?per_page=20", token
    )
    for run in runs.get("workflow_runs", []):
        if run.get("status") in ACTIVE_STATUSES:
            return "skip", f"workflow already active: run {run.get('id')} status {run.get('status')}"
    since = urllib.parse.quote(beijing_day_start_utc(today), safe="")
    commits, _ = api_json("GET", f"/repos/{REPO}/commits?sha=main&since={since}&per_page=100", token)
    for commit in commits:
        message = ((commit.get("commit") or {}).get("message") or "").splitlines()[0]
        if not message.startswith(AUTO_COMMIT_PREFIX):
            continue
        stamp = ((commit.get("commit") or {}).get("committer") or {}).get("date") or ""
        if stamp and beijing_date(stamp) == today:
            return "skip", f"today's auto commit exists: {commit.get('sha', '')[:10]} at {stamp}"
    return "dispatch", f"no automatic dataset commit for Beijing date {today}"


def main() -> int:
    now = dt.datetime.now(TZ)
    today = now.date().isoformat()
    try:
        token = github_token()
        action, reason = decide(token, today, now)
        log(f"decision={action} beijing_date={today}: {reason}")
        if action == "skip":
            return 0
        _, status = api_json(
            "POST", f"/repos/{REPO}/actions/workflows/{WORKFLOW}/dispatches", token, {"ref": "main"}
        )
        log(f"workflow_dispatch sent to {REPO}/{WORKFLOW}@{ 'main' } (HTTP {status})")
        return 0
    except Exception as exc:
        log(f"ERROR {type(exc).__name__}: {exc}")
        return 1


if __name__ == "__main__":
    sys.exit(main())
