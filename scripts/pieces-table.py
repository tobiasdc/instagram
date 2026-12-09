"""Timing table for the pieces (D-261): where each clip goes in Tobias's Premiere cut, and when things happen inside it.
   python3 -I scripts/pieces-table.py <out dir>   writes timing.md and timing.csv"""
import json, re, sys, os
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
s = open("src/projects/one-book/pieces/timing-cut.ts").read()
beats = {b["id"]: b for b in json.loads(re.search(r"CUT_BEATS: PBeat\[\] = (\[.*\]);", s, re.S).group(1))}
FPS = 24000 / 1001
tc = lambda f: f"{f // (24*3600):02d}:{f // (24*60) % 60:02d}:{f // 24 % 60:02d}:{f % 24:02d}"
say = {
 "absence": "No poetry section, no wall of new releases, no notebooks by the register.",
 "morioka": "This is Morioka Shoten. Just one small room in Tokyo selling one book a week. in many copies.",
 "room": "And every week the room rebuilds itself around that book. Ceramics for a cookbook, prints on the wall for photography, sometimes the author is sitting right there.",
 "think": "So think about it, if I'm going to Tokyo, I'm not going out of my way for a normal bookstore. I would go to Morioka Shoten. I mean, look at it.",
 "positioning": "That is what real positioning does. Most brands try to be for everyone. But by doing it, you've flattened everything into inventory. You become for no one.",
 "chose": "But Morioka Shoten chose one thing and became exceptional for it. They stopped being a store and became a destination.",
 "marketing": "Most founders try to treat positioning as marketing. They try to sound different, they have a different slogan, new text on the website.",
 "question": "But actually, the real question to answer is for who are you?",
 "tenk": "If you are for 10,000 things, nobody is going to remember you. And nobody is going to fly across the world for 10,000 different things.",
 "one": "You do for one.",
}
inside = {
 "absence": "+17 poetry shelf leaves, ghost stays; +57 new-releases wall leaves; +86 notebooks and register leave",
 "morioka": "+8 shop front; +39 room photo; +48 room measured; +65 pin on Tokyo; +89 the book; +96 week strip; +114 copies of the book fill the lower half",
 "room": "+26,+35,+44,+53 wall, floor and book change (the room rebuilds); +66 cookbook week, ceramics land from +76; +112 photo week, prints land from +116; +160 author week, visitors +187",
 "think": "+23 plane leaves; +51 ordinary bookstores passed by; +117 pin lands on Morioka Shoten; +146 map gives way to the shop front with crop marks",
 "positioning": "+2 one exact dot; +17 crosshair, +21 rings; +38 the same person everywhere; +104 slab comes down, +134 flat stock row; +178 empty outline",
 "chose": "+3 twelve books; +60 eleven leave; +62 the one grows; +88 sticker and rays; +108 it leaves; +111 shop front, +140 shop leaves its ghost; +162 pin, routes from everywhere",
 "marketing": "+2 founders; +34 the dot (positioning); +53 megaphone (marketing); +83 sound waves; +108 banner; +136 web page fills",
 "question": "+23 question mark drawn; +49 its dot; +75 rings; +84 the dot turns into a person",
 "tenk": "+20 counter runs to 10,000 with the field; +63 it drains, squares go; +73 one person left; +99 plane flies; +127 second field; +144 crossed out; +152 plane turns back",
 "one": "+0 giant 1; +5 the book lands; +11 dashed frame; the clip runs 2.2 s past the end of your cut, trim it",
}
rows = []
n = 2
for k in ["absence", "morioka", "room", "think", "positioning", "chose", "virgil", "marketing", "question", "tenk", "one"]:
    if k == "virgil":
        rows.append(("08_virgil.mp4", 1049, 241, "(his clip, with his audio)", "Place at 00:00:43:17: its audio then lines up with the Virgil audio already in your cut (checked by cross-correlation, within about 10 ms). The part you use starts on \"If I put this candle\" (00:00:45:00) and ends on \"trash\" (starts 00:00:52:22). Inside the clip: gallery +3.6 s, art +5.5 s, garage +7.7 s, trash +9.2 s."))
    else:
        b = beats[k]; num = {"absence":2,"morioka":3,"room":4,"think":5,"positioning":6,"chose":7,"marketing":9,"question":10,"tenk":11,"one":12}[k]
        rows.append((f"{num:02d}_{k}.mp4", b["from"], b["dur"], say[k], inside[k]))
with open(f"{out}/timing.csv", "w") as f:
    f.write("file,place_at_timecode,end_timecode,frames,seconds,what_he_says,inside_the_clip\n")
    for name, a, d, t, i in rows:
        f.write(f'{name},{tc(a)},{tc(a+d)},{d},{d/FPS:.2f},"{t}","{i}"\n')
with open(f"{out}/timing.md", "w") as f:
    f.write("# Where each clip goes in One-Book-Reel-Cut (23.976 fps, 24 base timecode)\n\n")
    f.write("| file | place at | ends | frames | s | he says | what happens inside (+frames from the clip start) |\n|---|---|---|---|---|---|---|\n")
    for name, a, d, t, i in rows:
        f.write(f"| {name} | {tc(a)} | {tc(a+d)} | {d} | {d/FPS:.2f} | {t} | {i} |\n")
    f.write("\nHook (0:00 to 2:04) and \"This guy said this.\" (43:06 to 45:03) are you on camera: no clip.\n")
print(open(f"{out}/timing.md").read())
