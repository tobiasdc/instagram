#!/usr/bin/env python3 -I
"""Sound for the Collage cut (one-book): one mastered mix, built outside Remotion so it can be measured.

    npx esbuild src/projects/one-book/collage/cues.ts --bundle --platform=node --format=cjs --outfile=out/cues.cjs
    node -e "process.stdout.write(JSON.stringify(require('./out/cues.cjs').AUDIO_PLAN))" > out/cues.json
    python3 -I scripts/collage-audio.py out/cues.json

What goes in (style/09-audio-and-sync.md):
  voice      Kokoro's voice-over (public/one-book/vo/vo.wav), cut around Virgil's clip, whose own sound plays in the gap.
  bed        a marimba documentary bed, synthesised here: C major pentatonic arpeggios at 120 bpm, a bass note a bar, a bell
             every two bars. 20 dB under the voice, up 5 dB in the pauses (0.5 s), up 5 dB in the last 1.5 s, resolving on a chord.
  sfx        pop, tick, slide, whoosh, slam, draw, ding, marimba notes, riser: on the frame the picture lands (cues.ts).
  master     voice compressed, everything summed, loudnorm to -14 LUFS integrated, true peak -1.5 dBTP, mp3.

The marimba and the effects are synthesised stand-ins. They are clean and on the frame, but they are not Epidemic Sound
quality: swap in licensed marimba and a paper/whoosh pack before publishing (DECISIONS.md, O-013).
"""
import json
import os
import re
import subprocess
import sys

import numpy as np

SR = 48000
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(REPO, "out")
rng = np.random.default_rng(11)


# ---------------------------------------------------------------- ffmpeg helpers

def ff(args, capture=False):
    p = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-y"] + args, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if p.returncode != 0:
        raise RuntimeError(p.stderr.decode()[-800:])
    return p


def read_audio(path, ss=None, t=None, ch=1):
    a = ["-i", path]
    if ss is not None:
        a = ["-ss", f"{ss:.4f}"] + a
    if t is not None:
        a += ["-t", f"{t:.4f}"]
    a += ["-vn", "-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"]
    p = ff(a)
    x = np.frombuffer(p.stdout, dtype=np.float32).copy()
    return x if ch == 1 else x.reshape(-1, ch)


def filt(x, af, ch=1):
    """Run a float array through an ffmpeg filter chain."""
    tmp = os.path.join(OUT, "_tmp.f32")
    x.astype(np.float32).tofile(tmp)
    p = ff(["-f", "f32le", "-ar", str(SR), "-ac", str(ch), "-i", tmp, "-af", af, "-f", "f32le", "-"])
    y = np.frombuffer(p.stdout, dtype=np.float32).copy()
    return y if ch == 1 else y.reshape(-1, ch)


def measure(x, ch=1):
    """Integrated loudness (LUFS) and true peak (dBTP) of a float array."""
    tmp = os.path.join(OUT, "_tmp.f32")
    x.astype(np.float32).tofile(tmp)
    p = ff(["-f", "f32le", "-ar", str(SR), "-ac", str(ch), "-i", tmp, "-af", "ebur128=peak=true", "-f", "null", "-"])
    s = p.stderr.decode()
    summ = s[s.rfind("Summary:"):]
    i = float(re.search(r"I:\s+(-?[\d.]+) LUFS", summ).group(1))
    lra = float(re.search(r"LRA:\s+(-?[\d.]+) LU", summ).group(1))
    tp = float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", summ).group(1))
    return i, lra, tp


def db(x):
    return 10 ** (x / 20)


# ---------------------------------------------------------------- synthesis

