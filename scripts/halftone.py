"""Turn a photo into a printed halftone: round dots at 45deg on a transparent background.

Reference look: public/inspiration/01 (parliament), 09 (capitol lamp), 06 (Calabi portrait).
Usage: python3 scripts/halftone.py in.jpg out.png [--cell 9] [--ink 1D1B1A] [--contrast 1.35] [--width 1400]
The PNG keeps only ink (dots); put it on a paper piece so the paper colour shows between the dots.
"""
import argparse, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps, ImageEnhance

p = argparse.ArgumentParser()
p.add_argument("src"); p.add_argument("dst")
p.add_argument("--cell", type=float, default=9.0, help="dot pitch in output px (refs: ~4px at 1200w => 8 to 11px at 1080w on a big photo)")
p.add_argument("--angle", type=float, default=45.0)
p.add_argument("--ink", default="1D1B1A")
p.add_argument("--contrast", type=float, default=1.35)
p.add_argument("--width", type=int, default=1400, help="output width; render at >= 1.3x on-screen size")
p.add_argument("--grain", type=float, default=0.18, help="stochastic noise mixed in, like the capitol lamp ref")
p.add_argument("--paper", default=None, help="hex; fill the subject silhouette with paper so it is an opaque cut-out")
p.add_argument("--silhouette", choices=["none", "column", "all", "alpha"], default="none",
               help="column: subject fills downward from its top edge (buildings); all: whole rectangle")
p.add_argument("--gamma", type=float, default=1.0, help="<1 opens up shadows before screening (dark skin, night shots); >1 deepens")
p.add_argument("--drop-saturated", action="store_true", help="treat saturated colour as paper (strip graphics off a reference)")
p.add_argument("--min-run", type=int, default=14, help="column silhouette starts at the first run of this many subject px")
p.add_argument("--mode", choices=["dots", "lines"], default="dots",
               help="lines: wavy line screen, lines swell with darkness and bend with the image (ref 14 head)")
p.add_argument("--wave", type=float, default=0.6, help="lines mode: sine amplitude in cells")
p.add_argument("--relief", type=float, default=2.2, help="lines mode: how far tone bends the lines, in cells")
a = p.parse_args()

src_img = Image.open(a.src)
src_alpha = src_img.getchannel("A") if src_img.mode == "RGBA" else None
src_rgb = Image.new("RGB", src_img.size, (255, 255, 255)); src_rgb.paste(src_img.convert("RGB"), mask=src_alpha)
im = src_rgb.convert("L")
h = round(im.height * a.width / im.width)
im = im.resize((a.width, h), Image.LANCZOS)
rgb = np.asarray(src_rgb.resize((a.width, h), Image.LANCZOS), dtype=np.float32) / 255.0
sat = rgb.max(2) - rgb.min(2)
if a.drop_saturated:
    # coloured graphics in the source (bars, labels) are not part of the photo: print them as bare paper
    L = np.asarray(im, np.float32)
    L[sat > 0.14] = 255
    im = Image.fromarray(L.astype(np.uint8))
im = ImageEnhance.Contrast(ImageOps.autocontrast(im, cutoff=1)).enhance(a.contrast)
if a.gamma != 1.0:
    im = im.point(lambda v: round(255 * (v / 255) ** a.gamma))
g = np.asarray(im.filter(ImageFilter.GaussianBlur(a.cell * 0.25)), dtype=np.float32) / 255.0

S = 3  # supersample for clean dots
W, H = a.width * S, h * S
canvas = Image.new("L", (W, H), 0)
d = ImageDraw.Draw(canvas)
cell = a.cell * S
th = math.radians(a.angle)
c, s = math.cos(th), math.sin(th)
diag = int(math.hypot(W, H) / cell) + 2
rng = np.random.default_rng(7)
for i in (range(-diag, diag) if a.mode == "dots" else []):
    for j in range(-diag, diag):
        u, v = (i + 0.5) * cell, (j + 0.5) * cell
        x, y = W / 2 + u * c - v * s, H / 2 + u * s + v * c
        if not (0 <= x < W and 0 <= y < H):
            continue
        dark = 1.0 - g[int(y / S), int(x / S)]
        dark = min(1.0, max(0.0, dark + (rng.random() - 0.5) * a.grain * 0.5))
        r = math.sqrt(dark) * cell * 0.62
        if r > 0.35 * S:
            d.ellipse([x - r, y - r, x + r, y + r], fill=255)
if a.mode == "lines":
    # line screen: distance to the nearest (bent) line, ink where it is closer than half the local weight
    gy, gx = np.mgrid[0:H, 0:W].astype(np.float32)
    gs = np.asarray(Image.fromarray((g * 255).astype(np.uint8)).resize((W, H), Image.BILINEAR), np.float32) / 255.0
    v = (gy + a.wave * cell * np.sin(gx / (cell * 9.0)) + a.relief * cell * gs) / cell
    dist = np.abs((v % 1.0) - 0.5) * cell  # 0 at the line centre ... cell/2 between lines
    half = np.clip(1.0 - gs, 0, 1) ** 0.9 * cell * 0.5
    canvas = Image.fromarray(((cell * 0.5 - dist) < half).astype(np.uint8) * 255)
alpha = canvas.resize((a.width, h), Image.LANCZOS)
# ink grain: dots are not perfectly solid
noise = (np.random.default_rng(3).random((h, a.width)) * 60).astype(np.uint8)
alpha = Image.fromarray(np.clip(np.asarray(alpha, np.int16) - noise * (np.asarray(alpha) > 0), 0, 255).astype(np.uint8))
ink = tuple(int(a.ink[k:k + 2], 16) for k in (0, 2, 4))
if a.paper and a.silhouette != "none":
    if a.silhouette == "all":
        mask = np.ones((h, a.width), bool)
    elif a.silhouette == "alpha":  # a cut-out from scripts/cutout.py: keep its shape and its white rim
        mask = np.asarray(src_alpha.resize((a.width, h), Image.LANCZOS)) > 127
    else:
        lum = rgb.mean(2)
        subject = (sat < 0.12) & (lum < 0.82)  # unsaturated and not paper-white: the photo subject
        subject = np.asarray(Image.fromarray((subject * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(9))) > 127
        mask = np.zeros_like(subject)
        for x in range(a.width):
            col = subject[:, x].astype(np.int32)
            run = np.convolve(col, np.ones(a.min_run, np.int32), "valid")
            ys = np.nonzero(run >= a.min_run)[0]
            if len(ys):
                mask[ys[0]:, x] = True
    m = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5))
    pc = tuple(int(a.paper[k:k + 2], 16) for k in (0, 2, 4))
    out = Image.new("RGBA", (a.width, h), pc + (0,))
    out.putalpha(m)
    dots = Image.new("RGBA", (a.width, h), ink + (0,))
    dots.putalpha(alpha)
    out = Image.alpha_composite(out, dots)
    out.putalpha(Image.fromarray(np.minimum(np.asarray(m), 255).astype(np.uint8)))
else:
    out = Image.new("RGBA", (a.width, h), ink + (0,))
    out.putalpha(alpha)
out.save(a.dst)
print("wrote", a.dst, out.size)
