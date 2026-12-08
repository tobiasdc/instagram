// Timing for the Collage cut: no React in here, so the audio script can import it too (esbuild bundle -> JSON).
// It mirrors the Virgil re-timing of the Studio cut (D-224): Kokoro's intro, then his own 222 frames, every later beat +33.
import { BEATS, Beat } from "../timing";

export const FPS = 24;

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9%]/g, "");
/** Local frame (inside its beat) of the nth word that starts with `key`. */
export const wf = (b: Beat, key: string, n = 0) => {
  const k = norm(key);
  const hits = b.words.filter((w) => norm(w.w).startsWith(k));
  return (hits[n] ?? hits[hits.length - 1] ?? { f: 0 }).f;
};

export const VIRGIL_SRC = "one-book/assets/virgil-clip.mp4";
export const V_FROM = 179;   // frames into the source (7.46 s), a breath before "if I put this candle"
export const V_INTRO = 62;   // Kokoro: "The designer Virgil Abloh once put it like this."
export const V_CLIP = 222;   // his line, 7.7 s to 16.3 s of the source, plus a breath
export const orig = BEATS.find((b) => b.id === "virgil")!;
const DELTA = V_INTRO + V_CLIP - orig.dur;
export const TL: Beat[] = BEATS.map((b) => (b.id === "virgil" ? { ...b, dur: V_INTRO + V_CLIP } : b.from > orig.from ? { ...b, from: b.from + DELTA } : b));
export const TOTAL = TL[TL.length - 1].from + TL[TL.length - 1].dur;
export const tl = (id: string) => TL.find((b) => b.id === id)!;

/** A frame of the clip's source (seconds in the source) as a frame of the reel. */
export const clipFrame = (sec: number) => tl("virgil").from + V_INTRO + Math.round((sec - V_FROM / FPS) * FPS);

/**
 * Subtitles, written by hand so they break on clauses (D-229). [word key, nth hit, text | null, frame offset].
 * `null` clears the caption: used where the label on screen already says it (10,000 books, 30% did, the room line).
 * Spelling matches the labels: flavors.
 */
type Sub = [string, number, string | null, number?];
const SUBS: Record<string, Sub[]> = {
  "cold-open": [["this", 0, "This bookstore in Tokyo"], ["sells", 0, "sells exactly one book."]],
  flex: [["not", 0, "Not one book at a time."], ["one", 1, "One book, for a whole week."], ["and", 0, "And somehow, it's on half"], ["the", 0, "the design world's Tokyo itinerary."]],
  problem: [
    ["to", 0, "To see why that's strange,"], ["look", 0, "look at how bookstores are doing."], ["japan", 0, "Japan had around 21,000 of them"],
    ["at", 1, "at the start of the century."], ["today", 0, "Today, it's about half that."],
  ],
  "usual-fix": [["and", 0, "And the ones that survive"], ["mostly", 0, "mostly do the same thing."], ["more", 0, "More titles,"], ["more", 1, "more shelves,"], ["more", 2, "more stuff at the checkout."]],
  jam: [
    ["which", 0, "Which is odd,"], ["because", 0, "because a famous experiment"], ["suggests", 0, "suggests more choice"], ["can", 0, "can make us buy less."],
    ["in", 0, "In a study published in 2000,"], ["researchers", 0, "researchers set up a jam table"], ["in", 2, "in a supermarket."],
    ["with", 0, "With 24 flavors,"], ["3", 0, "3% of shoppers bought a jar."], ["with", 1, "With 6 flavors,"], ["30", 0, null],
  ],
  asterisk: [["anyone", 0, "Anyone who has walked out of a bookstore"], ["empty", 0, "empty-handed knows the feeling."]],
  morioka: [
    ["yashiyuki", 0, "Yoshiyuki Morioka went the other way."], ["in", 0, "In 2015,"], ["he", 0, "he opened a shop in Ginza,"], ["in", 2, "in one small room"],
    ["of", 0, "of a building from 1929."], ["his", 0, "His idea: a single room,"], ["single", 1, "a single book.", -1],
  ],
  room: [
    ["every", 0, "Every week, a new book."], ["and", 0, "And every week,"], ["the", 0, "the room rebuilds itself around it."],
    ["cookbook", 0, "A cookbook brings ceramics.", -2], ["photo", 0, "A photobook brings prints on the walls.", -4],
    ["sometimes", 0, "Sometimes the author is just sitting there,"], ["talking", 0, "talking to whoever walks in."],
  ],
  point: [["most", 0, "Most stores try to sell you the candle."], ["morioka", 0, null]],
  turn: [["and", 0, "And here's the thing,"], ["you", 0, "you can't design a room around"], ["10", 0, null], ["you", 1, "you can only do it for one."]],
  landing: [["you", 0, "You don't become a destination"], ["by", 0, "by carrying everything."], ["you", 1, null]],
};

