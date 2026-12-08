"""Build the scene-picker page for a project's option stills.

Reads option titles and notes from the option files (in composition order), the narration per beat
from a beats.json dump of timing.ts, and the rendered stills. Writes out/picker<N>/index.html and img/.

usage: python3 scripts/build-picker.py <beats.json> [--round 2|3|4|5]
Round 2 also shows the round 1 pick per scene (projects/one-book/picks-round1.json) and saves to "picks2".
Round 3 shows the round 2 pick (projects/one-book/picks-round2.json, else the round 1 pick), carries clips from
out/clips3/clip-<n>.mp4 for options marked `anim: true`, and saves to "picks3". Beats come from the option file order.
"""
import json, re, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OPT_DIR = ROOT / "src/projects/one-book/options"
RND = int(sys.argv[sys.argv.index("--round") + 1]) if "--round" in sys.argv else 1
NAMES_BY_ID = dict(zip(["cold-open", "flex", "problem", "usual-fix", "jam", "asterisk", "morioka", "room", "virgil", "point", "turn", "landing"],
    ["Cold open", "The flex", "The problem", "The usual fix", "The jam study", "Empty-handed", "Enter Morioka", "The room changes", "Virgil", "The point", "The turn", "The landing"]))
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
    3: dict(order=[("r3.tsx", ["FLEX3", "PROBLEM3", "USUAL3", "JAM3", "ASTERISK3", "MORIOKA3"]), ("r2c.tsx", ["VIRGIL2"]), ("r3.tsx", ["POINT3", "TURN3", "LANDING3"])],
            ids=["flex", "problem", "usual-fix", "jam", "asterisk", "morioka", "virgil", "point", "turn", "landing"],
            stills="out/options3", out="out/picker3", col="picks3",
            title="One book, round 3: nearly there",
            lede="Built from your round 2 picks and notes. Cold open (B, the shop in the middle) and the room (C, cookbook week) are locked, so they're not here. Virgil had no pick yet, so its round 2 options are back. The usual fix is now two short clips with the voice-over: tap one to hear it. The dashed card in each row is your last pick and note.",
            footer="Stills at two thirds of 1080 by 1920, clips at half size. Store photos: supplied by you (source to confirm before publishing). Map: AMS L902 sheet 12, 1946, US Army Map Service, public domain (University of Texas PCL). Other photos: Library of Congress (public domain) and Wikimedia Commons (Virgil Abloh, CC BY-SA 4.0, Myles Kalus Anak Jihem). Flex colours: your five, matched to the nearest swatches in your colour system."),
    4: dict(order=[("r4.tsx", ["FLEX4", "ASTERISK4", "MORIOKA4", "VIRGIL4", "POINT4", "TURN4", "LANDING4"])],
            ids=["flex", "asterisk", "morioka", "virgil", "point", "turn", "landing"],
            stills="out/options4", out="out/picker4", col="picks4",
            title="One book, round 4: the last few",
            lede="Built from your round 3 picks and notes, and the four notes you sent in chat. Locked and not shown: cold open B, the room C, the problem A, the usual fix B and the jam B. The flex is locked too and shown once more without 'This week'. Virgil is a placeholder for his clip on dark until we have the footage. The dashed card in each row is your last pick and note.",
            footer="Stills at two thirds of 1080 by 1920. Store photos: supplied by you (source to confirm before publishing). Map: AMS L902 sheet 12, 1946, US Army Map Service, public domain (University of Texas PCL). Virgil placeholder still: Wikimedia Commons (Virgil Abloh, CC BY-SA 4.0, Myles Kalus Anak Jihem). The turn's blues and yellow: your Hemel and Geel ramps."),
    5: dict(order=[("r5.tsx", ["ASTERISK5", "VIRGIL5", "POINT5", "TURN5"])],
            ids=["asterisk", "virgil", "point", "turn"],
            stills="out/options5", out="out/picker5", col="picks5", clips="out/clips5",
            title="One book, round 5: last tweaks",
            lede="Built from your round 4 picks and notes. Locked and not shown: cold open B, the room C, the problem A, the usual fix B, the jam B, the flex A, Morioka A (one faint grid) and the landing A (the photo alone). Here: your F with the line removed, the Virgil clip on white (tap it for sound), a slimmer candle, and the turn with a bordeaux ground. The dashed card in each row is your last pick and note.",
            footer="Stills at two thirds of 1080 by 1920, the clip at half size. Virgil clip: supplied by you (source and rights to confirm before publishing; it carries an XQ watermark bottom right). Turn: blues from your Hemel ramp, yellow book from Geel; bordeaux cut from Rood, since the system has none."),
}[RND]
OUT = ROOT / CFG["out"]

beats = json.load(open(sys.argv[1]))
groups = []
for fname, consts in CFG["order"]:
    src = (OPT_DIR / fname).read_text()
    for c in consts:
        start = src.index(f"export const {c}: Opt")
        end = src.find("\n];", start)
        groups.append(re.findall(r'\{ t: "(.*?)", n: "(.*?)",( f: \d+,)?( anim: true,)?(?: own: true,)?(?: frames: \d+,)? C:', src[start:end]))
