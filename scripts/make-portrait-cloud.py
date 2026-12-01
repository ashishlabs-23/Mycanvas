"""Regenerate the point-cloud source.

Three things have to be true for the portrait to sit in the page rather than on
top of it:

1. the silhouette has to hug the head — the earlier trace ran inside the hair on
   the left, which cut the side of the face away;
2. the riverbank showing between the head and the left arm has to be knocked out;
3. every edge has to reach zero before the image border, so there is no frame.

A radial falloff centred on the head does 2 and 3 at once.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SRC = "/tmp/pc-backup.jpg"   # 760 x 1218 cut-out; the photo itself is untouched
OUT = "public/images/portrait-cloud.jpg"

im = Image.open(SRC).convert("RGB")
W, H = im.size

# --- silhouette of the figure, clockwise from the left of the hair -------------
SIL = [
    (268, 250), (272, 180), (282, 120), (300, 82), (330, 52), (368, 36),
    (408, 38), (440, 58), (458, 92), (464, 140), (462, 190), (456, 236),
    (466, 272), (482, 306), (492, 344), (512, 378), (560, 404), (640, 440),
    (720, 486), (760, 560), (760, 1218), (120, 1218), (140, 900), (170, 720),
    (200, 600), (230, 520), (256, 460), (268, 400), (272, 330),
]

mask = Image.new("L", (W, H), 0)
ImageDraw.Draw(mask).polygon(SIL, fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(22))
m = np.asarray(mask).astype(np.float32) / 255.0

a = np.asarray(im).astype(np.float32) / 255.0
yy, xx = np.mgrid[0:H, 0:W]
nx = (xx + 0.5) / W
ny = (yy + 0.5) / H


def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)
# --- the tinted sunglass lenses ------------------------------------------------
# The photograph has deep red lenses; at point-cloud scale they read as a red
# smear over the eyes. Neutralise them into dark glass so the head reads cleanly.
r_, g_, b_ = a[..., 0], a[..., 1], a[..., 2]
luma_src = 0.2126 * r_ + 0.7152 * g_ + 0.0722 * b_
# ...but only inside the glasses, so warm skin highlights stay warm.
d_lens = np.sqrt(((nx - 0.510) / 0.130) ** 2 + ((ny - 0.195) / 0.078) ** 2)
lens_win = 1.0 - smooth(0.90, 1.30, d_lens)
# Relative chroma, not absolute: warm skin also has a red bias, the lenses are
# red-dominant by a wide margin.
chroma = (r_ - np.maximum(g_, b_)) / (r_ + 0.02)
redness = smooth(0.30, 0.52, chroma) * lens_win
glass = np.clip(luma_src * 0.42 + 0.02, 0, 1)
a = a * (1.0 - redness[..., None]) + glass[..., None] * redness[..., None]


# radial falloff: 1 at the head, 0 before any border is reached
d = np.sqrt(((nx - 0.560) / 0.44) ** 2 + ((ny - 0.270) / 0.54) ** 2)
vignette = 1.0 - smooth(0.46, 0.98, d)

# head window: open the face up, leave the tee alone
d_head = np.sqrt(((nx - 0.560) / 0.21) ** 2 + ((ny - 0.230) / 0.235) ** 2)
head = 1.0 - smooth(0.50, 1.10, d_head)

# torso falls away below the shoulders so the name sits on darkness
vert = 1.0 - smooth(0.34, 0.66, ny)

# The face sits low in the photograph's range while its highlights are already
# near white, so a plain multiply either buries it or blows it out. Instead the
# head is remapped onto a proper range — shadows open up, the top two percent
# still clip — and the torso keeps a straight exposure under the body falloff.
face_toned = 0.08 + 0.92 * np.clip((a - 0.015) / 0.80, 0, 1) ** 0.62
body_toned = np.clip(a ** 1.0 * 1.05, 0, 1)

body = 0.06 + 0.15 * vert
v = body_toned * (body + head * (1.0 - body))[..., None]
# a soft fill from the right, because the photograph lights him only from the left
fill = 1.0 + 0.45 * smooth(0.50, 0.78, nx)
hair = 1.0 - 0.45 * (1.0 - smooth(0.09, 0.17, ny))      # calm the sheen on top of his hair
v = v * (1.0 - head)[..., None] + np.clip(face_toned * fill[..., None] * hair[..., None], 0, 1) * head[..., None]
exposure = 1.0

cover = m * vignette
out = np.clip(v * cover[..., None], 0, 1)
# Final guard: the lens edges still carry a red fringe after the first pass.
# Pull any remaining red cast back to its own luminance, which keeps the glass
# shading but loses the colour smear.
chroma_out = (out[..., 0] - np.maximum(out[..., 1], out[..., 2])) / (out[..., 0] + 0.02)
red_out = smooth(0.30, 0.52, chroma_out) * lens_win
lum_out = 0.2126 * out[..., 0] + 0.7152 * out[..., 1] + 0.0722 * out[..., 2]
out = out * (1.0 - red_out[..., None]) + (lum_out * 0.82)[..., None] * red_out[..., None]

img = Image.fromarray((out * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.4))
img.save(OUT, quality=93)
print("written", OUT, img.size)
