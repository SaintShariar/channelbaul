#!/usr/bin/env python3
"""Download OWN Channel Baul media only (YouTube @ChannelBaul420 + Instagram @baul_international).

Does NOT download third-party news / cannabis channel videos — those stay as embeds.

Usage (Windows):
  py -3 scripts/download_own_media.py
  py -3 scripts/download_own_media.py --limit 12
  py -3 scripts/download_own_media.py --youtube-only
  py -3 scripts/download_own_media.py --instagram-only

Requires:
  py -3 -m pip install -U yt-dlp imageio-ffmpeg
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
MAX_COMMIT_MB = 28
MAX_HEIGHT = 480
# YouTube rarely offers progressive MP4 now — merge A/V with ffmpeg.
FORMAT = f"bv*[height<={MAX_HEIGHT}][ext=mp4]+ba[ext=m4a]/bv*[height<={MAX_HEIGHT}]+ba/b[height<={MAX_HEIGHT}]/best"


def find_ffmpeg() -> str | None:
    try:
        import imageio_ffmpeg  # type: ignore

        exe = imageio_ffmpeg.get_ffmpeg_exe()
        if exe and Path(exe).exists():
            return exe
    except Exception:  # noqa: BLE001
        pass
    matches = list((ROOT / "tools" / "ffmpeg").glob("**/ffmpeg.exe")) if (ROOT / "tools" / "ffmpeg").exists() else []
    return str(matches[0]) if matches else None


def run_yt_dlp(url: str, out_tmpl: str) -> int:
    ffmpeg = find_ffmpeg()
    cmd = [
        sys.executable,
        "-m",
        "yt_dlp",
        "--no-playlist",
        "--no-warnings",
        "-f",
        FORMAT,
        "--merge-output-format",
        "mp4",
        "-o",
        out_tmpl,
        "--restrict-filenames",
        url,
    ]
    if ffmpeg:
        cmd[4:4] = ["--ffmpeg-location", str(Path(ffmpeg).parent)]
    else:
        print("  WARN: ffmpeg missing — py -3 -m pip install imageio-ffmpeg", file=sys.stderr)
    print(f"  yt-dlp {url}")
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

    if not items:
        data = load_json(VIDEOS) or {}
        for v in data.get("videos") or []:
            vid = str(v.get("id") or "")
            if not re.match(r"^[\w-]{11}$", vid):
                continue
            vert = 1 if v.get("short") else 0
            items.append((f"yt:{vid}", f"https://www.youtube.com/watch?v={vid}", str(v.get("title") or vid), vert))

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
    for ext in (".mp4", ".webm", ".mkv"):
        p = OUT / f"{stem}{ext}"
        if p.exists() and p.stat().st_size > 1000:
            return p
    for p in sorted(OUT.glob(f"{stem}.*")):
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
    parser.add_argument("--limit", type=int, default=14, help="Max YouTube own videos")
    parser.add_argument("--ig-limit", type=int, default=6, help="Max Instagram own reels")
    parser.add_argument("--youtube-only", action="store_true")
    parser.add_argument("--instagram-only", action="store_true")
    args = parser.parse_args()

    OUT.mkdir(parents=True, exist_ok=True)
    ff = find_ffmpeg()
    print(f"ffmpeg: {ff or 'MISSING'}")

    targets: list[tuple[str, str, str]] = []
    if not args.instagram_only:
        targets.extend(own_youtube_targets(args.limit))
    if not args.youtube_only:
        targets.extend(own_instagram_targets(args.ig_limit))

    if not targets:
        print("No own targets found")
        return 1

    print(f"Targets: {len(targets)} (own only; hemp/news embeds untouched)")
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
    print(f"Total local: {total / (1024 * 1024):.1f} MB across {len(files)} files")
    if oversized:
        print("Over soft commit cap — prefer R2 later; embed remains fallback:")
        for line in oversized:
            print(" ", line)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
