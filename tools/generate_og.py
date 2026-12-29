#!/usr/bin/env python3
"""Generate og.png (1200x630 raster share image) in the site identity.

The portrait is taken from the embedded image in og.svg, so updating the
portrait there and re-running this script (locally, or via the
.github/workflows/og-image.yml GitHub Action) refreshes the PNG.
Requires Pillow:  pip install pillow
"""
import base64
import io
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
W, H = 1200, 630
BG = (13, 14, 17)          # graphite #0d0e11
GRID = (24, 27, 34)
INK = (242, 243, 245)
MUTED = (141, 147, 158)
SOFT = (200, 204, 212)
ORANGE = (255, 90, 20)     # signal orange #ff5a14

FONT_CANDIDATES = {
    "bold": [
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",
    ],
    "regular": [
        "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf",
    ],
    "mono": [
        "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
    ],
}


def font(kind, size):
    for path in FONT_CANDIDATES[kind]:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def portrait():
    svg = (ROOT / "og.svg").read_text(encoding="utf-8")
    m = re.search(r"data:image/[a-z]+;base64,([A-Za-z0-9+/=]+)", svg)
    if not m:
        return None
    return Image.open(io.BytesIO(base64.b64decode(m.group(1)))).convert("RGB")


def spaced(draw, xy, text, fnt, fill, tracking):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += draw.textlength(ch, font=fnt) + tracking
    return x


def main():
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)

    # Engineering grid
    for x in range(0, W + 1, 60):
        d.line([(x, 0), (x, H)], fill=GRID, width=1)
    for y in range(0, H + 1, 60):
        d.line([(0, y), (W, y)], fill=GRID, width=1)
    # Corner ticks
    for cx, cy, dx, dy in [(28, 28, 1, 1), (W - 28, 28, -1, 1),
                           (28, H - 28, 1, -1), (W - 28, H - 28, -1, -1)]:
        d.line([(cx, cy), (cx + 26 * dx, cy)], fill=ORANGE, width=3)
        d.line([(cx, cy), (cx, cy + 26 * dy)], fill=ORANGE, width=3)

    # Portrait, circular crop with orange ring (as on the site / og.svg)
    pic = portrait()
    cx, cy, r = 950, 315, 190
    if pic is not None:
        side = min(pic.size)
        pic = pic.crop(((pic.width - side) // 2, (pic.height - side) // 2,
                        (pic.width + side) // 2, (pic.height + side) // 2))
        pic = pic.resize((2 * r, 2 * r), Image.LANCZOS)
        mask = Image.new("L", (2 * r, 2 * r), 0)
        ImageDraw.Draw(mask).ellipse([0, 0, 2 * r - 1, 2 * r - 1], fill=255)
        img.paste(pic, (cx - r, cy - r), mask)
        d = ImageDraw.Draw(img)
    d.ellipse([cx - r - 12, cy - r - 12, cx + r + 12, cy + r + 12],
              outline=(70, 40, 26), width=2)
    d.ellipse([cx - r - 3, cy - r - 3, cx + r + 3, cy + r + 3],
              outline=ORANGE, width=6)

    # Copy
    d.rectangle([80, 104, 96, 120], fill=ORANGE)
    spaced(d, (112, 98), "AHD AZZAM · BRATISLAVA", font("mono", 27), MUTED, 5)
    d.text((76, 168), "Sense. Model.", font=font("bold", 84), fill=INK)
    d.text((76, 264), "Decide. Move.", font=font("bold", 84), fill=ORANGE)
    d.text((80, 392), "Automation engineering student",
           font=font("regular", 34), fill=SOFT)
    d.text((80, 440), "CATIA design · Numerical modelling",
           font=font("mono", 24), fill=MUTED)

    # Signal step line
    pts = [(80, 548), (240, 548), (240, 508), (420, 508),
           (420, 548), (600, 548), (600, 508), (700, 508)]
    d.line(pts, fill=ORANGE, width=5, joint="curve")
    for x, y in [(80, 548), (700, 508)]:
        d.ellipse([x - 6, y - 6, x + 6, y + 6], fill=ORANGE)

    out = ROOT / "og.png"
    # 256-colour palette keeps text crisp and the file ~90 KB,
    # comfortably inside WhatsApp/LinkedIn preview limits.
    img.quantize(colors=256, method=Image.MEDIANCUT).save(
        out, "PNG", optimize=True)
    print(f"wrote {out} {img.size} {out.stat().st_size} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
