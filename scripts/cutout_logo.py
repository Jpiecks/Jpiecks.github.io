"""Cut the flat gray studio backdrop out of logo.png.

Two passes:
  1. flood fill from the border along low-chroma, slowly-changing luminance,
     which follows the vignette instead of keying one exact colour;
  2. drop detached fragments (the paper-grain speckles and stray annotation
     lines baked around the mark) so only the visor and its glow survive.

    python scripts/cutout_logo.py
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

SRC = Path.home() / "Downloads" / "logo.png"
OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "brand"

LUMA_TOL = 12.0       # max luminance step between neighbours
CHROMA_MAX = 26.0     # background is neutral gray
LUMA_RANGE = (60, 220)


def background_mask(rgb: np.ndarray) -> np.ndarray:
    lum = 0.299 * rgb[..., 0] + 0.587 * rgb[..., 1] + 0.114 * rgb[..., 2]
    chroma = rgb.max(axis=2) - rgb.min(axis=2)
    neutral = (chroma <= CHROMA_MAX) & (lum >= LUMA_RANGE[0]) & (lum <= LUMA_RANGE[1])

    bg = np.zeros(lum.shape, dtype=bool)
    bg[0, :] = bg[-1, :] = True
    bg[:, 0] = bg[:, -1] = True
    bg &= neutral

    while True:
        grown = bg.copy()
        for shift, axis in ((1, 0), (-1, 0), (1, 1), (-1, 1)):
            nbr = np.roll(bg, shift, axis=axis)
            diff = np.abs(lum - np.roll(lum, shift, axis=axis))
            grown |= nbr & neutral & (diff <= LUMA_TOL)
        if grown.sum() == bg.sum():
            return bg
        bg = grown


def main() -> None:
    img = Image.open(SRC).convert("RGB")
    rgb = np.asarray(img, dtype=np.float32)

    bg = background_mask(rgb)
    solid = ~bg

    # the visor slit is enclosed by the frame, so the border flood fill cannot
    # reach it: any enclosed neutral-gray pocket is studio background too
    holes = ndimage.binary_fill_holes(solid) & ~solid
    chroma = rgb.max(axis=2) - rgb.min(axis=2)
    solid &= ~(holes & (chroma <= CHROMA_MAX + 8))

    # keep the visor and anything attached to it; drop floating grit
    labels, count = ndimage.label(solid)
    kept_pieces = 0
    if count:
        sizes = ndimage.sum(solid, labels, range(1, count + 1))
        main_label = int(np.argmax(sizes)) + 1
        anchor = ndimage.binary_dilation(labels == main_label, iterations=6)
        keep = np.zeros_like(solid)
        for idx in range(1, count + 1):
            piece = labels == idx
            if idx == main_label or (anchor & piece).any() or (piece & anchor).any():
                keep |= piece
                kept_pieces += 1
        solid = keep

    alpha = ndimage.grey_erosion(
        np.where(solid, 255, 0).astype(np.uint8), size=(2, 2)
    )
    alpha = ndimage.gaussian_filter(alpha.astype(np.float32), 0.8)
    alpha = np.clip(alpha, 0, 255).astype(np.uint8)

    # kill the studio-gray fringe left on soft edges by pulling colour toward
    # itself where alpha is partial (avoids a gray halo on black)
    edge = (alpha > 0) & (alpha < 200)
    rgb[edge] = np.minimum(rgb[edge] * 1.06, 255)

    rgba = Image.fromarray(
        np.dstack([rgb.astype(np.uint8), alpha]), "RGBA"
    )

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for size, name in ((1400, "visor.png"), (420, "visor-sm.png")):
        rgba.resize((size, size), Image.LANCZOS).save(OUT_DIR / name, optimize=True)

    # contact sheet on the site background so the cut can be judged
    preview = Image.new("RGB", (1400, 1400), (10, 10, 10))
    flat = rgba.resize((1400, 1400), Image.LANCZOS)
    preview.paste(flat, (0, 0), flat)
    preview.save(OUT_DIR / "_preview.jpg", quality=88)

    print(f"subject {100 * solid.mean():.1f}% of pixels kept")
    print(f"wrote {OUT_DIR / 'visor.png'}")


if __name__ == "__main__":
    main()