def fft_band(n, lo, hi, seed=0):
    """White noise through a smooth band-pass (FFT mask), unit peak."""
    r = np.random.default_rng(seed)
    X = np.fft.rfft(r.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    m = np.clip(np.minimum((f - lo) / (lo * 0.35 + 1), (hi - f) / (hi * 0.2 + 1)), 0, 1)
    y = np.fft.irfft(X * m, n)
    return y / (np.abs(y).max() + 1e-9)


def expenv(n, tau, attack=0.001):
    t = np.arange(n) / SR
    e = np.exp(-t / tau)
    a = max(1, int(attack * SR))
    e[:a] *= np.linspace(0, 1, a)
    return e


def marimba(midi, dur=1.0, vel=0.8, seed=0):
    f = 440 * 2 ** ((midi - 69) / 12)
    n = int(dur * SR)
    t = np.arange(n) / SR
    tau1 = float(np.clip(0.95 * (262 / f) ** 0.45, 0.16, 1.6))
    y = np.zeros(n)
    for ratio, amp, tau in ((1.0, 1.0, tau1), (4.0, 0.30, tau1 * 0.34), (9.9, 0.07, tau1 * 0.12)):
        if f * ratio < 14000:
            y += amp * np.sin(2 * np.pi * f * ratio * t + (seed * 1.7 + ratio)) * np.exp(-t / tau)
    k = int(0.004 * SR)
    r = np.random.default_rng(seed + 1)
    y[:k] += 0.18 * r.standard_normal(k) * np.linspace(1, 0, k)       # the mallet
    y *= np.minimum(1, t / 0.0012)
    return y * vel / 1.3


def sfx(kind, p=0):
    """One effect, mono, unit peak. Returns (samples, index of the sample the cue frame points at)."""
    if kind == "pop":                                                    # a paper bubble: a short sine that jumps up
        n = int(0.14 * SR); t = np.arange(n) / SR
        f = 440 * 2 ** (p * 2 / 12) * (1 + 1.1 * (1 - np.exp(-t / 0.012)))
        y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.04)
        y[:int(0.002 * SR)] *= np.linspace(0, 1, int(0.002 * SR))
        return y, 0
    if kind == "tick":                                                   # a fingernail on cut paper
        n = int(0.05 * SR); lo = 2200 * 2 ** (p * 0.5 / 12)
        y = fft_band(n, lo, lo * 2.6, seed=3 + p) * expenv(n, 0.007, 0.0004)
        y += 0.5 * np.sin(2 * np.pi * 950 * 2 ** (p * 0.5 / 12) * np.arange(n) / SR) * expenv(n, 0.004, 0.0004)
        return y, 0
    if kind in ("slide", "swish"):                                       # paper dragged over paper
        d = 0.18 if kind == "slide" else 0.09
        n = int(d * SR)
        e = expenv(n, d * 0.38, 0.018 if kind == "slide" else 0.008)
        return fft_band(n, 1100, 6500, seed=9) * e, 0
    if kind == "whoosh":                                                 # arrives on the cut: peaks at 0.36 s
        n = int(0.46 * SR); t = np.arange(n) / SR; y = np.zeros(n)
        for i, c in enumerate((300, 600, 1200, 2400, 4800)):
            y += fft_band(n, c * 0.7, c * 1.5, seed=20 + i) * np.exp(-0.5 * ((t - (0.2 + 0.035 * i)) / 0.07) ** 2) * (0.9 - 0.1 * i)
        y *= np.where(t < 0.36, 1, np.exp(-(t - 0.36) / 0.02))
        return y, int(0.36 * SR)
    if kind in ("slam", "thud"):                                         # something heavy set down on the table
        big = kind == "slam"
        n = int((0.45 if big else 0.28) * SR); t = np.arange(n) / SR
        f = 48 + (80 if big else 45) * np.exp(-t / 0.035)
        y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / (0.13 if big else 0.08))
        y += 0.6 * fft_band(n, 80, 1200, seed=31) * expenv(n, 0.018, 0.0005)
        y += 0.45 * fft_band(n, 900, 4500, seed=32) * expenv(n, 0.012, 0.0004)
        return y / (np.abs(y).max() + 1e-9), 0
    if kind == "draw":                                                   # chalk or a pencil, dragged
        n = int(0.3 * SR); t = np.arange(n) / SR
        am = 0.55 + 0.45 * fft_band(n, 8, 60, seed=41)
        e = np.sin(np.pi * np.clip(t / 0.3, 0, 1)) ** 0.7
        return fft_band(n, 1800, 7500, seed=42) * am * e, 0
    if kind == "ding":                                                   # a till bell
        n = int(0.9 * SR); t = np.arange(n) / SR
        y = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / tau) for f, a, tau in ((2093, 1, 0.35), (3136, 0.5, 0.25), (5300, 0.18, 0.12)))
        return y / (np.abs(y).max() + 1e-9), 0
    if kind == "note":                                                   # a marimba note on the pentatonic scale, from C5
        midi = 72 + 12 * (p // 5) + (0, 2, 4, 7, 9)[p % 5]
        return marimba(midi, 0.7, 1.0, seed=p), 0
    if kind == "riser":                                                  # builds for a second and stops on the cue
        n = int(1.1 * SR); t = np.arange(n) / SR; y = np.zeros(n)
        for i, c in enumerate((400, 800, 1600, 3200)):
            y += fft_band(n, c * 0.7, c * 1.6, seed=50 + i) * (t / 1.1) ** (1.5 + 0.4 * i)
        y += 0.35 * np.sin(2 * np.pi * np.cumsum(220 * 2 ** (t / 1.1 * 2.2)) / SR) * (t / 1.1) ** 2
        y[-int(0.012 * SR):] *= np.linspace(1, 0, int(0.012 * SR))
        return y / (np.abs(y).max() + 1e-9), n
    raise ValueError(kind)


LEVEL = {"pop": -12, "tick": -20, "slide": -18, "swish": -18, "whoosh": -14, "slam": -8, "thud": -11, "draw": -16, "ding": -14, "note": -15, "riser": -15}


def pan(x, p):
    a = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)], axis=1)


