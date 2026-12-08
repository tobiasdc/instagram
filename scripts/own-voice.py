#!/usr/bin/env python3
"""
Tobias's own voice-over for the Collage cut (D-237).

Input:  one long phone recording of many takes (Instagram Edits prompter), ~10 min, 1080x1920.
        The recording is NOT in the repo (700 MB). Pass its path, plus the work folder that holds the intermediate files.
Output: public/one-book/own/voice-own.flac   the finished voice-over on the reel's timeline (48 kHz mono, dry, levelled)
        public/one-book/own/cam-*.mp4         the on-camera shots, cut from the same takes (24 fps, no sound)
        src/projects/one-book/own/timing-own.ts   beats, words (frames) and the camera shots, for Remotion

What it does
  1. enhance   the whole recording: high-pass 70 Hz, RNN noise suppression (rnnoise "cb" model, 80 %), less box (-2.5 dB at
               280 Hz, -1.5 dB at 520 Hz), presence (+2.5 dB at 3.2 kHz, +1 dB at 5.4 kHz), air shelf (+2 dB at 8.5 kHz),
               gentle compression 2.5:1, limiter. (The phone already gates the room between phrases, so the noise floor is low.)
  2. islands   speech islands found by energy (> -52 dBFS, gaps under 0.14 s closed). Word timestamps from a long transcript
               drift by up to half a second in this recording, so every cut is made on an island, never on a word time.
  3. edit      the EDL below: which island goes where. Pauses are rebuilt (tightened, never removed: he talks a little slower with
               small breaks, that stays), every island is levelled to the same speech level, 8 ms fades.
  4. place     every beat starts on a frame; Virgil's own clip gets its 222 frames of silence; the file is the whole reel.

Usage: python3 -I scripts/own-voice.py <recording.mp4> <workdir>
Needs: ffmpeg (arnndn), numpy, soundfile, faster-whisper (small.en) for per-island word times, the rnnoise models in <workdir>/models.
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
# The edit. [raw start, raw end, curated text, pause before in seconds]. Raw times are speech islands of the recording.
# Pauses: sentence 0.45-0.55, clause 0.3-0.4, inside a phrase 0.15-0.25 (the recording has 0.6 to 1.3 s there: hesitations).
# cam=True beats keep the take as it was spoken (raw continuous run) so the picture stays in sync.
# ---------------------------------------------------------------------------------------------------------------------
EDL = [
    dict(id="cold-open", cam=True, run=(20.16, 22.57), parts=[(20.16, 22.57, "This bookstore in Tokyo only sells one book.")]),
    dict(id="flex", parts=[
        (51.01, 53.46, "Not one book at a time, but one a week.", 0),
        (40.68, 41.48, "And somehow,", 0.5),
        (42.34, 44.74, "it's on half the Design World's Tokyo itinerary.", 0.35)]),
    dict(id="problem", parts=[
        (182.13, 183.18, "To see why that's strange,", 0),
        (184.18, 185.61, "let's look at how bookstores are doing.", 0.4),
        (186.90, 188.67, "Japan had around 21,000", 0.6),
        (188.83, 190.51, "bookstores at the start of the century.", 0.16),
        (191.27, 192.08, "And now that's", 0.45),
        (192.94, 193.46, "half.", 0.5)]),
    dict(id="usual-fix", parts=[
        (196.08, 197.12, "And the ones that survive", 0),
        (203.99, 207.04, "they add more shelves, they add more books, they add more", 0.3),
        (207.86, 209.97, "products next to the register", 0.2),
        (211.16, 212.08, "at the checkout.", 0.3)]),
    dict(id="jam", parts=[
        (266.73, 269.16, "It's strange, because there's a famous experiment", 0),
        (269.31, 271.69, "that basically concluded that", 0.14),
        (271.99, 272.97, "the more options", 0.18),
        (273.98, 275.05, "you give people,", 0.3),
        (276.16, 278.00, "the less likely they are willing to buy.", 0.35),
        (326.25, 327.15, "Researchers put", 0.7),
        (327.40, 328.81, "a jam table in a", 0.25),
        (329.09, 329.85, "supermarket,", 0.28),
        (330.56, 331.79, "with 24 flavors,", 0.4),
        (332.63, 333.06, "people", 0.3),
        (333.42, 334.92, "bought 3% of the time,", 0.15),
        (335.93, 339.39, "and with six flavors, people bought 30% of the time.", 0.5)]),
    dict(id="morioka", parts=[
        (356.13, 358.41, "So Yoshiyuki Morioka went the other way.", 0),
        (369.47, 372.24, "In 2015, he opened a shop in Ginza,", 0.45),
        (399.81, 402.94, "in a small building from 1929.", 0.4),
        (454.94, 457.17, "His idea was one single room, one book,", 0.45)]),
    dict(id="room", parts=[
        (457.46, 459.66, "and the room around it changes based on the book.", 0),
        (460.51, 467.56, "So sometimes when there are cooking books, there is ceramic, when there are photojournalism, there's like photos on the wall,", 0.5),
        (468.48, 469.72, "and the author is there.", 0.4)]),
    dict(id="virgil", cam=True, run=(474.29, 476.66), parts=[(474.29, 476.66, "Virgil Abloh once said it like this.")], clip=True),
    dict(id="point", parts=[
        (515.22, 517.31, "So most stores are trying to sell you the candle.", 0),
        (517.93, 520.75, "And Morioka Shoten tries to sell you the room around it.", 0.5),
        (522.01, 523.59, "That's why you make plans to go there.", 0.5)]),
    dict(id="turn", cam=True, tail=0.8, run=(524.72, 531.57), parts=[
        (524.72, 527.53, "So here's the thing, you can't build a room around"),
        (527.79, 528.80, "10,000 books,"),
        (529.44, 530.34, "but you can do it"),
        (530.76, 531.57, "around one.")]),
    dict(id="landing", tail=1.7, parts=[
        (562.92, 567.31, "You don't become a destination by doing everything. You become a destination by choosing.", 0)]),
]

# ---------------------------------------------------------------------------------------------------------------------

def run(cmd):
    subprocess.run(cmd, check=True)

def enhance(raw_wav, out_wav, models):
    af = ("highpass=f=70,arnndn=m=%s/cb.rnnn:mix=0.8,equalizer=f=280:t=q:w=1.0:g=-2.5,equalizer=f=520:t=q:w=1.2:g=-1.5,"
          "equalizer=f=3200:t=q:w=0.9:g=2.5,equalizer=f=5400:t=q:w=1.4:g=1.0,highshelf=f=8500:g=2.0,"
          "acompressor=threshold=-30dB:ratio=2.5:attack=6:release=140:makeup=4:knee=4,alimiter=limit=0.9:attack=2:release=40") % models
    run(["ffmpeg", "-y", "-v", "error", "-i", raw_wav, "-af", af, "-c:a", "pcm_f32le", out_wav])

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


def main():
    rec, work = sys.argv[1], sys.argv[2]
    os.makedirs(work, exist_ok=True)
    raw_wav, proc_wav = os.path.join(work, "raw48.wav"), os.path.join(work, "proc.wav")
    if not os.path.exists(raw_wav):
        run(["ffmpeg", "-y", "-v", "error", "-i", rec, "-vn", "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", raw_wav])
    if not os.path.exists(proc_wav):
        enhance(raw_wav, proc_wav, os.path.join(work, "models"))
    x, _ = sf.read(proc_wav); x = x.astype(np.float32)
    isl = islands(x)
    txp = os.path.join(work, "islands_tx.json")
    tx_all = json.load(open(txp)) if os.path.exists(txp) else []

    def neighbours(a, b):
        prev = max([bb for aa, bb in isl if bb <= a + 0.001], default=a - 1.0)
        nxt = min([aa for aa, bb in isl if aa >= b - 0.001], default=b + 1.0)
        return a - prev, nxt - b

    beats = []; chunks = []; cursor = 0
    for e in EDL:
        cam = e.get("cam", False)
        if cam:
            ra, rb = e["run"]
            a0 = ra - CAM_LEAD
            speech_end = rb - a0
            tail = e.get("tail", TAIL) + (0.2 if e.get("clip") else 0.0)
            dur_f = int(np.ceil((speech_end + tail) * FPS))
            seg = x[int(a0 * SR):int(a0 * SR) + int(dur_f / FPS * SR)].copy()
            # one gain for the whole run
            g = np.clip(TARGET_RMS - speech_rms_db(x[int(ra * SR):int(rb * SR)]), -6, 6)
            seg *= 10 ** (g / 20)
            k = int(0.008 * SR); seg[:k] *= np.linspace(0, 1, k); seg[-k:] *= np.linspace(1, 0, k)
            words = []
            for (a, b, text, *_) in e["parts"]:
                tx = next((t["words"] for t in tx_all if abs(t["a"] - a) < 0.05), None)
                for w, off in zip(text.split(), word_times(text, a, b, tx)):
                    words.append(dict(w=w, f=int(round((a - a0 + off) * FPS))))
            audio = seg
            camclip = dict(src=a0, dur=dur_f)
        else:
            lead, tail = LEAD, e.get("tail", TAIL)
            t = lead; pieces = []; words = []
            for (a, b, text, gap) in e["parts"]:
                t += gap
                pre, post = neighbours(a, b)
                pre, post = min(0.06, pre * 0.5), min(0.10, post * 0.5)
                seg = x[int((a - pre) * SR):int((b + post) * SR)].copy()
                g = np.clip(TARGET_RMS - speech_rms_db(x[int(a * SR):int(b * SR)]), -6, 6)
                seg *= 10 ** (g / 20)
                k = int(0.008 * SR); seg[:k] *= np.linspace(0, 1, k); seg[-k:] *= np.linspace(1, 0, k)
                tx = next((q["words"] for q in tx_all if abs(q["a"] - a) < 0.05), None)
                for w, off in zip(text.split(), word_times(text, a, b, tx)):
                    words.append(dict(w=w, f=int(round((t + off) * FPS))))
                pieces.append((int(round((t - pre) * SR)), seg))
                t += (b - a)
            dur_f = int(np.ceil((t + tail) * FPS))
            audio = np.zeros(int(dur_f / FPS * SR), dtype=np.float32)
            for s0, seg in pieces:
                s0 = max(0, s0); audio[s0:s0 + len(seg)] += seg[: len(audio) - s0]
            camclip = None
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

    # camera shots, cut from the same takes
    for b in beats:
        if b["cam"]:
            name = f"cam-{b['id']}.mp4"
            run(["ffmpeg", "-y", "-v", "error", "-ss", f"{b['cam']['src']:.3f}", "-i", rec, "-t", f"{b['cam']['dur'] / FPS:.3f}", "-an",
                 "-vf", f"fps={FPS},scale=1080:1920", "-c:v", "libx264", "-crf", "20", "-preset", "medium", "-pix_fmt", "yuv420p",
                 "-movflags", "+faststart", os.path.join(odir, name)])
            b["cam"]["file"] = f"one-book/own/{name}"
    # timing for Remotion
    ts = os.path.join(REPO, "src/projects/one-book/own/timing-own.ts"); os.makedirs(os.path.dirname(ts), exist_ok=True)
    rows = [dict(id=b["id"], from_=b["from_"], dur=b["dur"], words=b["words"], cam=b["cam"], clip=b["clip"]) for b in beats]
    with open(ts, "w") as f:
        f.write("// Generated by scripts/own-voice.py from Tobias's own recording (D-237). Do not edit by hand.\n")
        f.write("export type OwnWord = { w: string; f: number; e: number };\n")
        f.write("export type OwnBeat = { id: string; from: number; dur: number; words: OwnWord[]; cam: { src: number; dur: number; file: string } | null; clip: boolean };\n")
        f.write("export const OWN_BEATS: OwnBeat[] = " + json.dumps([dict(id=r["id"], **{"from": r["from_"]}, dur=r["dur"], words=r["words"], cam=r["cam"], clip=r["clip"]) for r in rows]) + ";\n")
        f.write(f"export const OWN_TOTAL = {total};\n")
    for b in beats:
        print(f"{b['id']:10s} from {b['from_']:5d} dur {b['dur']:4d} ({b['dur'] / FPS:5.1f}s) words {len(b['words']):2d} cam {bool(b['cam'])}")

if __name__ == "__main__":
    main()
