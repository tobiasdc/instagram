// Timing for the second version, "The Question" (D-248). No React in here, so the audio script can import it too.
// The voice-over is Tobias's voice memo Damasstraat_65_10: scripts/own-voice-q.py cuts it and writes ./timing-q.ts.
// Five parts: Hook (hook), Setup (setup), Proof (markets to room), Mechanic (answer to turn), Landing (landing).
import { Q_BEATS, Q_TOTAL } from "./timing-q";
import { chunkBeat, wf, Chunk, FPS } from "../collage/timeline";
import type { OBeat } from "../collage/timeline";

export { wf, FPS };
export const TL: OBeat[] = Q_BEATS.map((b) => ({ id: b.id, from: b.from, dur: b.dur, text: b.words.map((w) => w.w).join(" "), words: b.words, cam: null }));
export const TOTAL = Q_TOTAL;
export const tl = (id: string) => TL.find((b) => b.id === id)!;

/** Clause-sized subtitles, one cut-paper slip per word (D-229, D-235, D-247): the same chunker as the first version. */
export const chunks: Chunk[] = (() => {
  const out: Chunk[] = [];
  TL.forEach((b) => out.push(...chunkBeat(b)));
  out.sort((a, c) => a.at - c.at);
  out.forEach((c, i) => { if (out[i + 1]) c.until = Math.min(c.until, out[i + 1].at); });
  return out;
})();
