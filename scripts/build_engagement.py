#!/usr/bin/env python3
"""Build engagement.json from feed.json — native-looking site activity for Channelbaul."""
from __future__ import annotations

import hashlib
import json
import re
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FEED = ROOT / "feed.json"
OUT = ROOT / "engagement.json"

PERSONAS = [
    {"name": "Maya Rahman", "handle": "maya_r", "city": "Detroit", "country": "USA", "nationality": "Bangladeshi-American"},
    {"name": "Jamal Hossain", "handle": "jhossain", "city": "Queens", "country": "USA", "nationality": "Bangladeshi-American"},
    {"name": "Sofia Alvarez", "handle": "sofia_a", "city": "Miami", "country": "USA", "nationality": "Cuban-American"},
    {"name": "Noah Keller", "handle": "nkeller", "city": "Austin", "country": "USA", "nationality": "American"},
    {"name": "Priya Sen", "handle": "priya_s", "city": "Toronto", "country": "Canada", "nationality": "Indo-Canadian"},
    {"name": "Omar Farouk", "handle": "omar_f", "city": "London", "country": "UK", "nationality": "British-Egyptian"},
    {"name": "Aisha Begum", "handle": "aisha_b", "city": "Dhaka", "country": "Bangladesh", "nationality": "Bangladeshi"},
    {"name": "Ryan Blake", "handle": "rblake", "city": "Denver", "country": "USA", "nationality": "American"},
    {"name": "Lina Choi", "handle": "linac", "city": "Vancouver", "country": "Canada", "nationality": "Korean-Canadian"},
    {"name": "Hassan Ali", "handle": "hassan_a", "city": "Karachi", "country": "Pakistan", "nationality": "Pakistani"},
    {"name": "Emily Walsh", "handle": "ewalsh", "city": "Chicago", "country": "USA", "nationality": "Irish-American"},
    {"name": "Tariq Zaman", "handle": "tzaman", "city": "Sylhet", "country": "Bangladesh", "nationality": "Bangladeshi"},
    {"name": "Chris Okonkwo", "handle": "cokonkwo", "city": "Atlanta", "country": "USA", "nationality": "Nigerian-American"},
    {"name": "Nadia Khan", "handle": "nkhan", "city": "Manchester", "country": "UK", "nationality": "British-Pakistani"},
    {"name": "Diego Morales", "handle": "dmorales", "city": "Los Angeles", "country": "USA", "nationality": "Mexican-American"},
    {"name": "Farhana Islam", "handle": "farhana_i", "city": "Bronx", "country": "USA", "nationality": "Bangladeshi-American"},
    {"name": "Sam Patel", "handle": "spatel", "city": "Melbourne", "country": "Australia", "nationality": "Indo-Australian"},
    {"name": "Yuki Tanaka", "handle": "yuki_t", "city": "Tokyo", "country": "Japan", "nationality": "Japanese"},
    {"name": "Alex Rivera", "handle": "arivera", "city": "Phoenix", "country": "USA", "nationality": "American"},
    {"name": "Rina Chowdhury", "handle": "rina_c", "city": "Boston", "country": "USA", "nationality": "Bangladeshi-American"},
]

# Theme packs: (match_re, opener templates, reply templates)
PACKS = [
    (
        re.compile(r"hemp|armor|steel|composite|military", re.I),
        [
            "Wait hemp composites that strong? Need a source on the tensile numbers.",
            "If this holds up in independent tests, procurement people need to see it.",
            "Been following hemp fiber for years — this clip finally makes it click.",
            "Armor angle is wild. Curious about weight vs Kevlar.",
        ],
        [
            "Same — drop a paper link if you find one.",
            "Weight savings alone would matter for vehicles.",
            "Yeah the strength-to-weight claim is what got me.",
        ],
    ),
    (
        re.compile(r"cannabis|marijuana|weed|curaleaf|thc|cbd|420", re.I),
        [
            "Corporate weed talking points never age well. Glad this got clipped.",
            "State-by-state fights are where the real story is — more of this please.",
            "Been saying red-state hemp policy is the sleeper issue.",
            "Legalization talk without patients in the room always feels off.",
        ],
        [
            "Exactly. Local bill fights move faster than DC.",
            "Patients and growers need the mic, not just CEOs.",
            "Bookmarking this for my advocacy group chat.",
        ],
    ),
    (
        re.compile(r"psychedelic|psilocybin|mdma|mushroom|ayahuasca|lsd|ketamine|ceremony", re.I),
        [
            "Ceremony context matters — glad they didn't strip it to a punchline.",
            "Policy on psychedelics is moving faster than most people think.",
            "Curious how they handle set and setting in the full cut.",
            "This is the framing mainstream coverage usually misses.",
        ],
        [
            "Agreed — context is everything here.",
            "Oregon / Colorado comparisons would be a good follow-up.",
            "Appreciate the respectful tone in the comments too.",
        ],
    ),
    (
        re.compile(r"bangladesh|dhaka|dagon|awami|osman|begum|ছাত্র|শ্রমিক|হোটেল|বাড়ি", re.I),
        [
            "Footage like this is how diaspora kids stay connected to home politics.",
            "Hard to watch but necessary. Sharing with my cousins in NY.",
            "Sylhet / Chittagong stories never get enough English coverage — thank you.",
            "Ground-level clips hit different than cable news packages.",
        ],
        [
            "Same here from Jackson Heights.",
            "English captions would help the second-gen kids too.",
            "Keep posting these. The timeline needs it.",
        ],
    ),
    (
        re.compile(r"gaddafi|cnn|miami|triple\s*force|alcohol|daughter|steal|signature", re.I),
        [
            "The cut on this is sharp. Who edited?",
            "Didn't expect that ending. Rewatched twice.",
            "This is classic Channel Baul energy.",
            "Audio on the street cams is better than half the networks.",
        ],
        [
            "Rewatched too — second pass hits harder.",
            "That last beat is the whole story.",
            "Sending this to my group chat rn.",
        ],
    ),
    (
        re.compile(r".", re.I),
        [
            "Clean upload. Algorithm needs to push this further.",
            "Came from the Shorts tab and stayed for the comments.",
            "More of this tone — raw without being messy.",
            "Solid clip. Following for the next one.",
        ],
        [
            "Same — Shorts brought me here.",
            "Yeah the tone is what keeps me coming back.",
            "On it. Already liked.",
        ],
    ),
]