export type SubWord = { w: string; at: number };
export type Chunk = { text: string | null; at: number; words: SubWord[]; beat: string };

/** Index of the nth word of a beat that starts with `key` (the same hit `wf` uses). */
const wi = (b: Beat, key: string, n = 0) => {
  const k = norm(key), hits: number[] = [];
  b.words.forEach((w, i) => { if (norm(w.w).startsWith(k)) hits.push(i); });
  return hits[n] ?? hits[hits.length - 1] ?? 0;
};

/** The words of a chunk, each with the frame it is said: real word times when the tokens line up, spread between the first and last token when not. */
const wordTimes = (b: Beat, text: string, a: number, z: number): SubWord[] => {
  const words = text.split(" "), tok = b.words.slice(a, z);
  if (!tok.length) return words.map((w) => ({ w, at: b.from }));
  if (tok.length === words.length) return words.map((w, k) => ({ w, at: b.from + tok[k].f }));
  const f0 = tok[0].f, f1 = tok[tok.length - 1].f;
  return words.map((w, k) => ({ w, at: b.from + Math.round(f0 + ((f1 - f0) * k) / Math.max(1, words.length - 1)) }));
};

/** Virgil's own words are timed from the clip: spread over the stretch he speaks, with room left for his pause. */
const spread = (text: string, s0: number, s1: number): SubWord[] => {
  const words = text.split(" ");
  return words.map((w, k) => ({ w, at: s0 + Math.round((s1 - s0) * 0.8 * (k / words.length)) }));
};

export const chunks: Chunk[] = (() => {
  const out: Chunk[] = [];
  TL.forEach((b) => {
    if (b.id === "virgil") {
      const intro = "The designer Virgil Abloh once put it like this.";
      out.push({ text: intro, at: b.from, words: wordTimes(b, intro, 0, intro.split(" ").length), beat: b.id });
      const lines: [number, string, number][] = [
        [7.7, "If I put this candle in an all-white gallery space,", 11.16], [11.16, "it looks like a piece of art.", 12.78],
        [12.78, "If I put it in a garage,", 14.9], [14.9, "it looks like a piece of trash.", 16.3],
      ];
      lines.forEach(([a, text, z]) => out.push({ text, at: clipFrame(a), words: spread(text, clipFrame(a), clipFrame(z)), beat: b.id }));
      return;
    }
    const subs = SUBS[b.id] ?? [];
    const starts = subs.map(([key, n, , off = 0]) => wi(b, key, n) - (off < 0 ? 1 : 0));
    subs.forEach(([key, n, text, off = 0], i) => {
      if (text === null) { out.push({ text: null, at: b.from + wf(b, key, n) + off, words: [], beat: b.id }); return; }
      const z = starts[i + 1] ?? b.words.length;
      const words = wordTimes(b, text, starts[i], z);
      out.push({ text, at: words[0].at, words, beat: b.id });
    });
  });
  return out;
})();
