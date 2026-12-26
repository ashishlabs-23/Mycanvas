"""Extract semantic person coverage without generating or altering portrait pixels.

Run in a separate Python environment with rembg[cpu]. The model is an offline
preparation dependency, never shipped to the browser. Source pixels, dimensions,
face and pose remain unchanged; only the coverage mask is saved for Three.js.
"""
import os
from pathlib import Path

os.environ.setdefault("OMP_NUM_THREADS", "2")

import numpy as np
from PIL import Image
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "public/images/portrait-cloud-cropped.jpg"
OUTPUT = ROOT / "public/images/portrait-person-mask.png"

image = Image.open(SOURCE).convert("RGB")
session = new_session("isnet-general-use", providers=["CPUExecutionProvider"])
print("Extracting semantic person mask with ISNet...", flush=True)
mask = remove(image, session=session, only_mask=True).convert("L")
assert mask.size == image.size, "Coverage and photo coordinates must match"
mask.save(OUTPUT, optimize=True)
alpha = np.asarray(mask)
foreground = np.argwhere(alpha >= 128)
assert len(foreground), "Segmentation did not detect the person"
print({"output": str(OUTPUT), "size": mask.size,
       "foreground_pixels": len(foreground),
       "bounds_xy": [foreground[:, 1].min().item(), foreground[:, 0].min().item(),
                     foreground[:, 1].max().item(), foreground[:, 0].max().item()]}, flush=True)
