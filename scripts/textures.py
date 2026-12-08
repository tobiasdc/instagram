"""Offline paper textures (images look like matter; SVG noise looks like maths).

  python3 -I scripts/textures.py relief  out.png   # grey relief map, 128 = flat. Use with mix-blend overlay/soft-light
  python3 -I scripts/textures.py dust    out.png   # RGBA: dark specks and stray hairs. Use with multiply
  python3 -I scripts/textures.py papers  outdir    # paper-{card,kraft,laid,sugar}.png: grey value maps for coloured paper grounds
  python3 -I scripts/textures.py studio  outdir    # paper-{linen,felt,walnut}.png: studio surfaces (cloth, felt, wood)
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

def papers(outdir, w=1080, h=1920):
    """Four paper surfaces as grey value maps (128 = the paper's own colour), for mix-blend overlay on a flat colour.
    card: smooth cold-press card, fine tooth and a few fibres. kraft: brown-paper pulp with long fibres and specks.
    laid: laid lines and chain lines like Ingres paper. sugar: coarse construction paper with light and dark flecks.
    cotton: mould-made rag paper, soft formation and felt print (the high-end sheet)."""
    from PIL import ImageDraw
    def tooth(sigma, amp):
        a = rng.standard_normal((h, w)).astype(np.float32)
        im = Image.fromarray(((a * 40) + 128).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(sigma))
        t = np.asarray(im, np.float32) - 128
        return t / (t.std() + 1e-6) * amp
    def fibres(n, lmin, lmax, amp, spread=math.pi, base=0.0, width=1, dark=0.6):
        im = Image.new("L", (w, h), 128); d = ImageDraw.Draw(im)
        for _ in range(n):
            x, y = rng.uniform(0, w), rng.uniform(0, h)
            a = base + rng.uniform(-spread / 2, spread / 2); L = rng.uniform(lmin, lmax)
            pts = [(x, y)]
            for k in range(6):
                a += rng.normal(0, 0.25); x += math.cos(a) * L / 6; y += math.sin(a) * L / 6; pts.append((x, y))
            v = 128 + (-amp if rng.random() < dark else amp) * rng.uniform(0.5, 1)
            d.line(pts, fill=int(v), width=width)
        return np.asarray(im.filter(ImageFilter.GaussianBlur(0.7)), np.float32) - 128
    def clumps(cell, amp):
        c = rng.standard_normal((h // cell + 2, w // cell + 2)).astype(np.float32)
        im = Image.fromarray(((c * 40) + 128).clip(0, 255).astype(np.uint8)).resize((w, h), Image.BICUBIC).filter(ImageFilter.GaussianBlur(cell / 3))
        t = np.asarray(im, np.float32) - 128
        return t / (t.std() + 1e-6) * amp
    def specks(n, amp, rmax=2.0):
        im = Image.new("L", (w, h), 128); d = ImageDraw.Draw(im)
        for _ in range(n):
            x, y, r = rng.uniform(0, w), rng.uniform(0, h), rng.uniform(0.6, rmax)
            v = 128 + (-amp if rng.random() < 0.75 else amp) * rng.uniform(0.5, 1)
            d.ellipse((x - r, y - r, x + r, y + r), fill=int(v))
        return np.asarray(im, np.float32) - 128
    def save(name, v):
        Image.fromarray((v + 128).clip(0, 255).astype(np.uint8)).save(f"{outdir}/paper-{name}.png", optimize=True)
    save("card", tooth(0.7, 5) + fibres(2600, 8, 30, 14) + clumps(90, 1.5))
    save("kraft", tooth(0.8, 6) + fibres(9000, 14, 60, 16, spread=0.9, width=1, dark=0.7) + clumps(26, 4) + specks(1400, 34))
    yy = np.arange(h, dtype=np.float32)[:, None] + np.zeros((1, w), np.float32)
    xx = np.zeros((h, 1), np.float32) + np.arange(w, dtype=np.float32)[None, :]
    laid = np.sin((yy + 1.2 * np.sin(xx / 37)) * (2 * math.pi / 4.2)) * 3.2
    chain = np.exp(-((((xx + 3 * np.sin(yy / 90)) % 118) - 59) ** 2) / 6) * 7
    save("laid", tooth(0.7, 4) + laid + chain + fibres(1500, 10, 36, 10))
    save("sugar", tooth(1.4, 9) + fibres(5000, 10, 34, 18, width=2) + clumps(40, 3) + specks(2400, 40, 1.6))
    # cotton: mould-made rag paper. Soft cloudy formation, the felt's woven print, a few long fine fibres. No specks.
    felt = np.sin((xx + yy) * (2 * math.pi / 9.0)) * np.sin((xx - yy) * (2 * math.pi / 9.0))
    felt = np.asarray(Image.fromarray(((felt * 40) + 128).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6)), np.float32) - 128
    save("cotton", clumps(70, 4.5) + clumps(16, 2.2) + tooth(1.1, 3.2) + felt / (felt.std() + 1e-6) * 2.2 * (0.6 + 0.4 * clumps(120, 1) / 1.0) + fibres(900, 30, 90, 7, dark=0.4))

def studio(outdir, w=1080, h=1920):
    """Three studio surfaces as grey value maps (128 = the material's own colour), same format as papers():
    linen (plain weave with slubs), felt (short dense fibres, soft clumps), walnut (long vertical grain with pores)."""
    from PIL import ImageDraw
    def noise(cell, amp, sx=1.0, sy=1.0):
        c = rng.standard_normal((int(h / (cell * sy)) + 2, int(w / (cell * sx)) + 2)).astype(np.float32)
        im = Image.fromarray(((c * 40) + 128).clip(0, 255).astype(np.uint8)).resize((w, h), Image.BICUBIC).filter(ImageFilter.GaussianBlur(max(cell, 1) / 3))
        t = np.asarray(im, np.float32) - 128
        return t / (t.std() + 1e-6) * amp
    def save(name, v):
        Image.fromarray((v + 128).clip(0, 255).astype(np.uint8)).save(f"{outdir}/paper-{name}.png", optimize=True)
    yy = np.arange(h, dtype=np.float32)[:, None] + np.zeros((1, w), np.float32)
    xx = np.zeros((h, 1), np.float32) + np.arange(w, dtype=np.float32)[None, :]
    # linen: warp and weft threads of slightly uneven thickness, each with its own brightness, over/under checker
    p = 6.0
    cx, cy = np.floor(xx / p), np.floor(yy / p)
    fx, fy = (xx % p) / p, (yy % p) / p
    warp_b = rng.normal(0, 1, int(w / p) + 2).astype(np.float32); weft_b = rng.normal(0, 1, int(h / p) + 2).astype(np.float32)
    over = ((cx + cy) % 2) == 0
    thread_v = np.sin(np.pi * fx) ** 1.5 * (1 + 0.35 * warp_b[cx.astype(int)])      # vertical thread on top
    thread_h = np.sin(np.pi * fy) ** 1.5 * (1 + 0.35 * weft_b[cy.astype(int)])      # horizontal thread on top
    lin = np.where(over, thread_v, thread_h) - 0.55
    lin = lin / (lin.std() + 1e-6) * 13
    slub_h = noise(60, 1, 14, 0.06)[:, :] * 0 + 0
    slubs = np.zeros((h, w), np.float32)
    for _ in range(34):                       # slubs: thick uneven yarn, long in one direction
        x, y, L = rng.uniform(0, w), rng.uniform(0, h), rng.uniform(60, 260)
        if rng.random() < 0.5: slubs[int(y):int(y) + 2, int(x):int(x + L)] += rng.uniform(-5, 5)
        else: slubs[int(y):int(y + L), int(x):int(x) + 2] += rng.uniform(-5, 5)
    slubs = np.asarray(Image.fromarray((slubs + 128).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.8)), np.float32) - 128
    save("linen", lin + slubs + noise(55, 4) + noise(8, 1.5))
    # felt: dense short fibres in every direction, soft pilling
    im = Image.new("L", (w, h), 128); d = ImageDraw.Draw(im)
    for _ in range(26000):
        x, y, a, L = rng.uniform(0, w), rng.uniform(0, h), rng.uniform(0, math.pi), rng.uniform(5, 16)
        v = 128 + rng.normal(0, 16)
        d.line([(x, y), (x + math.cos(a) * L, y + math.sin(a) * L)], fill=int(np.clip(v, 40, 220)), width=1)
    fe = np.asarray(im.filter(ImageFilter.GaussianBlur(0.8)), np.float32) - 128
    save("felt", fe * 0.9 + noise(30, 5) + noise(6, 2.5))
    # walnut: long vertical grain, wandering rings, dark pores
    warp = noise(420, 11, 2.5, 0.25)
    rings = np.sin((xx + warp) * (2 * math.pi / 52.0) + noise(300, 1.4, 2.5, 0.3)) * (6 + 3 * noise(180, 1, 3.0, 0.3))
    fine = noise(2.5, 6, 0.2, 9.0) + noise(14, 4, 0.25, 4.0)
    pores = np.zeros((h, w), np.float32)
    for _ in range(5200):
        x, y, L = rng.uniform(0, w), rng.uniform(0, h), rng.uniform(6, 34)
        pores[int(y):int(y + L), int(x)] -= rng.uniform(8, 22)
    pores = np.asarray(Image.fromarray((pores + 128).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.7)), np.float32) - 128
    save("walnut", rings + fine + pores + noise(140, 8, 2.0, 0.5))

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
    elif cmd == "papers": papers(sys.argv[2])
    elif cmd == "studio": studio(sys.argv[2])
    elif cmd == "ink":
        width = int(sys.argv[sys.argv.index("--width") + 1]) if "--width" in sys.argv else 1800
        ink(sys.argv[2], sys.argv[3], width)
