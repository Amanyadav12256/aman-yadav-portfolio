"""Make the 96 scroll-portrait frames from ONE still image (no video needed).

The image sits in a soft-edged window on the right of each 16:9 frame. As the
visitor scrolls, the camera slowly pushes in toward the face (the focus point).
Desktop frames start on the full figure; phone frames start closer, because the
portrait is much smaller on a phone.

Usage:
    python scripts/still-to-frames.py path/to/image.jpg [--focus X,Y]

    --focus  point to push in toward, as fractions of the image (default 0.51,0.41: the face)

Writes public/video-frames/frame-000..095.webp (1920x1080) and
public/video-frames/mobile/ (960x540). Needs Python 3 with Pillow.
"""

import argparse
from pathlib import Path

from PIL import Image, ImageChops

FRAMES = 96

# One entry per frame set. win_*: the image window inside the frame; cx: its centre
# (fraction of frame width); fade_*: soft edges in px; zoom_*: push-in at first/last
# frame; focus_y_*: where the focus point sits in the window (0 = top).
SETS = [
    dict(dir="", size=(1920, 1080), win=(605, 1080), cx=0.58, fade_side=120, fade_top=200,
         zoom_start=1.0, zoom_end=1.45, focus_y_start=0.26, focus_y_end=0.34, quality=82),
    dict(dir="mobile", size=(960, 540), win=(405, 540), cx=0.56, fade_side=50, fade_top=90,
         zoom_start=1.6, zoom_end=2.1, focus_y_start=0.30, focus_y_end=0.34, quality=80),
]


def smoothstep(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


def lerp(a, b, t):
    return a + (b - a) * t


def edge_mask(win_w, win_h, fade_side, fade_top):
    """Alpha for the window: fades in from the left, right and top edges (bottom stays solid)."""
    horizontal = Image.new("L", (win_w, 1))
    for x in range(win_w):
        a = min(smoothstep(x / fade_side), smoothstep((win_w - 1 - x) / fade_side))
        horizontal.putpixel((x, 0), int(a * 255))
    vertical = Image.new("L", (1, win_h))
    for y in range(win_h):
        vertical.putpixel((0, y), int(smoothstep(y / fade_top) * 255))
    return ImageChops.multiply(horizontal.resize((win_w, win_h)), vertical.resize((win_w, win_h)))


def render(src, fx, fy, cfg, out):
    sw, sh = src.size
    W, H = cfg["size"]
    win_w, win_h = cfg["win"]
    aspect = win_w / win_h
    base_w = min(sw, sh * aspect)  # widest crop that fits the image
    base_h = base_w / aspect

    def crop_at(zoom, focus_y):
        w, h = base_w / zoom, base_h / zoom
        cx = min(max(fx, w / 2), sw - w / 2)
        cy = min(max(fy + h * (0.5 - focus_y), h / 2), sh - h / 2)
        return cx, cy

    c0 = crop_at(cfg["zoom_start"], cfg["focus_y_start"])
    c1 = crop_at(cfg["zoom_end"], cfg["focus_y_end"])
    mask = edge_mask(win_w, win_h, cfg["fade_side"], cfg["fade_top"])
    left = int(cfg["cx"] * W) - win_w // 2
    folder = out / cfg["dir"]
    folder.mkdir(parents=True, exist_ok=True)

    for i in range(FRAMES):
        e = smoothstep(i / (FRAMES - 1))
        zoom = lerp(cfg["zoom_start"], cfg["zoom_end"], e)
        w, h = base_w / zoom, base_h / zoom
        cx = min(max(lerp(c0[0], c1[0], e), w / 2), sw - w / 2)
        cy = min(max(lerp(c0[1], c1[1], e), h / 2), sh - h / 2)
        box = (cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2)
        window = src.transform((win_w, win_h), Image.Transform.EXTENT, box, Image.Resampling.BICUBIC)

        frame = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        frame.paste(window, (left, H - win_h), mask)
        frame.save(folder / f"frame-{i:03d}.webp", "WEBP", quality=cfg["quality"], method=5)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("image")
    parser.add_argument("--focus", default="0.51,0.41")
    args = parser.parse_args()

    src = Image.open(args.image).convert("RGB")
    fx, fy = (float(v) for v in args.focus.split(","))
    out = Path("public/video-frames")
    for cfg in SETS:
        render(src, fx * src.width, fy * src.height, cfg, out)
    print(f"Wrote {FRAMES} desktop frames to {out} and {FRAMES} phone frames to {out / 'mobile'}")


if __name__ == "__main__":
    main()