def h64(text: str) -> int:
    return int(hashlib.sha256(text.encode("utf-8")).hexdigest()[:16], 16)


def pick(seq, seed: int):
    return seq[seed % len(seq)]


def pack_for(title: str):
    for rx, opens, replies in PACKS:
        if rx.search(title or ""):
            return opens, replies
    return PACKS[-1][1], PACKS[-1][2]


def build_thread(item_id: str, title: str, n_roots: int, seed: int) -> list[dict]:
    opens, replies = pack_for(title)
    comments: list[dict] = []
    t0 = datetime.now(timezone.utc) - timedelta(hours=6 + (seed % 40))
    for i in range(n_roots):
        p = PERSONAS[(seed + i * 3) % len(PERSONAS)]
        cid = f"c-{item_id}-{i}"
        comments.append(
            {
                "id": cid,
                "author": p["name"],
                "handle": p["handle"],
                "city": p["city"],
                "country": p["country"],
                "nationality": p["nationality"],
                "text": pick(opens, seed + i * 7),
                "createdAt": (t0 + timedelta(minutes=8 * i)).strftime("%Y-%m-%dT%H:%M:%SZ"),
                "likes": 2 + ((seed + i) % 28),
                "replies": [],
            }
        )
        # 1–2 replies on most roots
        n_rep = 1 + ((seed + i) % 2)
        for j in range(n_rep):
            rp = PERSONAS[(seed + i * 5 + j * 11 + 4) % len(PERSONAS)]
            if rp["name"] == p["name"]:
                rp = PERSONAS[(seed + i + j + 9) % len(PERSONAS)]
            comments[-1]["replies"].append(
                {
                    "id": f"{cid}-r{j}",
                    "author": rp["name"],
                    "handle": rp["handle"],
                    "city": rp["city"],
                    "country": rp["country"],
                    "nationality": rp["nationality"],
                    "text": pick(replies, seed + i * 13 + j * 17),
                    "createdAt": (t0 + timedelta(minutes=8 * i + 12 + 5 * j)).strftime(
                        "%Y-%m-%dT%H:%M:%SZ"
                    ),
                    "likes": 1 + ((seed + i + j) % 14),
                    "replyTo": p["name"],
                }
            )
    return comments


def main() -> int:
    feed = json.loads(FEED.read_text(encoding="utf-8"))
    items = list(feed.get("items") or [])
    clips: dict = {}
    for it in items:
        iid = str(it.get("id") or "")
        if not iid:
            continue
        seed = h64(iid)
        own = bool(it.get("own"))
        # Couple hundred range; own content sits a bit higher
        views = 120 + (seed % 480) + (90 if own else 0)
        likes = 40 + (seed % 220) + (35 if own else 0)
        reposts = 8 + (seed % 55) + (10 if own else 0)
        n_roots = 2 + (seed % 3) + (1 if own else 0)  # 2–5 roots
        clips[iid] = {
            "views": views,
            "likes": likes,
            "reposts": reposts,
            "comments": build_thread(iid.replace(":", "-"), str(it.get("title") or ""), n_roots, seed),
        }

    payload = {
        "generated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "personas": PERSONAS,
        "clips": clips,
    }
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"Wrote {OUT} for {len(clips)} clips")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
