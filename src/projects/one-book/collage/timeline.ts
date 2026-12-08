// Timing for the Collage cut: no React in here, so the audio script can import it too (esbuild bundle -> JSON).
// The voice-over is Tobias's own (D-237): scripts/own-voice.py cuts it from his takes and writes ../own/timing-own.ts.
// Virgil's clip sits in the middle of the timeline with its own 222 frames.
import { Beat } from "../timing";
import { OWN_BEATS, OWN_TOTAL } from "../own/timing-own";

export const FPS = 24;

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9%]/g, "");

/**
 * The scenes were drawn for the script. He says some of it in his own words, so a scene's cue word can point at the word he
 * says instead: scene key -> [word he says, nth hit (negative: counted from the end)].
 */
export const ALIAS: Record<string, Record<string, [string, number]>> = {
  jam: { "6": ["six", 0] },
  morioka: { jinza: ["ginza", 0] },
};

export const aliased = (b: Beat, k: string) => !!ALIAS[b.id]?.[norm(k)];
const hits = (b: Beat, k: string) => b.words.filter((w) => norm(w.w).startsWith(k));
/** Local frame (inside its beat) of the nth word that starts with `key`. */
export const wf = (b: Beat, key: string, n = 0) => {
  const k = norm(key), al = ALIAS[b.id]?.[k];
  if (al) {
    const t = hits(b, norm(al[0])), i = al[1] < 0 ? t.length + al[1] : al[1];
    return (t[i] ?? t[t.length - 1] ?? { f: 0 }).f;
  }
  const h = hits(b, k);
  return (h[n] ?? h[h.length - 1] ?? { f: 0 }).f;
};

export const VIRGIL_SRC = "one-book/assets/virgil-clip.mp4";
export const V_FROM = 179;   // frames into the source (7.46 s), a breath before "if I put this candle"
export const V_CLIP = 222;   // his line, 7.7 s to 16.3 s of the source, plus a breath

export type CamShot = { src: number; dur: number; file: string };
export type OBeat = Beat & { cam: CamShot | null };
const virgilIntro = OWN_BEATS.find((b) => b.clip)!;
export const V_INTRO = virgilIntro.dur;   // Tobias on camera: "Virgil Abloh once said it like this."

export const TL: OBeat[] = OWN_BEATS.map((b) => ({
  id: b.id, from: b.from, dur: b.dur + (b.clip ? V_CLIP : 0), text: b.words.map((w) => w.w).join(" "), words: b.words, cam: b.cam,
}));
export const TOTAL = OWN_TOTAL;
export const tl = (id: string) => TL.find((b) => b.id === id)!;

/** A frame of the clip's source (seconds in the source) as a frame of the reel. */
export const clipFrame = (sec: number) => tl("virgil").from + V_INTRO + Math.round((sec - V_FROM / FPS) * FPS);

/**
 * Subtitles (D-229, D-235): his own words, cut into clauses on punctuation, on pauses and at six words, each word set down on the
 * frame he says it. `until` lets the last slips linger for a moment, or the next clause takes over.
 */
export type SubWord = { w: string; at: number };
export type Chunk = { text: string; at: number; until: number; words: SubWord[]; beat: string };

const LINGER = 18;   // frames a clause stays after its last word
/** a clause never ends on one of these: the line is not finished */
const OPEN = new Set(["a", "an", "the", "of", "to", "in", "on", "at", "and", "but", "that", "with", "for", "so", "or", "is", "are", "by", "from", "around"]);
const open = (w: string) => OPEN.has(norm(w));
/** a new line likes to start on one of these */
const STARTS = new Set(["in", "of", "to", "at", "on", "with", "for", "around", "by", "from", "because", "and", "but", "that", "which", "when", "if"]);
export const chunkBeat = (b: Beat): Chunk[] => {
  // units: a sentence, or a clause that ends on a comma or on a breath (16 frames between two word starts)
  const units: number[][] = [];
  let cur: number[] = [];
  b.words.forEach((w, i) => {
    cur.push(i);
    const next = b.words[i + 1];
    if (!next || /[.?!]$/.test(w.w) || ((/,$/.test(w.w) || next.f - w.f >= 16) && cur.length >= 2 && !open(w.w))) { units.push(cur); cur = []; }
    else if (/,$/.test(w.w) && cur.length === 1 && units.length && !/[.?!,]$/.test(b.words[units[units.length - 1].slice(-1)[0]].w)) {
      // a lone word that ends on a comma belongs to the clause before it ("... 10,000 | books,")
      units[units.length - 1].push(i); cur = [];
    }
  });
  // a unit that is too long for two lines of slips is cut into equal parts
  const out: Chunk[] = [];
  units.forEach((u) => {
    const chars = u.reduce((n, k) => n + b.words[k].w.length + 1, 0);
    const parts = Math.max(1, Math.ceil(Math.max(u.length / 8, chars / 46)));
    // cut points: as even as possible, but not after a word that opens a phrase
    const cuts = [0];
    for (let p = 1; p < parts; p++) {
      let c = Math.round((p * u.length) / parts);
      const ok = (k: number) => k > cuts[cuts.length - 1] + 1 && k < u.length - 1 && !open(b.words[u[k - 1]].w);
      // best: right before a preposition or conjunction ("... jam table | in the supermarket"), else the nearest cut that is not after an open word
      const near = [0, 1, -1, 2, -2].map((d) => c + d).filter(ok);
      c = near.find((k) => Math.abs(k - c) <= 1 && STARTS.has(norm(b.words[u[k]].w))) ?? near[0] ?? c;
      cuts.push(c);
    }
    cuts.push(u.length);
    for (let p = 0; p < parts; p++) {
      const idx = u.slice(cuts[p], cuts[p + 1]);
      const ws = idx.map((i) => ({ w: b.words[i].w, at: b.from + b.words[i].f }));
      out.push({ text: ws.map((w) => w.w).join(" "), at: ws[0].at, until: ws[ws.length - 1].at + LINGER, words: ws, beat: b.id });
    }
  });
  return out;
};

/** Virgil's own words are timed from the clip: spread over the stretch he speaks, with room left for his pause. */
const spread = (text: string, s0: number, s1: number): SubWord[] => {
  const words = text.split(" ");
  return words.map((w, k) => ({ w, at: s0 + Math.round((s1 - s0) * 0.8 * (k / words.length)) }));
};

export const chunks: Chunk[] = (() => {
  const out: Chunk[] = [];
  TL.forEach((b) => {
    out.push(...chunkBeat(b));
    if (b.id === "virgil") {
      const lines: [number, string, number][] = [
        [7.7, "If I put this candle in an all-white gallery space,", 11.16], [11.16, "it looks like a piece of art.", 12.78],
        [12.78, "If I put it in a garage,", 14.9], [14.9, "it looks like a piece of trash.", 16.3],
      ];
      lines.forEach(([a, text, z]) => out.push({ text, at: clipFrame(a), until: clipFrame(z) + LINGER, words: spread(text, clipFrame(a), clipFrame(z)), beat: b.id }));
    }
  });
  // a clause gives way to the next one
  out.sort((a, c) => a.at - c.at);
  out.forEach((c, i) => { if (out[i + 1]) c.until = Math.min(c.until, out[i + 1].at); });
  return out;
})();
