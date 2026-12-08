// Sound cues for the Collage cut. Serene, natural, pure (D-234): soft paper sounds only, few of them, each on the frame its
// picture lands (style/09: "SFX on the exact landing frame"), computed from the same word timings as the scenes.
// `scripts/collage-audio.py` turns this plan into one mastered mix:
//   npx esbuild src/projects/one-book/collage/cues.ts --bundle --platform=node --format=cjs --outfile=out/cues.cjs
//   node -e "process.stdout.write(JSON.stringify(require('./out/cues.cjs').AUDIO_PLAN))" > out/cues.json
//   python3 -I scripts/collage-audio.py out/cues.json
import { TL, TOTAL, FPS, tl, wf, V_FROM, V_CLIP, V_INTRO, clipFrame } from "./timeline";

export type Kind = "place" | "set" | "slide" | "rustle" | "air" | "draw" | "chime";
export type Cue = { f: number; k: Kind; g: number; p: number };

const cues: Cue[] = [];
const add = (f: number, k: Kind, g = 0, p = 0) => { cues.push({ f: Math.round(f), k, g, p }); };
/** Absolute frame of a word in a beat. */
const at = (id: string, key: string, n = 0, off = 0) => tl(id).from + wf(tl(id), key, n) + off;
const start = (id: string, off = 0) => tl(id).from + off;

// every beat turns over on a breath of air that settles on the cut
TL.forEach((b, i) => { if (i > 0) add(b.from, "air"); });

// 1 hook: the book is set down, the tag is placed
add(0, "set", -2);
add(at("cold-open", "Tokyo"), "place");

// 2 flex: seven days, one book across the week, half the itineraries
add(start("flex"), "rustle");
add(at("flex", "one", 1), "slide"); add(at("flex", "one", 1, 4), "set", -4);
add(at("flex", "somehow"), "place");
add(at("flex", "half", 0, -6), "rustle");
add(at("flex", "Design"), "chime", 0, 0);
add(at("flex", "Tokyo"), "place", -2);

// 3 problem: the bars
add(at("problem", "bookstores"), "place", -2);
add(at("problem", "Japan"), "slide"); add(at("problem", "Japan", 0, 4), "set", -4);
add(at("problem", "21"), "place", -3);
add(at("problem", "Today"), "slide"); add(at("problem", "Today", 0, 4), "set", -5);
add(at("problem", "about"), "draw"); add(at("problem", "half"), "place", -2);

// 4 usual fix: spines, shelves, the till
const uf = (k: string, n = 0) => at("usual-fix", k, n);
add(start("usual-fix"), "slide", -4);
add(uf("More"), "rustle"); add(uf("more", 1), "rustle", 1); add(uf("more", 2), "slide"); add(uf("more", 2) + 6, "rustle", -2); add(uf("more", 2) + 21, "place", -2);

// 5 jam
const j = (k: string, n = 0, off = 0) => at("jam", k, n, off);
add(j("famous"), "place", -2); add(j("more"), "place", -2); add(j("buy"), "place", -2); add(j("2000"), "place", -2);
add(j("choice"), "rustle", -2);
add(j("jam"), "slide"); add(j("jam", 0, 4), "rustle", -2);
add(j("24", 0, -4), "slide", -3); add(j("24", 0, -2), "place", -2); add(j("24", 0, 2), "rustle", -2);
add(j("3"), "set", -5); add(j("3", 0, 4), "chime", 0, 1);
add(j("6", 0, -2), "place", -2); add(j("6"), "rustle", -2); add(j("6", 0, 2), "rustle", -4);
add(j("30"), "set", -5); add(j("30", 0, 2), "chime", 1, 2);

// 6 the footnote and the empty-handed line
add(at("asterisk", "study"), "place", -2); add(at("asterisk", "replicate"), "set", -4);
add(at("asterisk", "bookstore"), "place", -2); add(at("asterisk", "empty"), "slide"); add(at("asterisk", "empty", 0, 1), "slide", -3);
add(at("asterisk", "empty", 0, 5), "set", -5);

