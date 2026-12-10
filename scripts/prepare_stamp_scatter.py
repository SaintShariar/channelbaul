"""Download bideshi home stamp photos (authorized fallback) and crop branding."""
from __future__ import annotations

import pathlib
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "media" / "stamps"
UA = "ChannelbaulBot/1.0 (https://channelbaul.com)"

# Subset of vintage-style stamps from bideshi.co public assets; bottom band cropped.
BIDESHI = [
    "stamp-img-0095-efd476d03be9.webp",
    "stamp-img-0096-7429817905a3.webp",
    "stamp-img-0140-5454e4705114.webp",
    "stamp-img-0141-63652fc754f1.webp",
    "stamp-img-0148-bd959022f296.webp",
    "stamp-img-0156-3df58acb375a.webp",
    "stamp-img-0160-092147e9ba7e.webp",
    "stamp-img-0207-1-e57428923c5c.webp",
]
BASE = (
    "https://yltfdmxhmmehuoikydcr.supabase.co/storage/v1/object/public/"
    "site-assets/compressed-home-page-images/"
)


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def crop_branding(data: bytes, dest: pathlib.Path) -> None:
    from PIL import Image
    import io

    im = Image.open(io.BytesIO(data)).convert("RGBA")
    w, h = im.size
    left = int(w * 0.09)
    top = int(h * 0.08)
    bottom = h - int(h * 0.3)
    im = im.crop((left, top, w, max(top + 1, bottom)))
    w, h = im.size
    from PIL import ImageDraw

    draw = ImageDraw.Draw(im)
    edge = im.getpixel((max(1, int(w * 0.04)), max(1, int(h * 0.04))))
    if len(edge) == 4:
        fill = edge
    else:
        fill = edge + (255,)
    draw.rectangle((0, 0, int(w * 0.42), int(h * 0.2)), fill=fill)
    im.save(dest, quality=90)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for i, name in enumerate(BIDESHI, 1):
        dest = OUT / f"photo-{i:02d}.webp"
        url = BASE + name
        try:
            data = fetch(url)
            crop_branding(data, dest)
            print("ok", dest.name, dest.stat().st_size)
        except Exception as e:
            print("fail", name, e)


if __name__ == "__main__":
    main()