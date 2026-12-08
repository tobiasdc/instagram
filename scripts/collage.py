#!/usr/bin/env python3 -I
"""Textures for the Collage cut (one-book): marbled ink and a flat print ground.

    python3 -I scripts/collage.py public/one-book/collage

marble-<name>.png   two-colour marbled ink (warped bands, pitted edges), like a risograph marbling. "-lite" = veins in a darker shade, not black.
ground.png          neutral grey, fine grain + a few paper fibres, for overlay/soft-light blending.
                    No lighting gradient on purpose: the collage is flat.
"""
import sys
import numpy as np
from PIL import Image, ImageDraw

N = 1024


def lowpass(a, sigma):
    """Gaussian low-pass through the FFT (periodic, so the result tiles)."""
    fy = np.fft.fftfreq(a.shape[0])[:, None]
    fx = np.fft.fftfreq(a.shape[1])[None, :]
    k = np.exp(-2 * (np.pi * sigma) ** 2 * (fx ** 2 + fy ** 2))
    out = np.fft.ifft2(np.fft.fft2(a) * k).real
    out -= out.mean()
    return out / (out.std() + 1e-9)


def hexrgb(h):
    h = h.lstrip("#")
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], dtype=np.float32)


def marble(seed, c1, c2, freq=9, coverage=0.28, vertical=False, warp=0.07):
    """Warped bands. `coverage` = share of the sheet taken by c2 (the dark ink)."""
    rng = np.random.default_rng(seed)
    y = (np.arange(N)[:, None] / N) * np.ones((1, N))
    w1 = lowpass(rng.standard_normal((N, N)), 120)
    w2 = lowpass(rng.standard_normal((N, N)), 26)
    phase = (y + warp * w1 + 0.012 * w2) * freq
    s = np.sin(2 * np.pi * phase)
    # vein thickness wanders across the sheet
    thick = lowpass(rng.standard_normal((N, N)), 110)
    pit = lowpass(rng.standard_normal((N, N)), 1.1) * 0.42
    field = s + pit + 0.55 * thick
    thr = np.quantile(field, 1 - coverage)
    ink = field > thr
    if vertical:
        ink = ink.T
    img = np.where(ink[..., None], hexrgb(c2), hexrgb(c1)).astype(np.uint8)
    return Image.fromarray(img, "RGB")


def ground(w=1080, h=1920, seed=11):
    rng = np.random.default_rng(seed)
    fine = rng.standard_normal((h, w)) * 14
    soft = lowpass(rng.standard_normal((h, w)), 2.2) * 6
    mott = lowpass(rng.standard_normal((h, w)), 90) * 3.5
    base = 128 + fine + soft + mott
    im = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8), "L")
    d = ImageDraw.Draw(im)
    for _ in range(1700):  # fibres: short thin strokes, lighter or darker
        x, y = rng.uniform(0, w), rng.uniform(0, h)
        a, ln = rng.uniform(0, np.pi), rng.uniform(5, 22)
        v = 128 + rng.choice([-1, 1]) * rng.uniform(10, 34)
        d.line([(x, y), (x + np.cos(a) * ln, y + np.sin(a) * ln)], fill=int(v), width=1)
    return im


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "public/one-book/collage"
    import os
    os.makedirs(out, exist_ok=True)
    # the colourways of reference 2 (orange and mustard on black) plus a red and a cream for the other palettes
    marble(3, "#FF5A2B", "#0F0B08", freq=7, coverage=0.30).save(f"{out}/marble-orange.png")
    marble(7, "#E8A014", "#0F0B08", freq=5, coverage=0.44, warp=0.13).save(f"{out}/marble-mustard.png")
    marble(5, "#D93A4B", "#2A0A0E", freq=9, coverage=0.32).save(f"{out}/marble-red.png")
    marble(9, "#F4E4D2", "#2A0A0E", freq=11, coverage=0.30, vertical=True).save(f"{out}/marble-cream.png")
    # "lite" ink for the data bars: the veins are a darker shade of the bar, not black, so the chart reads as one colour per bar (D-229)
    marble(3, "#FF5A2B", "#C23A14", freq=7, coverage=0.26).save(f"{out}/marble-orange-lite.png")
    marble(7, "#E8A014", "#B97A0A", freq=5, coverage=0.34, warp=0.13).save(f"{out}/marble-mustard-lite.png")
    ground().save(f"{out}/ground.png")
    print("done")