assert len(groups) == {3: 10, 4: 7, 5: 4}.get(RND, 12) and all(1 <= len(g) <= 8 for g in groups), [len(g) for g in groups]
prev = json.load(open(ROOT / "projects/one-book/picks-round1.json")) if RND in (2, 3, 4) else {}
prev2 = json.load(open(ROOT / "projects/one-book/picks-round2.json")) if RND in (3, 4) else {}
prev3 = json.load(open(ROOT / "projects/one-book/picks-round3.json")) if RND in (4, 5) else {}
prev4 = json.load(open(ROOT / "projects/one-book/picks-round4.json")) if RND == 5 else {}
if RND in (3, 4, 5):
    by = {b["id"]: b for b in beats}
    beats = [by[i] for i in CFG["ids"]]
    NAMES = [NAMES_BY_ID[i] for i in CFG["ids"]]

(OUT / "img").mkdir(parents=True, exist_ok=True)
data, k = [], 0
for i, (b, g) in enumerate(zip(beats, groups)):
    opts = []
    for j, (t, n, _f, anim) in enumerate(g):
        name = f"{b['id']}-{'abcdefgh'[j]}.jpeg"
        still = ROOT / f"{CFG['stills']}/element-{k:02d}.jpeg"
        shutil.copy(still if still.exists() else ROOT / f"{CFG['stills']}/element-{k}.jpeg", OUT / "img" / name)
        opts.append({"t": t, "n": n, "img": f"img/{name}"})
        if anim:
            shutil.copy(ROOT / f"{CFG.get('clips', 'out/clips3')}/clip-{k}.mp4", OUT / "img" / f"{b['id']}-{'abcdefgh'[j]}.mp4")
            opts[-1]["vid"] = f"img/{b['id']}-{'abcdefgh'[j]}.mp4"
        k += 1
    entry = {"id": b["id"], "name": NAMES[i], "line": b["text"], "opts": opts}
    if RND == 2:
        p = prev[b["id"]]
        entry["prev"] = {"letter": p["letter"], "t": p["title"], "note": p["note"], "img": None}
        if p["letter"]:
            name = f"r1-{b['id']}.jpeg"
            shutil.copy(ROOT / f"out/picker/img/{b['id']}-{p['letter'].lower()}.jpeg", OUT / "img" / name)
            entry["prev"]["img"] = f"img/{name}"
    if RND == 3:
        p2, p1 = prev2.get(b["id"], {}), prev[b["id"]]
        use = ("round2", p2) if p2.get("letter") else ("round1", p1)
        src_dir = "out/picker2/img" if use[0] == "round2" else "out/picker/img"
        entry["prev"] = {"letter": use[1]["letter"], "t": use[1]["title"], "note": p2.get("note") or "", "img": None, "label": "Round 1" if use[0] == "round1" and p1["letter"] else "Round 2"}
        if use[1]["letter"]:
            name = f"prev-{b['id']}.jpeg"
            shutil.copy(ROOT / f"{src_dir}/{b['id']}-{use[1]['letter'].lower()}.jpeg", OUT / "img" / name)
            entry["prev"]["img"] = f"img/{name}"
    if RND == 4:
        p3 = prev3.get(b["id"], {})
        note = " / ".join(x for x in (p3.get("note"), p3.get("chat")) if x)
        entry["prev"] = {"letter": p3.get("letter"), "t": p3.get("title"), "note": note, "img": None, "label": "Round 3"}
        src = ROOT / f"out/picker3/img/{b['id']}-{(p3.get('letter') or '').lower()}.jpeg"
        if not p3.get("letter"):  # no round 3 pick: show the pick that round 3 itself showed
            p2, p1 = prev2.get(b["id"], {}), prev[b["id"]]
            src = ROOT / f"out/picker3/img/prev-{b['id']}.jpeg"
            entry["prev"].update(letter=p2.get("letter") or p1["letter"], t=p2.get("title") or p1["title"], label="Round 2" if p2.get("letter") else "Round 1" if p1["letter"] else "Round 3")
        if src.exists():
            shutil.copy(src, OUT / "img" / f"prev-{b['id']}.jpeg")
            entry["prev"]["img"] = f"img/prev-{b['id']}.jpeg"
    if RND == 5:
        p4 = prev4.get(b["id"], {})
        note = " / ".join(x for x in (p4.get("note"), p4.get("chat")) if x)
        entry["prev"] = {"letter": p4.get("letter"), "t": p4.get("title"), "note": note, "img": None, "label": "Round 4"}
        src = ROOT / f"out/picker4/img/{b['id']}-{(p4.get('letter') or '').lower()}.jpeg"
        if not p4.get("letter"):  # no round 4 pick: fall back to the round 3 pick that round 4 showed
            p3 = prev3.get(b["id"], {})
            src = ROOT / f"out/picker4/img/prev-{b['id']}.jpeg"
            if p3.get("letter"):
                entry["prev"].update(letter=p3["letter"], t=p3["title"], label="Round 3")
        if src.exists():
            shutil.copy(src, OUT / "img" / f"prev-{b['id']}.jpeg")
            entry["prev"]["img"] = f"img/prev-{b['id']}.jpeg"
    data.append(entry)

page = (ROOT / "scripts/picker-template.html").read_text()
for key in ("title", "lede", "footer"):
    page = page.replace(f"/*{key.upper()}*/", CFG[key])
page = page.replace("/*COL*/", CFG["col"]).replace("/*PREV*/", {1: "Round 1", 2: "Round 1", 3: "Round 2", 4: "Round 3", 5: "Round 4"}[RND])
page = page.replace("/*DATA*/[]", json.dumps(data, ensure_ascii=False).replace("<", "\\u003c"))
(OUT / "index.html").write_text(page)
print("wrote", OUT / "index.html", "with", k, "stills")
