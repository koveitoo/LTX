#!/usr/bin/env python3
"""Apply manually verified, conservative blank-field fills.

Some fields (for example a Japanese `title_zh` value that the original site
itself keeps when no translation exists) can be recovered through the public
original query API but are not present in the daily snapshots or third-party
caches.  This pass applies a small, reviewed overlay and never overwrites an
existing non-empty value.  It is idempotent and safe to run on every sync.
"""

from __future__ import annotations

import argparse
import json
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCALAR_FIELDS = {"title", "title_zh", "date", "maker"}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", default=str(ROOT / "data" / "movies.json"))
    ap.add_argument("--fills", default=str(ROOT / "data" / "verified-gap-fills.json"))
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    data_path = Path(args.data)
    fills_path = Path(args.fills)
    data = json.loads(data_path.read_text(encoding="utf-8-sig"))
    items = data.get("items") or []
    if not isinstance(items, list):
        raise SystemExit("movies data has no items array")
    overlay = json.loads(fills_path.read_text(encoding="utf-8-sig"))
    fills = overlay.get("fills") if isinstance(overlay, dict) else overlay
    if not isinstance(fills, list):
        raise SystemExit("gap fills file has no fills array")

    by_code: dict[str, dict] = {}
    for item in items:
        code = str(item.get("code") or "").strip().upper()
        if code:
            by_code[code] = item

    applied = 0
    unchanged = 0
    skipped_nonempty = 0
    invalid = 0
    missing = []
    changed_codes = []
    for entry in fills:
        if not isinstance(entry, dict):
            invalid += 1
            continue
        code = str(entry.get("code") or "").strip().upper()
        field = str(entry.get("field") or "").strip()
        value = entry.get("value")
        if not code or field not in SCALAR_FIELDS or not isinstance(value, str) or not value.strip():
            invalid += 1
            continue
        item = by_code.get(code)
        if item is None:
            missing.append(code)
            continue
        current = item.get(field)
        if current in (None, ""):
            applied += 1
            changed_codes.append(code)
            if not args.dry_run:
                item[field] = value
        elif current == value:
            unchanged += 1
        else:
            skipped_nonempty += 1

    if not args.dry_run and applied:
        data["updated_at"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        tmp = data_path.with_suffix(".json.tmp")
        tmp.write_text(
            json.dumps(data, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8",
        )
        tmp.replace(data_path)

    print(
        json.dumps(
            {
                "items": len(items),
                "fills": len(fills),
                "applied": applied,
                "changed_codes": changed_codes,
                "unchanged": unchanged,
                "skipped_nonempty": skipped_nonempty,
                "invalid": invalid,
                "missing": missing,
                "dry_run": args.dry_run,
            },
            ensure_ascii=False,
        )
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
