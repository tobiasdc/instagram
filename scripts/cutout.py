"""Cut a subject off a plain light background (flood fill from the borders), keep a white sticker rim.

  python3 -I scripts/cutout.py in.jpg out.png [--tol 0.10] [--rim 6]
out.png: RGBA. The rim is opaque paper-white around the subject, like a scissor cut left it.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from collections import deque

src, dst = sys.argv[1], sys.argv[2]
tol = float(sys.argv[sys.argv.index("--tol") + 1]) if "--tol" in sys.argv else 0.10
rim = int(sys.argv[sys.argv.index("--rim") + 1]) if "--rim" in sys.argv else 6
im = Image.open(src).convert("RGB")
a = np.asarray(im, np.float32) / 255
h, w, _ = a.shape
bgc = np.median(np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]), axis=0)
near = np.abs(a - bgc).max(2) < tol
bg = np.zeros((h, w), bool)
q = deque([(y, x) for x in range(w) for y in (0, h - 1)] + [(y, x) for y in range(h) for x in (0, w - 1)])
while q:
    y, x = q.popleft()
    if 0 <= y < h and 0 <= x < w and near[y, x] and not bg[y, x]:
        bg[y, x] = True
        q.extend(((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)))
subj = Image.fromarray((~bg * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5))
grown = subj.filter(ImageFilter.MaxFilter(rim * 2 + 1)).filter(ImageFilter.GaussianBlur(0.8))
out = Image.new("RGBA", (w, h), (255, 255, 255, 0))
out.putalpha(grown)
sub_rgb = Image.composite(im, Image.new("RGB", (w, h), (255, 255, 255)), subj)
out = Image.composite(Image.merge("RGBA", (*sub_rgb.split(), grown)), out, grown)
out.save(dst); print("wrote", dst, out.size)
