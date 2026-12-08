// Sound cues for "The Question" (D-248). Same sound as the first version (D-234): serene, natural, pure, soft paper sounds only, few of
// them, each on the frame its picture lands (style/09), computed from the same word timings as the scenes.
//   npx esbuild src/projects/one-book/question/cues-q.ts --bundle --platform=node --format=cjs --outfile=out/cues-q.cjs
//   node -e "process.stdout.write(JSON.stringify(require('./out/cues-q.cjs').AUDIO_PLAN))" > out/cues-q.json
//   python3 -I scripts/collage-audio.py out/cues-q.json
import { TL, TOTAL, FPS, tl, wf } from "./timeline";

export type Kind = "place" | "set" | "slide" | "rustle" | "air" | "draw" | "chime";
export type Cue = { f: number; k: Kind; g: number; p: number };

const cues: Cue[] = [];
const add = (f: number, k: Kind, g = 0, p = 0) => { cues.push({ f: Math.round(f), k, g, p }); };
/** Absolute frame of a word in a beat. */
const at = (id: string, key: string, n = 0, off = 0) => tl(id).from + wf(tl(id), key, n) + off;
const start = (id: string, off = 0) => tl(id).from + off;

// every beat turns over on a breath of air that settles on the cut
TL.forEach((b, i) => { if (i > 0) add(b.from, "air"); });

// HOOK: the book is set down, the tag is placed
add(0, "set", -2);
add(at("hook", "Tokyo"), "place");

// SETUP: the shops, five of them gone, the designers' routes, the room, the dig
const s = (k: string, n = 0, off = 0) => at("setup", k, n, off);
add(s("Half"), "rustle", -2); add(s("Half", 0, 8), "rustle", -4);
add(s("vanished", 0, -2), "slide", -3); add(s("vanished"), "set", -3); add(s("vanished", 0, 4), "place", -4);
add(s("designers"), "place", -2); add(s("designers", 0, 5), "place", -4); add(s("designers", 0, 8), "place", -5);
add(s("fly"), "draw", -2); add(s("fly", 0, 3), "draw", -3); add(s("fly", 0, 6), "draw", -3);
add(s("single"), "place"); add(s("Ginza"), "place", -2);
add(s("went"), "set", -2); add(s("digging"), "slide", -2); add(s("digging", 0, 2), "place", -4); add(s("digging", 0, 4), "slide", -4);
add(s("digging", 0, 8), "place", -6); add(s("digging", 0, 10), "place", -6);

// PROOF 1: the market, 21,000 shops, half gone, the survivors
const m = (k: string, n = 0, off = 0) => at("markets", k, n, off);
add(m("First"), "place", -2);
add(m("Japan"), "slide"); add(m("Japan", 0, 4), "set", -4);
add(m("21"), "place", -3);
add(m("century"), "place", -4);
add(m("Today"), "slide"); add(m("Today", 0, 4), "set", -5);
add(m("half", 0, -6), "draw"); add(m("half"), "place", -2);
add(m("survivors"), "place", -3);

// PROOF 1: and the survivors add more: spines, shelves, the till (same as the first version)
const uf = (k: string, n = 0) => at("usual-fix", k, n);
add(start("usual-fix"), "slide", -4);
add(uf("More"), "rustle"); add(uf("more", 1), "rustle", 1); add(uf("more", 2), "slide"); add(uf("more", 2) + 6, "rustle", -2); add(uf("more", 2) + 21, "place", -2);

// PROOF 2: choice has a ceiling
const c = (k: string, n = 0, off = 0) => at("choice", k, n, off);
add(c("Second"), "place", -2);
add(c("Choice"), "place", -2); add(c("Choice", 0, 4), "rustle", -2); add(c("Choice", 0, 14), "rustle", -3); add(c("Choice", 0, 22), "rustle", -4);
add(c("ceiling", 0, -4), "place", -3); add(c("ceiling"), "slide"); add(c("ceiling", 0, 3), "set", -3);

// PROOF 2: the supermarket study
const j = (k: string, n = 0, off = 0) => at("study", k, n, off);
add(j("supermarket"), "place", -2); add(j("supermarket", 0, 3), "rustle", -2); add(j("study"), "place", -2); add(j("2000"), "place", -2);
add(j("24", 0, -8), "slide", -3); add(j("24", 0, -2), "place", -2); add(j("24", 0, 2), "rustle", -2);
add(j("3"), "set", -5); add(j("3", 0, 4), "chime", 0, 1);
add(j("six", 0, -2), "place", -2); add(j("six"), "rustle", -2); add(j("six", 0, 2), "rustle", -4);
add(j("30"), "set", -5); add(j("30", 0, 2), "chime", 1, 2);

// PROOF 2: still debated
const d = (k: string, n = 0, off = 0) => at("debate", k, n, off);
add(d("Psychologists"), "place", -2); add(d("still"), "place", -3); add(d("debate"), "slide", -2); add(d("debate", 0, 6), "set", -4); add(d("numbers"), "place", -3);

