// Sound cues for the third version (D-253). Same sound as the first two (D-234): serene, natural, pure, soft paper sounds only, few of
// them, each on the frame its picture lands (style/09), computed from the same word timings as the scenes. On-camera shots have none:
// his voice is the sound there.
//   npx esbuild src/projects/one-book/third/cues-3.ts --bundle --platform=node --format=cjs --outfile=out/cues-3.cjs
//   node -e "process.stdout.write(JSON.stringify(require('./out/cues-3.cjs').AUDIO_PLAN))" > out/cues-3.json
//   python3 -I scripts/collage-audio.py out/cues-3.json
import { TL, TOTAL, FPS, tl, wf, V_FROM, V_CLIP } from "./timeline";

export type Kind = "place" | "set" | "slide" | "rustle" | "air" | "draw" | "chime";
export type Cue = { f: number; k: Kind; g: number; p: number };

const cues: Cue[] = [];
const add = (f: number, k: Kind, g = 0, p = 0) => { cues.push({ f: Math.round(f), k, g, p }); };
const at = (id: string, key: string, n = 0, off = 0) => tl(id).from + wf(tl(id), key, n) + off;
const start = (id: string, off = 0) => tl(id).from + off;

// every beat turns over on a breath of air that settles on the cut
TL.forEach((b, i) => { if (i > 0) add(b.from, "air"); });

// ABSENCE: three things the shop does not have, each struck out
const a = (k: string, n = 0, off = 0) => at("absence", k, n, off);
add(a("No"), "place", -2);
add(a("poetry"), "place", -3); add(a("section", 0, 2), "draw", -3);
add(a("wall"), "place", -3); add(a("releases", 0, 2), "draw", -3);
add(a("notebooks"), "place", -3); add(a("register"), "draw", -3);

// MORIOKA: the shop, one small room, one book a week
const m = (k: string, n = 0, off = 0) => at("morioka", k, n, off);
add(m("Morioka"), "place", -2); add(m("Morioka", 0, 2), "slide", -3);
add(m("Just", 0, -2), "slide", -2); add(m("room"), "place", -3);
add(m("Tokyo"), "place", -3);
add(m("book", 0, -6), "slide", -3); add(m("book"), "place", -2); add(m("week"), "place", -3);

// ROOM: the room that rebuilds every week (the first version's room, on his words)
const r = (k: string, n = 0, off = 0) => at("room", k, n, off);
add(start("room"), "rustle", -2); add(start("room", 10), "place", -4);
add(r("rebuilds"), "air", 2); add(r("rebuilds", 0, 4), "slide", -2); add(r("rebuilds", 0, 10), "slide", -3); add(r("rebuilds", 0, 16), "slide", -4);
add(r("rebuilds", 0, 14), "place", -3); add(r("rebuilds", 0, 20), "place", -5);
add(r("Ceramics", 0, -4), "slide"); add(r("Ceramics"), "rustle", -2); add(r("Ceramics", 0, 18), "place", -3);
add(r("prints", 0, -4), "slide"); add(r("prints"), "rustle"); add(r("prints", 0, 14), "place", -3);
add(r("sometimes", 0, -4), "slide"); add(r("sometimes", 0, 2), "place", -2);
add(r("sitting", 0, 2), "place", -5); add(r("right", 0, 2), "place", -5); add(r("there", 0, 2), "place", -5);

// THINK: on camera, then the map and the shop he would go to
const th = tl("think"), camEnd = th.cam[0].dur;
add(th.from + camEnd, "air", 1);
add(th.from + wf(th, "go", 2) - 6, "slide", -3); add(th.from + wf(th, "go", 2), "draw", -2);
add(th.from + wf(th, "Morioka"), "place", -2); add(th.from + wf(th, "Shoten"), "set", -4);

