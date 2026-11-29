"""Regenerate the point-cloud source.

Two jobs: crop to a tight head-and-shoulders bust so the face carries the hero,
and shape the exposure so the face reads while the white tee falls back into
grain instead of becoming a slab of points.
"""
import numpy as np
from PIL import Image, ImageFilter

SRC = "/tmp/pc-backup.jpg"   # the original cut-out, untouched by this script
OUT = "public/images/portrait-cloud.jpg"

im = Image.open(SRC).convert("RGB")
# head spans roughly x 300-545, chin ~390 in the 760x1218 cut-out
crop = im.crop((200, 8, 605, 620))          # 405 x 612
W, H = 760, 1148
im = crop.resize((W, H), Image.LANCZOS)

a = np.asarray(im).astype(np.float32) / 255.0
yy, xx = np.mgrid[0:H, 0:W]
nx = (xx + 0.5) / W
ny = (yy + 0.5) / H


def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


# face window: everything inside it gets lifted out of shadow
d_face = np.sqrt(((nx - 0.47) / 0.40) ** 2 + ((ny - 0.26) / 0.34) ** 2)
face = 1.0 - smooth(0.45, 1.05, d_face)

# torso falls away from 62% down
vert = 1.0 - smooth(0.60, 1.0, ny)
edge = 1.0 - smooth(0.26, 0.80, np.sqrt(((nx - 0.5) / 0.60) ** 2 + ((ny - 0.34) / 0.62) ** 2))

lift = 1.0 + 0.28 * face                     # brighten the face
outer = (0.28 + 0.72 * vert) * (0.05 + 0.95 * edge)
keep = np.clip(face * lift + (1.0 - face) * outer, 0, 1.9)

v = np.clip((a ** 1.05 - 0.015) * 1.1, 0, 1)
out = np.clip(v * keep[..., None], 0, 1)

img = Image.fromarray((out * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.5))
img.save(OUT, quality=93)
print("written", OUT, img.size)
