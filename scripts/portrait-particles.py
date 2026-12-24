"""Make the portrait images from one frame (needs Pillow).

  python scripts/portrait-particles.py

public/portrait-cutout.webp    hero portrait: figure only, dark grade, blue edge light, 2160 px tall
public/portrait-particles.png  the same picture, one pixel per hero particle
public/portrait.webp           About portrait: with the rooftop background, dark grade

If the source picture changes, update WINDOW, FIGURE, GAPS and the crops
(all coordinates are pixels inside WINDOW).
"""
from collections import deque
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "public/video-frames/frame-095.webp"  # the closest, most detailed frame
WINDOW = (811, 240, 1416, 920)
HERO = (55, 20, 535, 660)
ABOUT = (72, 8, 532, 528)
HEIGHT = 2160
PARTICLE_ROWS = 256

# Loose outline; the exact edge is found by flooding in from it across background pixels.
FIGURE = [
    (224, 75), (236, 38), (262, 27), (300, 27), (340, 36), (374, 46), (394, 70), (401, 120), (392, 160),
    (368, 194), (356, 198), (370, 214), (402, 231), (442, 249), (464, 271), (480, 314), (494, 350),
    (508, 395), (522, 434), (513, 470), (504, 505), (490, 532), (452, 570), (434, 577), (436, 600),
    (426, 640), (405, 657), (358, 668), (232, 662), (190, 647), (161, 630), (151, 600), (158, 562),
    (138, 552), (118, 532), (100, 511), (88, 486), (70, 450), (65, 428), (72, 402), (91, 370), (99, 350),
    (110, 310), (128, 274), (149, 245), (200, 227), (238, 211), (246, 204), (240, 186), (232, 150),
    (238, 120), (226, 92),
]
BODY = (182, 240, 416, 680)  # never background: keeps the light zips
GAPS = [(149, 398, 176, 486), (421, 422, 446, 498)]  # background seen between arms and body


def is_background(px, x, y):
    if BODY[0] <= x < BODY[2] and BODY[1] <= y < BODY[3]:
        return False
    r, g, b = px
    if y < 235 and r > b + 35:  # skin
        return False
    return (r * 3 + g * 6 + b) / 10 > 72 or (y < 235 and b > r + 45 and b > 88)


def figure_mask(img):
    w, h = img.size
    loose = Image.new("L", img.size, 0)
    ImageDraw.Draw(loose).polygon(FIGURE, fill=255)
    mask, px = loose.load(), img.load()
    queue = deque((x, y) for y in range(h) for x in range(w) if not mask[x, y])
    for x0, y0, x1, y1 in GAPS:
        for y in range(y0, y1):
            for x in range(x0, x1):
                if is_background(px[x, y], x, y):
                    mask[x, y] = 0
                    queue.append((x, y))
    while queue:
        x, y = queue.popleft()
        for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
            if 0 <= nx < w and 0 <= ny < h and mask[nx, ny] and is_background(px[nx, ny], nx, ny):
                mask[nx, ny] = 0
                queue.append((nx, ny))
    return loose


def upscale(img, box, height):
    w = round((box[2] - box[0]) * height / (box[3] - box[1]))
    return img.crop(box).resize((w, height), Image.Resampling.LANCZOS)


def grade(img, brightness, tint):
    img = ImageEnhance.Color(img).enhance(0.82)
    img = ImageEnhance.Contrast(img).enhance(1.12)
    img = ImageEnhance.Brightness(img).enhance(brightness)
    return ImageChops.multiply(img, Image.new("RGB", img.size, tint))


def scaled(mask, k):
    return mask.point(lambda v: min(255, int(v * k)))


def edge_light(mask, dx, dy, blur):
    """Bright where the figure's edge faces (dx, dy)."""
    moved = Image.new("L", mask.size, 0)
    moved.paste(mask, (-dx, -dy))
    return ImageChops.multiply(ImageChops.subtract(mask, moved.filter(ImageFilter.GaussianBlur(blur))), mask)


frame = Image.open(SOURCE).convert("RGBA")
src = Image.merge("RGB", frame.split()[:3]).crop(WINDOW)  # drop alpha: colours under the soft edge are intact

# Hero cut-out.
mask = upscale(figure_mask(src), HERO, HEIGHT)
# Pull the edge in slightly to lose the sky-coloured fringe, then smooth it.
mask = mask.filter(ImageFilter.GaussianBlur(7)).point(lambda v: max(0, min(255, int((v - 135) * 3.4))))
hero = upscale(src, HERO, HEIGHT).filter(ImageFilter.UnsharpMask(4, 90, 2))
hero = grade(hero, 0.8, (226, 234, 255))
light = ImageChops.add(scaled(edge_light(mask, 16, -10, 9), 0.62), scaled(edge_light(mask, -8, -7, 7), 0.3))
hero = ImageChops.screen(
    hero, ImageChops.multiply(Image.merge("RGB", [light] * 3), Image.new("RGB", hero.size, (58, 124, 250)))
)
fade = Image.new("L", (1, HEIGHT))
for y in range(HEIGHT):
    t = max(0.0, min(1.0, (HEIGHT * 0.96 - y) / (HEIGHT * 0.3)))
    fade.putpixel((0, y), int(255 * t * t * (3 - 2 * t)))
hero.putalpha(ImageChops.multiply(mask, fade.resize(hero.size)))
hero.save(ROOT / "public/portrait-cutout.webp", quality=90, method=6)

small = hero.resize((round(hero.width * PARTICLE_ROWS / HEIGHT), PARTICLE_ROWS), Image.Resampling.LANCZOS)
small.save(ROOT / "public/portrait-particles.png", optimize=True)

about = upscale(src, ABOUT, 1560).filter(ImageFilter.UnsharpMask(4, 90, 2))
grade(about, 0.62, (205, 220, 255)).save(ROOT / "public/portrait.webp", quality=88, method=6)

print("hero", hero.size, "particles", small.size, sum(small.getchannel("A").histogram()[1:]), "about", about.size)
