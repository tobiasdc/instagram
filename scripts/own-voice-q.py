#!/usr/bin/env python3
"""
Second version of the reel, "The Question" (D-248): Tobias's voice memo Damasstraat_65_10.m4a, cut to the five-part structure
Hook / Setup / Proof / Mechanic / Landing. Same pipeline as scripts/own-voice.py (it is imported for the building blocks), but there is
no phone video and no on-camera shot: the memo is the whole voice-over.

Input:  1. the voice memo (Voice Memos .m4a, ~5.8 min, one long read with retakes and restarts)
        2. a work folder with the rnnoise models in <workdir>/models (cb.rnnn) and, once the first run is done, the cached files
        3. (optional) the enhanced first memo (voice-proc.wav of own-voice.py): the second memo is a closer, bassier recording, and its
           spectrum is moved towards the first one (at most 5 dB per band) so both versions sound like the same room
Output: public/one-book/question/voice-q.flac     the finished voice-over on the reel's timeline (48 kHz mono, dry, levelled)
        src/projects/one-book/question/timing-q.ts beats and words (frames) for Remotion

The edit (EDL below) was picked from the 118 speech islands of the memo: the cleanest complete take of every line, judged by how
confidently the recogniser reads the island, its level, and the pitch. Two lines are joined from two takes inside a phrase (the cut sits
in the closed /d/ of "thousand"); "Third, the real surprise," is the front of one take, joined to the rest of the sentence from another.
The line "Not the feeling of walking out empty-handed." is not used: Tobias said "I think we need to delete that line".

Usage: python3 -I scripts/own-voice-q.py <voice.m4a> <workdir> [<voice-proc.wav of the first memo>]
"""
import importlib.util, json, os, re, sys
import numpy as np, soundfile as sf

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("ov", os.path.join(HERE, "own-voice.py"))
ov = importlib.util.module_from_spec(spec); spec.loader.exec_module(ov)
FPS, SR, REPO = ov.FPS, ov.SR, ov.REPO
LEAD, TAIL, TARGET_RMS = ov.LEAD, ov.TAIL, ov.TARGET_RMS

