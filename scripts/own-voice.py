#!/usr/bin/env python3
"""
Tobias's own voice-over for the Collage cut (D-237, D-242).

Input:  1. the voice memo (Voice Memos .m4a, ~4 min, one long read with retakes). It is the voice of the reel.
        2. the phone video (Instagram Edits prompter, ~10 min, 1080x1920). Only the three on-camera shots come from it, with
           their own synced voice, tone-matched to the voice memo.
        Neither is in the repo. Pass both paths, plus the work folder that holds the intermediate files.
Output: public/one-book/own/voice-own.flac   the finished voice-over on the reel's timeline (48 kHz mono, dry, levelled)
        public/one-book/own/cam-*.mp4         the on-camera shots, cut from the video takes (24 fps, no sound)
        src/projects/one-book/own/timing-own.ts   beats, words (frames) and the camera shots, for Remotion

What it does
  1. enhance   voice memo (stereo to mono mid): high-pass 75 Hz, RNN noise suppression (rnnoise "cb" model, 75 %), -3 dB at 200 Hz
               and -2 dB at 450 Hz (proximity / box), -2 dB at 4.2 kHz (phone-mic presence peak), compressor 2.2:1, limiter.
               Video voice (cam shots only): the older chain (the camera mic is thin), then a smoothed match EQ to the memo's
               long-term spectrum (max 4 dB) so the switch between the two is not a different person.
  2. islands   speech islands found by energy (gaps under 0.14 s closed). Cuts are made on islands, never on word times; each island is
               transcribed alone (faster-whisper medium.en) so the word times used for the subtitles and scene cues are its own.
  3. edit      the EDL below: which island goes where. Pauses are rebuilt (sentence 0.35-0.45 s, clause 0.2-0.3 s, inside a phrase
               0.12-0.2 s; the memo has 0.4 to 2 s of hesitation there), every island is levelled to the same speech level,
               8 ms fades.
  4. place     every beat starts on a frame; Virgil's own clip gets its 222 frames of silence; the file is the whole reel.

Usage: python3 -I scripts/own-voice.py <video.mp4> <voice.m4a> <workdir>
Needs: ffmpeg (arnndn), numpy, soundfile, faster-whisper (medium.en) for per-island word times, the rnnoise models in <workdir>/models.
"""
import json, os, re, subprocess, sys
import numpy as np, soundfile as sf

FPS = 24
SR = 48000
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V_CLIP = 222                                   # Virgil's own line, in frames (collage/timeline.ts)
LEAD, TAIL = 0.10, 0.28                        # seconds of room before the first and after the last word of a beat
CAM_LEAD = 0.08
TARGET_RMS = -23.0                             # dBFS, speech frames, every island is moved here (max +-6 dB)

