#!/usr/bin/env python3
"""Fill missing cover/shot/avatar images from a user-supplied LTX image pack.

The source pack is kept outside the repository.  This script only imports the
images that fill an actually empty field:

* covers: items with an empty ``cover`` field (matched by normalized code and
  the usual legacy numeric-prefix alias, e.g. ``420STH-136`` -> ``STH-136``);
* shots: items with an empty ``shot`` field (same matching rules);
* avatars: names present in the pack and in ``item.actors`` that are not yet
  keys of the top-level ``avatars`` dictionary.

All imported files are re-encoded to WebP with content-hashed names under
``img/pack`` so they can be served as immutable static assets.  Existing
values are never overwritten.  Defaults to dry-run; pass ``--apply`` to write.
"""

from __future__ import annotations

import argparse
import hashlib
import io
import json
import re
import shutil
from datetime import datetime, timezone
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DATA = ROOT / "data" / "movies.json"
DEFAULT_SOURCE = Path(r"H:\Downloads\LTX\LTX-图片包")
DEFAULT_BACKUP = ROOT.parent / "_movies_before_image_pack.json"
IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".gif"}


def norm_code(value: str) -> str:
    code = str(value or "").strip().upper()
    fc2 = re.match(r"^FC2[-_ ]?PPV[-_ ]?(\d+)$", code)
    if fc2:
        return "FC2-PPV-" + fc2.group(1)
    m = re.match(r"^([A-Z0-9]+)-(\d+)$", code)
    if m:
        return m.group(1) + "-" + str(int(m.group(2)))
    return code


def strip_numeric_prefix(value: str) -> str:
    n = norm_code(value)
    m = re.match(r"^\d+([A-Z][A-Z0-9]*-\d+)$", n)
    return m.group(1) if m else n


def match_keys(value: str) -> list[str]:
    raw = str(value or "").strip().upper()
    keys: list[str] = []
    for key in (raw, norm_code(raw), strip_numeric_prefix(raw)):
        if key and key not in keys:
            keys.append(key)
    return keys


def index_images(folder: Path, by_normalized_code: bool) -> dict[str, Path]:
    index: dict[str, Path] = {}
    if not folder.is_dir():
        return index
    priority = {".jpg": 0, ".jpeg": 0, ".png": 1, ".webp": 2, ".gif": 3}
    files = sorted(
        (p for p in folder.iterdir() if p.is_file() and p.suffix.lower() in IMAGE_EXTS),
        key=lambda p: (priority.get(p.suffix.lower(), 9), p.name),
    )
    for path in files:
        keys = match_keys(path.stem) if by_normalized_code else [path.stem]
        for key in keys:
            index.setdefault(key, path)
    return index


def find_pack_file(index: dict[str, Path], code: str) -> Path | None:
    for key in match_keys(code):
        hit = index.get(key)
        if hit is not None:
            return hit
    return None


def webp_bytes(
    path: Path,
    *,
    width: int,
    quality: int,
    avatar: bool = False,
    avatar_max_side: int = 200,
) -> tuple[bytes, tuple[int, int]]:
    with Image.open(path) as src:
        src = ImageOps.exif_transpose(src)
        if avatar:
            if getattr(src, "is_animated", False):
                src.seek(0)
            img = src.convert("RGBA")
            if max(img.size) > avatar_max_side:
                ratio = avatar_max_side / max(img.size)
                img = img.resize(
                    (max(1, round(img.width * ratio)), max(1, round(img.height * ratio))),
                    Image.LANCZOS,
                )
        else:
            img = src.convert("RGB")
            if img.width > width:
                img = img.resize(
                    (width, max(1, round(img.height * width / img.width))),
                    Image.LANCZOS,
                )
        buf = io.BytesIO()
        img.save(buf, "WEBP", quality=quality, method=4)
        return buf.getvalue(), img.size


