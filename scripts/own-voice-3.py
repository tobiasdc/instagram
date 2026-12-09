#!/usr/bin/env python3
"""
Third version of the reel (D-253): Tobias's new recording of the shorter script. The voice memo (Damasstraat_65_2.m4a, iPhone 12, 22 min,
two full run-throughs with retakes) is the voice of the reel; the phone video (IMG_7413.MOV, a second device, same performance) is the
picture whenever he is on camera. memo time = video time + OFFSET, constant over the whole recording (cross-correlation of the two
loudness envelopes, 5.515 s +-5 ms at every cut), so the memo's enhanced voice can sit under his lips.

Voice chain (what makes an iPhone 12 memo sound closer to a studio mic, measured, not listened to):
  1. high-pass 75 Hz, rnnoise at mix 0.6 (the room is already quiet; the model only has to polish it)
  2. breaths: a 10 ms level track finds stretches below -34 dBFS that are not within 50 ms of speech above -30 dBFS (an inhale or an
     exhale between two phrases, about -44 dBFS against speech at about -16) and pulls them down 18 dB with a 20 ms ramp
  3. each cut is trimmed to the first and last frame above -34 dBFS (so an inhale at an island edge never makes it in), faded 8 ms
  4. per cut: match EQ towards the median long-term spectrum of the nine reference reels (at most +-3.5 dB per 1/3-octave band,
     smoothed; no boost under 125 Hz), then levelled to -23 dBFS speech RMS (at most +-6 dB)
  5. pauses are rebuilt (sentence 0.35-0.45 s, clause 0.2-0.3 s), the whole track gets a gentle 2:1 compressor and a limiter

Usage: python3 -I scripts/own-voice-3.py <memo.m4a> <video.MOV> <workdir> <sel_tx.json> <ltas.json>
Output: public/one-book/third/voice-3.flac, cam-*.mp4 (h264, 24 fps, sdr), src/projects/one-book/third/timing-3.ts
"""
import importlib.util, json, os, re, subprocess, sys
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("ov", os.path.join(HERE, "own-voice.py"))
ov = importlib.util.module_from_spec(spec); spec.loader.exec_module(ov)
FPS, SR, REPO = ov.FPS, ov.SR, ov.REPO
LEAD, TAIL, TARGET_RMS, BANDS = ov.LEAD, ov.TAIL, ov.TARGET_RMS, ov.BANDS
OFFSET = 5.515            # memo seconds = video seconds + OFFSET
CAM_TAIL = 0.14           # a camera shot stays on for this long after its last word
V_CLIP = 222              # Virgil's own line (frames), silent in the voice track

# ---------------------------------------------------------------------------------------------------------------------
# The edit. A part = (memo start, memo end, curated text, pause before in seconds, options).
# options: "mode" both|head|tail|none (which ends are trimmed to the first/last frame above -34 dBFS), "cam" (this part is on camera:
# its video is cut from the same moment of the phone video), "snap" (move the start to the quietest 10 ms within 80 ms: a cut between
# two words with no pause), "even" (ignore the recogniser's word times for this part and spread the words over the part by length:
# for a phrase that Whisper smeared across a pause, so its word times sit up to 0.5 s off the real speech).
# Chosen from the two full run-throughs of the memo (islands 0-1020 s and 1031-1321 s): the clean read of each line with the widest
# pitch movement and the least hesitation; the second run-through is his latest and gives most of the lines.
# ---------------------------------------------------------------------------------------------------------------------
def P(a, b, text, gap=0.0, mode="both", cam=False, snap=False, even=False):
    return dict(a=a, b=b, text=text, gap=gap, mode=mode, cam=cam, snap=snap, even=even)