# ---------------------------------------------------------------------------------------------------------------------
# The edit. parts = [voice-memo start, end, curated text, pause before in seconds] (islands of the memo).
# cam = the video take that is on screen at the start of the beat, with its own synced voice (video times): (start, end, text).
# Pauses: sentence 0.35-0.45, clause 0.2-0.3, inside a phrase 0.12-0.2 (the memo has 0.4 to 2 s there: hesitations, restarts).
# ---------------------------------------------------------------------------------------------------------------------
EDL = [
    dict(id="cold-open", cam=(20.16, 22.57, "This bookstore in Tokyo only sells one book."), parts=[]),
    dict(id="flex", parts=[
        (8.68, 9.79, "Not one book at a time.", 0),
        (10.16, 10.64, "One book,", 0.22),
        (10.94, 11.91, "for a whole week.", 0.14),
        (17.75, 21.10, "And somehow, it's on half the Design World's Tokyo itinerary.", 0.42)]),
    dict(id="problem", parts=[
        (28.55, 31.28, "To see why that's strange, let's look at how bookstores are doing.", 0),
        (34.76, 37.79, "Japan had around 21,000 of them at the start of the century.", 0.4),
        (38.91, 39.58, "And today,", 0.4),
        (39.83, 40.66, "about half of that.", 0.14)]),
    dict(id="usual-fix", parts=[
        (44.37, 46.47, "And the ones that survive mostly do the same thing.", 0),
        (47.62, 49.97, "More titles, more shelves, more stuff at the checkout.", 0.4)]),
    dict(id="jam", parts=[
        (56.84, 59.93, "Which is odd, because a famous experiment suggests more choice", 0),
        (60.10, 61.27, "can make us buy less.", 0.16),
        (72.48, 73.63, "In the year 2000,", 0.45),
        (73.88, 76.07, "researchers put out the jam table in the supermarket.", 0.2),
        (77.20, 78.51, "With 24 flavors,", 0.4),
        (78.68, 80.47, "3% of shoppers bought a jar.", 0.17),
        (81.27, 82.96, "With six flavors, 30% did.", 0.4)]),
    dict(id="asterisk", parts=[
        (96.00, 98.16, "Well, that study has been hard to replicate.", 0),
        (113.05, 115.99, "But anyone who has walked out of a bookstore empty-handed", 0.45),
        (116.47, 117.29, "knows the feeling.", 0.2)]),
    dict(id="morioka", parts=[
        (120.66, 122.66, "Yoshiyuki Morioka went the other way.", 0),
        (126.77, 129.43, "In 2015, he opened a shop in Ginza,", 0.4),
        (138.09, 141.06, "in one small room of a building from 1929.", 0.2),
        (142.06, 143.62, "And his idea was simple.", 0.4),
        (144.29, 145.10, "A single room.", 0.3),
        (145.25, 145.95, "A single book.", 0.22)]),
    dict(id="room", parts=[
        (148.11, 149.27, "Every week, a new book.", 0),
        (149.92, 150.62, "And every week,", 0.4),
        (151.00, 151.43, "the room", 0.14),
        (151.63, 152.90, "rebuilds itself around it.", 0.12),
        (154.19, 155.09, "A cookbook brings", 0.4),
        (155.37, 156.16, "ceramics.", 0.16),
        (156.31, 158.07, "A photo book brings prints on the wall.", 0.35),
        (168.54, 171.78, "And sometimes the author is just sitting there, talking to whoever walks in.", 0.35)]),
    dict(id="virgil", cam=(474.29, 476.66, "Virgil Abloh once said it like this."), parts=[], clip=True),
    dict(id="point", parts=[
        (193.94, 196.17, "Most stores try to sell you the candle.", 0),
        (199.42, 200.65, "But Morioka is different.", 0.35),
        (213.49, 214.79, "They designed a room around it.", 0.35)]),
    dict(id="turn", cam=(524.72, 528.80, "So here's the thing, you can't build a room around 10,000 books,"), tail=0.5, parts=[
        (228.78, 230.15, "You can only do it around one.", 0.3)]),
    dict(id="landing", tail=1.7, parts=[
        (249.39, 251.87, "You don't become a destination by doing everything.", 0),
        (253.31, 254.99, "You become one by choosing.", 0.45)]),
]

# ---------------------------------------------------------------------------------------------------------------------

def run(cmd):
    subprocess.run(cmd, check=True)

def enhance_video(raw_wav, out_wav, models):
    """The camera mic is thin and gated by the phone: lift the presence a little, tame the box."""
    af = ("highpass=f=70,arnndn=m=%s/cb.rnnn:mix=0.8,equalizer=f=280:t=q:w=1.0:g=-2.5,equalizer=f=520:t=q:w=1.2:g=-1.5,"
          "equalizer=f=3200:t=q:w=0.9:g=2.5,equalizer=f=5400:t=q:w=1.4:g=1.0,highshelf=f=8500:g=2.0,"
          "acompressor=threshold=-30dB:ratio=2.5:attack=6:release=140:makeup=4:knee=4,alimiter=limit=0.9:attack=2:release=40") % models
    run(["ffmpeg", "-y", "-v", "error", "-i", raw_wav, "-af", af, "-c:a", "pcm_f32le", out_wav])

