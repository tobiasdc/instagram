"""Build the scene-picker page for a project's option stills.

Reads option titles and notes from src/projects/<proj>/options/beats*.tsx (in composition order),
the narration per beat from a beats.json dump of timing.ts, and the rendered stills in out/options/.
Writes out/picker/index.html and out/picker/img/*.jpeg, ready for publish_files.

usage: python3 scripts/build-picker.py <beats.json>
"""
import html, json, re, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OPT_DIR = ROOT / "src/projects/one-book/options"
OUT = ROOT / "out/picker"
ORDER = [("beatsA.tsx", ["COLD", "FLEX", "PROBLEM", "USUAL"]), ("beatsB.tsx", ["JAM", "ASTERISK", "MORIOKA", "ROOM"]), ("beatsC.tsx", ["VIRGIL", "POINT", "TURN", "LANDING"])]
NAMES = ["Cold open", "The flex", "The problem", "The usual fix", "The jam study", "The honest asterisk", "Enter Morioka", "The room changes", "Virgil", "The point", "The turn", "The landing"]

beats = json.load(open(sys.argv[1]))
groups = []
for fname, consts in ORDER:
    src = (OPT_DIR / fname).read_text()
    for c in consts:
        start = src.index(f"export const {c}: Opt[] = [")
        end = src.find("\n];", start)
        block = src[start:end]
        groups.append(re.findall(r'\{ t: "(.*?)", n: "(.*?)", C:', block))
assert len(groups) == 12 and all(len(g) == 5 for g in groups), [len(g) for g in groups]

(OUT / "img").mkdir(parents=True, exist_ok=True)
data = []
k = 0
for i, (b, g) in enumerate(zip(beats, groups)):
    opts = []
    for j, (t, n) in enumerate(g):
        name = f"{b['id']}-{'abcde'[j]}.jpeg"
        shutil.copy(ROOT / f"out/options/element-{k:02d}.jpeg", OUT / "img" / name)
        opts.append({"t": t, "n": n, "img": f"img/{name}"})
        k += 1
    data.append({"id": b["id"], "name": NAMES[i], "line": b["text"], "opts": opts})

page = (ROOT / "scripts/picker-template.html").read_text()
page = page.replace("/*DATA*/[]", json.dumps(data, ensure_ascii=False).replace("<", "\\u003c"))
(OUT / "index.html").write_text(page)
print("wrote", OUT / "index.html", "with", k, "stills")
