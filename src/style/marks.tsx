// Marks made by hand on the table: marker and ink lines, tape, and ghost layers underneath.
// Studied on the Vox political explainers (public/inspiration/16 to 23) and refs 07, 08, 15.
// Tobias, 2026-12-08: "lines that are drawn or marked with real rich textures ... on the bg ...
// an old newspaper at 3% so you see that there is something overlapping ... or use of tape".
import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { rand, stepped } from "./time";
import { Relief, usePlace } from "./paper";

/* ------------------------------------------------------------------ */
/* Filters. Mount <MarksDefs /> once, next to <PaperDefs />.            */
/* ------------------------------------------------------------------ */

const MARKER_VARIANTS = 4;

export const MarksDefs: React.FC = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <defs>
      {Array.from({ length: MARKER_VARIANTS }).map((_, i) => (
        // Felt marker: hand wobble, a grainy body where the tip skips on the paper tooth,
        // and pigment pooling darker along both edges of the stroke (ref 23 brush mark, ref 08 highlighter)
        <filter key={i} id={`marker-${i}`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={i + 3} result="w" />
          <feDisplacementMap in="SourceGraphic" in2="w" scale={3.5} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.06 0.35" numOctaves={3} seed={i + 9} result="g" />
          {/* mostly solid; the tip skips only where the paper tooth is high */}
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3.2 0 0 0 2.75" result="gA" />
          <feComposite in="d" in2="gA" operator="in" result="body" />
          <feGaussianBlur in="d" stdDeviation="2.4" result="db" />
          <feComposite in="d" in2="db" operator="arithmetic" k1={0} k2={1} k3={-1} k4={0} result="edge" />
          <feComponentTransfer in="edge" result="edgeDark">
            <feFuncR type="linear" slope={0.45} /><feFuncG type="linear" slope={0.45} /><feFuncB type="linear" slope={0.45} />
            <feFuncA type="linear" slope={2.2} />
          </feComponentTransfer>
          <feMerge><feMergeNode in="body" /><feMergeNode in="edgeDark" /></feMerge>
        </filter>
      ))}
      {/* Ink pen: thinner, denser, with a dry-brush break-up only (ref 08 pen, ref 14 thread lines) */}
      <filter id="pen" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={21} result="w" />
        <feDisplacementMap in="SourceGraphic" in2="w" scale={2} xChannelSelector="R" yChannelSelector="G" result="d" />
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={22} result="g" />
        <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 2.4" result="gA" />
        <feComposite in="d" in2="gA" operator="in" />
      </filter>
    </defs>
  </svg>
);

/* ------------------------------------------------------------------ */
/* Ink and marker paths                                                 */
/* ------------------------------------------------------------------ */

type InkProps = {
  /** SVG path data in the parent's pixel space. */
  d: string;
  color: string;
  width?: number;
  at: number;
  /** Frames to draw the whole stroke. Progress steps on 2s: a hand, not a tween. */
  dur?: number;
  seed?: number;
  /** marker: translucent felt tip, multiplies into paper. paint: opaque paint marker (holds on dark or coloured grounds). pen: ink. */
  tool?: "marker" | "paint" | "pen";
  opacity?: number;
};

/** A drawn line: marker (translucent, pooled edges, multiplied into paper) or pen (dense ink). */
export const InkPath: React.FC<InkProps> = ({ d, color, width = 10, at, dur = 12, seed = 1, tool = "marker", opacity }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = interpolate(stepped(f - at, 2), [0, dur], [0, 1], { extrapolateRight: "clamp" });
  const eased = 1 - Math.pow(1 - p, 1.6);
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, width: 1, height: 1, overflow: "visible", mixBlendMode: tool === "paint" ? "normal" : "multiply", opacity: opacity ?? (tool === "marker" ? 0.92 : 1), pointerEvents: "none" }}>
      <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray={`${eased} 2`} filter={tool === "pen" ? "url(#pen)" : `url(#marker-${seed % MARKER_VARIANTS})`} />
    </svg>
  );
};

