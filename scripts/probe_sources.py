#!/usr/bin/env python3
"""Report IPv4 reachability of the public sources used by sync.yml.

This is diagnostics only: it always exits 0 so a transient source problem
never blocks the scheduled data update.
"""
from __future__ import annotations

import argparse
import concurrent.futures
import json
import os
import shutil
import subprocess
import time

SOURCES = [
    ("liqman", "https://raw.githubusercontent.com/liqman/ltx-catalogue/main/data/ltx_catalogue.csv"),
    ("nyaa", "https://sukebei.nyaa.si/"),
    ("javdb", "https://javdb.com/"),
    ("javbus", "https://www.javbus.com/"),
    ("javtrailers", "https://javtrailers.com/"),
    ("javguru", "https://jav.guru/"),
    ("ltxlib", "https://ltxlib.dpdns.org/"),
]
UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36"
)


def probe(name: str, url: str, timeout: float) -> dict:
    cmd = [
        shutil.which("curl") or "curl",
        "-4",
        "-L",
        "-sS",
        "-A",
        UA,
        "--max-time",
        str(timeout),
        "-o",
        os.devnull,
        "-w",
        "%{http_code} %{time_total}",
        "--range",
        "0-4095",
        url,
    ]
    started = time.monotonic()
    try:
        done = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout + 3)
        fields = done.stdout.strip().split()
        http = fields[0] if fields else "000"
        seconds = round(float(fields[1]) if len(fields) > 1 else time.monotonic() - started, 2)
        ok = http.startswith("2")
        error = done.stderr.strip()[:200]
    except Exception as exc:  # noqa: BLE001
        http, seconds, ok, error = "000", round(time.monotonic() - started, 2), False, repr(exc)[:200]
    result = {
        "name": name,
        "url": url,
        "http": http,
        "seconds": seconds,
        "ok": ok,
        "ipv4": True,
        "error": error,
    }
    print(
        f"SOURCE_HEALTH {name}: http={http} time={seconds}s ipv4=true ok={ok}"
        + (f" error={error}" if error else ""),
        flush=True,
    )
    return result


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--timeout", type=float, default=10.0, help="per-source curl timeout seconds")
    args = parser.parse_args()
    with concurrent.futures.ThreadPoolExecutor(max_workers=len(SOURCES)) as pool:
        results = list(pool.map(lambda item: probe(item[0], item[1], args.timeout), SOURCES))
    print("SOURCE_HEALTH_SUMMARY " + json.dumps(results, ensure_ascii=False), flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
