// Two clocks: stepped "hand" time for collage, smooth camera time. See style/06-motion-and-camera.md.
import { useCurrentFrame } from "remotion";
import { FPS } from "./theme";

/** Frame held in steps of `step` frames (on 2s = 2, on 3s = 3). */
export const stepped = (frame: number, step = 2) => Math.floor(frame / step) * step;

export const useHandFrame = (step = 2) => stepped(useCurrentFrame(), step);

/** Seconds to frames at the project fps. Use word timestamps from Whisper. */
export const sec = (s: number) => Math.round(s * FPS);

/** Deterministic pseudo-random in [0,1) from a seed. */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
