#!/usr/bin/env python3
"""
DataTalks.ia — Gate 3 Visual QA Contact Sheet Generator (4x4 = 16 frames)
Extracts 16 evenly distributed frames directly from a rendered MP4 using pure FFmpeg.
"""
import argparse
import subprocess
from pathlib import Path


def get_duration(mp4: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe", "-v", "error", "-show_entries", "format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1", str(mp4),
        ],
        text=True,
    ).strip()
    return float(out)


def build_contact_sheet(mp4: Path, out_png: Path, cols: int = 4, rows: int = 4, tile_width: int = 360):
    total_tiles = cols * rows
    dur = get_duration(mp4)
    fps = total_tiles / max(dur, 1.0)
    out_png.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            "ffmpeg", "-y",
            "-i", str(mp4),
            "-vf", f"fps={fps:.5f},scale={tile_width}:-1,tile={cols}x{rows}:padding=8:margin=8:color=#14171A",
            "-frames:v", "1",
            str(out_png),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def main():
    parser = argparse.ArgumentParser(description="Generate a 4x4 Gate 3 QA contact sheet from an MP4.")
    parser.add_argument("mp4", type=Path)
    parser.add_argument("out_png", type=Path)
    args = parser.parse_args()
    build_contact_sheet(args.mp4, args.out_png)
    print(f"Contact sheet written: {args.out_png}")


if __name__ == "__main__":
    main()