// 7 Morioka
const m = (k: string, n = 0, off = 0) => at("morioka", k, n, off);
add(m("Morioka"), "place", -2); add(m("Morioka", 0, 8), "place", -5);
add(m("2015"), "place"); add(m("opened", 0, -6), "slide", -2);
add(m("Jinza", 0, -8), "slide", -2); add(m("Jinza"), "place", -3);
add(m("building", 0, -12), "draw", -2); add(m("building", 0, -8), "slide", -2); add(m("1929"), "place");
add(m("His", 0, 2), "slide"); add(m("His", 0, 6), "slide", -3);
add(m("single"), "place", -2); add(m("single", 1), "place", -2); add(m("single", 1, 2), "set", -3); add(m("single", 1, -2), "draw", -3);

// 8 room
const r = (k: string, n = 0, off = 0) => at("room", k, n, off);
add(start("room"), "rustle", -2); add(start("room", 10), "place", -4);
add(r("book"), "place"); add(r("book", 0, 2), "place", -4);
add(r("rebuilds"), "air", 2); add(r("rebuilds", 0, 4), "slide", -2); add(r("rebuilds", 0, 10), "slide", -3); add(r("rebuilds", 0, 16), "slide", -4);
add(r("rebuilds", 0, 14), "place", -3); add(r("rebuilds", 0, 20), "place", -5);
add(r("cookbook", 0, -8), "slide"); add(r("ceramics", 0, -8), "rustle", -2); add(r("cookbook", 0, 14), "place", -3);
add(r("photo", 0, -8), "slide"); add(r("photo", 0, -5), "rustle"); add(r("photo", 0, 12), "place", -3);
add(r("Sometimes", 0, -4), "slide"); add(r("Sometimes", 0, 2), "place", -2);
add(r("talking", 0, 2), "place", -5); add(r("whoever", 0, 2), "place", -5); add(r("walks", 0, 2), "place", -5);

// 9 Virgil: his voice carries it, so almost nothing here
const v = tl("virgil");
add(v.from + 6, "place", -2);
add(clipFrame(7.7), "place", -4); add(clipFrame(11.16), "set", -4); add(clipFrame(12.78), "place", -4); add(clipFrame(14.9), "set", -4);

// 10 point
const p = (k: string, n = 0, off = 0) => at("point", k, n, off);
add(start("point"), "place", -2); add(start("point", 10), "place", -3); add(start("point", 12), "set", -4);
add(p("Morioka"), "place", -2); add(p("Morioka", 0, 10), "place", -3); add(p("Morioka", 0, 14), "set", -1);

// 11 turn
const t = (k: string, n = 0, off = 0) => at("turn", k, n, off);
add(start("turn"), "rustle", -2);
add(t("10"), "place", -2);
add(t("only", 0, -2), "air", 2); add(t("only", 0, 18), "set", -3); add(t("only", 0, 20), "draw", -2);

// 12 landing: the photograph, the line, the book, then frame 0 again
const l = (k: string, n = 0, off = 0) => at("landing", k, n, off);
const loopAt = tl("landing").from + tl("landing").dur - 26;
add(l("destination", 0, 6), "slide"); add(l("destination", 0, 8), "set", -5);
add(l("You", 1), "place", -2); add(l("by", 1), "place", -2); add(l("choosing"), "set", -2); add(l("choosing", 0, 2), "chime", 0, 2);
add(loopAt, "air", 2); add(loopAt, "set", -3); add(loopAt + 6, "place", -3);

cues.sort((a, b) => a.f - b.f);

/** Everything the audio script needs. Frames are reel frames at 24 fps. */
export const AUDIO_PLAN = {
  fps: FPS,
  total: TOTAL,
  /** Tobias's own voice-over, already cut and placed on the reel's timeline by scripts/own-voice.py (silent in Virgil's gap) */
  voiceFile: "public/one-book/own/voice-own.flac",
  voice: [{ src: 0, end: 1e9, dst: 0 }],
  clip: { src: V_FROM, dur: V_CLIP, dst: tl("virgil").from + V_INTRO },
  /** the last second and a half rises (style/09) */
  endFrame: TOTAL,
  cues,
};