def enhance_voice(memo, mid_wav, out_wav, models):
    """The voice memo is close-miked and not gated: full body (a proximity bump at 160 to 600 Hz is trimmed), a bright presence
    peak at 4 kHz (trimmed), a quiet room that rnnoise only has to polish."""
    run(["ffmpeg", "-y", "-v", "error", "-i", memo, "-af", "pan=mono|c0=0.5*c0+0.5*c1", "-ar", str(SR), "-c:a", "pcm_f32le", mid_wav])
    af = ("highpass=f=75,arnndn=m=%s/cb.rnnn:mix=0.75,equalizer=f=200:t=o:w=1.5:g=-3,equalizer=f=450:t=o:w=1.5:g=-2,"
          "equalizer=f=4200:t=o:w=1.2:g=-2,acompressor=threshold=-28dB:ratio=2.2:attack=8:release=160:makeup=3:knee=4,"
          "alimiter=limit=0.9:attack=2:release=40") % models
    run(["ffmpeg", "-y", "-v", "error", "-i", mid_wav, "-af", af, "-c:a", "pcm_f32le", out_wav])

BANDS = [100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300, 8000]

def ltas(x):
    """Long-term spectrum of the speech frames in 1/3-octave bands, in dB relative to the 1 kHz band."""
    n = int(0.02 * SR); m = len(x) // n
    r = np.sqrt((x[: m * n].reshape(m, n) ** 2).mean(1)); d = 20 * np.log10(r + 1e-9)
    xs = np.concatenate([x[i * n:(i + 1) * n] for i in np.where(d > np.percentile(d, 92) - 24)[0]])
    L = 8192; k = len(xs) // L
    F = (np.abs(np.fft.rfft(xs[: k * L].reshape(k, L) * np.hanning(L), axis=1)) ** 2).mean(0); fq = np.fft.rfftfreq(L, 1 / SR)
    out = np.array([10 * np.log10(F[(fq >= c / 2 ** (1 / 6)) & (fq < c * 2 ** (1 / 6))].sum() + 1e-20) for c in BANDS])
    return out - out[BANDS.index(1000)]

def match_gains(src, dst, limit=4.0):
    """dB per band that moves the spectrum of `src` towards `dst`: smoothed over neighbours, at most +-limit (no boost under 125 Hz)."""
    g = ltas(dst) - ltas(src)
    g = np.convolve(np.pad(g, 1, mode="edge"), [0.25, 0.5, 0.25], mode="valid")
    g = np.clip(g, -limit, limit)
    g[BANDS.index(100)] = min(g[BANDS.index(100)], 1.0); g[BANDS.index(125)] = min(g[BANDS.index(125)], 2.5)   # no rumble boost
    return g

def apply_match(seg, gains):
    """Zero-phase match EQ on a short segment (FFT filter, log-frequency interpolation of the band gains)."""
    N = 1 << int(np.ceil(np.log2(len(seg) + 8192)))
    F = np.fft.rfft(seg, N); fq = np.fft.rfftfreq(N, 1 / SR)
    g = np.interp(np.log2(np.maximum(fq, 1.0)), np.log2(BANDS), gains)
    return np.fft.irfft(F * 10 ** (g / 20), N)[: len(seg)].astype(np.float32)

