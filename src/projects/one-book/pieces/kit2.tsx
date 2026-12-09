// Extra paper pieces for the loose motion-design clips (D-261): things the first kit did not need (dashed outlines, a starburst, a ticket,
// a paper plane, polygons, tape, a centered tag). Same rules as the collage kit: flat paper, placed on 2s, scissor edge, no shadow.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { usePlace } from "../../../style/paper";
import { rand, stepped } from "../../../style/time";
import { fonts } from "../../../style/theme";
import { KRAFTIG, Cut } from "../collage/kit";

export const CX = 540;
export const CY = 960;

/** A group that slides / scales between two frames, on 2s (paper moved by hand). Children use absolute screen coordinates. */
export const Move: React.FC<{ from: number; to: number; dx?: number; dy?: number; s?: number; ox?: number; oy?: number; children: React.ReactNode }> = ({ from, to, dx = 0, dy = 0, s = 1, ox = CX, oy = CY, children }) => {
  const f = stepped(useCurrentFrame(), 2);
  const p0 = interpolate(f, [from, to], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p = 1 - Math.pow(1 - p0, 2);
  return <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${dx * p}px, ${dy * p}px) scale(${1 + (s - 1) * p})`, transformOrigin: `${ox}px ${oy}px` }}>{children}</div>;
};

/** A dashed outline: where something used to be. */
export const Dashed: React.FC<{ x: number; y: number; w: number; h: number; color: string; sw?: number; dash?: string; rx?: number; at?: number; seed?: number; rotate?: number; ellipse?: boolean; alpha?: number }> = ({
  x, y, w, h, color, sw = 6, dash = "16 13", rx = 8, at = 0, seed = 1, rotate = 0, ellipse = false, alpha = 0.9,
}) => {
  const p = usePlace(at, seed, { x: 0, y: 0, r: 0 });
  if (!p.visible) return null;
  return (
    <svg style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "visible", opacity: alpha, transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate + p.r}deg)` }}>
      {ellipse
        ? <ellipse cx={w / 2} cy={h / 2} rx={w / 2 - sw / 2} ry={h / 2 - sw / 2} fill="none" stroke={color} strokeWidth={sw} strokeDasharray={dash} strokeLinecap="round" />
        : <rect x={sw / 2} y={sw / 2} width={w - sw} height={h - sw} rx={rx} fill="none" stroke={color} strokeWidth={sw} strokeDasharray={dash} strokeLinecap="round" />}
    </svg>
  );
};

/** Any flat polygon (points in screen coordinates), cut out of paper. */
export const Poly: React.FC<{ pts: [number, number][]; color: string; at?: number; seed?: number; from?: { x?: number; y?: number; r?: number }; alpha?: number; rotate?: number }> = ({ pts, color, at = 0, seed = 1, from, alpha = 1, rotate = 0 }) => {
  const p = usePlace(at, seed, from ?? { x: 0, y: -40, r: 0 });
  if (!p.visible) return null;
  const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
  return (
    <svg style={{ position: "absolute", left: x0, top: y0, width: w, height: h, overflow: "visible", opacity: alpha, transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate + p.r}deg)`, filter: `url(#cut-${seed % 6})` }}>
      <polygon points={pts.map(([a, b]) => `${a - x0},${b - y0}`).join(" ")} fill={color} />
    </svg>
  );
};

/** A starburst sticker (the "exceptional" kind): n points, wobbling a little between frames. */
export const Starburst: React.FC<{ cx: number; cy: number; r: number; n?: number; inner?: number; color: string; at?: number; seed?: number; rotate?: number; children?: React.ReactNode }> = ({
  cx, cy, r, n = 16, inner = 0.84, color, at = 0, seed = 1, rotate = 0, children,
}) => {
  const p = usePlace(at, seed, { x: 0, y: 0, r: -25 });
  if (!p.visible) return null;
  const pts = Array.from({ length: n * 2 }).map((_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? r * inner : r;
    return `${r + Math.cos(a) * rr},${r + Math.sin(a) * rr}`;
  }).join(" ");
  return (
    <div style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate + p.r}deg) scale(${p.visible ? 1 : 0})`, filter: `url(#cut-${seed % 6})` }}>
      <svg width={r * 2} height={r * 2} style={{ position: "absolute", left: 0, top: 0 }}><polygon points={pts} fill={color} /></svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>{children}</div>
    </div>
  );
};