# ---------------------------------------------------------------- the bed

def bed(total_s):
    out = np.zeros((int(total_s * SR) + SR * 4, 2), dtype=np.float64)
    bpm = 120; beat = 60 / bpm; bar = 4 * beat
    chords = [  # I, vi, IV, V in the marimba's sweet register
        ([60, 64, 67, 72], 36), ([57, 60, 64, 69], 33), ([57, 60, 65, 69], 29), ([55, 59, 62, 67], 31),
    ]
    pats = [[0, 2, 1, 3, 2, 3, 1, 2], [0, 1, 2, 3, 2, 1, 3, 2]]
    nbars = int(total_s / bar) + 1

    def put(midi, t0, dur, vel, seed):
        s = int(max(0, t0) * SR)
        y = marimba(midi, dur, vel, seed)
        pp = np.clip((midi - 60) / 40, -0.6, 0.6)
        out[s:s + len(y)] += pan(y, pp)[: len(out) - s]

    for b in range(nbars):
        chord, root = chords[(b // 2) % 4]
        sec = b / nbars
        vel0 = 0.55 if b < 2 else 0.8
        for i, k in enumerate(pats[b % 2]):
            jit = rng.normal(0, 0.003)
            v = vel0 * (1.0 if i % 2 == 0 else 0.72) * (1 + rng.normal(0, 0.06))
            put(chord[k], b * bar + i * beat / 2 + jit, 0.9, v, b * 8 + i)
            if b >= 10 and i % 4 == 2:
                put(chord[k] + 12, b * bar + i * beat / 2 + jit, 0.6, v * 0.45, b * 8 + i + 99)   # a doubling an octave up
        if b >= 3:
            put(root, b * bar, 1.6, 0.9, b + 500)
            put(root + (7 if (b // 2) % 2 == 0 else 0), b * bar + 2 * beat, 1.2, 0.6, b + 600)
        if b >= 6 and b % 2 == 0:
            put(chord[3] + 12, b * bar + 0.0, 2.0, 0.36, b + 700)                                  # a bell
        if b >= 14:
            for q in range(8):                                                                        # a very soft ticking on the off-beats
                s = int((b * bar + q * beat / 2 + beat / 4) * SR)
                y = fft_band(int(0.03 * SR), 5000, 9500, seed=q + 5) * expenv(int(0.03 * SR), 0.006) * 0.07
                out[s:s + len(y)] += pan(y, 0.3)[: len(out) - s]
    # resolve: C major rolls up and rings out at the end
    t_end = total_s - 2.0
    for i, m in enumerate((48, 55, 64, 72, 79)):
        s = int((t_end + i * 0.07) * SR)
        y = marimba(m, 2.6, 0.9 - 0.08 * i, 900 + i)
        out[s:s + len(y)] += pan(y, (i - 2) * 0.2)[: len(out) - s]
    return out[: int(total_s * SR)], t_end


# ---------------------------------------------------------------- main

def main():
    plan = json.load(open(sys.argv[1]))
    os.makedirs(OUT, exist_ok=True)
    fps = plan["fps"]
    total_s = plan["total"] / fps
    N = int(round(total_s * SR))

    # voice: Kokoro around Virgil's clip
    vo = read_audio(os.path.join(REPO, "public/one-book/vo/vo.wav"))
    voice = np.zeros(N, dtype=np.float32)
    for seg in plan["voice"]:
        a = int(seg["src"] / fps * SR); z = min(int(seg["end"] / fps * SR), len(vo)); d = int(seg["dst"] / fps * SR)
        part = vo[a:z].copy()
        k = int(0.006 * SR)
        part[:k] *= np.linspace(0, 1, k); part[-k:] *= np.linspace(1, 0, k)
        part = part[: max(0, N - d)]
        voice[d:d + len(part)] = part
    voice = filt(voice, "highpass=f=75,acompressor=threshold=0.09:ratio=3:attack=12:release=160:makeup=2.2")
    pk = 20 * np.log10(np.abs(voice).max() + 1e-9)
    voice *= db(-6 - pk)                                                  # voice peaks about -6 dBFS (style/09)
    v_i, v_lra, v_tp = measure(voice)
    print(f"voice  I {v_i:.1f} LUFS  TP {v_tp:.1f}")

    # Virgil's clip, matched to the voice: it was about 3 LU too loud at volume 3, then 1.5 LU too quiet at -0.5, so +1 over the voice
    c = plan["clip"]
    clip = read_audio(os.path.join(REPO, "public/one-book/assets/virgil-clip.mp4"), ss=c["src"] / fps, t=c["dur"] / fps)
    clip = filt(clip, "highpass=f=110,acompressor=threshold=0.09:ratio=3:attack=12:release=160")
    c_i, _, _ = measure(clip)
    clip *= db(v_i + 1.0 - c_i)
    print(f"clip   I {c_i:.1f} LUFS -> {v_i + 1.0:.1f}")
    d = int(c["dst"] / fps * SR)
    k = int(0.01 * SR)
    clip[:k] *= np.linspace(0, 1, k); clip[-k:] *= np.linspace(1, 0, k)
    voice[d:d + len(clip)] += clip[: N - d]

    # the bed, 20 dB under the voice, up 5 dB in the pauses and the last 1.5 s
    music, t_end = bed(total_s)
    m_i, _, _ = measure(music, 2)
    music *= db(v_i - 20 - m_i)
    w = int(0.02 * SR)
    rms = np.sqrt(np.convolve(voice.astype(np.float64) ** 2, np.ones(w) / w, "same"))
    active = 20 * np.log10(rms[::w] + 1e-9) > -45
    tgt = np.where(active, 0.0, 5.0)
    env = np.zeros(len(tgt)); cur = 5.0
    for i, g in enumerate(tgt):                                           # down fast (0.12 s) when he speaks, up slow (0.5 s) in a pause
        tau = 0.12 if g < cur else 0.5
        cur += (g - cur) * (1 - np.exp(-0.02 / tau)); env[i] = cur
    env_s = np.interp(np.arange(N), np.arange(len(env)) * w, env)
    env_s += 5.0 * np.clip((np.arange(N) / SR - (total_s - 1.5)) / 0.5, 0, 1)
    music *= db(env_s)[:, None]

    # effects, on the frame
    fx = np.zeros((N, 2))
    cache = {}
    for cue in plan["cues"]:
        key = (cue["k"], cue["p"])
        if key not in cache:
            y, i0 = sfx(*key)
            cache[key] = (y / (np.abs(y).max() + 1e-9), i0)
        y, i0 = cache[key]
        s = int(cue["f"] / fps * SR) - i0
        if s < 0:
            y = y[-s:]; s = 0
        g = db(LEVEL[cue["k"]] + cue["g"])
        st = pan(y * g, float(np.clip(rng.normal(0, 0.12), -0.3, 0.3)))
        e = min(N, s + len(st))
        fx[s:e] += st[: e - s]

    mix = pan(voice.astype(np.float64), 0.0) + music + fx
    mix[-int(0.06 * SR):] *= np.linspace(1, 0, int(0.06 * SR))[:, None]
    mix *= db(-3 - 20 * np.log10(np.abs(mix).max() + 1e-9))
    pre = os.path.join(OUT, "mix-pre.f32")
    mix.astype(np.float32).tofile(pre)

    # master: two-pass loudnorm, -14 LUFS integrated, -1.5 dBTP
    base = ["-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", pre]
    p1 = ff(base + ["-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"])
    js = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr.decode(), re.S).group(0))
    ln = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}"
          f":measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true")
    wav = os.path.join(OUT, "collage-mix.wav")
    ff(base + ["-af", ln + ",alimiter=limit=0.84:level=false", "-ar", str(SR), "-c:a", "pcm_s16le", wav])
    mp3 = os.path.join(REPO, "public/one-book/collage/mix.mp3")
    ff(["-i", wav, "-c:a", "libmp3lame", "-b:a", "256k", "-ar", str(SR), mp3])

    # check what Remotion will actually play
    chk = read_audio(mp3, ch=2)
    i, lra, tp = measure(chk, 2)
    print(f"master I {i:.1f} LUFS  LRA {lra:.1f} LU  TP {tp:.1f} dBTP  ({len(chk) / SR:.2f} s)   -> {mp3}")


if __name__ == "__main__":
    main()
