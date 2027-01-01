#!/usr/bin/env python3
"""Import the manually supplied LTX offline link-finder snapshot.

The HTML is a large self-contained copy of "LTX资源站离线版5.0": its
``const DATA = [...]`` array contains codes, metadata and ed2k/magnet links.
It is a one-off supplementary source, not a scheduled feed.

Rules:
* only records with a valid link whose source metadata does not mark the
  link as invalid are ingested;
* existing works are found by normalized code and the legacy numeric-prefix
  variant (for example 259LUXU-1456 == LUXU-1456);
* every new download link must have a new fingerprint and every new code a
  new canonical code family;
* existing metadata is never overwritten; only blank fields receive values.
"""

from __future__ import annotations

import argparse
import collections
import json
import mmap
import re
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from actor_utils import clean_actors
from build_catalog import load_extra_genres
from merge_mirror_snapshots import genre_reverse_map, normalize_genres
from resource_utils import (
    _link_name,
    _link_size,
    _resource_id,
    fingerprint,
    normalize_item_resources,
)

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_MOVIES = REPO_ROOT / "data" / "movies.json"
DATA_MARKER = b"const DATA = "
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
LTX_MARK_RE = re.compile(r"(?i)ltx|98t|jasna|restored")


def norm_code(value: Any) -> str:
    code = str(value or "").strip().upper()
    code = re.sub(r"^FC2[- ]?PPV[- ]?", "FC2-PPV-", code)
    m = re.match(r"^([A-Z0-9]+)-(\d+)$", code)
    return f"{m.group(1)}-{int(m.group(2))}" if m else code


def stripped_code(code: Any) -> str:
    """Collapse legacy numeric prefixes such as 259LUXU-1456 to LUXU-1456."""
    c = str(code or "").strip().upper()
    m = re.match(r"^(\d+)([A-Z][A-Z0-9]*)-(\d+)$", c)
    return f"{m.group(2)}-{int(m.group(3))}" if m else norm_code(c)


def load_finder_data(path: Path) -> list[dict[str, Any]]:
    with path.open("rb") as fh:
        mm = mmap.mmap(fh.fileno(), 0, access=mmap.ACCESS_READ)
        try:
            start = mm.find(DATA_MARKER)
            if start < 0:
                raise ValueError("const DATA declaration not found")
            start += len(DATA_MARKER)
            end = mm.find(b"];\n", start)
            if end < 0:
                raise ValueError("DATA terminator not found")
            rows = json.loads(mm[start : end + 1])
        finally:
            mm.close()
    if not isinstance(rows, list):
        raise ValueError("DATA is not an array")
    return rows


def item_link_strings(item: dict[str, Any]) -> list[str]:
    out: list[str] = []
    for key in ("link", "links", "pending_links"):
        val = item.get(key)
        if isinstance(val, str) and val.strip():
            out.append(val.strip())
        elif isinstance(val, list):
            out.extend(str(x).strip() for x in val if isinstance(x, str) and x.strip())
    for res in item.get("resources") or []:
        if isinstance(res, dict) and res.get("link"):
            out.append(str(res["link"]).strip())
    return out


def valid_date(value: Any) -> str:
    s = str(value or "").strip()
    return s if DATE_RE.fullmatch(s) else ""


def source_meta(row: dict[str, Any], genre_rev: dict[str, str]) -> dict[str, Any]:
    sc = row.get("sc")
    try:
        score = float(sc) if sc is not None and float(sc) > 0 else None
    except (TypeError, ValueError):
        score = None
    try:
        votes = int(row.get("v") or 0)
    except (TypeError, ValueError):
        votes = 0
    st = str(row.get("st") or "").strip()
    if not st.lower().startswith(("http://", "https://")):
        st = None
    try:
        added = int(row.get("at") or 0)
    except (TypeError, ValueError):
        added = 0
    return {
        "title": str(row.get("t") or "").strip(),
        "date": valid_date(row.get("dt")),
        "maker": str(row.get("mk") or "").strip(),
        "actors": clean_actors(row.get("a") or []),
        "genres": normalize_genres(row.get("g") or [], genre_rev),
        "score": score,
        "votes": votes,
        "subtitle": st,
        "added_at": added,
    }


def fill_existing_metadata(item: dict[str, Any], meta: dict[str, Any], counters: collections.Counter) -> None:
    for key in ("title", "date", "maker", "actors", "genres", "score", "votes", "subtitle"):
        if item.get(key):
            continue
        val = meta.get(key)
        if key in ("actors", "genres") and isinstance(val, list) and not val:
            continue
        if val:
            item[key] = val
            counters["fill_" + key] += 1


