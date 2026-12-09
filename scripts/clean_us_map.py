"""Strip the CC0 Wikimedia US map down to clickable state shapes."""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
src = (ROOT / "media" / "us-states.svg").read_text(encoding="utf-8")
STATES = set(
    "AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT "
    "NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY DC".split()
)
by = {}
for m in re.finditer(
    r"<(path|circle)\b([^>]*)>(?:\s*<title>([^<]*)</title>)?\s*</\1>",
    src,
    re.I,
):
    tag, attrs, title = m.group(1), m.group(2), m.group(3) or ""
    cm = re.search(r'class="([^"]*)"', attrs)
    if not cm:
        continue
    code = None
    for c in cm.group(1).split():
        if re.fullmatch(r"[a-z]{2}", c):
            code = c.upper()
            break
    if code not in STATES:
        continue
    title = title or code
    if tag == "path":
        d = re.search(r'\bd="([^"]*)"', attrs)
        if not d:
            continue
        by[code] = f'<path data-state="{code}" d="{d.group(1)}"><title>{title}</title></path>'
    else:
        circ = re.search(r'\bcx="([^"]*)"[^>]*cy="([^"]*)"[^>]*r="([^"]*)"', attrs)
        if not circ or code in by:
            continue
        by[code] = (
            f'<circle data-state="{code}" cx="{circ.group(1)}" cy="{circ.group(2)}" '
            f'r="{circ.group(3)}"><title>{title}</title></circle>'
        )

out = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 959 593" role="img" aria-label="United States map">',
    '<g class="about-states">',
    *[by[k] for k in sorted(by)],
    "</g>",
    "</svg>",
]
dest = ROOT / "media" / "us-states.svg"
dest.write_text("\n".join(out), encoding="utf-8")
print(f"{len(by)} states, {dest.stat().st_size} bytes")
print("missing", sorted(STATES - set(by)))
