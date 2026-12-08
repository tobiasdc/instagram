"""Render the voice-over with Kokoro (am_michael), one take per beat, then word-time it with faster-whisper.

  python3 -I scripts/voice.py projects/one-book/vo.json --models /path/to/kokoro
Writes into public/<project>/vo/: beat-XX.wav, vo.wav (all beats, with a breath between), timing.json
timing.json: {fps, beats:[{id, start, end, words:[{w, start, end}]}]} in seconds from the top.
"""
import json, sys, os, wave
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

spec_path = sys.argv[1]
models = sys.argv[sys.argv.index("--models") + 1]
spec = json.load(open(spec_path))
proj = os.path.basename(os.path.dirname(os.path.abspath(spec_path)))
out = os.path.join("public", proj, "vo"); os.makedirs(out, exist_ok=True)

RETIME = "--retime" in sys.argv  # keep the rendered takes, only redo word timing
k = None if RETIME else Kokoro(os.path.join(models, "kokoro-v1.0.int8.onnx"), os.path.join(models, "voices-v1.0.bin"))
SR = 24000
GAP = 0.22  # breath between beats; the cut lands on the next beat's first syllable
parts, beats, t = [], [], 0.0
for i, b in enumerate(spec["beats"]):
    if RETIME:
        a, _ = sf.read(os.path.join(out, f"beat-{i:02d}.wav"), dtype="float32")
    else:
        audio, sr = k.create(b["text"], voice=spec["voice"], speed=spec["speed"], lang="en-us")
        assert sr == SR
        # trim leading/trailing silence so beats butt up tight
        a = np.asarray(audio, np.float32); thr = 0.01
        nz = np.nonzero(np.abs(a) > thr)[0]
        a = a[max(0, nz[0] - int(0.02 * SR)): nz[-1] + int(0.06 * SR)]
        sf.write(os.path.join(out, f"beat-{i:02d}.wav"), a, SR)
    beats.append({"id": b["id"], "start": round(t, 3), "end": round(t + len(a) / SR, 3), "text": b["text"]})
    parts += [a, np.zeros(int(GAP * SR), np.float32)]
    t += len(a) / SR + GAP
full = np.concatenate(parts)
sf.write(os.path.join(out, "vo.wav"), full, SR)

from faster_whisper import WhisperModel
m = WhisperModel("small.en", device="cpu", compute_type="int8")
for i, b in enumerate(beats):
    a, _ = sf.read(os.path.join(out, f"beat-{i:02d}.wav"), dtype="float32")
    a16 = np.interp(np.arange(0, len(a), SR / 16000), np.arange(len(a)), a).astype(np.float32)
    # no prompt: prompting with the script makes the model loop on it
    segs, _ = m.transcribe(a16, word_timestamps=True, language="en", condition_on_previous_text=False, beam_size=5)
    b["words"] = [{"w": w.word.strip(), "start": round(b["start"] + w.start, 3), "end": round(b["start"] + w.end, 3)} for s in segs for w in s.words]
json.dump({"duration": round(t, 3), "beats": beats}, open(os.path.join(out, "timing.json"), "w"), indent=1)
wpm = sum(len(b["text"].split()) for b in beats) / (t / 60)
print(f"total {t:.1f}s, {wpm:.0f} wpm")
for b in beats: print(f'{b["id"]:10s} {b["start"]:6.2f} -> {b["end"]:6.2f}  {len(b["words"])} words')
