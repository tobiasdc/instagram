// Timing for the third version (D-253). No React in here, so the audio script can import it too.
// The voice-over is Tobias's recording Damasstraat_65_2 (scripts/own-voice-3.py cuts it and writes ./timing-3.ts), the on-camera shots are
// cut from the same moments of his phone video IMG_7413 (memo time = video time + 5.515 s).
import { T3_BEATS, T3_TOTAL, TCam } from "./timing-3";
import { chunkBeat, wf, Chunk, FPS } from "../collage/timeline";
import type { Beat } from "../timing";

export { wf, FPS };
export const V_SRC = "one-book/assets/virgil-clip.mp4";
export const V_FROM = 179;   // frames into the source (7.46 s), a breath before "if I put this candle"
export const V_CLIP = 222;   // his line, 7.7 s to 16.3 s of the source, plus a breath

export type T3Beat = Beat & { cam: TCam[]; clip: boolean; intro: number };
export const TL: T3Beat[] = T3_BEATS.map((b) => ({
  id: b.id, from: b.from, dur: b.dur + (b.clip ? V_CLIP : 0), intro: b.dur, text: b.words.map((w) => w.w).join(" "), words: b.words, cam: b.cam, clip: b.clip,
}));
export const TOTAL = T3_TOTAL;
export const tl = (id: string) => TL.find((b) => b.id === id)!;

/** A second of Virgil's clip (seconds in the source) as a frame of the reel. */
export const clipFrame = (sec: number) => tl("virgil").from + tl("virgil").intro + Math.round((sec - V_FROM / FPS) * FPS);

type SubWord = { w: string; at: number };
const spread = (text: string, s0: number, s1: number): SubWord[] => text.split(" ").map((w, k, a) => ({ w, at: s0 + Math.round((s1 - s0) * 0.8 * (k / a.length)) }));

/** Clause-sized subtitles, one cut-paper slip per word (D-229, D-235, D-247), his own words; Virgil's words are timed on the clip. */
export const chunks: Chunk[] = (() => {
  const out: Chunk[] = [];
  TL.forEach((b) => {
    out.push(...chunkBeat(b));
    if (b.id === "virgil") {
      const lines: [number, string, number][] = [
        [7.7, "If I put this candle in an all-white gallery space,", 11.16], [11.16, "it looks like a piece of art.", 12.78],
        [12.78, "If I put it in a garage,", 14.9], [14.9, "it looks like a piece of trash.", 16.3],
      ];
      lines.forEach(([a, text, z]) => out.push({ text, at: clipFrame(a), until: clipFrame(z) + 18, words: spread(text, clipFrame(a), clipFrame(z)), beat: b.id }));
    }
  });
  out.sort((a, c) => a.at - c.at);
  out.forEach((c, i) => { if (out[i + 1]) c.until = Math.min(c.until, out[i + 1].at); });
  return out;
})();
