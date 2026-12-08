"""Offline paper textures (images look like matter; SVG noise looks like maths).

  python3 -I scripts/textures.py relief  out.png   # grey relief map, 128 = flat. Use with mix-blend overlay/soft-light
  python3 -I scripts/textures.py dust    out.png   # RGBA: dark specks and stray hairs. Use with multiply
  python3 -I scripts/textures.py ink in.jpg out.png [--width 1800]  # newspaper scan -> ink-only RGBA for ghost layers

Relief follows the refs (Vox 2024 political explainers): cold-press paper with a horizontal fibre grain,
lit from the upper left, so the grain catches light like a real scan.
"""
import sys, math
import numpy as np
from PIL import Image, ImageFilter

rng = np.random.default_rng(11)

def blur(a, sx, sy):
    im = Image.fromarray(a.astype(np.float32), mode="F")
    # anisotropic blur: separable box approximations of a gaussian, x then y
    if sx > 0:
        im = im.transform(im.size, Image.AFFINE, (1, 0, 0, 0, 1, 0)).filter(ImageFilter.BoxBlur(0))
        arr = np.asarray(im, np.float32)
        k = int(sx * 2) | 1
        ker = np.ones(k, np.float32) / k
        for _ in range(3):
            arr = np.apply_along_axis(lambda r: np.convolve(r, ker, "same"), 1, arr)
    else:
        arr = np.asarray(im, np.float32)
    if sy > 0:
        k = int(sy * 2) | 1
        ker = np.ones(k, np.float32) / k
        for _ in range(3):
            arr = np.apply_along_axis(lambda c: np.convolve(c, ker, "same"), 0, arr)
    return arr

def relief(out, w=1440, h=2560):
    fibre = blur(rng.standard_normal((h, w)), 7, 0.8)          # horizontal fibres
    tooth = blur(rng.standard_normal((h, w)), 1.2, 1.2)        # paper tooth
    cloud = np.asarray(Image.fromarray(rng.standard_normal((h // 16, w // 16)).astype(np.float32), mode="F").resize((w, h), Image.BICUBIC))
    hgt = fibre / fibre.std() * 1.0 + tooth / tooth.std() * 0.55 + cloud / cloud.std() * 0.35
    gy, gx = np.gradient(hgt)
    lx, ly = -0.7, -0.7                                        # light from upper left
    shade = -(gx * lx + gy * ly)
    shade = shade / (shade.std() * 4.0)
    g = np.clip(128 + shade * 128 + cloud / cloud.std() * 3, 0, 255).astype(np.uint8)
    Image.fromarray(g, "L").save(out)
    print("wrote", out, g.shape)

def dust(out, w=1440, h=2560):
    a = np.zeros((h, w), np.uint8)
    im = Image.fromarray(a)
    from PIL import ImageDraw
    d = ImageDraw.Draw(im)
    for _ in range(900):                                       # specks
        x, y = rng.uniform(0, w), rng.uniform(0, h)
        r = rng.choice([0.6, 0.9, 1.3, 2.0], p=[0.5, 0.3, 0.15, 0.05])
        d.ellipse([x - r, y - r, x + r, y + r], fill=int(rng.uniform(90, 220)))
    for _ in range(40):                                        # hairs and fibres
        x, y = rng.uniform(0, w), rng.uniform(0, h)
        ang, L = rng.uniform(0, math.pi * 2), rng.uniform(25, 120)
        pts = []
        for t in np.linspace(0, 1, 24):
            ang += rng.normal(0, 0.12)
            x += math.cos(ang) * L / 24; y += math.sin(ang) * L / 24
            pts.append((x, y))
        d.line(pts, fill=int(rng.uniform(60, 140)), width=1)
    alpha = im.filter(ImageFilter.GaussianBlur(0.5))
    rgba = Image.new("RGBA", (w, h), (40, 36, 32, 0)); rgba.putalpha(alpha)
    rgba.save(out); print("wrote", out)

def ink(src, out, width=1800):
    im = Image.open(src).convert("L")
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    a = np.asarray(im, np.float32)
    paper = np.percentile(a, 75)                               # the page tone
    inkd = np.clip((paper - a) / max(paper - np.percentile(a, 2), 1), 0, 1) ** 0.9
    rgba = Image.new("RGBA", im.size, (26, 24, 22, 0)); rgba.putalpha(Image.fromarray((inkd * 255).astype(np.uint8)))
    rgba.save(out); print("wrote", out, im.size)

if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "relief": relief(sys.argv[2])
    elif cmd == "dust": dust(sys.argv[2])
    elif cmd == "ink":
        width = int(sys.argv[sys.argv.index("--width") + 1]) if "--width" in sys.argv else 1800
        ink(sys.argv[2], sys.argv[3], width)
