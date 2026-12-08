// Entrances and annotations. Frame counts at 24 fps, from style/06-motion-and-camera.md.
import React from "react";
import { interpolate, Easing, useCurrentFrame } from "remotion";
import { evolvePath } from "@remotion/paths";
import { stepped, rand } from "./time";

type Wrap = { children: React.ReactNode; at?: number; style?: React.CSSProperties };

/** Pop: scale 0.3 -> 1.08 -> 1 over 4 frames, no fade. */
export const Pop: React.FC<Wrap> = ({ children, at = 0, style }) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const s = interpolate(f, [0, 1, 2, 3], [0.3, 0.8, 1.08, 1], { extrapolateRight: "clamp" });
  return <div style={{ ...style, transform: `${style?.transform ?? ""} scale(${s})` }}>{children}</div>;
};

/** Slam: oversized 1.08 -> 1 in 2 frames, plus a 2px stepped shake for 3 frames. */
export const Slam: React.FC<Wrap> = ({ children, at = 0, style }) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const s = interpolate(f, [0, 2], [1.08, 1], { extrapolateRight: "clamp" });
  const shake = f < 5 ? (rand(f + at) - 0.5) * 4 : 0;
  return (
    <div style={{ ...style, transform: `${style?.transform ?? ""} translate(${shake}px, ${-shake}px) scale(${s})` }}>
      {children}
    </div>
  );
};

/** Drop in from above over 7 frames, ease-out, rotation settles to 0. */
export const DropIn: React.FC<Wrap & { distance?: number; tilt?: number }> = ({
  children, at = 0, style, distance = 1920, tilt = -3,
}) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const p = interpolate(f, [0, 7], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ ...style, transform: `${style?.transform ?? ""} translateY(${(1 - p) * -distance}px) rotate(${(1 - p) * tilt}deg)` }}>
      {children}
    </div>
  );
};

/** Hand-drawn stroke that draws on in steps. `d` is an SVG path in the viewBox space. */
export const DrawOn: React.FC<{
  d: string; at?: number; duration?: number; step?: number; color: string; width?: number;
  viewBox: string; style?: React.CSSProperties;
}> = ({ d, at = 0, duration = 30, step = 2, color, width = 12, viewBox, style }) => {
  const f = stepped(useCurrentFrame() - at, step);
  if (f < 0) return null;
  const p = interpolate(f, [0, duration], [0, 1], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
  const { strokeDasharray, strokeDashoffset } = evolvePath(p, d);
  return (
    <svg viewBox={viewBox} style={{ position: "absolute", inset: 0, overflow: "visible", ...style }}>
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={strokeDasharray} strokeDashoffset={strokeDashoffset} />
    </svg>
  );
};

/** Wobbly rectangle path, so drawn boxes are never CSS-perfect. */
export const wobblyRect = (x: number, y: number, w: number, h: number, seed = 1, amp = 6) => {
  const j = (i: number) => (rand(seed * 31 + i) - 0.5) * 2 * amp;
  return `M ${x + j(1)} ${y + j(2)} L ${x + w + j(3)} ${y + j(4)} L ${x + w + j(5)} ${y + h + j(6)} L ${x + j(7)} ${y + h + j(8)} L ${x + j(9)} ${y + j(10) - amp * 2}`;
};

/** Type on in chunks. Each chunk appears at its frame (from word timestamps). */
export const TypeOn: React.FC<{ chunks: { text: string; at: number }[]; style?: React.CSSProperties }> = ({ chunks, style }) => {
  const f = useCurrentFrame();
  const shown = chunks.filter((c) => f >= c.at).map((c) => c.text).join("");
  return <div style={style}>{shown}</div>;
};

/** Letters jitter on the baseline every `step` frames, like pasted ransom type. */
export const Boil: React.FC<{ text: string; amp?: number; step?: number; style?: React.CSSProperties }> = ({
  text, amp = 3, step = 3, style,
}) => {
  const f = stepped(useCurrentFrame(), step);
  return (
    <div style={{ display: "flex", ...style }}>
      {[...text].map((ch, i) => (
        <span key={i} style={{
          display: "inline-block", whiteSpace: "pre",
          transform: `translateY(${(rand(i * 7 + f) - 0.5) * 2 * amp}px) rotate(${(rand(i * 13 + f) - 0.5) * 2}deg)`,
        }}>{ch}</span>
      ))}
    </div>
  );
};