// PROOF 3: the surprise
const u = (k: string, n = 0, off = 0) => at("surprise", k, n, off);
add(u("Third"), "place", -2); add(u("surprise"), "place", -3);
add(u("Morioka"), "place", -2); add(u("Morioka", 0, 8), "place", -5);
add(u("put"), "slide", -2); add(u("put", 0, 3), "place", -4); add(u("title"), "set", -2);
add(u("1929", 0, -4), "slide", -3); add(u("1929"), "place", -3);
add(u("Ginza", 0, -6), "slide", -3); add(u("Ginza"), "place", -3);

// PROOF 3: the room that rebuilds every week (the first version's room, on the new words)
const r = (k: string, n = 0, off = 0) => at("room", k, n, off);
add(start("room"), "rustle", -2); add(start("room", 10), "place", -4);
add(r("rebuilds"), "air", 2); add(r("rebuilds", 0, 4), "slide", -2); add(r("rebuilds", 0, 10), "slide", -3); add(r("rebuilds", 0, 16), "slide", -4);
add(r("rebuilds", 0, 14), "place", -3); add(r("rebuilds", 0, 20), "place", -5);
add(r("Ceramics", 0, -4), "slide"); add(r("Ceramics"), "rustle", -2); add(r("Ceramics", 0, 18), "place", -3);
add(r("prints", 0, -4), "slide"); add(r("prints"), "rustle"); add(r("prints", 0, 14), "place", -3);
add(r("sometimes", 0, -4), "slide"); add(r("sometimes", 0, 2), "place", -2);
add(r("sitting", 0, 2), "place", -5); add(r("there", 0, 2), "place", -5); add(r("talking", 0, 2), "place", -5);

// MECHANIC: the answer
const a = (k: string, n = 0, off = 0) => at("answer", k, n, off);
add(a("answer"), "place", -2); add(a("stocking"), "place", -2); add(a("store", 0, 2), "draw", -2);
add(a("designing"), "place", -2); add(a("room", 0, -4), "place", -3);
add(a("room"), "slide", -2); add(a("room", 0, 2), "slide", -3); add(a("room", 0, 4), "slide", -3); add(a("room", 0, 6), "slide", -4); add(a("room", 0, 8), "slide", -4);
add(a("room", 0, 10), "set", -3);

// MECHANIC: the same candle in two rooms
const o = (k: string, n = 0, off = 0) => at("object", k, n, off);
add(o("Virgil"), "place", -2);
add(o("same"), "slide", -2); add(o("same", 0, 4), "set", -4);
add(o("object", 0, 2), "draw", -3); add(o("object", 0, 6), "place", -3);
add(o("different"), "slide", -2); add(o("different", 0, 3), "place", -4); add(o("different", 0, 5), "place", -4); add(o("different", 0, 6), "set", -4);
add(o("where"), "place", -3); add(o("where", 0, 4), "place", -3);

// MECHANIC: you can't design a room around 10,000 books, only around one
const t = (k: string, n = 0, off = 0) => at("turn", k, n, off);
add(start("turn"), "rustle", -2);
add(t("10"), "place", -2);
add(t("only", 0, -2), "air", 2); add(t("only", 0, 18), "set", -3); add(t("only", 0, 20), "draw", -2);

// LANDING: one more shelf, the quieter move, clear the table, one thing, a room around it, then frame 0 again
const l = (k: string, n = 0, off = 0) => at("landing", k, n, off);
const loopAt = tl("landing").from + tl("landing").dur - 26;
add(l("stand"), "slide", -3); add(l("adding"), "rustle", -2); add(l("another"), "rustle", -2); add(l("shelf"), "rustle", -2); add(l("shelf", 0, 8), "place", -3);
add(l("quieter"), "place", -2); add(l("quieter", 0, 3), "set", -4);
add(l("Clear"), "slide", -2); add(l("Clear", 0, 4), "place", -3);
add(l("table", 0, 2), "rustle", -2); add(l("table", 0, 5), "rustle", -3); add(l("table", 0, 8), "rustle", -3); add(l("table", 0, 11), "rustle", -4);
add(l("build"), "slide", -2); add(l("room"), "slide", -2); add(l("room", 0, 2), "slide", -3); add(l("around"), "slide", -3); add(l("around", 0, 2), "place", -3);
add(loopAt, "air", 2); add(loopAt, "set", -3); add(loopAt + 6, "place", -3);

cues.sort((x, y) => x.f - y.f);

/** Everything the audio script needs. Frames are reel frames at 24 fps. */
export const AUDIO_PLAN = {
  fps: FPS,
  total: TOTAL,
  /** Tobias's voice memo, already cut and placed on the reel's timeline by scripts/own-voice-q.py */
  voiceFile: "public/one-book/question/voice-q.flac",
  voice: [{ src: 0, end: 1e9, dst: 0 }],
  clip: null,
  out: "public/one-book/question/mix-q.mp3",
  endFrame: TOTAL,
  cues,
};
