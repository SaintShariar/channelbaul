#!/usr/bin/env python3
"""Download OWN Channel Baul media only (YouTube @ChannelBaul420 + Instagram @baul_international).

Does NOT download third-party news / cannabis channel videos — those stay as embeds.

Usage (Windows):
  py -3 scripts/download_own_media.py
  py -3 scripts/download_own_media.py --limit 12
  py -3 scripts/download_own_media.py --youtube-only
  py -3 scripts/download_own_media.py --instagram-only

Requires: yt-dlp  (py -3 -m pip install -U yt-dlp)
Optional: ffmpeg on PATH for merges.

GitHub Pages soft limit: keep committed files small. Files larger than MAX_COMMIT_MB
are kept locally for playback testing but listed as skipped in the commit note;
re-run and host oversized files on R2/Cloudflare later, or enable Git LFS.
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "media" / "own"
MANIFEST = OUT / "manifest.json"
FEED = ROOT / "feed.json"
IG_OWN = ROOT / "instagram-own.json"
VIDEOS = ROOT / "videos.json"

FEATURED_YT = "TdL6AnpOwBM"
YT_CHANNEL = "UCHz7evqeeg1xGkS-h-AFkKA"
MAX_COMMIT_MB = 28
MAX_HEIGHT = 720
# Prefer a single progressive file (no ffmpeg merge). Fall back to best ≤720p.
FORMAT = (
    f"b[ext=mp4][height<= {MAX_HEIGHT}][filesize<35M]/"
    f"b[height<= {MAX_HEIGHT}][filesize<35M]/"
    f"b[ext=mp4][height<= {MAX_HEIGHT}]/"
    f"b[height<= {MAX_HEIGHT}]/best"
).replace(" ", "")


def run_yt_dlp(url: str, out_tmpl: str) -> int:
    cmd = [
        sys.executable,
        "-m",
        "yt_dlp",
        "--no-playlist",
        "--no-warnings",
        "-f",
        FORMAT,
        "--remux-video",
        "mp4",
        "-o",
        out_tmpl,
        "--restrict-filenames",
        url,
    ]
    print(" ", " ".join(cmd[-6:]), "…")
    try:
        return subprocess.call(cmd)
    except FileNotFoundError:
        print("yt-dlp missing. Install: py -3 -m pip install -U yt-dlp", file=sys.stderr)
        return 127


def load_json(path: Path):
    if not path.exists():
        return None
    return json.loads(path.read_text(encoding="utf-8"))


def own_youtube_targets(limit: int) -> list[tuple[str, str, str]]:
    """Return list of (key, url, note). Featured first, then recent shorts, then longer."""
    items: list[tuple[str, str, str, int]] = []
    feed = load_json(FEED) or {}
    for it in feed.get("items") or []:
        if not it.get("own") or it.get("platform") != "youtube":
            continue
        mid = str(it.get("id") or "")
        m = re.match(r"^yt:([\w-]{11})$", mid)
        vid = m.group(1) if m else ""
        if not vid:
            continue
        vert = 1 if it.get("vertical") else 0
        items.append((f"yt:{vid}", f"https://www.youtube.com/watch?v={vid}", str(it.get("title") or vid), vert))

    # Fallback to videos.json
    if not items:
        data = load_json(VIDEOS) or {}
        for v in data.get("videos") or []:
            vid = str(v.get("id") or "")
            if not re.match(r"^[\w-]{11}$", vid):
                continue
            vert = 1 if v.get("short") else 0
            items.append((f"yt:{vid}", f"https://www.youtube.com/watch?v={vid}", str(v.get("title") or vid), vert))

    # Dedupe preserving order
    seen = set()
    uniq = []
    for row in items:
        if row[0] in seen:
            continue
        seen.add(row[0])
        uniq.append(row)

    featured = [r for r in uniq if r[0] == f"yt:{FEATURED_YT}"]
    shorts = [r for r in uniq if r[0] != f"yt:{FEATURED_YT}" and r[3]]
    longs = [r for r in uniq if r[0] != f"yt:{FEATURED_YT}" and not r[3]]
    ordered = featured + shorts + longs
    return [(k, u, t) for k, u, t, _ in ordered[:limit]]


def own_instagram_targets(limit: int) -> list[tuple[str, str, str]]:
    stub = load_json(IG_OWN) or {}
    out: list[tuple[str, str, str]] = []
    for it in stub.get("items") or []:
        url = str(it.get("url") or "").strip()
        m = re.search(r"instagram\.com/(?:[\w.]+/)?(reel|reels|p|tv)/([\w-]+)", url, re.I)
        if not m:
            continue
        code = m.group(2)
        out.append((f"ig:{code}", url, f"IG {code}"))
        if len(out) >= limit:
            break
    # Also from feed own IG
    if len(out) < limit:
        feed = load_json(FEED) or {}
        seen = {k for k, _, _ in out}
        for it in feed.get("items") or []:
            if not it.get("own") or it.get("platform") != "instagram":
                continue
            url = str(it.get("url") or it.get("permalink") or "")
            m = re.search(r"instagram\.com/(?:[\w.]+/)?(reel|reels|p|tv)/([\w-]+)", url, re.I)
            if not m:
                continue
            code = m.group(2)
            key = f"ig:{code}"
            if key in seen:
                continue
            out.append((key, url, str(it.get("title") or code)))
            seen.add(key)
            if len(out) >= limit:
                break
    return out


def pick_downloaded(stem: str) -> Path | None:
    for ext in (".mp4", ".webm", ".mkv", ".m4a"):
        p = OUT / f"{stem}{ext}"
        if p.exists() and p.stat().st_size > 1000:
            return p
    # yt-dlp may add id suffix; glob
    matches = sorted(OUT.glob(f"{stem}.*"))
    for p in matches:
        if p.suffix.lower() in {".mp4", ".webm", ".mkv"} and p.stat().st_size > 1000:
            return p
    return None


def download_one(key: str, url: str, note: str) -> Path | None:
    safe = key.replace(":", "-")
    existing = pick_downloaded(safe)
    if existing:
        print(f"  skip exists {existing.name} ({existing.stat().st_size // 1024} KB) — {note[:60]}")
        return existing
    print(f"  download {key} — {note[:70]}")
    tmpl = str(OUT / f"{safe}.%(ext)s")
    code = run_yt_dlp(url, tmpl)
    got = pick_downloaded(safe)
    if not got:
        print(f"  FAIL {key} (exit {code})")
        return None
    mb = got.stat().st_size / (1024 * 1024)
    print(f"  ok {got.name} {mb:.1f} MB")
    return got


def write_manifest(files: dict[str, str]) -> None:
    payload = {
        "generated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "note": "Own Channel Baul / baul_international only. Prefer local src; else embed.",
        "files": files,
    }
    MANIFEST.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {MANIFEST} with {len(files)} entries")


def main() -> int:
    parser = argparse.ArgumentParser(description="Download own Channel Baul media")
    parser.add_argument("--limit", type=int, default=14, help="Max YouTube own videos (featured+shorts first)")
    parser.add_argument("--ig-limit", type=int, default=6, help="Max Instagram own reels to try")
    parser.add_argument("--youtube-only", action="store_true")
    parser.add_argument("--instagram-only", action="store_true")
    args = parser.parse_args()

    OUT.mkdir(parents=True, exist_ok=True)
    targets: list[tuple[str, str, str]] = []
    if not args.instagram_only:
        targets.extend(own_youtube_targets(args.limit))
    if not args.youtube_only:
        targets.extend(own_instagram_targets(args.ig_limit))

    if not targets:
        print("No own targets found in feed.json / videos.json / instagram-own.json")
        return 1

    print(f"Targets: {len(targets)} (own only; news embeds untouched)")
    files: dict[str, str] = {}
    if MANIFEST.exists():
        try:
            prev = json.loads(MANIFEST.read_text(encoding="utf-8"))
            files.update(prev.get("files") or {})
        except Exception:  # noqa: BLE001
            pass

    oversized: list[str] = []
    for key, url, note in targets:
        path = download_one(key, url, note)
        if not path:
            continue
        mb = path.stat().st_size / (1024 * 1024)
        files[key] = path.name
        if mb > MAX_COMMIT_MB:
            oversized.append(f"{path.name} ({mb:.1f} MB)")

    write_manifest(files)
    total = sum((OUT / name).stat().st_size for name in files.values() if (OUT / name).exists())
    print(f"Total local bytes: {total / (1024 * 1024):.1f} MB across {len(files)} files")
    if oversized:
        print("Over commit soft cap — keep local / host on R2 later, YT embed remains fallback:")
        for line in oversized:
            print(" ", line)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
