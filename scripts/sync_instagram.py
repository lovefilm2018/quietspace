#!/usr/bin/env python3
"""Sync @quietspace.organising posts from Meta Instagram Graph API into local WebP/MP4 assets and src/content/instagram.json."""

from __future__ import annotations

import argparse
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime
from pathlib import Path
from typing import Any

from PIL import Image, ImageOps

ROOT_DIR = Path(__file__).resolve().parent.parent
ENV_FILE = Path("/storage/config/.env")
CONTENT_JSON = ROOT_DIR / "src" / "content" / "instagram.json"
IMG_DIR = ROOT_DIR / "public" / "images" / "instagram"
VID_DIR = ROOT_DIR / "public" / "videos" / "instagram"

GRAPH_BASE = "https://graph.facebook.com/v21.0"
MAX_FULL_WIDTH = 1080
MAX_THUMB_WIDTH = 480
MAX_VIDEO_WIDTH = 720
MAX_VIDEO_SECONDS = 90.0
MAX_VIDEO_BYTES = 25 * 1024 * 1024


def load_env(path: Path) -> dict[str, str]:
    env = dict(os.environ)
    if path.exists():
        for raw in path.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                env.setdefault(k.strip(), v.strip())
    return env


def send_alert(env: dict[str, str], message: str) -> None:
    """Best-effort notification via Discord webhook if configured."""
    webhook = env.get("DISCORD_WEBHOOK_URL", "").strip()
    if not webhook:
        return
    try:
        payload = json.dumps({"content": f"[QuietSpace IG Sync] {message}"}).encode("utf-8")
        req = urllib.request.Request(
            webhook,
            data=payload,
            headers={"Content-Type": "application/json", "User-Agent": "QuietSpaceSync/1.0"},
        )
        urllib.request.urlopen(req, timeout=10).close()
    except Exception:
        pass


def fetch_json(url: str) -> dict[str, Any]:
    req = urllib.request.Request(url, headers={"User-Agent": "QuietSpaceSync/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as err:
        body = err.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"Meta API HTTP {err.code}: {body}") from err


def download_bytes(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "QuietSpaceSync/1.0"})
    with urllib.request.urlopen(req, timeout=45) as resp:
        return resp.read()


def save_webp_variants(raw_bytes: bytes, full_path: Path, thumb_path: Path | None = None) -> tuple[int, int]:
    """Convert raw image bytes to full (max 1080px) and optional thumb (max 480px) WebP."""
    img = Image.open(io.BytesIO(raw_bytes))
    img = ImageOps.exif_transpose(img)
    if img.mode not in ("RGB", "RGBA"):
        img = img.convert("RGB")

    full_img = img.copy()
    if full_img.width > MAX_FULL_WIDTH:
        ratio = MAX_FULL_WIDTH / full_img.width
        full_img = full_img.resize((MAX_FULL_WIDTH, max(1, round(full_img.height * ratio))), Image.Resampling.LANCZOS)

    full_path.parent.mkdir(parents=True, exist_ok=True)
    full_img.save(full_path, format="WEBP", quality=84, method=6)

    if thumb_path is not None:
        thumb_img = img.copy()
        if thumb_img.width > MAX_THUMB_WIDTH:
            ratio = MAX_THUMB_WIDTH / thumb_img.width
            thumb_img = thumb_img.resize((MAX_THUMB_WIDTH, max(1, round(thumb_img.height * ratio))), Image.Resampling.LANCZOS)
        thumb_path.parent.mkdir(parents=True, exist_ok=True)
        thumb_img.save(thumb_path, format="WEBP", quality=80, method=6)

    return full_img.width, full_img.height