def save_webp(out_dir: Path, stem: str, blob: bytes) -> str:
    digest = hashlib.sha1(blob).hexdigest()[:8]
    safe = re.sub(r"[^A-Za-z0-9._-]", "_", stem).strip("._") or "image"
    name = f"{safe}-{digest}.webp"
    out_dir.mkdir(parents=True, exist_ok=True)
    target = out_dir / name
    if not target.exists() or target.read_bytes() != blob:
        target.write_bytes(blob)
    return name


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--source", type=Path, default=DEFAULT_SOURCE)
    ap.add_argument("--data", type=Path, default=DEFAULT_DATA)
    ap.add_argument("--out-dir", type=Path, default=ROOT / "img" / "pack")
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--backup", type=Path, default=DEFAULT_BACKUP)
    ap.add_argument("--cover-width", type=int, default=600)
    ap.add_argument("--cover-quality", type=int, default=80)
    ap.add_argument("--shot-width", type=int, default=720)
    ap.add_argument("--shot-quality", type=int, default=78)
    ap.add_argument("--avatar-quality", type=int, default=82)
    ap.add_argument("--avatar-max-side", type=int, default=200)
    args = ap.parse_args()

    raw = json.loads(args.data.read_text(encoding="utf-8"))
    items = raw.get("items") or []
    avatars = raw.get("avatars") if isinstance(raw.get("avatars"), dict) else {}
    actor_names = {
        str(name)
        for item in items
        for name in (item.get("actors") or [])
        if isinstance(name, str) and name
    }
    covers_idx = index_images(args.source / "covers", True)
    shots_idx = index_images(args.source / "shots", True)
    avatars_idx = index_images(args.source / "avatars", False)
    if not covers_idx or not shots_idx or not avatars_idx:
        raise SystemExit(f"image pack folders not found/empty under {args.source}")

    missing_cover = [it for it in items if not str(it.get("cover") or "").strip()]
    missing_shot = [it for it in items if not str(it.get("shot") or "").strip()]
    cover_matches = [(it, find_pack_file(covers_idx, it.get("code") or "")) for it in missing_cover]
    cover_matches = [(it, p) for it, p in cover_matches if p is not None]
    shot_matches = [(it, find_pack_file(shots_idx, it.get("code") or "")) for it in missing_shot]
    shot_matches = [(it, p) for it, p in shot_matches if p is not None]
    avatar_names = sorted(name for name in avatars_idx if name in actor_names and name not in avatars)

    stats = {
        "dry_run": not args.apply,
        "items": len(items),
        "avatars_before": len(avatars),
        "missing_cover": len(missing_cover),
        "missing_shot": len(missing_shot),
        "cover_matches": len(cover_matches),
        "cover_unmatched": len(missing_cover) - len(cover_matches),
        "shot_matches": len(shot_matches),
        "shot_unmatched": len(missing_shot) - len(shot_matches),
        "cover_pack_files": len({p for _, p in cover_matches}),
        "shot_pack_files": len({p for _, p in shot_matches}),
        "avatar_candidates": len(avatar_names),
        "cover_raw_bytes": sum(p.stat().st_size for _, p in cover_matches),
        "shot_raw_bytes": sum(p.stat().st_size for _, p in shot_matches),
        "avatar_raw_bytes": sum(avatars_idx[n].stat().st_size for n in avatar_names),
        "cover_webp_bytes": 0,
        "shot_webp_bytes": 0,
        "avatar_webp_bytes": 0,
        "updated_items": 0,
        "avatars_added": 0,
        "written_files": 0,
    }
    if not args.apply:
        print(json.dumps(stats, ensure_ascii=False, indent=2))
        return 0

    if args.backup:
        args.backup.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(args.data, args.backup)
        stats["backup"] = str(args.backup)

    # Import covers.
    for item, pack_path in cover_matches:
        blob, _ = webp_bytes(
            pack_path, width=args.cover_width, quality=args.cover_quality
        )
        name = save_webp(args.out_dir / "covers", str(item.get("code") or "cover"), blob)
        item["cover"] = "/img/pack/covers/" + name
        stats["cover_webp_bytes"] += len(blob)
        stats["written_files"] += 1
        stats["updated_items"] += 1

    # Import long screenshots.
    for item, pack_path in shot_matches:
        blob, _ = webp_bytes(
            pack_path, width=args.shot_width, quality=args.shot_quality
        )
        name = save_webp(args.out_dir / "shots", str(item.get("code") or "shot"), blob)
        item["shot"] = "/img/pack/shots/" + name
        stats["shot_webp_bytes"] += len(blob)
        stats["written_files"] += 1
        stats["updated_items"] += 1

    # Import extra avatar names that are actually used by the catalogue.
    for name in avatar_names:
        blob, _ = webp_bytes(
            avatars_idx[name],
            width=0,
            quality=args.avatar_quality,
            avatar=True,
            avatar_max_side=args.avatar_max_side,
        )
        key = hashlib.sha1(name.encode("utf-8")).hexdigest()[:12]
        fname = save_webp(args.out_dir / "avatars", key, blob)
        avatars[name] = "/img/pack/avatars/" + fname
        stats["avatar_webp_bytes"] += len(blob)
        stats["written_files"] += 1
        stats["avatars_added"] += 1
    raw["avatars"] = avatars

    if stats["updated_items"] or stats["avatars_added"]:
        raw["updated_at"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        blob = json.dumps(raw, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
        tmp = args.data.with_suffix(args.data.suffix + ".tmp-imagepack")
        tmp.write_bytes(blob)
        tmp.replace(args.data)
        stats["changed"] = True
    else:
        stats["changed"] = False

    stats["avatars_after"] = len(avatars)
    print(json.dumps(stats, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