# ---------------------------------------------------------------------------------------------------------------------
# The edit. parts = (memo start, memo end, curated text, pause before in seconds[, trim]).
# trim: "both" (default: breath and noise at both ends are trimmed), "head" (only the head: the tail is a joint), "tail", "none".
# Pauses: sentence 0.35-0.42, clause 0.2-0.3, inside a phrase 0.12-0.2 (the memo has 0.4 to 2 s of hesitation there).
# ---------------------------------------------------------------------------------------------------------------------
EDL = [
    dict(id="hook", tail=0.22, parts=[
        (12.23, 15.21, "Why does this bookstore in Tokyo only sell one book a week?", 0)]),
    dict(id="setup", parts=[
        (23.13, 24.95, "Half of Japan's bookstores have vanished.", 0),
        (26.26, 26.75, "Yet", 0.40),
        (26.96, 28.93, "designers fly across the world for this", 0.12),
        (29.36, 30.72, "single room in Ginza.", 0.22),
        (44.24, 45.73, "So, I went digging.", 0.42)]),
    dict(id="markets", parts=[
        (54.15, 55.16, "First, the markets.", 0),
        (61.21, 62.49, "Japan had 21,000", 0.38, "head"),                      # take 14: the number he said right
        (75.47, 76.99, "bookstores at the start of the century.", 0.03, "tail"),   # take 19: from the closed /d/ of "thousand"
        (117.81, 121.00, "Today half are gone and the survivors mostly do the same thing.", 0.40)]),
    dict(id="usual-fix", parts=[
        (121.65, 122.37, "More shelves.", 0),
        (122.55, 124.52, "More titles and more stuff at checkout.", 0.20)]),
    dict(id="choice", parts=[
        (132.20, 132.95, "Second.", 0),
        (133.75, 134.77, "Choice has a ceiling.", 0.30)]),
    dict(id="study", parts=[
        (142.23, 143.27, "In a supermarket study", 0),
        (143.48, 144.53, "from the year 2000,", 0.12),
        (144.99, 147.50, "24 jams got 3% of shoppers to buy.", 0.25),
        (148.62, 149.88, "Six jams got 30%.", 0.32)]),
    dict(id="debate", parts=[
        (157.98, 159.91, "Psychologists still debate the numbers.", 0)]),
    dict(id="surprise", parts=[
        (178.10, 179.48, "Third, the real surprise,", 0, "head"),               # front of take 55, before the stumble on the name
        (211.14, 212.97, "Yoshiyuki Morioka doesn't just", 0.30),
        (213.22, 215.08, "put one title on a table in his", 0.14),
        (215.31, 216.30, "1929", 0.12),
        (216.50, 217.26, "Ginza room.", 0.12)]),
    dict(id="room", parts=[
        (218.78, 220.95, "Every week, the space rebuilds around it.", 0),
        (221.29, 222.44, "Ceramics for a cookbook,", 0.35, "head"),
        (222.94, 224.09, "prints for a photobook,", 0.18),
        (225.52, 227.51, "and sometimes the author is just sitting there talking.", 0.22)]),
    dict(id="answer", parts=[
        (234.58, 235.59, "So here's the answer.", 0),
        (256.47, 258.98, "He isn't stocking a store, he's designing a room.", 0.38)]),
    dict(id="object", parts=[
        (275.26, 277.53, "Virgil Abloh once showed why that matters.", 0),
        (293.31, 296.69, "The exact same object feels completely different depending on where you put it.", 0.42)]),
    dict(id="turn", tail=0.5, parts=[
        (297.62, 299.85, "You can't design a room around 10,000 books.", 0),
        (300.35, 301.91, "You can only do it for one.", 0.38)]),
    dict(id="landing", tail=1.7, parts=[
        (332.76, 335.04, "Most of us try to stand out by adding another shelf.", 0),
        (336.63, 338.22, "Sometimes the quieter move works.", 0.38),
        (339.32, 342.54, "Clear the table, pick one thing and build a room around it.", 0.42)]),
]

# ---------------------------------------------------------------------------------------------------------------------

def level_db(x, t):
    n = int(0.01 * SR); s = x[int(t * SR):int(t * SR) + n]
    return 20 * np.log10(np.sqrt(np.mean(s ** 2)) + 1e-9)

def trim(x, a, b, mode, thr=-34.0):
    """Cut breath and room noise off an island: the first and last 10 ms frames above `thr`, with a little lead and decay."""
    if mode in ("both", "head"):
        t = a
        while t < b - 0.1 and level_db(x, t) < thr: t += 0.01
        a = max(a, t - 0.03)
    if mode in ("both", "tail"):
        t = b - 0.01
        while t > a + 0.1 and level_db(x, t) < thr: t -= 0.01
        b = min(b, t + 0.06)
    return a, b

def flat_words(tx):
    """All recognised words of all islands, in time order; a number's ',000' and a '%' belong to the word before them."""
    out = []
    for isl in tx:
        for w in isl["words"]:
            if out and re.match(r"^[,%]", w["w"]) and abs(out[-1]["e"] - w["s"]) < 0.3:
                out[-1] = dict(w=out[-1]["w"] + w["w"], s=out[-1]["s"], e=w["e"])
            else:
                out.append(dict(w=w["w"], s=w["s"], e=w["e"]))
    return out

