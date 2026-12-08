#!/usr/bin/env python3 -I
"""Sound for the Collage cut (one-book): one mastered mix, built outside Remotion so it can be measured.

    npx esbuild src/projects/one-book/collage/cues.ts --bundle --platform=node --format=cjs --outfile=out/cues.cjs
    node -e "process.stdout.write(JSON.stringify(require('./out/cues.cjs').AUDIO_PLAN))" > out/cues.json
    python3 -I scripts/collage-audio.py out/cues.json

Serene, easy, natural, pure (D-234; it replaced the bouncy marimba-and-pops mix of D-232):
  voice    Tobias's own voice-over (public/one-book/own/voice-own.flac, from scripts/own-voice.py), silent in Virgil's gap, where the
           clip's own sound plays. Dry. (Kokoro's vo.wav is still supported: plan without voiceFile.)
  bed      a slow pad of soft sine tones (C maj9, Am9, F, G sus2, eight seconds each, 2 s bloom and 3 s release) and, now and
           then, a single felt-mallet marimba note that rings for seconds. No rhythm, no bass line, no ticks. Everything sits
           in one warm room (a synthetic reverb), 22 dB under the voice, up 4 dB in the pauses and in the last 1.5 s.
  sounds   paper only: set down, placed, slid, rustled, a breath of air at each cut, a pencil line, and a few soft glass-like
           chimes for the numbers. 18 to 24 dB under the voice peaks, nothing that pops, dings or climbs.
  master   voice compressed, summed, loudnorm to -14 LUFS integrated, true peak -1.5 dBTP, mp3.

All of it is synthesised here. It is clean and calm, but a licensed pad and a real foley pack would beat it (DECISIONS.md, O-013).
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

def ff(args):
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
    x = np.frombuffer(ff(a).stdout, dtype=np.float32).copy()
    return x if ch == 1 else x.reshape(-1, ch)


def filt(x, af, ch=1):
    tmp = os.path.join(OUT, "_tmp.f32")
    x.astype(np.float32).tofile(tmp)
    p = ff(["-f", "f32le", "-ar", str(SR), "-ac", str(ch), "-i", tmp, "-af", af, "-f", "f32le", "-"])
    y = np.frombuffer(p.stdout, dtype=np.float32).copy()
    return y if ch == 1 else y.reshape(-1, ch)


def measure(x, ch=1):
    """Integrated loudness (LUFS), loudness range (LU) and true peak (dBTP) of a float array."""
    tmp = os.path.join(OUT, "_tmp.f32")
    x.astype(np.float32).tofile(tmp)
    p = ff(["-f", "f32le", "-ar", str(SR), "-ac", str(ch), "-i", tmp, "-af", "ebur128=peak=true", "-f", "null", "-"])
    s = p.stderr.decode()
    summ = s[s.rfind("Summary:"):]
    return (float(re.search(r"I:\s+(-?[\d.]+) LUFS", summ).group(1)), float(re.search(r"LRA:\s+(-?[\d.]+) LU", summ).group(1)),
            float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", summ).group(1)))


def db(x):
    return 10 ** (x / 20)


# ---------------------------------------------------------------- building blocks

def fft_band(n, lo, hi, seed=0):
    """White noise through a smooth band-pass (FFT mask), unit peak."""
    r = np.random.default_rng(seed)
    X = np.fft.rfft(r.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    m = np.clip(np.minimum((f - lo) / (lo * 0.35 + 1), (hi - f) / (hi * 0.2 + 1)), 0, 1)
    y = np.fft.irfft(X * m, n)
    return y / (np.abs(y).max() + 1e-9)


def lowpass(x, fc, order=1):
    """Smooth low-pass in the frequency domain (any number of channels along axis 0)."""
    n = len(x)
    f = np.fft.rfftfreq(n, 1 / SR)
    m = 1 / (1 + (f / fc) ** (2 * order))
    return np.fft.irfft(np.fft.rfft(x, axis=0) * (m[:, None] if x.ndim == 2 else m), n, axis=0)


def expenv(n, tau, attack=0.001):
    t = np.arange(n) / SR
    e = np.exp(-t / tau)
    a = max(1, int(attack * SR))
    e[:a] *= 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, a))
    return e


def pan(x, p):
    a = (p + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)], axis=1)


def room(x, rt60=2.6, seed=5):
    """One warm room: a synthetic impulse response (exponential noise tail that gets darker), convolved through the FFT."""
    r = np.random.default_rng(seed)
    n = int(rt60 * 1.25 * SR)
    t = np.arange(n) / SR
    ir = r.standard_normal((n, 2)) * np.exp(-6.9 * t / rt60)[:, None]
    ir = lowpass(ir, 4200)
    ir[: int(0.025 * SR)] = 0                                          # a little pre-delay
    ir /= np.sqrt((ir ** 2).sum(axis=0, keepdims=True))
    m = 1 << int(np.ceil(np.log2(len(x) + n)))
    wet = np.stack([np.fft.irfft(np.fft.rfft(x[:, c], m) * np.fft.rfft(ir[:, c], m), m)[: len(x)] for c in range(2)], axis=1)
    return wet


# ---------------------------------------------------------------- the bed

def soft_note(midi, dur, vel, attack, release, seed):
    """A pad voice: two sines a few cents apart (slow beating, like a chorus), a whisper of 2nd and 3rd harmonic."""
    f = 440 * 2 ** ((midi - 69) / 12)
    n = int(dur * SR); t = np.arange(n) / SR
    d = 2.2 / 1200
    ph = np.random.default_rng(seed).uniform(0, 2 * np.pi, 4)
    y = np.sin(2 * np.pi * f * (1 - d) * t + ph[0]) + np.sin(2 * np.pi * f * (1 + d) * t + ph[1]) + 0.2 * np.sin(2 * np.pi * 2 * f * t + ph[2]) + 0.06 * np.sin(2 * np.pi * 3 * f * t + ph[3])
    a = int(attack * SR); r_ = int(release * SR)
    e = np.ones(n)
    e[:a] = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, a))
    e[n - r_:] = 0.5 + 0.5 * np.cos(np.linspace(0, np.pi, r_))
    return y * e * vel / 2.3


def felt_marimba(midi, dur, vel, seed):
    """A marimba bar hit with a soft felt mallet: no click, a long ring."""
    f = 440 * 2 ** ((midi - 69) / 12)
    n = int(dur * SR); t = np.arange(n) / SR
    tau = float(np.clip(1.9 * (262 / f) ** 0.4, 0.5, 3.2))
    y = np.zeros(n)
    for ratio, amp, k in ((1.0, 1.0, 1.0), (4.0, 0.18, 0.3), (9.9, 0.03, 0.1)):
        if f * ratio < 9000:
            y += amp * np.sin(2 * np.pi * f * ratio * t + seed * 1.3 + ratio) * np.exp(-t / (tau * k))
    y *= 0.5 - 0.5 * np.cos(np.minimum(1, t / 0.008) * np.pi)           # 8 ms attack: soft
    return y * vel


CHORDS = [  # eight seconds each: Cmaj9, Am9, Fmaj7(9), Gsus2(6)
    ([36, 48, 55, 62, 64, 71], [72, 76, 79]),
    ([33, 45, 52, 59, 60, 67], [69, 72, 76]),
    ([29, 41, 48, 55, 57, 64], [72, 77, 81]),
    ([31, 43, 50, 57, 62, 69], [71, 74, 79]),
]
VEL = [0.55, 0.36, 0.3, 0.26, 0.22, 0.16]       # lowest note loudest, tops barely there


def bed(total_s):
    out = np.zeros((int(total_s * SR) + SR * 6, 2))
    L = 8.0
    t_final = total_s - 6.8                      # the last chord is C again and rings to the end
    starts = [i * L for i in range(int(t_final // L) + 1) if i * L < t_final - 3.0] + [t_final]
    for ci, t0 in enumerate(starts):
        chord, tops = CHORDS[0] if t0 == t_final else CHORDS[ci % 4]
        dur = (starts[ci + 1] - t0 if ci + 1 < len(starts) else total_s + 5 - t0) + 3.2     # overlap the next chord: no gap, no seam
        for k, m in enumerate(chord):
            y = soft_note(m, dur, VEL[k], 2.2, 3.0, ci * 10 + k)
            s = int(t0 * SR)
            out[s:s + len(y)] += pan(y, (k - 2.5) * 0.12)[: len(out) - s]
        # a few single marimba notes, far apart, left to ring
        for j, (off, idx) in enumerate(((1.4, 0), (4.1, 2), (6.2, 1))):
            if t0 == t_final and j > 0:
                continue
            ts = t0 + off + rng.normal(0, 0.05)
            m = tops[(idx + ci) % 3]
            y = felt_marimba(m, 4.5, 0.34 - 0.04 * j, ci * 3 + j)
            s = int(ts * SR)
            out[s:s + len(y)] += pan(y, (m - 72) / 18)[: len(out) - s]
    out = lowpass(out, 2600)                                              # warm: nothing bright
    return out[: int(total_s * SR)]


# ---------------------------------------------------------------- the paper sounds

def sfx(kind, p=0):
    """One sound, mono, unit peak. Returns (samples, index of the sample the cue frame points at)."""
    if kind in ("place", "set"):                                          # paper set down on paper: a soft low thump and a breath
        heavy = kind == "set"
        n = int((0.38 if heavy else 0.2) * SR); t = np.arange(n) / SR
        f0 = 78 if heavy else 150
        body = np.sin(2 * np.pi * (f0 + (0.4 * f0) * np.exp(-t / 0.02)) * t) * expenv(n, 0.1 if heavy else 0.04, 0.004)
        paper = fft_band(n, 350, 2400 if heavy else 3200, seed=3 if heavy else 4) * expenv(n, 0.05 if heavy else 0.022, 0.003)
        y = 0.9 * body + 0.55 * paper
        return y / (np.abs(y).max() + 1e-9), 0
    if kind == "slide":                                                   # one sheet dragged over another
        n = int(0.34 * SR); t = np.arange(n) / SR
        e = np.where(t < 0.09, 0.5 - 0.5 * np.cos(np.pi * t / 0.09), np.exp(-(t - 0.09) / 0.09))
        am = 0.82 + 0.18 * fft_band(n, 4, 18, seed=8)
        return fft_band(n, 650, 3400, seed=9) * e * am, 0
    if kind == "rustle":                                                  # several small pieces landing together
        n = int(0.45 * SR); t = np.arange(n) / SR
        r = np.random.default_rng(12 + p)
        y = 0.35 * fft_band(n, 1400, 5200, seed=13 + p) * np.sin(np.pi * np.clip(t / 0.4, 0, 1)) ** 2
        for _ in range(9):
            s = int(r.uniform(0, 0.33) * SR); m = int(r.uniform(0.008, 0.02) * SR)
            y[s:s + m] += fft_band(m, 2500, 7000, seed=int(r.integers(1000))) * r.uniform(0.15, 0.5) * np.hanning(m)
        return y / (np.abs(y).max() + 1e-9), 0
    if kind == "air":                                                     # a soft breath that settles on the cut
        n = int(0.95 * SR); t = np.arange(n) / SR
        e = np.exp(-0.5 * ((t - 0.7) / 0.2) ** 2)
        e *= np.where(t > 0.7, np.exp(-(t - 0.7) / 0.05), 1)
        return fft_band(n, 110, 1500, seed=21) * e, int(0.7 * SR)
    if kind == "draw":                                                    # a pencil drawn across paper
        n = int(0.36 * SR); t = np.arange(n) / SR
        am = 0.6 + 0.4 * fft_band(n, 4, 40, seed=41)
        return fft_band(n, 1800, 6000, seed=42) * am * np.sin(np.pi * np.clip(t / 0.36, 0, 1)) ** 0.8, 0
    if kind == "chime":                                                   # a soft glass-like tone on the C pentatonic scale, from C5
        midi = 72 + 12 * (p // 5) + (0, 2, 4, 7, 9)[p % 5]
        f = 440 * 2 ** ((midi - 69) / 12)
        n = int(2.8 * SR); t = np.arange(n) / SR
        y = (np.sin(2 * np.pi * f * t) + 0.12 * np.sin(2 * np.pi * 2.0 * f * t) * np.exp(-t / 0.5) + 0.04 * np.sin(2 * np.pi * 4.0 * f * t) * np.exp(-t / 0.2)) * np.exp(-t / 1.1)
        y *= 0.5 - 0.5 * np.cos(np.minimum(1, t / 0.01) * np.pi)
        return y / (np.abs(y).max() + 1e-9), 0
    raise ValueError(kind)


#         peak dBFS before the master, the voice peaks at -6
LEVEL = {"place": -24, "set": -21, "slide": -27, "rustle": -28, "air": -29, "draw": -30, "chime": -24}


# ---------------------------------------------------------------- main

def main():
    plan = json.load(open(sys.argv[1]))
    os.makedirs(OUT, exist_ok=True)
    fps = plan["fps"]
    total_s = plan["total"] / fps
    N = int(round(total_s * SR))

    # voice: Tobias's own, already cut and placed on the reel's timeline (scripts/own-voice.py), or Kokoro's around Virgil's clip
    own = plan.get("voiceFile")
    vo = read_audio(os.path.join(REPO, own or "public/one-book/vo/vo.wav"))
    voice = np.zeros(N, dtype=np.float32)
    for seg in plan["voice"]:
        a = int(seg["src"] / fps * SR); z = min(int(seg["end"] / fps * SR), len(vo)); d = int(seg["dst"] / fps * SR)
        part = vo[a:z].copy()
        k = int(0.006 * SR)
        part[:k] *= np.linspace(0, 1, k); part[-k:] *= np.linspace(1, 0, k)
        part = part[: max(0, N - d)]
        voice[d:d + len(part)] = part
    # his voice is already levelled and compressed (own-voice.py): only a light second stage; Kokoro needs the full one
    voice = filt(voice, "highpass=f=75,acompressor=threshold=0.14:ratio=1.8:attack=15:release=200:makeup=1.5" if own else "highpass=f=75,acompressor=threshold=0.09:ratio=3:attack=12:release=160:makeup=2.2")
    voice *= db(-6 - 20 * np.log10(np.abs(voice).max() + 1e-9))           # voice peaks about -6 dBFS (style/09)
    v_i, _, v_tp = measure(voice)
    print(f"voice  I {v_i:.1f} LUFS  TP {v_tp:.1f}")

    # Virgil's clip, matched to the voice (a plan without a clip, like the second version's, has none)
    c = plan.get("clip")
    if c:
        clip = read_audio(os.path.join(REPO, "public/one-book/assets/virgil-clip.mp4"), ss=c["src"] / fps, t=c["dur"] / fps)
        clip = filt(clip, "highpass=f=110,acompressor=threshold=0.09:ratio=3:attack=12:release=160")
        c_i, _, _ = measure(clip)
        clip *= db(v_i + 1.0 - c_i)
        print(f"clip   I {c_i:.1f} LUFS -> {v_i + 1.0:.1f}")
        d = int(c["dst"] / fps * SR); k = int(0.01 * SR)
        clip[:k] *= np.linspace(0, 1, k); clip[-k:] *= np.linspace(1, 0, k)
        voice[d:d + len(clip)] += clip[: N - d]

    # the bed: dry pad and notes plus the room, 22 dB under the voice, up 4 dB in pauses and the last 1.5 s, down 6 dB under Virgil
    dry = bed(total_s)
    music = dry * 0.72 + room(dry) * 0.62
    m_i, _, _ = measure(music, 2)
    music *= db(v_i - 22 - m_i)
    w = int(0.02 * SR)
    rms = np.sqrt(np.convolve(voice.astype(np.float64) ** 2, np.ones(w) / w, "same"))
    active = 20 * np.log10(rms[::w] + 1e-9) > -45
    tgt = np.where(active, 0.0, 4.0)
    env = np.zeros(len(tgt)); cur = 4.0
    for i, g in enumerate(tgt):                                           # down in 0.25 s when he speaks, up slowly (0.8 s) in a pause
        tau = 0.25 if g < cur else 0.8
        cur += (g - cur) * (1 - np.exp(-0.02 / tau)); env[i] = cur
    env_s = np.interp(np.arange(N), np.arange(len(env)) * w, env)
    env_s += 4.0 * np.clip((np.arange(N) / SR - (total_s - 1.5)) / 0.5, 0, 1)
    if c:
        v0, v1 = d, d + len(clip)
        env_s[v0:v1] -= 6.0 * np.clip(np.minimum((np.arange(v0, v1) - v0) / (0.4 * SR), (v1 - np.arange(v0, v1)) / (0.4 * SR)), 0, 1)
    music *= db(env_s)[:, None]

    # paper sounds, on the frame, in the same room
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
        st = pan(y * db(LEVEL[cue["k"]] + cue["g"]), float(np.clip(rng.normal(0, 0.1), -0.25, 0.25)))
        e = min(N, s + len(st))
        fx[s:e] += st[: e - s]
    fx = fx + room(fx, rt60=1.6, seed=9) * 0.45

    mix = pan(voice.astype(np.float64), 0.0) + music + fx
    mix[-int(0.5 * SR):] *= (0.5 + 0.5 * np.cos(np.linspace(0, np.pi, int(0.5 * SR))))[:, None]   # the last half second dies away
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
    mp3 = os.path.join(REPO, plan.get("out", "public/one-book/collage/mix.mp3"))
    os.makedirs(os.path.dirname(mp3), exist_ok=True)
    ff(["-i", wav, "-c:a", "libmp3lame", "-b:a", "256k", "-ar", str(SR), mp3])

    chk = read_audio(mp3, ch=2)                                           # what Remotion will actually play
    i, lra, tp = measure(chk, 2)
    print(f"master I {i:.1f} LUFS  LRA {lra:.1f} LU  TP {tp:.1f} dBTP  ({len(chk) / SR:.2f} s)   -> {mp3}")


if __name__ == "__main__":
    main()
