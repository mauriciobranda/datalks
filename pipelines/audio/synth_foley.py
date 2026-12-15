#!/usr/bin/env python3
"""
DataTalks.ia — Procedural Editorial Foley SFX Synthesizer
Adapted from documentary-collage-motion (MIT License) for subtle data-storytelling SFX.

Input cue-sheet JSON:
  {
    "duration": 88.3,
    "events": [
      {"t": 3.42, "type": "whoosh", "gain": 0.24},
      {"t": 12.35, "type": "thud", "gain": 0.22}
    ]
  }
"""
import argparse
import json
import wave
from pathlib import Path
import numpy as np
from scipy.signal import butter, lfilter

SR = 44100


def bandpass(sig, low, high, order=2):
    b, a = butter(
        order,
        [max(20, low) / (SR / 2), min(SR / 2 - 500, high) / (SR / 2)],
        btype="band",
    )
    return lfilter(b, a, sig)


def lowpass(sig, cutoff, order=2):
    b, a = butter(order, min(SR / 2 - 500, cutoff) / (SR / 2), btype="low")
    return lfilter(b, a, sig)


def add_event(buf, t_sec, sig, gain=1.0):
    i0 = int(t_sec * SR)
    i1 = min(len(buf), i0 + len(sig))
    if 0 <= i0 < len(buf) and i1 > i0:
        buf[i0:i1] += sig[: i1 - i0] * gain


def make_whoosh(dur=0.34, f0=190, f1=1450, seed=101):
    n = int(SR * dur)
    t = np.linspace(0, 1, n)
    noise = np.random.default_rng(seed).normal(0, 1, n)
    env = np.maximum(np.sin(np.pi * t), 0.0) ** 1.9
    return (
        bandpass(noise, f0, f0 * 2.3) * (1.0 - t)
        + bandpass(noise, f1 * 0.4, f1) * t
    ) * env


def make_thud(dur=0.28, f_start=125, f_end=38, seed=77):
    n = int(SR * dur)
    t = np.linspace(0, dur, n)
    freq = f_end + (f_start - f_end) * np.exp(-t * 20.0)
    body = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 13.0)
    slap = lowpass(np.random.default_rng(seed).normal(0, 1, n), 420) * np.exp(-t * 55.0) * 0.32
    return body + slap


def make_pop(f=520):
    n = int(SR * 0.085)
    t = np.linspace(0, 0.085, n)
    freq = f * (1.0 + 0.55 * np.exp(-t * 62.0))
    return np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 48.0)


def make_page_flip(dur=0.17, seed=404):
    n = int(SR * dur)
    t = np.linspace(0, dur, n)
    noise = np.random.default_rng(seed).normal(0, 1, n)
    env = np.exp(-((t - dur * 0.35) ** 2) / (2 * (dur * 0.18) ** 2))
    return bandpass(noise, 900, 4800) * env


def make_paper_crinkle(dur=0.38, seed=606):
    n = int(SR * dur)
    t = np.linspace(0, dur, n)
    rng = np.random.default_rng(seed)
    noise = rng.normal(0, 1, n)
    bursts = (np.sin(2 * np.pi * 19 * t) ** 2) * np.exp(-t * 4.5)
    return bandpass(noise, 1400, 6200) * bursts * 0.7


def make_chime_soft(dur=0.75, base_freq=440.0):
    """Subtle warm brand harmonic chord (perfect fifth + octave) for Intro/Outro."""
    n = int(SR * dur)
    t = np.linspace(0, dur, n)
    attack = np.minimum(1.0, t / 0.04)
    decay = np.exp(-t * 4.6)
    env = attack * decay
    chord = (
        0.55 * np.sin(2 * np.pi * base_freq * t)
        + 0.30 * np.sin(2 * np.pi * (base_freq * 1.5) * t)
        + 0.15 * np.sin(2 * np.pi * (base_freq * 2.0) * t)
    )
    return lowpass(chord * env, 2600)


def synth_from_cues(cue_path: Path, out_wav: Path):
    cfg = json.loads(cue_path.read_text(encoding="utf-8"))
    duration = float(cfg["duration"])
    buf = np.zeros(int(SR * duration) + SR, dtype=np.float64)

    for idx, ev in enumerate(cfg.get("events", [])):
        t_sec = float(ev["t"])
        ev_type = ev["type"]
        gain = float(ev.get("gain", 0.2))
        if ev_type == "whoosh":
            sig = make_whoosh(seed=100 + idx)
        elif ev_type == "thud":
            sig = make_thud(seed=200 + idx)
        elif ev_type == "pop":
            sig = make_pop(f=float(ev.get("freq", 520)))
        elif ev_type == "page_flip":
            sig = make_page_flip(seed=300 + idx)
        elif ev_type == "paper_crinkle":
            sig = make_paper_crinkle(seed=400 + idx)
        elif ev_type == "chime_soft":
            sig = make_chime_soft(base_freq=float(ev.get("freq", 392.0)))
        else:
            continue
        add_event(buf, t_sec, sig, gain=gain)

    buf = buf[: int(SR * duration)]
    peak = np.max(np.abs(buf))
    if peak > 0.92:
        buf = buf * (0.92 / peak)

    pcm = np.clip(buf * 32767.0, -32768, 32767).astype(np.int16)
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def main():
    parser = argparse.ArgumentParser(description="Synthesize subtle editorial Foley WAV from JSON cues.")
    parser.add_argument("cues_json", type=Path)
    parser.add_argument("out_wav", type=Path)
    args = parser.parse_args()
    synth_from_cues(args.cues_json, args.out_wav)
    print(f"Foley WAV written: {args.out_wav}")


if __name__ == "__main__":
    main()
