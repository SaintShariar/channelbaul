"""Build congress.json for the Keep Hemp Legal call tool.

Sources (official, public domain):
  https://www.senate.gov/general/contact_information/senators_cfm.xml
  https://clerk.house.gov/xml/lists/MemberData.xml
  https://www2.census.gov/geo/docs/maps-data/data/rel2020/cd-sld/tab20_cd11920_zcta520_natl.txt

Usage: python scripts/build_congress.py [download_dir]
"""

import json
import os
import sys
import urllib.request
import xml.etree.ElementTree as ET
from collections import defaultdict
from datetime import date

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SENATE_URL = "https://www.senate.gov/general/contact_information/senators_cfm.xml"
HOUSE_URL = "https://clerk.house.gov/xml/lists/MemberData.xml"
ZCTA_URL = "https://www2.census.gov/geo/docs/maps-data/data/rel2020/cd-sld/tab20_cd11920_zcta520_natl.txt"

FIPS = {
    "01": "AL", "02": "AK", "04": "AZ", "05": "AR", "06": "CA", "08": "CO", "09": "CT", "10": "DE",
    "11": "DC", "12": "FL", "13": "GA", "15": "HI", "16": "ID", "17": "IL", "18": "IN", "19": "IA",
    "20": "KS", "21": "KY", "22": "LA", "23": "ME", "24": "MD", "25": "MA", "26": "MI", "27": "MN",
    "28": "MS", "29": "MO", "30": "MT", "31": "NE", "32": "NV", "33": "NH", "34": "NJ", "35": "NM",
    "36": "NY", "37": "NC", "38": "ND", "39": "OH", "40": "OK", "41": "OR", "42": "PA", "44": "RI",
    "45": "SC", "46": "SD", "47": "TN", "48": "TX", "49": "UT", "50": "VT", "51": "VA", "53": "WA",
    "54": "WV", "55": "WI", "56": "WY", "60": "AS", "66": "GU", "69": "MP", "72": "PR", "78": "VI",
}

BUILDINGS = {
    "CHOB": "Cannon House Office Building",
    "LHOB": "Longworth House Office Building",
    "RHOB": "Rayburn House Office Building",
}

# Share of a ZIP's land that must fall in a district before that district is listed for it.
MIN_SHARE = 0.05


def fetch(url, path):
    if not os.path.exists(path):
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (channelbaul.com build)"})
        with urllib.request.urlopen(req, timeout=120) as res, open(path, "wb") as out:
            out.write(res.read())
    return path


def text(node, tag):
    found = node.find(tag)
    return (found.text or "").strip() if found is not None and found.text else ""


def senators(path):
    out = []
    for m in ET.parse(path).getroot().findall("member"):
        out.append({
            "n": f"{text(m, 'first_name')} {text(m, 'last_name')}",
            "p": text(m, "party"),
            "s": text(m, "state"),
            "t": text(m, "phone"),
            "w": text(m, "email") or text(m, "website"),
        })
    out.sort(key=lambda r: (r["s"], r["n"]))
    return out


def house(path):
    out = []
    for m in ET.parse(path).getroot().find("members").findall("member"):
        sd = text(m, "statedistrict")
        info = m.find("member-info")
        first = text(info, "firstname")
        last = text(info, "lastname")
        row = {"d": sd, "s": sd[:2], "n": text(info, "official-name") or f"{first} {last}".strip()}
        if row["n"]:
            row["p"] = text(info, "party")
            row["t"] = text(info, "phone")
            building = BUILDINGS.get(text(info, "office-building"), text(info, "office-building"))
            room = text(info, "office-room")
            row["o"] = f"{room} {building}".strip()
        out.append(row)
    out.sort(key=lambda r: r["d"])
    return out


def zips(path):
    land = defaultdict(dict)
    with open(path, encoding="utf-8-sig") as fh:
        head = fh.readline().rstrip("\n").split("|")
        i_cd = head.index("GEOID_CD119_20")
        i_zip = head.index("GEOID_ZCTA5_20")
        i_zland = head.index("AREALAND_ZCTA5_20")
        i_part = head.index("AREALAND_PART")
        for line in fh:
            row = line.rstrip("\n").split("|")
            z = row[i_zip]
            state = FIPS.get(row[i_cd][:2])
            if not z or not state:
                continue
            cd = row[i_cd][2:]
            district = state + ("00" if cd in ("00", "98", "ZZ") else cd)
            total = float(row[i_zland] or 0)
            part = float(row[i_part] or 0)
            share = part / total if total else 1.0
            land[z][district] = land[z].get(district, 0) + share

    by_district = defaultdict(list)
    for z, shares in land.items():
        ranked = sorted(shares.items(), key=lambda kv: -kv[1])
        keep = [d for d, s in ranked if s >= MIN_SHARE] or [ranked[0][0]]
        for d in keep:
            by_district[d].append(z)
    return {d: " ".join(sorted(v)) for d, v in sorted(by_district.items())}


def main():
    work = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, ".congress-cache")
    os.makedirs(work, exist_ok=True)
    data = {
        "checked": date.today().isoformat(),
        "senate": senators(fetch(SENATE_URL, os.path.join(work, "senate.xml"))),
        "house": house(fetch(HOUSE_URL, os.path.join(work, "house.xml"))),
        "zips": zips(fetch(ZCTA_URL, os.path.join(work, "zcta_cd119.txt"))),
    }
    dest = os.path.join(ROOT, "congress.json")
    with open(dest, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, separators=(",", ":"))
    print(f"{dest}: {len(data['senate'])} senators, {len(data['house'])} House seats, "
          f"{len(data['zips'])} districts with ZIPs, {os.path.getsize(dest):,} bytes")


if __name__ == "__main__":
    main()
