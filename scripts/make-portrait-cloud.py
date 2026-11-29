"""Regenerate the point-cloud source: keep the head, let the background and the
torso fall away so the point field dissolves into the page instead of ending in
a bright rectangle."""
import numpy as np
from PIL import Image, ImageFilter

SRC = "public/images/portrait-cloud.jpg"
OUT = "public/images/portrait-cloud.jpg"

im = Image.open(SRC).convert("RGB")
w, h = im.size
a = np.asarray(im).astype(np.float32) / 255.0

yy, xx = np.mgrid[0:h, 0:w]
nx = (xx + 0.5) / w
ny = (yy + 0.5) / h

# soft ellipse around the head and shoulders
def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)

d = np.sqrt(((nx - 0.50) / 0.62) ** 2 + ((ny - 0.30) / 0.60) ** 2)
focus = 1.0 - smooth(0.55, 1.15, d)

# torso fades out from 58% down
vert = 1.0 - smooth(0.58, 0.97, ny)

keep = (0.18 + 0.82 * focus) * vert
keep = np.clip(keep, 0, 1)[..., None]

# slight highlight compression so the white tee becomes grain, not a slab
v = a ** 1.18
out = v * keep

img = Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))
img = img.filter(ImageFilter.GaussianBlur(0.6))
img.save(OUT, quality=92)
print("written", OUT, img.size)
