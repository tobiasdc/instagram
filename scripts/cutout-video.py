# Cut a person out of a video with Robust Video Matting (onnx, CPU): writes RGBA PNGs and the alpha alone.
# Usage: python3 scripts/cutout-video.py <frames dir with f_001.png...> <rvm.onnx> <out dir> <first> <last> [downsample 0.3]
# Model: rvm_mobilenetv3_fp32.onnx from github.com/PeterL1n/RobustVideoMatting (GPL-3.0 code, weights as released).
import sys, os, numpy as np
from PIL import Image
import onnxruntime as ort

frames, model, out, a, b = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5])
ds = float(sys.argv[6]) if len(sys.argv) > 6 else 0.3
os.makedirs(out, exist_ok=True)
sess = ort.InferenceSession(model, providers=["CPUExecutionProvider"])
z = np.zeros((1, 1, 1, 1), np.float32)
state = [z, z, z, z]
dsr = np.array([ds], np.float32)

def run(img):
    x = (np.asarray(img.convert("RGB"), np.float32) / 255.0).transpose(2, 0, 1)[None]
    fgr, pha, *st = sess.run(None, {"src": x, "r1i": state[0], "r2i": state[1], "r3i": state[2], "r4i": state[3], "downsample_ratio": dsr})
    return fgr[0].transpose(1, 2, 0), pha[0, 0], st

first = Image.open(f"{frames}/f_{a:03d}.png")
for _ in range(6):                        # warm the recurrent state on the first frame, so it does not start blind
    _, _, state = run(first)
for i in range(a, b + 1):
    img = Image.open(f"{frames}/f_{i:03d}.png").convert("RGB")
    fgr, pha, state = run(img)
    orig = np.asarray(img, np.float32) / 255.0
    pha = np.clip(pha, 0, 1)
    pha = np.where(pha < 0.015, 0, np.where(pha > 0.985, 1, pha))
    w = np.clip((pha - 0.85) / 0.14, 0, 1)[..., None]              # solid inside: the real pixels; the soft edge: RVM's foreground estimate (no wall colour in it)
    rgb = w * orig + (1 - w) * np.clip(fgr, 0, 1)
    rgba = np.dstack([rgb, pha])
    Image.fromarray((rgba * 255 + 0.5).astype(np.uint8), "RGBA").save(f"{out}/c_{i:03d}.png")
    Image.fromarray((pha * 255 + 0.5).astype(np.uint8)).save(f"{out}/a_{i:03d}.png")
    print("frame", i)
