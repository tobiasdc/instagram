// Sound-effect cues for the Collage cut. Every cue sits on the frame its picture lands (style/09: "SFX on the exact landing frame"),
// computed from the same word timings as the scenes, so a change in the voice-over moves the sound with the picture.
// `scripts/collage-audio.py` turns this plan into one mastered mix:
//   npx esbuild src/projects/one-book/collage/cues.ts --bundle --platform=node --format=cjs --outfile=out/cues.cjs
//   node -e "process.stdout.write(JSON.stringify(require('./out/cues.cjs').AUDIO_PLAN))" > out/cues.json
//   python3 -I scripts/collage-audio.py out/cues.json
import { TL, TOTAL, FPS, tl, wf, V_FROM, V_INTRO, V_CLIP, orig, clipFrame } from "./timeline";

export type Kind = "pop" | "tick" | "slide" | "whoosh" | "swish" | "slam" | "thud" | "draw" | "ding" | "note" | "riser";
export type Cue = { f: number; k: Kind; g: number; p: number };

const cues: Cue[] = [];
const add = (f: number, k: Kind, g = 0, p = 0) => { cues.push({ f: Math.round(f), k, g, p }); };
/** `n` cues of one kind, `step` frames apart, pitch climbing by `dp` steps of the scale. */
const run = (f: number, n: number, step: number, k: Kind, g = 0, p0 = 0, dp = 0) => { for (let i = 0; i < n; i++) add(f + i * step, k, g, p0 + i * dp); };
/** Absolute frame of a word in a beat. */
const at = (id: string, key: string, n = 0, off = 0) => tl(id).from + wf(tl(id), key, n) + off;
const start = (id: string, off = 0) => tl(id).from + off;

// every beat arrives on a whoosh that lands on the cut
TL.forEach((b, i) => { if (i > 0) add(b.from, "whoosh"); });

// 1 hook
add(0, "slam", -2);
add(at("cold-open", "Tokyo"), "pop");

// 2 flex: seven days, one book across the week, half the itineraries
run(start("flex"), 7, 2, "tick", 0, 0, 1);
add(at("flex", "one", 1), "slide"); add(at("flex", "one", 1, 4), "thud", -4);
add(at("flex", "somehow"), "pop");
run(at("flex", "half", 0, -6), 10, 2, "tick", -2, 0, 0);
run(at("flex", "Design"), 5, 3, "note", 0, 0, 1);
add(at("flex", "Tokyo"), "pop");

// 3 problem: the bars
add(at("problem", "bookstores"), "pop");
add(at("problem", "Japan"), "slide"); add(at("problem", "Japan", 0, 4), "thud", -3);
add(at("problem", "21"), "pop", -2);
add(at("problem", "Today"), "slide"); add(at("problem", "Today", 0, 4), "thud", -3);
add(at("problem", "about"), "draw"); add(at("problem", "half"), "pop");

// 4 usual fix: spines, shelves, the till
const uf = (k: string, n = 0) => at("usual-fix", k, n);
add(start("usual-fix"), "slide", -4); add(start("usual-fix", 3), "pop", -2);
run(uf("More"), 9, 2, "tick", 0, 0, 0);
run(uf("more", 1), 11, 2, "tick", 0, 2, 0);
add(uf("more", 2), "slide"); run(uf("more", 2) + 3, 6, 3, "pop", -2, 0, 0); add(uf("more", 2) + 21, "ding");

// 5 jam
const j = (k: string, n = 0, off = 0) => at("jam", k, n, off);
add(j("famous"), "pop"); add(j("more"), "pop"); add(j("buy"), "pop"); add(j("2000"), "pop");
run(j("choice"), 3, 3, "pop", -3, 0, 0);
add(j("jam"), "slide"); run(j("jam"), 11, 2, "tick", 0, 0, 0);
add(j("24", 0, -4), "slide", -2); add(j("24", 0, -2), "pop"); run(j("24", 0, 2), 11, 3, "tick", -2, 0, 0);
add(j("3"), "slam", -2); run(j("3"), 3, 4, "note", 2, 5, 2);
add(j("6", 0, -2), "pop"); run(j("6"), 6, 2, "pop", -3, 0, 0); run(j("6", 0, 2), 11, 3, "tick", -2, 0, 0);
add(j("30"), "slam", -2); run(j("30"), 13, 2, "note", 0, 0, 1);

// 6 empty-handed
add(at("asterisk", "bookstore"), "pop"); add(at("asterisk", "empty"), "slide"); add(at("asterisk", "empty", 0, 1), "slide", -2);
add(at("asterisk", "empty", 0, 5), "thud", -5);

