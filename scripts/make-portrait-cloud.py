"""Regenerate the point-cloud source.

The figure is cut out with a proper matte (rembg isnet-general-use, saved as
scripts/portrait-cutout.png) rather than a hand-drawn polygon, so the hair,
shoulders and shirt edge are exact. The cut-out is then toned so the face keeps
its shape at point-cloud scale:

* shadows are lifted gently and highlights roll off instead of clipping;
* the tinted sunglass lenses are pulled back to dark neutral glass;
* no vignette and no body falloff — the whole figure stays lit, because a fade
  is exactly what was hiding the face.

Output is RGB on black: black pixels are skipped by the sampler, so the matte
survives as an absence of points.

    python3 scripts/make-portrait-cloud.py
"""
import numpy as np
from PIL import Image, ImageFilter

SRC = "scripts/portrait-cutout.png"  # RGBA matte cut-out, 760 x 1218
OUT = "public/images/portrait-cloud.jpg"

im = Image.open(SRC).convert("RGBA")
W, H = im.size
rgba = np.asarray(im).astype(np.float32) / 255.0
rgb = rgba[..., :3]
alpha = rgba[..., 3]

yy, xx = np.mgrid[0:H, 0:W]
nx = (xx + 0.5) / W
ny = (yy + 0.5) / H


def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


# --- tone -------------------------------------------------------------------
# A soft film curve: lift the shadows a little, roll the highlights off, and
# leave the midtones — the face — alone.
v = rgb
v = 0.045 + v * 0.955
v = 1.0 - (1.0 - np.clip(v, 0, 1)) ** 1.08
v = np.clip(v * 1.04, 0, 1)

# --- the tinted sunglass lenses ---------------------------------------------
# Deep red lenses turn into a smear once they are points. Take them to dark,
# neutral glass inside the glasses only, so the rest of the skin stays warm.
r_, g_, b_ = v[..., 0], v[..., 1], v[..., 2]
d_lens = np.sqrt(((nx - 0.520) / 0.150) ** 2 + ((ny - 0.200) / 0.085) ** 2)
lens_win = 1.0 - smooth(0.85, 1.25, d_lens)
chroma = (r_ - np.maximum(g_, b_)) / (r_ + 0.02)
redness = smooth(0.16, 0.36, chroma) * lens_win
luma = 0.2126 * r_ + 0.7152 * g_ + 0.0722 * b_
glass = np.clip(luma * 0.42, 0, 1)
v = v * (1.0 - redness[..., None]) + glass[..., None] * redness[..., None]

# Anything else strongly red and dark is a cast, not a colour.
chroma_all = (v[..., 0] - np.maximum(v[..., 1], v[..., 2])) / (v[..., 0] + 0.02)
red_any = smooth(0.42, 0.66, chroma_all) * smooth(0.62, 0.30, v[..., 0])
luma_all = 0.2126 * v[..., 0] + 0.7152 * v[..., 1] + 0.0722 * v[..., 2]
v = v * (1.0 - red_any[..., None]) + (luma_all * 0.8)[..., None] * red_any[..., None]

# --- matte ------------------------------------------------------------------
# Keep the matte's own soft edge, then composite on black. A light blur removes
# jpeg grain from the edge without eating hair detail.
m = Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
cover = np.clip(np.asarray(m).astype(np.float32) / 255.0 * 1.15, 0, 1)

# The white tee is the brightest thing in the frame and it sits exactly where
# the name goes. Roll it down gently with depth; the head is untouched.
body_gain = 1.0 - 0.58 * smooth(0.20, 0.72, ny)
v = v * body_gain[..., None]

out = np.clip(v * cover[..., None], 0, 1)
img = Image.fromarray((out * 255).astype(np.uint8))
img.save(OUT, quality=94)
print("written", OUT, img.size)
