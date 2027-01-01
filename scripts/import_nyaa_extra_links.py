#!/usr/bin/env python3
"""Add cached Nyaa LTX magnets as extra resources on existing works.

``sync_nyaa_ltx.py`` only fills linkless items and adds entirely new works.
Its committed cache also contains thousands of legitimate LTX torrents whose
codes already exist in the catalogue.  This script backfills those magnets as
additional resources, without replacing the current primary link or changing
any metadata.

Rules:
  * the torrent title must contain the LTX marker;
  * the extracted code must match exactly one existing item code;
  * existing codes take precedence over numeric-prefix aliases;
  * a fingerprint already used anywhere in the catalogue is never reused;
  * resources are deduplicated by resource_utils.fingerprint.

Usage:
  python scripts/import_nyaa_extra_links.py            # dry-run
  python scripts/import_nyaa_extra_links.py --apply    # write movies.json
"""
from __future__ import annotations

import argparse
import json
import os
import re
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from resource_utils import fingerprint, normalize_item_resources
from sync_nyaa_ltx import (
    LTX_RE,
    extract_codes,
    load_state,
    lower_btih_in_magnet,
    normalize_code,
)

ROOT = Path(__file__).resolve().parent.parent
MOVIES = ROOT / "data" / "movies.json"
STATE = ROOT / "data" / "nyaa-ltx-cache.json"


def stripped_code(code: Any) -> str:
    """Collapse numeric prefixes such as ``259LUXU-1456`` to ``LUXU-1456``."""
    c = str(code or "").strip().upper()
    m = re.match(r"^(\d+)([A-Z][A-Z0-9]*)-(\d+)$", c)
    return f"{m.group(2)}-{int(m.group(3))}" if m else normalize_code(c)


def links_of(item: dict[str, Any]) -> list[str]:
    out: list[str] = []
    if item.get("link"):
        out.append(str(item["link"]))
    if isinstance(item.get("links"), list):
        out.extend(str(x) for x in item["links"] if x)
    if isinstance(item.get("resources"), list):
        for res in item["resources"]:
            if isinstance(res, dict) and res.get("link"):
                out.append(str(res["link"]))
    return out


def match_title(title: str, exact: dict[str, set[str]], alias: dict[str, set[str]]) -> set[str]:
    """Return the distinct existing item codes matching a torrent title."""
    hits: set[str] = set()
    for key in extract_codes(title):
        normalized = normalize_code(key)
        found = exact.get(normalized)
        if not found:
            found = alias.get(stripped_code(key))
        if found:
            hits.update(found)
    return hits