// 7 Morioka
const m = (k: string, n = 0, off = 0) => at("morioka", k, n, off);
add(m("Morioka"), "pop"); add(m("Morioka", 0, 8), "pop", -3);
add(m("2015"), "pop"); add(m("opened", 0, -6), "slide");
add(m("Jinza", 0, -8), "slide"); add(m("Jinza"), "pop");
add(m("building", 0, -12), "draw"); add(m("building", 0, -8), "slide"); add(m("1929"), "pop");
add(m("His", 0, 2), "slide"); add(m("His", 0, 6), "slide", -2);
add(m("single"), "pop"); add(m("single", 1), "pop"); add(m("single", 1, 2), "thud", -2); add(m("single", 1, -2), "draw", -2);

// 8 room
const r = (k: string, n = 0, off = 0) => at("room", k, n, off);
run(start("room"), 5, 2, "tick", 0, 0, 1); add(start("room", 10), "pop", -3);
add(r("book"), "pop"); add(r("book", 0, 2), "pop", -3);
add(r("rebuilds"), "swish"); add(r("rebuilds", 0, 2), "pop");
run(r("rebuilds", 0, 4), 3, 6, "slide", -2); add(r("rebuilds", 0, 14), "pop"); add(r("rebuilds", 0, 20), "pop", -3);
add(r("cookbook", 0, -8), "slide"); run(r("ceramics", 0, -8), 6, 3, "note", 0, 0, 1); add(r("cookbook", 0, 14), "pop");
add(r("photo", 0, -8), "slide"); run(r("photo", 0, -5), 8, 3, "tick", -1, 0, 1); add(r("photo", 0, 12), "pop");
add(r("Sometimes", 0, -4), "slide"); add(r("Sometimes", 0, 2), "pop");
add(r("talking", 0, 2), "pop", -2); add(r("whoever", 0, 2), "pop", -2); add(r("walks", 0, 2), "pop", -2);

// 9 Virgil: his voice carries it, so the effects are few and land on his words
const v = tl("virgil");
add(v.from + 6, "pop");
add(clipFrame(7.7), "pop"); add(clipFrame(7.7), "swish", -2);
add(clipFrame(11.16), "slam"); add(clipFrame(11.16), "swish", -2);
add(clipFrame(12.78), "pop"); add(clipFrame(12.78), "swish", -2);
add(clipFrame(14.9), "slam"); add(clipFrame(14.9), "swish", -2);

// 10 point
const p = (k: string, n = 0, off = 0) => at("point", k, n, off);
run(start("point"), 3, 4, "pop", -3, 0, 2); add(start("point", 10), "pop"); add(start("point", 12), "slam", -4);
run(p("Morioka"), 3, 4, "pop", -3, 0, 2); add(p("Morioka", 0, 10), "pop"); add(p("Morioka", 0, 14), "slam");

// 11 turn
const t = (k: string, n = 0, off = 0) => at("turn", k, n, off);
run(start("turn"), 6, 2, "tick", 0, 0, 1);
add(t("10"), "pop");
add(t("only", 0, 18), "riser"); add(t("only", 0, 18), "thud"); add(t("only", 0, 20), "draw");

// 12 landing: the photograph, the line, the book, then frame 0 again
const l = (k: string, n = 0, off = 0) => at("landing", k, n, off);
const loopAt = tl("landing").from + tl("landing").dur - 26;
add(l("destination", 0, 6), "slide"); add(l("destination", 0, 8), "thud", -4);
add(l("You", 1), "pop"); add(l("by", 1), "pop"); add(l("choosing"), "slam");
add(loopAt, "riser", -2); add(loopAt, "slam", -2); add(loopAt + 6, "pop");

cues.sort((a, b) => a.f - b.f);

/** Everything the audio script needs. Frames are reel frames at 24 fps. */
export const AUDIO_PLAN = {
  fps: FPS,
  total: TOTAL,
  /** Kokoro's voice-over (24 kHz) is cut around Virgil's clip: [from frame in the voice file, to frame, placed at frame] */
  voice: [
    { src: 0, end: tl("virgil").from + V_INTRO, dst: 0 },
    { src: orig.from + orig.dur, end: 1e9, dst: tl("virgil").from + V_INTRO + V_CLIP },
  ],
  clip: { src: V_FROM, dur: V_CLIP, dst: tl("virgil").from + V_INTRO },
  /** the last second and a half rises (style/09) */
  endFrame: TOTAL,
  cues,
};