def probe_video_duration(video_path: Path) -> float:
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(video_path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if res.returncode != 0:
        return 0.0
    try:
        return float(res.stdout.strip())
    except ValueError:
        return 0.0


def transcode_video(raw_bytes: bytes, out_mp4: Path, poster_full: Path, poster_thumb: Path) -> tuple[bool, int, int]:
    """Transcode video to bandwidth-friendly H.264 MP4; return (video_ok, w, h)."""
    with tempfile.NamedTemporaryFile(suffix=".mp4", delete=True) as tmp:
        tmp.write(raw_bytes)
        tmp.flush()
        tmp_path = Path(tmp.name)

        duration = probe_video_duration(tmp_path)
        if duration > MAX_VIDEO_SECONDS:
            print(f"  WARNING: Video duration {duration:.1f}s exceeds {MAX_VIDEO_SECONDS}s cap; using poster + IG link.")
            return False, 0, 0

        out_mp4.parent.mkdir(parents=True, exist_ok=True)
        cmd = [
            "ffmpeg",
            "-y",
            "-i",
            str(tmp_path),
            "-vf",
            f"scale='min({MAX_VIDEO_WIDTH},iw)':-2",
            "-r",
            "30",
            "-c:v",
            "libx264",
            "-crf",
            "29",
            "-preset",
            "slow",
            "-pix_fmt",
            "yuv420p",
            "-c:a",
            "aac",
            "-b:a",
            "64k",
            "-ac",
            "1",
            "-movflags",
            "+faststart",
            str(out_mp4),
        ]
        res = subprocess.run(cmd, capture_output=True, text=True, check=False)
        if res.returncode != 0 or not out_mp4.exists():
            print(f"  WARNING: ffmpeg failed ({res.stderr[-200:]}); using poster + IG link.")
            out_mp4.unlink(missing_ok=True)
            return False, 0, 0

        if out_mp4.stat().st_size > MAX_VIDEO_BYTES:
            print(f"  WARNING: Transcoded video {out_mp4.stat().st_size / (1024*1024):.1f}MB exceeds 25MB cap; using poster + IG link.")
            out_mp4.unlink(missing_ok=True)
            return False, 0, 0

        # Extract poster frame if caller hasn't already provided thumbnail_url
        if not poster_full.exists():
            with tempfile.NamedTemporaryFile(suffix=".png", delete=True) as frame_tmp:
                subprocess.run(
                    ["ffmpeg", "-y", "-i", str(out_mp4), "-ss", "00:00:00.5", "-vframes", "1", frame_tmp.name],
                    capture_output=True,
                    check=False,
                )
                frame_bytes = Path(frame_tmp.name).read_bytes()
                if frame_bytes:
                    w, h = save_webp_variants(frame_bytes, poster_full, poster_thumb)
                    return True, w, h

        with Image.open(poster_full) as im:
            return True, im.width, im.height


def format_date_label(ts: str) -> str:
    try:
        dt = datetime.fromisoformat(ts.replace("Z", "+00:00"))
        return dt.strftime("%-d %b %Y")
    except Exception:
        return ts[:10]


def make_alt_text(caption: str, media_type: str) -> str:
    cleaned = re.sub(r"\s+", " ", caption).strip()
    if not cleaned:
        return "Quiet Space home organising transformation in West Sussex"
    if len(cleaned) > 150:
        cleaned = cleaned[:147].rstrip() + "..."
    prefix = "Video: " if media_type == "VIDEO" else ""
    return f"{prefix}{cleaned}"


def fetch_all_media(ig_id: str, token: str) -> list[dict[str, Any]]:
    fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{media_type,media_url,thumbnail_url}"
    url = f"{GRAPH_BASE}/{ig_id}/media?fields={urllib.parse.quote(fields)}&limit=50&access_token={urllib.parse.quote(token)}"
    posts: list[dict[str, Any]] = []
    while url:
        data = fetch_json(url)
        posts.extend(data.get("data", []))
        url = data.get("paging", {}).get("next")
    return posts


def local_assets_exist(post: dict[str, Any]) -> bool:
    thumb = ROOT_DIR / "public" / post.get("thumb", "")
    if not thumb.exists():
        return False
    for item in post.get("items", []):
        p = ROOT_DIR / "public" / item.get("src", "")
        if not p.exists():
            return False
    return True


def process_post(raw: dict[str, Any]) -> dict[str, Any]:
    pid = raw["id"]
    mtype = raw.get("media_type", "IMAGE")
    caption = (raw.get("caption") or "").strip()
    permalink = raw.get("permalink", "https://www.instagram.com/quietspace.organising/")
    ts = raw.get("timestamp", "")

    items: list[dict[str, Any]] = []
    thumb_rel = f"images/instagram/{pid}-thumb.webp"
    thumb_path = ROOT_DIR / "public" / thumb_rel
    cover_w, cover_h = 1080, 1350

    if mtype == "CAROUSEL_ALBUM":
        children = raw.get("children", {}).get("data", [])
        for idx, child in enumerate(children):
            ctype = child.get("media_type", "IMAGE")
            curl = child.get("media_url")
            if not curl:
                continue
            if ctype == "VIDEO":
                mp4_rel = f"videos/instagram/{pid}-{idx}.mp4"
                poster_rel = f"images/instagram/{pid}-{idx}.webp"
                poster_path = ROOT_DIR / "public" / poster_rel
                if child.get("thumbnail_url"):
                    save_webp_variants(download_bytes(child["thumbnail_url"]), poster_path, thumb_path if idx == 0 else None)
                ok, w, h = transcode_video(download_bytes(curl), ROOT_DIR / "public" / mp4_rel, poster_path, thumb_path if idx == 0 else poster_path)
                if ok:
                    items.append({"type": "VIDEO", "src": mp4_rel, "poster": poster_rel, "width": w, "height": h})
                    if idx == 0:
                        cover_w, cover_h = w, h
                elif poster_path.exists():
                    items.append({"type": "IMAGE", "src": poster_rel, "width": 1080, "height": 1350})
            else:
                img_rel = f"images/instagram/{pid}-{idx}.webp"
                w, h = save_webp_variants(download_bytes(curl), ROOT_DIR / "public" / img_rel, thumb_path if idx == 0 else None)
                items.append({"type": "IMAGE", "src": img_rel, "width": w, "height": h})
                if idx == 0:
                    cover_w, cover_h = w, h

    elif mtype == "VIDEO":
        poster_rel = f"images/instagram/{pid}.webp"
        poster_path = ROOT_DIR / "public" / poster_rel
        if raw.get("thumbnail_url"):
            cover_w, cover_h = save_webp_variants(download_bytes(raw["thumbnail_url"]), poster_path, thumb_path)

        murl = raw.get("media_url")
        if murl:
            mp4_rel = f"videos/instagram/{pid}.mp4"
            ok, w, h = transcode_video(download_bytes(murl), ROOT_DIR / "public" / mp4_rel, poster_path, thumb_path)
            if ok:
                cover_w, cover_h = w, h
                items.append({"type": "VIDEO", "src": mp4_rel, "poster": poster_rel, "width": w, "height": h})

        if not items and poster_path.exists():
            items.append({"type": "IMAGE", "src": poster_rel, "width": cover_w, "height": cover_h, "externalOnly": True})

    else:
        murl = raw.get("media_url")
        if murl:
            img_rel = f"images/instagram/{pid}.webp"
            cover_w, cover_h = save_webp_variants(download_bytes(murl), ROOT_DIR / "public" / img_rel, thumb_path)
            items.append({"type": "IMAGE", "src": img_rel, "width": cover_w, "height": cover_h})

    return {
        "id": pid,
        "timestamp": ts,
        "dateLabel": format_date_label(ts),
        "mediaType": mtype,
        "caption": caption,
        "alt": make_alt_text(caption, mtype),
        "permalink": permalink,
        "thumb": thumb_rel,
        "width": cover_w,
        "height": cover_h,
        "items": items,
    }


def dir_size_mb(path: Path) -> float:
    if not path.exists():
        return 0.0
    total = sum(p.stat().st_size for p in path.rglob("*") if p.is_file())
    return total / (1024 * 1024)


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync QuietSpace Instagram feed")
    parser.add_argument("--dry-run", action="store_true", help="Fetch and report without writing files")
    parser.add_argument("--prune", action="store_true", help="Remove posts deleted on Instagram")
    args = parser.parse_args()

    env = load_env(ENV_FILE)
    token = env.get("QUIETSPACE_META_PAGE_TOKEN", "").strip()
    ig_id = env.get("QUIETSPACE_IG_USER_ID", "").strip()
    username = env.get("QUIETSPACE_IG_USERNAME", "quietspace.organising").strip()

    if not token or not ig_id:
        print("ERROR: Missing QUIETSPACE_META_PAGE_TOKEN or QUIETSPACE_IG_USER_ID.", file=sys.stderr)
        return 1

    try:
        live_posts = fetch_all_media(ig_id, token)
    except Exception as exc:
        msg = f"Failed to fetch Instagram media: {exc}"
        print(f"ERROR: {msg}", file=sys.stderr)
        send_alert(env, msg)
        return 1

    existing_data: dict[str, Any] = {"username": username, "posts": []}
    if CONTENT_JSON.exists():
        existing_data = json.loads(CONTENT_JSON.read_text(encoding="utf-8"))

    existing_by_id = {p["id"]: p for p in existing_data.get("posts", [])}
    live_ids = {p["id"] for p in live_posts}

    new_count = 0
    updated_count = 0
    merged: dict[str, dict[str, Any]] = {}

    if not args.prune:
        for pid, post in existing_by_id.items():
            if pid not in live_ids:
                merged[pid] = post

    for raw in live_posts:
        pid = raw["id"]
        prev = existing_by_id.get(pid)
        if prev and local_assets_exist(prev):
            # Keep existing local media; refresh caption/permalink/date if edited on IG
            new_cap = (raw.get("caption") or "").strip()
            if prev.get("caption") != new_cap or prev.get("permalink") != raw.get("permalink"):
                prev = {
                    **prev,
                    "caption": new_cap,
                    "alt": make_alt_text(new_cap, prev.get("mediaType", "IMAGE")),
                    "permalink": raw.get("permalink", prev.get("permalink")),
                }
                updated_count += 1
            merged[pid] = prev
        else:
            new_count += 1
            if args.dry_run:
                print(f"[DRY RUN] Would download {pid} ({raw.get('media_type')}) from {raw.get('timestamp')}")
            else:
                print(f"Downloading {pid} ({raw.get('media_type')})...")
                merged[pid] = process_post(raw)

    if args.dry_run:
        print(f"[DRY RUN] Live posts: {len(live_posts)}, New: {new_count}, Caption updates: {updated_count}")
        return 0

    ordered_posts = sorted(merged.values(), key=lambda p: p.get("timestamp", ""), reverse=True)
    if new_count == 0 and updated_count == 0 and CONTENT_JSON.exists() and len(ordered_posts) == len(existing_by_id):
        print("No Instagram changes detected.")
        return 0

    CONTENT_JSON.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "username": username,
        "syncedAt": datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ"),
        "posts": ordered_posts,
    }
    CONTENT_JSON.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    img_mb = dir_size_mb(IMG_DIR)
    vid_mb = dir_size_mb(VID_DIR)
    print(f"Synced {len(ordered_posts)} posts (new: {new_count}, updated: {updated_count}).")
    print(f"Asset size -> images: {img_mb:.2f} MB, videos: {vid_mb:.2f} MB (total: {img_mb + vid_mb:.2f} MB)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