/** Polyline helper: route through points, corners slightly rounded like a hand turns them. */
export const polyline = (pts: [number, number][], corner = 4) => {
  if (pts.length < 3) return `M ${pts[0][0]} ${pts[0][1]} L ${pts[1][0]} ${pts[1][1]}`;
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1], [x, y] = pts[i], [nx, ny] = pts[i + 1];
    const l1 = Math.hypot(x - px, y - py), l2 = Math.hypot(nx - x, ny - y);
    const c = Math.min(corner, l1 / 2, l2 / 2);
    d += ` L ${x - ((x - px) / l1) * c} ${y - ((y - py) / l1) * c} Q ${x} ${y} ${x + ((nx - x) / l2) * c} ${y + ((ny - y) / l2) * c}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  return d + ` L ${lx} ${ly}`;
};

/** Hand-drawn loop around something: not closed, overshoots its start, slightly egg-shaped. */
export const loopPath = (cx: number, cy: number, rx: number, ry: number, seed = 1, turns = 1.12) => {
  const n = 64;
  let d = "";
  const a0 = -2.2 + rand(seed) * 0.6;
  for (let i = 0; i <= n; i++) {
    const t = a0 + (i / n) * Math.PI * 2 * turns;
    const wob = 1 + (rand(seed * 7 + Math.floor(i / 8)) - 0.5) * 0.05 + (i / n) * 0.06;
    const x = cx + Math.cos(t) * rx * wob, y = cy + Math.sin(t) * ry * wob * (1 + Math.cos(t) * 0.04);
    d += (i === 0 ? "M " : " L ") + x.toFixed(1) + " " + y.toFixed(1);
  }
  return d;
};

/** Quick hand arrow: a slightly bowed shaft and a two-stroke head. */
export const arrowPath = (x1: number, y1: number, x2: number, y2: number, bow = 0.12, head = 34) => {
  const mx = (x1 + x2) / 2 - (y2 - y1) * bow, my = (y1 + y2) / 2 + (x2 - x1) * bow;
  const ang = Math.atan2(y2 - my, x2 - mx);
  const h1 = [x2 - Math.cos(ang - 0.5) * head, y2 - Math.sin(ang - 0.5) * head];
  const h2 = [x2 - Math.cos(ang + 0.5) * head, y2 - Math.sin(ang + 0.5) * head];
  return `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2} M ${h1[0]} ${h1[1]} L ${x2} ${y2} L ${h2[0]} ${h2[1]}`;
};

/* ------------------------------------------------------------------ */
/* Tape                                                                 */
/* ------------------------------------------------------------------ */

/**
 * Matte tape (ref 07, and every scrapbook): translucent, torn on the dispenser's teeth at both ends,
 * a little wrinkled, a faint sheen across it, its own very tight shadow.
 */
export const Tape: React.FC<{
  x: number; y: number; width?: number; height?: number; rotate?: number; at?: number; seed?: number; color?: string;
}> = ({ x, y, width = 170, height = 46, rotate = -8, at = 0, seed = 1, color = "rgba(242,234,206,.42)" }) => {
  const p = usePlace(at, seed + 300, { x: 0, y: -8, r: 2 });
  if (!p.visible) return null;
  const teeth = 9;
  const edge = (left: boolean) =>
    Array.from({ length: teeth + 1 }).map((_, i) => {
      const yy = (i / teeth) * 100;
      const dx = (i % 2 ? 3.2 : 0.4) + rand(seed * 13 + i + (left ? 0 : 50)) * 1.8;
      return `${left ? dx : 100 - dx}% ${yy}%`;
    });
  const poly = `polygon(${[...edge(true), ...edge(false).reverse()].join(", ")})`;
  return (
    <div style={{ position: "absolute", left: x - width / 2, top: y - height / 2, width, height,
      transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate + p.r}deg)`, filter: "drop-shadow(0 1px 1px rgba(13,12,11,.18))" }}>
      <div style={{ position: "absolute", inset: 0, clipPath: poly, background: color }}>
        <Relief opacity={0.35} seed={seed + 40} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, transparent 20%, rgba(255,255,255,.28) 45%, transparent 62%)" }} />
        <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 1px 0 rgba(255,255,255,.35), inset 0 -1px 0 rgba(0,0,0,.08)" }} />
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Ghost layers                                                         */
/* ------------------------------------------------------------------ */

export const NEWS = {
  glasgow: "assets/textures/news-glasgow-1915.png", // The Glasgow Courier, 16 April 1915 (LoC Chronicling America, public domain)
  tammany: "assets/textures/news-tammany-1915.png", // The St. Tammany Farmer, 17 April 1915 (LoC Chronicling America, public domain)
} as const;

/**
 * Something underneath: an old newspaper page (or any ink-only PNG) printed through, at 2 to 5%.
 * You should not be able to read it, only feel that the table has history (ref 23).
 */
export const Ghost: React.FC<{ src: string; x?: number; y?: number; width?: number; rotate?: number; opacity?: number }> = ({
  src, x = -80, y = -120, width = 1300, rotate = -2, opacity = 0.04,
}) => (
  <Img src={staticFile(src)} style={{ position: "absolute", left: x, top: y, width, transform: `rotate(${rotate}deg)`, opacity, mixBlendMode: "multiply", pointerEvents: "none" }} />
);
