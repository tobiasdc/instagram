"""Build the scene-picker page for a project's option stills.

Reads option titles and notes from the option files (in composition order), the narration per beat
from a beats.json dump of timing.ts, and the rendered stills. Writes out/picker<N>/index.html and img/.

usage: python3 scripts/build-picker.py <beats.json> [--round 2]
Round 2 also shows the round 1 pick per scene (projects/one-book/picks-round1.json) and saves to "picks2".
"""
import json, re, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OPT_DIR = ROOT / "src/projects/one-book/options"
RND = int(sys.argv[sys.argv.index("--round") + 1]) if "--round" in sys.argv else 1
NAMES = ["Cold open", "The flex", "The problem", "The usual fix", "The jam study", "Empty-handed", "Enter Morioka", "The room changes", "Virgil", "The point", "The turn", "The landing"]
CFG = {
    1: dict(order=[("beatsA.tsx", ["COLD", "FLEX", "PROBLEM", "USUAL"]), ("beatsB.tsx", ["JAM", "ASTERISK", "MORIOKA", "ROOM"]), ("beatsC.tsx", ["VIRGIL", "POINT", "TURN", "LANDING"])],
            stills="out/options", out="out/picker", col="picks",
            title="One book: pick a frame for every scene",
            lede="Five cut-paper options for each of the twelve scenes, each built on one of the reference frames. Open a still to see it large, choose one per scene and add a note if something should change. Your choices save here and Claude reads them for the next round.",
            footer='Stills at two thirds of 1080 by 1920. Photos: Library of Congress (public domain) and Wikimedia Commons (Virgil Abloh, CC BY-SA 4.0, Myles Kalus Anak Jihem). Grey "to come" cards are assets still to be made.'),
    2: dict(order=[("r2a.tsx", ["COLD2", "FLEX2", "PROBLEM2", "USUAL2"]), ("r2b.tsx", ["JAM2", "ASTERISK2", "MORIOKA2", "ROOM2"]), ("r2c.tsx", ["VIRGIL2", "POINT2", "TURN2", "LANDING2"])],
            stills="out/options2", out="out/picker2", col="picks2",
            title="One book, round 2: pick again",
            lede="New options for every scene, built from your round 1 picks and notes. The dashed card on the left of each scene is what you chose last time. Coloured grounds are now paper (card, kraft, laid and sugar paper) instead of riso ink. Choose one per scene, or leave a note; Claude reads both.",
            footer="Stills at two thirds of 1080 by 1920. Store photos: supplied by you (source to confirm before publishing). Map: AMS L902 sheet 12, Nihombashi, 1946, US Army Map Service, public domain (University of Texas PCL). Other photos: Library of Congress (public domain) and Wikimedia Commons (Virgil Abloh, CC BY-SA 4.0, Myles Kalus Anak Jihem)."),
}[RND]
OUT = ROOT / CFG["out"]

beats = json.load(open(sys.argv[1]))
groups = []
for fname, consts in CFG["order"]:
    src = (OPT_DIR / fname).read_text()
    for c in consts:
        start = src.index(f"export const {c}: Opt[] = [")
        end = src.find("\n];", start)
        groups.append(re.findall(r'\{ t: "(.*?)", n: "(.*?)", C:', src[start:end]))
assert len(groups) == 12 and all(1 <= len(g) <= 5 for g in groups), [len(g) for g in groups]
prev = json.load(open(ROOT / "projects/one-book/picks-round1.json")) if RND == 2 else {}

(OUT / "img").mkdir(parents=True, exist_ok=True)
data, k = [], 0
for i, (b, g) in enumerate(zip(beats, groups)):
    opts = []
    for j, (t, n) in enumerate(g):
        name = f"{b['id']}-{'abcde'[j]}.jpeg"
        shutil.copy(ROOT / f"{CFG['stills']}/element-{k:02d}.jpeg", OUT / "img" / name)
        opts.append({"t": t, "n": n, "img": f"img/{name}"})
        k += 1
    entry = {"id": b["id"], "name": NAMES[i], "line": b["text"], "opts": opts}
    if RND == 2:
        p = prev[b["id"]]
        entry["prev"] = {"letter": p["letter"], "t": p["title"], "note": p["note"], "img": None}
        if p["letter"]:
            name = f"r1-{b['id']}.jpeg"
            shutil.copy(ROOT / f"out/picker/img/{b['id']}-{p['letter'].lower()}.jpeg", OUT / "img" / name)
            entry["prev"]["img"] = f"img/{name}"
    data.append(entry)

page = (ROOT / "scripts/picker-template.html").read_text()
for key in ("title", "lede", "footer"):
    page = page.replace(f"/*{key.upper()}*/", CFG[key])
page = page.replace("/*COL*/", CFG["col"])
page = page.replace("/*DATA*/[]", json.dumps(data, ensure_ascii=False).replace("<", "\\u003c"))
(OUT / "index.html").write_text(page)
print("wrote", OUT / "index.html", "with", k, "stills")