def transcribe_islands(wav, isl, out_json, model="medium.en"):
    """Each island alone, so its word times are its own (a long transcript drifts)."""
    from faster_whisper import WhisperModel
    mdl = WhisperModel(model, device="cpu", compute_type="int8")
    y, _ = sf.read(wav); y = y.astype(np.float32)
    # 48 kHz -> 16 kHz (the recording is band-limited far below 8 kHz for speech recognition purposes)
    y16 = y[: len(y) // 3 * 3].reshape(-1, 3).mean(1)
    prompt = "Morioka Shoten, Yoshiyuki Morioka, Ginza, Tokyo, Virgil Abloh, bookstores, jam table, supermarket."
    out = []
    for k, (a, b) in enumerate(isl):
        lo = max(0.0, a - 0.2)
        segs, _ = mdl.transcribe(y16[int(lo * 16000):int((b + 0.2) * 16000)], language="en", word_timestamps=True, vad_filter=False,
                                 condition_on_previous_text=False, initial_prompt=prompt, beam_size=3)
        words = [dict(w=w.word.strip(), s=round(lo + w.start, 2), e=round(lo + w.end, 2)) for sg in segs for w in sg.words]
        out.append(dict(id=k, a=round(a, 2), b=round(b, 2), text=" ".join(w["w"] for w in words), words=words))
        print(k, f"[{a:.2f}-{b:.2f}]", out[-1]["text"], flush=True)
    json.dump(out, open(out_json, "w"), indent=1)
    return out

def islands(x, thr=-52.0, merge=0.14, minlen=0.08):
    step = 0.01; n = int(step * SR)
    r = np.array([20 * np.log10(np.sqrt(np.mean(x[i:i + n] ** 2)) + 1e-9) for i in range(0, len(x) - n, n)])
    act = r > thr; out = []; i = 0
    while i < len(act):
        if act[i]:
            j = i
            while j < len(act) and act[j]: j += 1
            out.append([i * step, j * step]); i = j
        else: i += 1
    m = []
    for a, b in out:
        if m and a - m[-1][1] < merge: m[-1][1] = b
        else: m.append([a, b])
    return [(a, b) for a, b in m if b - a >= minlen]

def speech_rms_db(seg):
    n = int(0.02 * SR)
    r = np.array([np.sqrt(np.mean(seg[i:i + n] ** 2)) for i in range(0, max(1, len(seg) - n), n)])
    r = r[20 * np.log10(r + 1e-9) > -45]
    return 20 * np.log10(np.sqrt(np.mean(r ** 2)) + 1e-9) if len(r) else -60.0

def word_times(text, a, b, tx):
    """Start time (seconds from the island start) of each curated word. The island's own recognised words are lined up with the
    curated ones (difflib); words that line up take the recognised time, the rest are spread between their neighbours by length."""
    import difflib
    words = text.split(); n = len(words)
    norm = lambda t: re.sub(r"[^a-z0-9%]", "", t.lower().replace(",000", "000"))
    ws = [w for w in tx if a - 0.3 <= w["s"] <= b + 0.1] if tx else []
    t = [None] * n
    if ws:
        sm = difflib.SequenceMatcher(None, [norm(w) for w in words], [norm(w["w"]) for w in ws], autojunk=False)
        for i, j, size in sm.get_matching_blocks():
            for k in range(size): t[i + k] = max(0.0, min(b - a, ws[j + k]["s"] - a))
    wt = np.array([len(re.sub(r"[^A-Za-z0-9]", "", w)) + 1.5 for w in words], dtype=float)
    # anchors: known times plus the island ends; fill gaps proportionally to word length
    known = [(-1, 0.0)] + [(i, v) for i, v in enumerate(t) if v is not None] + [(n, b - a)]
    out = [0.0] * n
    for (i0, t0), (i1, t1) in zip(known[:-1], known[1:]):
        lo = i0 + 1 if i0 >= 0 else 0
        idx = list(range(lo, i1)) if i1 < n else list(range(lo, n))
        if i0 >= 0: out[i0] = t0
        if not idx: continue
        # the first free word starts at t0 (island start) when there is no left anchor, else after the left anchor's word
        base = t0 + (0.0 if i0 < 0 else 0.18 * wt[i0] / 4.0)
        span = max(0.05, t1 - base - (0.0 if i1 >= n else 0.02))
        c = np.concatenate([[0], np.cumsum(wt[idx])]) / wt[idx].sum()
        for k, ii in enumerate(idx): out[ii] = float(base + c[k] * span)
    for i in range(1, n): out[i] = max(out[i], out[i - 1] + 0.04)
    return out


def words_between(tx_all, ra, rb):
    return [w for t in tx_all for w in t["words"] if ra - 0.05 <= (w["s"] + w["e"]) / 2 <= rb + 0.05]

def main():
    video, memo, work = sys.argv[1], sys.argv[2], sys.argv[3]
    os.makedirs(work, exist_ok=True); models = os.path.join(work, "models")
    vraw, vproc = os.path.join(work, "raw48.wav"), os.path.join(work, "proc.wav")
    mmid, mproc = os.path.join(work, "voice-mid48.wav"), os.path.join(work, "voice-proc.wav")
    if not os.path.exists(vraw):
        run(["ffmpeg", "-y", "-v", "error", "-i", video, "-vn", "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", vraw])
    if not os.path.exists(vproc): enhance_video(vraw, vproc, models)
    if not os.path.exists(mproc): enhance_voice(memo, mmid, mproc, models)
    xv, _ = sf.read(vproc); xv = xv.astype(np.float32)      # video voice (cam shots)
    xm, _ = sf.read(mproc); xm = xm.astype(np.float32)      # voice memo (the voice of the reel)
    isl = islands(xm, thr=-48.0)
    txp = os.path.join(work, "voice-islands_tx.json")
    tx_m = json.load(open(txp)) if os.path.exists(txp) else transcribe_islands(mproc, isl, txp)
    txv = os.path.join(work, "islands_tx.json")
    tx_v = json.load(open(txv)) if os.path.exists(txv) else []
    # the camera voice is moved towards the memo's tone (only the speech of the takes that are on camera)
    cam_runs = [(e["cam"][0], e["cam"][1]) for e in EDL if e.get("cam")]
    cam_audio = np.concatenate([xv[int(a * SR):int(b * SR)] for a, b in cam_runs])
    gains = match_gains(cam_audio, xm)
    print("match EQ camera voice -> memo (dB):", " ".join(f"{f}:{g:+.1f}" for f, g in zip(BANDS, gains)))

    def neighbours(a, b):
        prev = max([bb for aa, bb in isl if bb <= a + 0.001], default=a - 1.0)
        nxt = min([aa for aa, bb in isl if aa >= b - 0.001], default=b + 1.0)
        return a - prev, nxt - b

    def fade(seg):
        k = int(0.008 * SR); seg[:k] *= np.linspace(0, 1, k); seg[-k:] *= np.linspace(1, 0, k); return seg

    beats = []; cursor = 0
    for e in EDL:
        pieces = []; words = []; camclip = None; cam_end = None
        if e.get("cam"):
            ra, rb, ctext = e["cam"]
            a0 = ra - CAM_LEAD
            seg = xv[int(a0 * SR):int(rb * SR)].copy()
            seg = apply_match(seg, gains)
            seg *= 10 ** (np.clip(TARGET_RMS - speech_rms_db(seg), -6, 6) / 20)
            pieces.append((0, fade(seg)))
            tx = words_between(tx_v, ra, rb)
            for w, off in zip(ctext.split(), word_times(ctext, ra, rb, tx)):
                words.append(dict(w=w, f=int(round((ra - a0 + off) * FPS))))
            t = rb - a0; cam_end = t
            camclip = dict(src=a0, dur=0)
        else:
            t = LEAD
        for (a, b, text, gap) in e["parts"]:
            t += gap
            pre, post = neighbours(a, b)
            pre, post = min(0.06, pre * 0.5), min(0.10, post * 0.5)
            seg = xm[int((a - pre) * SR):int((b + post) * SR)].copy()
            seg *= 10 ** (np.clip(TARGET_RMS - speech_rms_db(xm[int(a * SR):int(b * SR)]), -6, 6) / 20)
            tx = [w for q in tx_m if abs(q["a"] - a) < 0.05 for w in q["words"]]
            for w, off in zip(text.split(), word_times(text, a, b, tx)):
                words.append(dict(w=w, f=int(round((t + off) * FPS))))
            pieces.append((int(round((t - pre) * SR)), fade(seg)))
            t += (b - a)
        tail = e.get("tail", TAIL) + (0.2 if e.get("clip") else 0.0)
        dur_f = int(np.ceil((t + tail) * FPS))
        audio = np.zeros(int(dur_f / FPS * SR), dtype=np.float32)
        for s0, seg in pieces:
            s0 = max(0, s0); audio[s0:s0 + len(seg)] += seg[: len(audio) - s0]
        if camclip:
            camclip["dur"] = dur_f if not e["parts"] else min(dur_f, int(np.ceil((cam_end + 0.12) * FPS)))
        for i, w in enumerate(words):
            w["e"] = words[i + 1]["f"] if i + 1 < len(words) else min(dur_f, w["f"] + 6)
        beats.append(dict(id=e["id"], from_=cursor, dur=dur_f, words=words, cam=camclip, audio=audio, clip=e.get("clip", False)))
        cursor += dur_f
        if e.get("clip"): cursor += V_CLIP

    total = cursor
    out = np.zeros(int(total / FPS * SR) + SR, dtype=np.float32)
    for b in beats:
        s0 = int(b["from_"] / FPS * SR); out[s0:s0 + len(b["audio"])] += b["audio"]
    out = out[: int(total / FPS * SR)]
    peak = np.abs(out).max()
    print(f"total {total} frames = {total / FPS:.1f} s, peak {20 * np.log10(peak):.1f} dBFS")
    odir = os.path.join(REPO, "public/one-book/own"); os.makedirs(odir, exist_ok=True)
    sf.write(os.path.join(odir, "voice-own.flac"), out, SR, subtype="PCM_16")

    # camera shots, cut from the same takes as their voice
    for b in beats:
        if b["cam"]:
            name = f"cam-{b['id']}.mp4"
            run(["ffmpeg", "-y", "-v", "error", "-ss", f"{b['cam']['src']:.3f}", "-i", video, "-t", f"{b['cam']['dur'] / FPS:.3f}", "-an",
                 "-vf", f"fps={FPS},scale=1080:1920", "-c:v", "libx264", "-crf", "20", "-preset", "medium", "-pix_fmt", "yuv420p",
                 "-movflags", "+faststart", os.path.join(odir, name)])
            b["cam"]["file"] = f"one-book/own/{name}"
    # timing for Remotion
    ts = os.path.join(REPO, "src/projects/one-book/own/timing-own.ts"); os.makedirs(os.path.dirname(ts), exist_ok=True)
    with open(ts, "w") as f:
        f.write("// Generated by scripts/own-voice.py from Tobias's own recordings (D-237, D-242). Do not edit by hand.\n")
        f.write("export type OwnWord = { w: string; f: number; e: number };\n")
        f.write("export type OwnBeat = { id: string; from: number; dur: number; words: OwnWord[]; cam: { src: number; dur: number; file: string } | null; clip: boolean };\n")
        f.write("export const OWN_BEATS: OwnBeat[] = " + json.dumps([dict(id=b["id"], **{"from": b["from_"]}, dur=b["dur"], words=b["words"], cam=b["cam"], clip=b["clip"]) for b in beats]) + ";\n")
        f.write(f"export const OWN_TOTAL = {total};\n")
    for b in beats:
        print(f"{b['id']:10s} from {b['from_']:5d} dur {b['dur']:4d} ({b['dur'] / FPS:5.1f}s) words {len(b['words']):2d} cam {b['cam'] and b['cam']['dur']}")

if __name__ == "__main__":
    main()