// POSITIONING: for everyone, flattened into inventory, for no one
const p = (k: string, n = 0, off = 0) => at("positioning", k, n, off);
add(p("That", 0, 2), "place", -4); add(p("real"), "place", -2);
add(p("brands"), "rustle", -2); add(p("try"), "rustle", -3); add(p("be"), "rustle", -3);
add(p("everyone"), "place", -2); add(p("everyone", 0, 4), "set", -4);
add(p("flattened", 0, -4), "slide", -2); add(p("flattened"), "set", -1); add(p("flattened", 0, 3), "place", -3);
add(p("inventory"), "place", -2);
add(p("You", 1), "slide", -3); add(p("no"), "place", -2); add(p("one", 0, 2), "set", -4);

// CHOSE: one thing, exceptional, a store, a destination
const c = (k: string, n = 0, off = 0) => at("chose", k, n, off);
add(c("Morioka"), "place", -3); add(c("chose"), "slide", -2); add(c("chose", 0, 3), "set", -4); add(c("thing"), "place", -2);
add(c("exceptional"), "place", -2);
add(c("store"), "place", -3); add(c("store", 0, 6), "draw", -3);
add(c("destination", 0, -2), "slide", -2); add(c("destination"), "set", -2); add(c("destination", 0, 3), "chime", 0, 2);

// VIRGIL: the candle in a gallery and in a garage (Virgil's own voice is mixed in from the clip)
const vg = tl("virgil"), L = (s: number) => vg.from + vg.intro + Math.round((s - V_FROM / FPS) * FPS);
add(vg.from + vg.intro, "slide", -3); add(vg.from + vg.intro + 3, "place", -3);
add(L(7.7), "place", -4); add(L(11.16), "slide", -3); add(L(11.16) + 3, "set", -4);
add(L(12.78), "place", -4); add(L(14.9), "slide", -3); add(L(14.9) + 3, "set", -4);

// MARKETING: positioning is not marketing: a slogan, new text on the website
const k = (key: string, n = 0, off = 0) => at("marketing", key, n, off);
add(k("Most"), "place", -2); add(k("positioning"), "place", -2);
add(k("marketing"), "slide", -2); add(k("marketing", 0, 3), "set", -3);
add(k("sound"), "place", -3); add(k("slogan"), "place", -3);
add(k("new"), "slide", -2); add(k("new", 0, 4), "set", -4); add(k("website", 0, -8), "rustle", -4); add(k("website", 0, -5), "rustle", -4); add(k("website", 0, -2), "rustle", -4);

// TEN THOUSAND: nobody remembers, nobody flies
const t = (key: string, n = 0, off = 0) => at("tenk", key, n, off);
add(t("you"), "place", -3); add(t("10,000"), "place", -2); add(t("nobody", 1), "place", -3);
add(t("things"), "rustle", -2); add(t("things", 0, 4), "rustle", -3); add(t("things", 0, 8), "rustle", -3); add(t("things", 0, 12), "rustle", -4);
add(t("remember"), "set", -3); add(t("remember", 0, 2), "place", -3);
add(t("fly"), "draw", -2); add(t("world"), "place", -3);
add(t("different"), "draw", -2); add(t("different", 0, 3), "draw", -2); add(t("different", 0, 6), "set", -3);

// ONE: the cut to the one book on the word
const one = tl("one"), oneAt = one.from + wf(one, "one") - 1;
add(oneAt, "set", -1); add(oneAt + 3, "place", -3); add(oneAt + 4, "chime", 0, 1);

cues.sort((x, y) => x.f - y.f);

/** Everything the audio script needs. Frames are reel frames at 24 fps. */
export const AUDIO_PLAN = {
  fps: FPS,
  total: TOTAL,
  /** Tobias's voice memo, already cut and placed on the reel's timeline by scripts/own-voice-3.py (silent in Virgil's gap) */
  voiceFile: "public/one-book/third/voice-3.flac",
  voice: [{ src: 0, end: 1e9, dst: 0 }],
  clip: { src: V_FROM, dur: V_CLIP, dst: vg.from + vg.intro },
  out: "public/one-book/third/mix-3.mp3",
  endFrame: TOTAL,
  cues,
};
