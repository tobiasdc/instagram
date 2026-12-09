# Clean real-photo versions for the red photo clips (D-268). Run from the repo root: python3 scripts/film-photos.py
# - building-clean.jpg, visitor-clean.jpg: the two store photos that are photographs of prints; crop to the photo, no print edge.
# - ginza1900.jpg, ginza-night.jpg: greyscale photographs recovered from the halftones (the originals at loc.gov could not be fetched):
#   a gaussian low-pass at about the dot pitch turns the dots back into tone. Soft by nature; the film grain on top hides it.
from PIL import Image, ImageFilter, ImageOps
import numpy as np, os

A = "public/one-book/assets/"
O = "public/one-book/pieces/photos/"
os.makedirs(O, exist_ok=True)

def crop(src, box, dst, q=93):
    Image.open(A + src).convert("RGB").crop(box).save(O + dst, quality=q)

crop("store/building.jpg", (13, 63, 922, 1414), "building-clean.jpg")
crop("store/room-visitor.jpg", (128, 34, 640, 655), "visitor-clean.jpg")

def dehalftone(src, box, dst, r=3.2):
    a = np.array(Image.open(A + src).convert("RGBA")).astype(np.float32)
    ink = a[..., 3] / 255.0
    g = Image.fromarray(((1 - ink) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))
    g = g.crop(box)
    g = ImageOps.autocontrast(g, cutoff=0.1)
    g = g.filter(ImageFilter.UnsharpMask(radius=3, percent=70, threshold=2))
    g.convert("RGB").save(O + dst, quality=93)

dehalftone("ginza1900-halftone.png", (46, 40, 962, 1050), "ginza1900.jpg")
dehalftone("ginza-night-halftone.png", (24, 20, 1176, 853), "ginza-night.jpg")
print("ok")
