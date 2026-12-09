# Paper tooth for the craft covers: fine grain everywhere, a speckled lift in the blacks (so ink looks printed on
# paper, not drawn on screen), a whisper of vignette. Usage: python3 scripts/covers/grain.py <dir>  (*.raw.png -> *.png)
import sys, glob, os
import numpy as np
from PIL import Image, ImageFilter

d = sys.argv[1]
rng = np.random.default_rng(5)

def noise(h, w, blur):
    n = rng.standard_normal((h, w)).astype(np.float32)
    im = Image.fromarray(((n * 40) + 128).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(blur))
    a = (np.asarray(im).astype(np.float32) - 128) / 40
    return a / (a.std() + 1e-6)

for f in sorted(glob.glob(os.path.join(d, '*.raw.png'))):
    im = np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
    h, w, _ = im.shape
    fine = noise(h, w, 0.6)
    mid = noise(h, w, 2.2)
    fibre = noise(h, w, 0.8)
    # fibre: smear horizontally
    fibre = np.asarray(Image.fromarray(((fibre * 30) + 128).clip(0, 255).astype(np.uint8)).resize((w // 8, h)).resize((w, h), Image.BICUBIC)).astype(np.float32)
    fibre = (fibre - 128) / 30
    lum = im.mean(axis=2) / 255
    g = (0.018 * fine + 0.013 * mid + 0.010 * fibre)[..., None]
    out = im * (1 + g)
    dark = (1 - lum) ** 3
    speck = np.clip(fine * 0.8 + mid * 0.5, 0, None)
    out += (9 * dark * speck)[..., None]
    yy, xx = np.mgrid[0:h, 0:w]
    r = ((xx - w / 2) / (w / 2)) ** 2 + ((yy - h / 2) / (h / 2)) ** 2
    out *= (1.012 - 0.012 * r)[..., None]  # gain offsets the vignette so the paper stays #EEEDE9, not grey
    Image.fromarray(np.rint(out).clip(0, 255).astype(np.uint8)).save(f.replace('.raw.png', '.png'))
    print('grain', os.path.basename(f))