def rebuild_totals(catalog: dict[str, Any]) -> None:
    actor_counts: collections.Counter[str] = collections.Counter()
    genre_counts: collections.Counter[str] = collections.Counter()
    for item in catalog.get("items") or []:
        for actor in clean_actors(item.get("actors") or []):
            actor_counts[actor] += 1
        for genre in item.get("genres") or []:
            if isinstance(genre, str) and genre:
                genre_counts[genre] += 1
    actor_list = [[k, v] for k, v in actor_counts.most_common()]
    catalog["actorTotals"] = actor_list
    catalog["actors"] = actor_list
    catalog["genreTotals"] = [[k, v] for k, v in genre_counts.most_common()]


def build_new_item(
    code: str,
    links: list[str],
    sizes: dict[str, int],
    meta: dict[str, Any],
    used_ids: set[str],
    now_ms: int,
) -> dict[str, Any]:
    primary = links[0]
    fp = fingerprint(primary)
    size = _link_size(primary) or int(sizes.get(primary) or 0)
    rid = _resource_id(primary, used_ids)
    item: dict[str, Any] = {
        "code": code,
        "title": meta["title"],
        "title_zh": "",
        "actors": meta["actors"],
        "date": meta["date"],
        "maker": meta["maker"],
        "cover": "",
        "url": "",
        "score": meta["score"],
        "votes": meta["votes"],
        "pending": False,
        "shot": "",
        "missing": False,
        "waiting": False,
        "added_at": meta["added_at"] or now_ms,
        "director": "",
        "genres": meta["genres"],
        "subtitle": meta["subtitle"],
        "link": primary,
        "hasLink": True,
        "linkId": rid,
        "linkName": _link_name(primary) or code,
        "linkPending": False,
        "linkType": fp[0],
        "links": list(links),
        "pending_links": [],
        "size": size,
        "rawScore": None,
        "comments": 0,
        "people": 0,
        "likers": 0,
        "lists": 0,
    }
    normalize_item_resources(item)
    return item


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--input", required=True, help="path to ltx-link-finder-电脑版.html")
    ap.add_argument("--movies", default=str(DEFAULT_MOVIES), help="catalogue movies.json")
    ap.add_argument("--apply", action="store_true", help="write the catalogue (default: dry-run)")
    ap.add_argument("--backup", default="", help="backup path used with --apply")
    args = ap.parse_args()

    input_path = Path(args.input)
    movie_path = Path(args.movies)
    if not input_path.exists():
        print(json.dumps({"ok": False, "error": "input not found", "input": str(input_path)}, ensure_ascii=False))
        return 2

    catalog = json.loads(movie_path.read_text(encoding="utf-8"))
    items = catalog.get("items")
    if not isinstance(items, list):
        print(json.dumps({"ok": False, "error": "movies.json has no items list"}, ensure_ascii=False))
        return 2

    rows = load_finder_data(input_path)
    all_genres = dict(catalog.get("genres") or {})
    all_genres.update(load_extra_genres())
    genre_rev = genre_reverse_map({"genres": all_genres})

    by_code: dict[str, dict[str, Any]] = {}
    by_alias: dict[str, dict[str, Any]] = {}
    seen_fps: set[tuple[str, str, str]] = set()
    used_ids: set[str] = set()
    fp_owner: dict[tuple[str, str, str], str] = {}

    for item in items:
        if not isinstance(item, dict):
            continue
        c_norm = norm_code(item.get("code"))
        c_strip = stripped_code(item.get("code"))
        by_code.setdefault(c_norm, item)
        by_alias.setdefault(c_strip, item)
        if item.get("linkId"):
            used_ids.add(str(item["linkId"]))
        for res in item.get("resources") or []:
            if isinstance(res, dict) and res.get("id"):
                used_ids.add(str(res["id"]))
        for link in item_link_strings(item):
            fp = fingerprint(link)
            if fp[0]:
                seen_fps.add(fp)
                fp_owner.setdefault(fp, str(item.get("code") or ""))

    def lookup_existing(code: Any) -> dict[str, Any] | None:
        n = norm_code(code)
        hit = by_code.get(n) or by_alias.get(n)
        if hit is not None:
            return hit
        s = stripped_code(code)
        if s != n:
            return by_alias.get(s) or by_code.get(s)
        return None

    now_ms = int(time.time() * 1000)
    stats: collections.Counter[str] = collections.Counter()
    meta_fills: collections.Counter[str] = collections.Counter()
    new_codes: list[str] = []
    extra_items: list[dict[str, Any]] = []
    skipped_invalid_flagged: list[str] = []
    skipped_no_link: list[str] = []
    skipped_duplicate: list[str] = []

    for row in rows:
        if not isinstance(row, dict):
            continue
        stats["rows"] += 1
        raw_code = str(row.get("c") or "").strip()
        code = raw_code.upper()
        if not code:
            stats["skip_no_code"] += 1
            continue

        existing = lookup_existing(code)
        good_links: list[str] = []
        sizes: dict[str, int] = {}
        record_has_invalid = False
        for l in row.get("l") or []:
            if not isinstance(l, dict):
                continue
            link = str(l.get("u") or "").strip()
            if not link:
                continue
            if "链接无效" in str(l.get("w") or ""):
                stats["skip_invalid_flagged_link"] += 1
                record_has_invalid = True
                continue
            fp = fingerprint(link)
            if not fp[0]:
                stats["skip_invalid_link"] += 1
                record_has_invalid = True
                continue
            stats["valid_links"] += 1
            if any(fingerprint(x)[0] == fp for x in good_links):
                stats["skip_duplicate_in_record"] += 1
                continue
            if fp in seen_fps:
                stats["skip_duplicate_existing"] += 1
                continue
            good_links.append(link)
            try:
                sz = int(l.get("s") or 0)
            except (TypeError, ValueError):
                sz = 0
            if sz > 0:
                sizes[link] = sz

        meta = source_meta(row, genre_rev)
        if existing is not None:
            # Blank-field completion does not require a new download link:
            # the same work can have a better source metadata record even
            # when all of its links are already present.
            fill_existing_metadata(existing, meta, meta_fills)

        if not good_links:
            if record_has_invalid:
                skipped_invalid_flagged.append(code)
            else:
                skipped_no_link.append(code)
            continue

        if existing is not None:
            links = existing.get("links") if isinstance(existing.get("links"), list) else []
            links = [str(x).strip() for x in links if isinstance(x, str) and x.strip()]
            added = 0
            for link in good_links:
                if link not in links:
                    links.append(link)
                    added += 1
                seen_fps.add(fingerprint(link))
                fp_owner.setdefault(fingerprint(link), str(existing.get("code") or code))
            if added:
                existing["links"] = links
                existing["hasLink"] = True
                normalize_item_resources(existing)
                stats["existing_items_with_new_links"] += 1
                stats["existing_links_added"] += added
                extra_items.append({"code": existing.get("code"), "links_added": added})
            continue

        # The source row is a new work.  Only accept it when every canonical
        # code form is still absent, so a legacy prefix cannot create a twin.
        if stripped_code(code) in by_code or stripped_code(code) in by_alias:
            stats["skip_code_collision"] += 1
            skipped_duplicate.append(code)
            continue
        marker_text = " ".join(
            [str(row.get("t") or ""), code]
            + good_links
            + [_link_name(link) for link in good_links]
        )
        if not LTX_MARK_RE.search(marker_text):
            stats["skip_not_ltx_marked"] += 1
            skipped_duplicate.append(code)
            continue
        new_item = build_new_item(code, good_links, sizes, meta, used_ids, now_ms)
        items.append(new_item)
        for link in good_links:
            fp = fingerprint(link)
            seen_fps.add(fp)
            fp_owner.setdefault(fp, raw_code)
        by_code[norm_code(raw_code)] = new_item
        by_alias.setdefault(stripped_code(raw_code), new_item)
        new_codes.append(raw_code)
        stats["new_items"] += 1
        stats["new_links"] += len(good_links)

    changed = bool(new_codes or extra_items or any(meta_fills.values()))
    report: dict[str, Any] = {
        "ok": True,
        "dry_run": not args.apply,
        "source_rows": len(rows),
        "total_before": len(items) - len(new_codes),
        "total_after": len(items),
        "changed": changed,
        "stats": dict(stats),
        "metadata_fills": dict(meta_fills),
        "new_codes_sample": new_codes[:20],
        "extra_link_items_sample": extra_items[:20],
        "skipped_invalid_flagged_sample": skipped_invalid_flagged[:10],
        "skipped_no_link_sample": skipped_no_link[:10],
        "skipped_duplicate_sample": skipped_duplicate[:10],
    }

    if args.apply and changed:
        backup = Path(args.backup) if args.backup else movie_path.parent.parent / "_movies_before_ltx_finder_offline.json"
        backup.parent.mkdir(parents=True, exist_ok=True)
        backup.write_bytes(movie_path.read_bytes())
        catalog["updated_at"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        rebuild_totals(catalog)
        tmp = movie_path.with_name(movie_path.name + ".tmp")
        with tmp.open("w", encoding="utf-8", newline="\n") as fh:
            json.dump(catalog, fh, ensure_ascii=False, separators=(",", ":"))
        tmp.replace(movie_path)
        report["backup"] = str(backup)

    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
