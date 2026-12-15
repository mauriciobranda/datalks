#!/usr/bin/env python3
"""
DataTalks.ia — Voice + Foley Broadcast Mixer (-16 LUFS)
Keeps voice 100% dominant while blending subtle tactile Foley SFX from synth_foley.py
without changing the exact voice track duration.
"""
import argparse
import subprocess
import tempfile
from pathlib import Path
from synth_foley import synth_from_cues


def mix_voice_and_foley(voice_mp3: Path, cues_json: Path, out_mp3: Path, foley_volume: float = 0.22):
    with tempfile.TemporaryDirectory() as tmp:
        foley_wav = Path(tmp) / "foley.wav"
        synth_from_cues(cues_json, foley_wav)
        out_mp3.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            [
                "ffmpeg", "-y",
                "-i", str(voice_mp3),
                "-i", str(foley_wav),
                "-filter_complex",
                f"[1:a]volume={foley_volume:.3f}[sfx];[0:a][sfx]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,loudnorm=I=-16:LRA=7:TP=-1.5[out]",
                "-map", "[out]",
                "-c:a", "libmp3lame", "-b:a", "192k",
                str(out_mp3),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )


def main():
    parser = argparse.ArgumentParser(description="Mix voice narration MP3 with subtle Foley cues.")
    parser.add_argument("voice_mp3", type=Path)
    parser.add_argument("cues_json", type=Path)
    parser.add_argument("out_mp3", type=Path)
    parser.add_argument("--foley-volume", type=float, default=0.22)
    args = parser.parse_args()
    mix_voice_and_foley(args.voice_mp3, args.cues_json, args.out_mp3, args.foley_volume)
    print(f"Mixed broadcast MP3 written: {args.out_mp3}")


if __name__ == "__main__":
    main()