def run(movies: dict[str, Any], cache: dict[str, Any]) -> tuple[dict[str, Any], bool]:
    items = movies.get("items")
    if not isinstance(items, list):
        raise ValueError("movies.json has no items array")

    by_code: dict[str, dict[str, Any]] = {}
    exact: dict[str, set[str]] = defaultdict(set)
    alias: dict[str, set[str]] = defaultdict(set)
    global_fps: set[tuple[str, str, str]] = set()
    for item in items:
        if not isinstance(item, dict):
            continue
        code = str(item.get("code") or "").strip()
        if not code:
            continue
        by_code[code] = item
        exact[normalize_code(code)].add(code)
        alias[stripped_code(code)].add(code)
        for link in links_of(item):
            fp = fingerprint(link)
            if fp[0]:
                global_fps.add(fp)

    stats: dict[str, Any] = {
        "cache_torrents": len(cache.get("torrents") or {}),
        "not_ltx": 0,
        "invalid_magnet": 0,
        "unmatched_titles": 0,
        "ambiguous_titles": 0,
        "duplicate_existing": 0,
        "duplicate_cached": 0,
        "new_links_added": 0,
        "items_changed": 0,
        "promoted_primary": 0,
        "resources_before": sum(
            len(x.get("resources") or []) for x in items if isinstance(x, dict)
        ),
        "resources_after": 0,
    }

    # Choose the best torrent per new fingerprint before mutating the catalogue.
    best: dict[tuple[str, str, str], dict[str, Any]] = {}
    for torrent in sorted(
        (cache.get("torrents") or {}).values(),
        key=lambda row: str(row.get("id") or ""),
    ):
        if not isinstance(torrent, dict):
            continue
        title = str(torrent.get("title") or "")
        if not LTX_RE.search(title):
            stats["not_ltx"] += 1
            continue
        magnet = lower_btih_in_magnet(str(torrent.get("magnet") or ""))
        fp = fingerprint(magnet)
        if fp[0] != "magnet":
            stats["invalid_magnet"] += 1
            continue
        hits = match_title(title, exact, alias)
        if not hits:
            stats["unmatched_titles"] += 1
            continue
        if len(hits) > 1:
            stats["ambiguous_titles"] += 1
            continue
        if fp in global_fps:
            stats["duplicate_existing"] += 1
            continue
        candidate = {
            "code": next(iter(hits)),
            "torrent": torrent,
            "magnet": magnet,
            "fp": fp,
        }
        prev = best.get(fp)
        if prev is None:
            best[fp] = candidate
        else:
            stats["duplicate_cached"] += 1
            rank_new = (
                int(torrent.get("seeders") or 0),
                int(torrent.get("downloads") or 0),
                int(torrent.get("ts") or 0),
                str(torrent.get("id") or ""),
            )
            rank_old = (
                int(prev["torrent"].get("seeders") or 0),
                int(prev["torrent"].get("downloads") or 0),
                int(prev["torrent"].get("ts") or 0),
                str(prev["torrent"].get("id") or ""),
            )
            if rank_new > rank_old:
                best[fp] = candidate

    additions: dict[str, list[tuple[dict[str, Any], str, tuple[str, str, str]]]] = defaultdict(list)
    for candidate in sorted(
        best.values(),
        key=lambda row: (row["code"], row["fp"][2], str(row["torrent"].get("id") or "")),
    ):
        additions[candidate["code"]].append(
            (candidate["torrent"], candidate["magnet"], candidate["fp"])
        )

    changed_codes: list[str] = []
    for code in sorted(additions):
        item = by_code.get(code)
        if item is None:
            continue
        existing_links = (
            [str(x) for x in item.get("links", []) if x]
            if isinstance(item.get("links"), list)
            else []
        )
        new_fps: dict[tuple[str, str, str], int] = {}
        for torrent, magnet, fp in additions[code]:
            if fp in {fingerprint(link) for link in existing_links}:
                continue
            existing_links.append(magnet)
            new_fps[fp] = int(torrent.get("ts") or 0) * 1000
            stats["new_links_added"] += 1
        if not new_fps:
            continue
        item["links"] = existing_links
        result = normalize_item_resources(item)
        stats["promoted_primary"] += int(result.get("promoted_primary") or 0)
        resources = item.get("resources")
        if isinstance(resources, list):
            for res in resources:
                if not isinstance(res, dict):
                    continue
                fp = fingerprint(res.get("link"))
                if fp in new_fps and new_fps[fp] > 0:
                    res["added_at"] = new_fps[fp]
        changed_codes.append(code)
        stats["items_changed"] += 1

    stats["resources_after"] = sum(
        len(x.get("resources") or []) for x in items if isinstance(x, dict)
    )
    stats["changed_codes_sample"] = changed_codes[:20]
    return stats, bool(changed_codes)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--movies", default=str(MOVIES))
    ap.add_argument("--state", default=str(STATE))
    ap.add_argument("--apply", action="store_true", help="write changes to movies.json")
    args = ap.parse_args()

    movies_path = Path(args.movies)
    state_path = Path(args.state)
    movies = json.loads(movies_path.read_text(encoding="utf-8"))
    cache = load_state(state_path)
    stats, changed = run(movies, cache)
    applied = bool(args.apply and changed)
    if applied:
        movies["updated_at"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        tmp = movies_path.with_suffix(movies_path.suffix + ".tmp")
        tmp.write_text(
            json.dumps(movies, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8",
        )
        os.replace(tmp, movies_path)
    stats["applied"] = applied
    stats["dry_run"] = not applied
    print(json.dumps(stats, ensure_ascii=False))


if __name__ == "__main__":
    main()
