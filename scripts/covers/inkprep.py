# Turn his duotone portrait (Figma, 3719 px, one ink on a coloured field) into a reusable one-ink stipple:
# black ink with alpha, 1-bit Floyd-Steinberg at a coarse grid so the dots stay visible on a phone.
import numpy as np
from PIL import Image
dens = Image.open('craftassets/ink-density.png').convert('L')

def stipple(box, px, up, out, gamma=0.95):
    c = dens.crop(box).resize((px, px), Image.LANCZOS)
    a = np.asarray(c).astype(np.float32) / 255.0
    a = np.clip(a, 0, 1) ** gamma
    light = Image.fromarray(((1 - a) * 255).astype(np.uint8))      # 255 = paper
    bw = light.convert('1')                                         # Floyd-Steinberg
    ink = (np.asarray(bw) == 0)
    rgba = np.zeros((px, px, 4), np.uint8)
    rgba[..., 3] = ink * 255
    im = Image.fromarray(rgba, 'RGBA').resize((px * up, px * up), Image.NEAREST)
    im.save(out)
    print(out, im.size, round(ink.mean(), 3))

stipple((0, 0, 3719, 3719), 540, 2, 'craftassets/ink-full.png')
stipple((430, 150, 3330, 3050), 300, 2, 'craftassets/ink-mirror.png')
