"""Regenerate the point-cloud source.

The first cut-out kept a feathered halo of riverbank around the head, which read
as a grey box behind him. This traces the figure itself — hair, jaw, neck,
shoulders, torso — feathers that silhouette by 30 px, then shapes the exposure so
the face sits open and bright while the tee falls back into grain.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SRC = "/tmp/pc-backup.jpg"   # 760 x 1218 cut-out; the photo itself is untouched
OUT = "public/images/portrait-cloud.jpg"

im = Image.open(SRC).convert("RGB")
W, H = im.size

# --- silhouette of the figure, clockwise from the left of the hair -------------
SIL = [
    (296, 196), (300, 150), (312, 106), (336, 78), (372, 64), (410, 66),
    (440, 86), (456, 122), (458, 172), (452, 214), (462, 256), (478, 300),
    (486, 344), (502, 382), (548, 408), (620, 446), (690, 500), (726, 600),
    (736, 760), (730, 960), (716, 1100), (700, 1218), (150, 1218), (160, 1040),
    (180, 900), (200, 760), (222, 640), (246, 560), (262, 500), (276, 440),
    (282, 384), (288, 320), (292, 258),
]

mask = Image.new("L", (W, H), 0)
ImageDraw.Draw(mask).polygon(SIL, fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(26))
m = np.asarray(mask).astype(np.float32) / 255.0

a = np.asarray(im).astype(np.float32) / 255.0
yy, xx = np.mgrid[0:H, 0:W]
nx = (xx + 0.5) / W
ny = (yy + 0.5) / H


def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


# head window: open the face up, leave the tee alone
d_head = np.sqrt(((nx - 0.560) / 0.21) ** 2 + ((ny - 0.230) / 0.235) ** 2)
head = 1.0 - smooth(0.50, 1.10, d_head)

# torso falls away below the shoulders so the name sits on darkness
vert = 1.0 - smooth(0.34, 0.66, ny)

v = np.clip((a ** 0.95 - 0.01) * 1.08, 0, 1)
body = 0.11 + 0.22 * vert
exposure = (1.0 + 0.62 * head) * (body + head * (1.0 - body))
out = np.clip(v * exposure[..., None] * m[..., None], 0, 1)

img = Image.fromarray((out * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.4))
img.save(OUT, quality=93)
print("written", OUT, img.size)