def main():
    memo, work = sys.argv[1], sys.argv[2]
    ref = sys.argv[3] if len(sys.argv) > 3 else None
    os.makedirs(work, exist_ok=True); models = os.path.join(work, "models")
    mid, proc = os.path.join(work, "mid48.wav"), os.path.join(work, "proc.wav")
    if not os.path.exists(proc): ov.enhance_voice(memo, mid, proc, models)
    x, _ = sf.read(proc); x = x.astype(np.float32)
    isl = ov.islands(x, thr=-48.0)
    txp = os.path.join(work, "islands_tx.json")
    tx = json.load(open(txp)) if os.path.exists(txp) else ov.transcribe_islands(proc, isl, txp)
    words_all = flat_words(tx)
    gains = None
    if ref and os.path.exists(ref):
        r, _ = sf.read(ref); r = r.astype(np.float32)
        gains = ov.match_gains(x, r, limit=5.0)
        print("match EQ memo 2 -> memo 1 (dB):", " ".join(f"{f}:{g:+.1f}" for f, g in zip(ov.BANDS, gains)))

    def fade(seg):
        k = int(0.008 * SR); seg[:k] *= np.linspace(0, 1, k); seg[-k:] *= np.linspace(1, 0, k); return seg

    beats = []; cursor = 0
    for e in EDL:
        pieces = []; words = []; t = LEAD
        for p in e["parts"]:
            a, b, text, gap = p[:4]; mode = p[4] if len(p) > 4 else "both"
            t += gap
            a, b = trim(x, a, b, mode)
            seg = x[int(a * SR):int(b * SR)].copy()
            if gains is not None: seg = ov.apply_match(seg, gains)
            seg *= 10 ** (np.clip(TARGET_RMS - ov.speech_rms_db(seg), -6, 6) / 20)
            ws = [w for w in words_all if a - 0.3 <= w["s"] <= b + 0.1]
            for w, off in zip(text.split(), ov.word_times(text, a, b, ws)):
                words.append(dict(w=w, f=int(round((t + off) * FPS))))
            pieces.append((int(round(t * SR)), fade(seg)))
            t += (b - a)
        dur_f = int(np.ceil((t + e.get("tail", TAIL)) * FPS))
        audio = np.zeros(int(dur_f / FPS * SR), dtype=np.float32)
        for s0, seg in pieces:
            audio[s0:s0 + len(seg)] += seg[: len(audio) - s0]
        for i, w in enumerate(words):
            w["e"] = words[i + 1]["f"] if i + 1 < len(words) else min(dur_f, w["f"] + 6)
        beats.append(dict(id=e["id"], from_=cursor, dur=dur_f, words=words, audio=audio))
        cursor += dur_f

    total = cursor
    out = np.zeros(int(total / FPS * SR) + SR, dtype=np.float32)
    for b in beats:
        s0 = int(b["from_"] / FPS * SR); out[s0:s0 + len(b["audio"])] += b["audio"]
    out = out[: int(total / FPS * SR)]
    print(f"total {total} frames = {total / FPS:.1f} s, peak {20 * np.log10(np.abs(out).max()):.1f} dBFS")
    odir = os.path.join(REPO, "public/one-book/question"); os.makedirs(odir, exist_ok=True)
    sf.write(os.path.join(odir, "voice-q.flac"), out, SR, subtype="PCM_16")
    ts = os.path.join(REPO, "src/projects/one-book/question/timing-q.ts"); os.makedirs(os.path.dirname(ts), exist_ok=True)
    with open(ts, "w") as f:
        f.write("// Generated by scripts/own-voice-q.py from Tobias's voice memo Damasstraat_65_10 (D-248). Do not edit by hand.\n")
        f.write("export type QWord = { w: string; f: number; e: number };\n")
        f.write("export type QBeat = { id: string; from: number; dur: number; words: QWord[] };\n")
        f.write("export const Q_BEATS: QBeat[] = " + json.dumps([dict(id=b["id"], **{"from": b["from_"]}, dur=b["dur"], words=b["words"]) for b in beats]) + ";\n")
        f.write(f"export const Q_TOTAL = {total};\n")
    for b in beats:
        print(f"{b['id']:10s} from {b['from_']:5d} dur {b['dur']:4d} ({b['dur'] / FPS:5.1f}s) words {len(b['words']):2d}")

if __name__ == "__main__":
    main()