EDL = [
    dict(id="hook", tail=0.22, parts=[
        P(1031.44, 1034.16, "Why does this bookstore only sell one book?", 0, cam=True)]),
    dict(id="absence", parts=[
        P(1105.20, 1109.98, "No poetry section, no wall of new releases, no notebooks by the register.", 0)]),
    dict(id="morioka", parts=[
        P(108.53, 114.03, "This is Morioka Shoten. Just one small room in Tokyo selling one book a week.", 0)]),
    dict(id="room", tail=0.3, parts=[
        P(251.31, 253.93, "And every week the room rebuilds itself around that book.", 0),
        P(1128.86, 1134.99, "Ceramics for a cookbook, prints on the wall for photography, sometimes the author is sitting right there.", 0.40, "both")]),
    dict(id="think", tail=0.3, parts=[
        P(266.70, 272.82, "So think about it, if I'm going to Tokyo, I'm not going out of my way for a normal bookstore.", 0, cam=True),
        P(273.14, 274.81, "I would go to Morioka Shoten.", 0.28)]),
    dict(id="positioning", parts=[
        # one sentence with a 0.8 s hesitation and an inhale in the middle ("That is what ... real positioning does."): cut in two, 0.34 s
        # between them. Whisper put "That" 1.1 s late, so the word times come from the energy (D-259).
        P(1174.18, 1175.06, "That is what", 0, even=True),
        P(1175.84, 1177.39, "real positioning does.", 0.34, even=True),
        P(1195.90, 1198.33, "Most brands try to be for everyone.", 0.40, "head"),
        P(1200.10, 1204.92, "But by doing it, you've flattened everything into inventory.", 0.35, "both"),
        P(1205.64, 1207.99, "You become for no one.", 0.40)]),
    dict(id="chose", parts=[
        P(453.91, 457.79, "But Morioka Shoten chose one thing and became exceptional for it.", 0),
        P(458.57, 460.76, "They stopped being a store and became a destination.", 0.30)]),
    dict(id="virgil", clip=True, tail=0.3, parts=[
        P(464.98, 466.49, "This guy said this.", 0, cam=True)]),
    dict(id="marketing", parts=[
        # a 0.6 s hesitation with an inhale between "to" and "treat": cut in two, 0.12 s between them (D-259)
        P(1289.50, 1290.70, "Most founders try to", 0, "both", snap=True, even=True),
        P(1291.36, 1293.05, "treat positioning as marketing.", 0.12, "both"),
        P(1293.40, 1297.78, "They try to sound different, they have a different slogan, new text on the website.", 0.30, "both")]),
    dict(id="question", parts=[
        P(1298.73, 1299.64, "But actually,", 0, cam=True),
        P(1301.04, 1304.48, "the real question to answer is for who are you?", 0.16, cam=True)]),
    dict(id="tenk", parts=[
        P(1305.35, 1309.05, "If you are for 10,000 things, nobody is going to remember you.", 0),
        P(1310.52, 1315.08, "And nobody is going to fly across the world for 10,000 different things.", 0.34)]),
    dict(id="one", tail=1.6, cam_hold=True, parts=[
        P(1316.20, 1317.16, "You do for one.", 0.55, cam=True)]),
]

# ---------------------------------------------------------------------------------------------------------------------

def run(cmd):
    subprocess.run(cmd, check=True)

