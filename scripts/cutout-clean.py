# Tidy the colour under the transparent part of RGBA frames: copy the nearest foreground colour out 10 px (so scaling does not pull
# a dark or smeared fringe in), black beyond that (so a player that ignores alpha shows him on black, not leftover wall).
# Usage: python3 scripts/cutout-clean.py <in dir with c_###.png> <out dir>
import sys, glob, os, numpy as np, cv2
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
for f in sorted(glob.glob(os.path.join(src, "c_*.png"))):
    im = np.array(Image.open(f).convert("RGBA"))
    a = im[..., 3]
    seeds_mask = (a >= 128)                                       # colour is taken from solid pixels only, never from the wall-tinted soft edge
    inv = np.where(seeds_mask, 0, 255).astype(np.uint8)          # zeros are the seeds (the person)
    dist, labels = cv2.distanceTransformWithLabels(inv, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
    pts = np.argwhere(inv == 0)                                  # row-major, matches label order 1..N
    nearest = pts[np.clip(labels - 1, 0, len(pts) - 1)]
    ext = im[nearest[..., 0], nearest[..., 1], :3]
    rgb = np.where(seeds_mask[..., None], im[..., :3], np.where((dist <= 10)[..., None], ext, 0)).astype(np.uint8)   # soft edge and beyond: nearest solid colour out to 10 px, black after
    Image.fromarray(np.dstack([rgb, a]), "RGBA").save(os.path.join(out, os.path.basename(f)))
print("cleaned", len(glob.glob(os.path.join(out, "c_*.png"))))
