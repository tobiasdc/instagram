# Place Tobias's cut-out (an RGBA frame from scripts/cutout-video.py + cutout-clean.py) on a 1080x1920 canvas for a cover:
# scaled about the bottom edge so the hair top lands at <hair_top>, head centred on <head_cx>, with a cream die-cut rim
# (a paper edge, slightly wobbly like scissors, no shadow). Usage:
#   python3 scripts/cover-cutout.py <frame.png> <out.png> <hair_top> <head_cx> [rim=12] [seed=3]
import sys, numpy as np, cv2
from PIL import Image

fr, out, hair_top, head_cx = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
rim = float(sys.argv[5]) if len(sys.argv) > 5 else 12
seed = int(sys.argv[6]) if len(sys.argv) > 6 else 3
W, H = 1080, 1920

im = Image.open(fr).convert("RGBA")
a0 = np.array(im)[..., 3]
ys, xs = np.where(a0 > 128)
top = ys.min()
hx = xs[(ys >= top) & (ys < top + 230)].mean()               # centre of the head, from the first 230 rows below the hair top
s = (H - hair_top) / (H - top)
nw, nh = round(W * s), round(H * s)
big = im.convert("RGBa").resize((nw, nh), Image.LANCZOS).convert("RGBA")   # premultiplied resize: no light fringe
ox, oy = round(head_cx - hx * s), H - nh
canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
canvas.paste(big, (ox, oy), big)
c = np.array(canvas).astype(np.float32) / 255.0
a = c[..., 3]

person = (a >= 0.5).astype(np.uint8)
dist = cv2.distanceTransform(1 - person, cv2.DIST_L2, 5)
rng = np.random.default_rng(seed)
n = cv2.GaussianBlur(rng.standard_normal((H, W)).astype(np.float32), (0, 0), 16)
n /= n.std() + 1e-6
rimmask = np.clip((rim + 2.8 * n) - dist + 0.5, 0, 1)
rimmask = cv2.GaussianBlur(rimmask, (0, 0), 0.7)
cream = np.array([0xF4, 0xE4, 0xD2], np.float32) / 255.0
oa = 1 - (1 - a) * (1 - rimmask)
rgb = (c[..., :3] * a[..., None] + cream * ((1 - a) * rimmask)[..., None]) / np.maximum(oa, 1e-6)[..., None]
res = np.dstack([np.clip(rgb, 0, 1), oa])
Image.fromarray((res * 255 + 0.5).astype(np.uint8), "RGBA").save(out)
print(out, "scale", round(s, 3), "head box", ox, oy)