def db_frames(x, step=0.01):
    n = int(step * SR)
    r = np.sqrt((x[: len(x) // n * n].reshape(-1, n) ** 2).mean(1))
    return 20 * np.log10(r + 1e-9)

def denoise(memo_wav, out_wav, models, mix=0.6):
    af = f"highpass=f=75,arnndn=m={models}/cb.rnnn:mix={mix}"
    run(["ffmpeg", "-y", "-v", "error", "-i", memo_wav, "-af", af, "-c:a", "pcm_f32le", out_wav])

def debreath(x, thr=-34.0, loud=-30.0, guard=0.05, cut_db=-18.0, ramp=0.02):
    """Pull the breaths down: stretches of 10 ms frames below `thr` that have no frame above `loud` within `guard` seconds."""
    L = db_frames(x)
    g = int(round(guard / 0.01))
    isloud = L > loud
    near = np.convolve(isloud.astype(float), np.ones(2 * g + 1), "same") > 0
    breath = (L < thr) & ~near
    gain = np.where(breath, 10 ** (cut_db / 20), 1.0)
    k = int(round(ramp / 0.01)) | 1
    gain = np.convolve(np.pad(gain, k // 2, mode="edge"), np.ones(k) / k, "valid")
    gs = np.interp(np.arange(len(x)) / SR, (np.arange(len(gain)) + 0.5) * 0.01, gain)
    return (x * gs).astype(np.float32), breath

def gains_from_curves(mine, ref, limit=3.5):
    g = np.asarray(ref) - np.asarray(mine)
    g = np.convolve(np.pad(g, 1, mode="edge"), [0.25, 0.5, 0.25], mode="valid")
    g = np.clip(g, -limit, limit)
    g[BANDS.index(100)] = min(g[BANDS.index(100)], 1.0); g[BANDS.index(125)] = min(g[BANDS.index(125)], 2.5)
    return g

def trim(x, a, b, mode, thr=-34.0):
    def lv(t):
        n = int(0.01 * SR); s = x[int(t * SR):int(t * SR) + n]
        return 20 * np.log10(np.sqrt(np.mean(s ** 2)) + 1e-9) if len(s) else -90.0
    if mode in ("both", "head"):
        t = a
        while t < b - 0.1 and lv(t) < thr: t += 0.01
        a = max(a, t - 0.03)
    if mode in ("both", "tail"):
        t = b - 0.01
        while t > a + 0.1 and lv(t) > -200 and lv(t) < thr: t -= 0.01
        b = min(b, t + 0.06)
    return a, b

def snap(x, t, w=0.08):
    ts = np.arange(t - w, t + w, 0.01)
    lv = [20 * np.log10(np.sqrt(np.mean(x[int(s * SR):int(s * SR) + int(0.01 * SR)] ** 2)) + 1e-9) for s in ts]
    return float(ts[int(np.argmin(lv))])

def flat_words(tx):
    out = []
    for isl in tx:
        for w in isl["words"]:
            if out and re.match(r"^[,%]", w["w"]) and abs(out[-1]["e"] - w["s"]) < 0.3:
                out[-1] = dict(w=out[-1]["w"] + w["w"], s=out[-1]["s"], e=w["e"])
            else:
                out.append(dict(w=w["w"], s=w["s"], e=w["e"]))
    return out

def lra_lufs(path):
    t = subprocess.run(["ffmpeg", "-nostats", "-i", path, "-af", "ebur128", "-f", "null", "-"], capture_output=True).stderr.decode()
    t = t[t.rfind("Summary:"):]
    i = re.search(r"I:\s+(-?[\d.]+) LUFS", t); l = re.search(r"LRA:\s+([\d.]+) LU", t)
    return (float(i[1]), float(l[1])) if i and l else (None, None)

def main():
    memo, video, work, txp, ltp = sys.argv[1:6]
    os.makedirs(work, exist_ok=True); models = os.path.join(work, "models")
    raw, proc = os.path.join(work, "raw48.wav"), os.path.join(work, "proc3.wav")
    if not os.path.exists(raw):
        run(["ffmpeg", "-y", "-v", "error", "-i", memo, "-af", "pan=mono|c0=0.5*c0+0.5*c1", "-ar", str(SR), "-c:a", "pcm_s16le", raw])
    if not os.path.exists(proc): denoise(raw, proc, models)
    x0, _ = sf.read(raw, dtype="float32")
    xd, _ = sf.read(proc, dtype="float32")
    x, breath = debreath(xd)
    # ---- measurements: gaps (no speech within 50 ms) before and after
    L0, L1 = db_frames(x0), db_frames(x)
    isl = np.convolve((db_frames(xd) > -30).astype(float), np.ones(11), "same") > 0
    m = min(len(L0), len(L1), len(isl)); gap0, gap1 = L0[:m][~isl[:m]], L1[:m][~isl[:m]]
    print(f"pauses (no speech within 50 ms): raw median {np.median(gap0):.1f} dBFS, p90 {np.percentile(gap0, 90):.1f}  ->  processed median {np.median(gap1):.1f}, p90 {np.percentile(gap1, 90):.1f}")
    print(f"breath frames pulled down: {breath.sum()} of {len(breath)} (10 ms each); speech frames untouched")
    # ---- match EQ: the speech of the chosen cuts, against the median of the nine reference reels
    ref = json.load(open(ltp)); refm = np.array(ref["ref_median"][: len(BANDS)])
    sel = [(p["a"], p["b"]) for e in EDL for p in e["parts"]]
    chosen = np.concatenate([x[int(a * SR):int(b * SR)] for a, b in sel])
    mine = ov.ltas(chosen)
    gains = gains_from_curves(mine, refm)
    print("match EQ (dB per band):", " ".join(f"{f}:{g:+.1f}" for f, g in zip(BANDS, gains)))
    tx = json.load(open(txp)); words_all = flat_words(tx)

    def fade(seg):
        k = int(0.008 * SR); seg[:k] *= np.linspace(0, 1, k); seg[-k:] *= np.linspace(1, 0, k); return seg

    beats = []; cursor = 0; cams = []
    for e in EDL:
        pieces = []; words = []; t = LEAD; shots = []; edits = []
        for pi, p in enumerate(e["parts"]):
            a, b = p["a"], p["b"]
            if p["snap"]: a = snap(x, a)
            t += p["gap"]
            a, b = trim(x, a, b, p["mode"])
            seg = x[int(a * SR):int(b * SR)].copy()
            seg = ov.apply_match(seg, gains)
            seg *= 10 ** (np.clip(TARGET_RMS - ov.speech_rms_db(seg), -6, 6) / 20)
            ws = [] if p["even"] else [w for w in words_all if a - 0.3 <= w["s"] <= b + 0.1]
            for w, off in zip(p["text"].split(), ov.word_times(p["text"], a, b, ws)):
                words.append(dict(w=w, f=int(round((t + off) * FPS))))
            pieces.append((int(round(t * SR)), fade(seg)))
            if p["cam"]:
                f0 = 0 if pi == 0 else max(0, int(round(t * FPS)) - 2)
                nxt = e["parts"][pi + 1] if pi + 1 < len(e["parts"]) else None
                shots.append(dict(a=a, t=t, f0=f0, end_t=t + (b - a) + CAM_TAIL, nxt_cam=bool(nxt and nxt["cam"]), nxt_gap=nxt["gap"] if nxt else 0))
            edits.append((round(a, 2), round(b, 2)))
            t += (b - a)
        tail = e.get("tail", TAIL) + (0.2 if e.get("clip") else 0.0)
        dur_f = int(np.ceil((t + tail) * FPS))
        audio = np.zeros(int(dur_f / FPS * SR), dtype=np.float32)
        for s0, seg in pieces:
            s0 = max(0, s0); audio[s0:s0 + len(seg)] += seg[: len(audio) - s0]
        for i, w in enumerate(words):
            w["e"] = words[i + 1]["f"] if i + 1 < len(words) else min(dur_f, w["f"] + 6)
        for s in shots:
            s["f1"] = dur_f if e.get("cam_hold") else min(dur_f, int(np.ceil((s["end_t"] - CAM_TAIL + (s["nxt_gap"] if s["nxt_cam"] else CAM_TAIL)) * FPS)))
        for s in shots:
            if dur_f - s["f1"] <= 8: s["f1"] = dur_f          # a shot that ends a few frames short of its beat runs to the end (no flash of paper)
        beats.append(dict(id=e["id"], from_=cursor, dur=dur_f, words=words, audio=audio, clip=e.get("clip", False), shots=shots, edits=edits))
        cursor += dur_f
        if e.get("clip"): cursor += V_CLIP

    total = cursor
    out = np.zeros(int(total / FPS * SR) + SR, dtype=np.float32)
    for b in beats:
        s0 = int(b["from_"] / FPS * SR); out[s0:s0 + len(b["audio"])] += b["audio"]
    out = out[: int(total / FPS * SR)]
    # gentle compressor and a limiter over the whole track
    tmp, tmp2 = os.path.join(work, "voice3-pre.wav"), os.path.join(work, "voice3-post.wav")
    sf.write(tmp, out, SR, subtype="FLOAT")
    run(["ffmpeg", "-y", "-v", "error", "-i", tmp, "-af",
         "acompressor=threshold=0.07:ratio=2:attack=10:release=180:makeup=1.5:knee=3,alimiter=limit=0.9:attack=2:release=40", "-c:a", "pcm_f32le", tmp2])
    out, _ = sf.read(tmp2, dtype="float32")
    peak = np.abs(out).max()
    I, LRA = lra_lufs(tmp2)
    print(f"total {total} frames = {total / FPS:.1f} s, peak {20 * np.log10(peak):.1f} dBFS, voice track I {I} LUFS, LRA {LRA} LU")
    sp = ov.ltas(np.concatenate([out[int(b["from_"] / FPS * SR) + int(LEAD * SR): int((b["from_"] + b["dur"]) / FPS * SR)] for b in beats if not b["clip"]]))
    print("spectrum vs reference median (dB, final - ref):", " ".join(f"{f}:{s - r:+.1f}" for f, s, r in zip(BANDS, sp, refm)))
    odir = os.path.join(REPO, "public/one-book/third"); os.makedirs(odir, exist_ok=True)
    sf.write(os.path.join(odir, "voice-3.flac"), out, SR, subtype="PCM_16")

    # camera shots: cut from the same moment of the phone video, SDR (the phone records HLG)
    vf = "zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,fps=%d,scale=1080:1920" % FPS
    for b in beats:
        b["cam"] = []
        for k, s in enumerate(b["shots"]):
            vstart = s["a"] + (s["f0"] / FPS - s["t"]) - OFFSET        # the video moment that belongs on frame f0 (two frames before the word)
            name = f"cam-{b['id']}-{k}.mp4"
            run(["ffmpeg", "-y", "-v", "error", "-ss", f"{vstart:.3f}", "-i", video, "-t", f"{(s['f1'] - s['f0']) / FPS:.3f}", "-an", "-vf", vf,
                 "-c:v", "libx264", "-crf", "20", "-preset", "medium", "-pix_fmt", "yuv420p", "-movflags", "+faststart", os.path.join(odir, name)])
            b["cam"].append(dict(f=s["f0"], dur=s["f1"] - s["f0"], file=f"one-book/third/{name}"))
    ts = os.path.join(REPO, "src/projects/one-book/third/timing-3.ts"); os.makedirs(os.path.dirname(ts), exist_ok=True)
    with open(ts, "w") as f:
        f.write("// Generated by scripts/own-voice-3.py from Tobias's recording Damasstraat_65_2 + IMG_7413 (D-253). Do not edit by hand.\n")
        f.write("export type TWord = { w: string; f: number; e: number };\n")
        f.write("export type TCam = { f: number; dur: number; file: string };\n")
        f.write("export type TBeat = { id: string; from: number; dur: number; words: TWord[]; cam: TCam[]; clip: boolean };\n")
        f.write("export const T3_BEATS: TBeat[] = " + json.dumps([dict(id=b["id"], **{"from": b["from_"]}, dur=b["dur"], words=b["words"], cam=b["cam"], clip=b["clip"]) for b in beats]) + ";\n")
        f.write(f"export const T3_TOTAL = {total};\n")
    for b in beats:
        print(f"{b['id']:11s} from {b['from_']:5d} dur {b['dur']:4d} ({b['dur'] / FPS:5.1f}s) words {len(b['words']):2d} cam {[(c['f'], c['dur']) for c in b['cam']]} cuts {b['edits']}")

if __name__ == "__main__":
    main()