/** A paper tag centered on the screen's vertical axis (or on `cx`). */
export const CTag: React.FC<{ y: number; cx?: number; bg: string; ink: string; size?: number; at?: number; seed?: number; rotate?: number; children: React.ReactNode }> = ({ y, cx = CX, bg, ink, size = 56, at = 0, seed = 2, rotate = 0, children }) => {
  const p = usePlace(at, seed, { x: (rand(seed) - 0.5) * 60, y: 0, r: 0 });
  if (!p.visible) return null;
  return (
    <div style={{ position: "absolute", left: cx - 700, width: 1400, top: y, display: "flex", justifyContent: "center", transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate + p.r}deg)` }}>
      <div style={{ background: bg, color: ink, padding: `${size * 0.32}px ${size * 0.6}px`, fontFamily: fonts.sans, fontWeight: KRAFTIG, fontSize: size, lineHeight: 1.08, letterSpacing: "-0.015em", whiteSpace: "nowrap", filter: `url(#cut-${seed % 6})` }}>{children}</div>
    </div>
  );
};

/** Big type centered on the screen. */
export const CT: React.FC<{ y: number; size: number; color: string; at?: number; seed?: number; cx?: number; rotate?: number; lh?: number; children: React.ReactNode }> = ({ y, size, color, at = 0, seed = 3, cx = CX, rotate = 0, lh = 1.0, children }) => {
  const p = usePlace(at, seed, { x: 0, y: -22, r: 0 });
  if (!p.visible) return null;
  return (
    <div style={{ position: "absolute", left: cx - 700, width: 1400, top: y, textAlign: "center", transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate + p.r}deg)`, fontFamily: fonts.sans, fontWeight: KRAFTIG, fontSize: size,
      lineHeight: lh, letterSpacing: size > 90 ? "-0.04em" : "-0.02em", color, whiteSpace: "nowrap" }}>{children}</div>
  );
};

/** A ticket with a notch on each side and a perforated line (boarding pass). */
export const Ticket: React.FC<{ x: number; y: number; w: number; h: number; color: string; at?: number; seed?: number; rotate?: number; stub?: number; perf?: string; children?: React.ReactNode }> = ({ x, y, w, h, color, at = 0, seed = 1, rotate = 0, stub = 0.3, perf = "#00000055", children }) => {
  const p = usePlace(at, seed, { x: 0, y: 80, r: 0 });
  if (!p.visible) return null;
  const n = h * 0.11;
  const mask = `radial-gradient(circle at 0 50%, transparent ${n}px, #000 ${n + 1}px), radial-gradient(circle at 100% 50%, transparent ${n}px, #000 ${n + 1}px)`;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate + p.r}deg)`, filter: `url(#cut-${seed % 6})` }}>
      <div style={{ position: "absolute", inset: 0, background: color, WebkitMaskImage: mask, maskImage: mask, WebkitMaskComposite: "source-in", maskComposite: "intersect" }} />
      <div style={{ position: "absolute", left: w * stub, top: h * 0.1, bottom: h * 0.1, width: 0, borderLeft: `4px dashed ${perf}` }} />
      {children}
    </div>
  );
};

/** Vertical bars like a barcode (found type, no meaning). */
export const Barcode: React.FC<{ x: number; y: number; w: number; h: number; color: string; seed?: number; at?: number }> = ({ x, y, w, h, color, seed = 1, at = 0 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const bars: [number, number][] = []; let cx = 0, i = 0;
  while (cx < w - 6) { const bw = 2 + Math.floor(rand(seed + i) * 6), gap = 2 + Math.floor(rand(seed + i + 99) * 5); bars.push([cx, bw]); cx += bw + gap; i++; }
  return <svg style={{ position: "absolute", left: x, top: y, width: w, height: h }}>{bars.map(([bx, bw], k) => <rect key={k} x={bx} y={0} width={bw} height={h} fill={color} />)}</svg>;
};

/** A paper airplane seen from above, pointing right at rot = 0. */
export const Plane: React.FC<{ x: number; y: number; size: number; rot: number; color: string; fold: string; at?: number; seed?: number }> = ({ x, y, size, rot, color, fold, at = 0, seed = 1 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = stepped(f, 2), jr = (rand(seed * 5 + t) - 0.5) * 1.2, jy = (rand(seed * 3 + t) - 0.5) * 1.5;
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 100 80" style={{ position: "absolute", left: x - size / 2, top: y - size * 0.4 + jy, overflow: "visible", transform: `rotate(${rot + jr}deg)`, filter: `url(#cut-${seed % 6})` }}>
      <polygon points="0,6 100,40 0,74 22,40" fill={color} />
      <polygon points="22,40 100,40 0,74" fill={fold} />
    </svg>
  );
};

/** A strip of translucent tape across a corner. */
export const Tape: React.FC<{ x: number; y: number; w?: number; h?: number; rotate?: number; at?: number; seed?: number; color?: string }> = ({ x, y, w = 170, h = 48, rotate = -8, at = 0, seed = 1, color = "#EBD9A8" }) => (
  <Cut x={x - w / 2} y={y - h / 2} w={w} h={h} color={color} rotate={rotate} at={at} seed={seed} alpha={0.78} from={{ x: 0, y: -20, r: 0 }} />
);

/** Circular arc point on a cubic Bézier (for things that travel along a drawn route). */
export const bez = (p: [number, number][], t: number): [number, number] => {
  const u = 1 - t;
  return [u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0], u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1]];
};

/** Smooth 0..1 progress between two frames (on 2s). */
export const prog = (f: number, a: number, b: number) => 1 - Math.pow(1 - interpolate(stepped(f, 2), [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), 2);

/** A route drawn as dashed trail with a paper plane at its tip. `route` is a cubic Bézier (4 points), `a`..`b` the frames it flies, `endT` how far along it goes. */
export const Flight: React.FC<{ route: [number, number][]; a: number; b: number; color: string; fold: string; width?: number; dash?: string; size?: number; seed?: number; endT?: number; trail?: boolean }> = ({
  route, a, b, color, fold, width = 8, dash = "20 16", size = 96, seed = 1, endT = 1, trail = true,
}) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const t = prog(f, a, b) * endT;
  const n = Math.max(2, Math.ceil(t * 48));
  const d = Array.from({ length: n + 1 }).map((_, i) => { const p = bez(route, (i / n) * t); return `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`; }).join(" ");
  const q = bez(route, t), q2 = bez(route, Math.min(1, t + 0.02)), q1 = bez(route, Math.max(0, t - 0.02));
  const rot = (Math.atan2(q2[1] - q1[1], q2[0] - q1[0]) * 180) / Math.PI;
  return (
    <>
      {trail && <svg style={{ position: "absolute", left: 0, top: 0, width: 1, height: 1, overflow: "visible" }}><path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" /></svg>}
      <Plane x={q[0]} y={q[1]} size={size} rot={rot} color={color} fold={fold} seed={seed} at={a} />
    </>
  );
};

/** An empty person: head and shoulders as a dashed outline (nobody). */
export const Ghost: React.FC<{ cx: number; y: number; s?: number; color: string; at?: number; seed?: number; sw?: number }> = ({ cx, y, s = 1, color, at = 0, seed = 1, sw = 8 }) => {
  const p = usePlace(at, seed, { x: 0, y: 0, r: 0 });
  if (!p.visible) return null;
  const hw = 124 * s, hh = 78 * s, hr = 27 * s, top = 2.35 * hr, pad = 20;
  // (cx, y) is the middle of the shoulders' baseline
  return (
    <svg style={{ position: "absolute", left: cx - hw / 2 - pad, top: y - hh - top - pad, width: hw + pad * 2, height: hh + top + pad * 2, overflow: "visible", transform: `translate(${p.x}px, ${p.y}px)` }}>
      <circle cx={hw / 2 + pad} cy={pad + hr} r={hr} fill="none" stroke={color} strokeWidth={sw} strokeDasharray="14 12" strokeLinecap="round" />
      <path d={`M ${pad} ${pad + top + hh} A ${hw / 2} ${hh} 0 0 1 ${pad + hw} ${pad + top + hh}`} fill="none" stroke={color} strokeWidth={sw} strokeDasharray="14 12" strokeLinecap="round" />
    </svg>
  );
};
