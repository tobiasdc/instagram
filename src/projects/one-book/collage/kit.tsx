// "Collage" kit: flat cut paper, printed ink, real halftone photographs. No light, no shadows, no props.
// Palettes are taken from four collage references (olive/red/cream, deep green/orange/mustard, red/cream/tan, blue/yellow/orange).
// Everything is placed on 2s like paper moved by hand (usePlace); everything shares one print grain (Ground + Grain).
// Type: Söhne Kräftig (500) only, no Underbush, no other weight (D-228).
import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { usePlace, EDGE_VARIANTS } from "../../../style/paper";
import { InkPath } from "../../../style/marks";
import { Camera } from "../../../style/surface";
import { rand, stepped } from "../../../style/time";
import { fonts } from "../../../style/theme";

/** Söhne Kräftig. The only weight this cut uses. */
export const KRAFTIG = 500;

/** One colour combination per setting. Shapes only use their own palette plus ink and cream. */
export const PAL = {
  /** olive kraft, red, cream, maroon-black (reference 1) */
  A: { ground: "#566C36", red: "#D93A4B", pink: "#EFB4AE", cream: "#F4F0DA", ink: "#2A0A0E", dark: "#3B140F" },
  /** deep green, orange, mustard, black (reference 2) */
  B: { ground: "#1F5B3B", orange: "#FF5A2B", mustard: "#E8A014", cream: "#F8E6D0", ink: "#0F0B08", leaf: "#2C7A4E" },
  /** red, cream, tan, olive-gold, grid (reference 3) */
  C: { ground: "#C8222B", grid: "#A21820", cream: "#F4E4D2", tan: "#D9A67E", gold: "#A9A659", ink: "#1B0A0A", dark: "#6E0F15" },
  /** blue, yellow lines, orange, teal, navy (reference 4) */
  D: { ground: "#2F78C4", yellow: "#F5E6A5", cream: "#F3EBD0", orange: "#F2A13A", teal: "#2E9488", navy: "#1D4A8C", deep: "#15336B", sky: "#6FA8DC", ink: "#0B0F1A" },
} as const;

/** The one book is the same yellow in every setting: it is the only thing that never changes colour. */
export const BOOK = "#EBA716";
export const BOOK_SPINE = "#B97F0C";

const url = (p: string) => `url(${staticFile(`one-book/${p}`)})`;

/** Natural sizes of the halftone photographs (public/one-book/assets). Dark ink on transparent dots. */
export const IMG: Record<string, [number, number]> = {
  "store/storefront-halftone.png": [900, 724], "store/room-halftone.png": [900, 1247], "store/room-visitor-halftone.png": [900, 964],
  "store/building-halftone.png": [900, 1309], "store/roundwindow-halftone.png": [900, 991], "store/lamp-halftone.png": [900, 1186],
  "store/desk-halftone.png": [900, 1262], "store/door-night-halftone.png": [900, 1236], "store/facade-small-halftone.png": [900, 1367],
  "bookshop-halftone.png": [1100, 1156], "ginza1900-halftone.png": [1000, 1086], "ginza-night-halftone.png": [1200, 873],
  "jars-halftone.png": [700, 1132], "garage-halftone.png": [1200, 680], "map-ginza-1946-ink.png": [1350, 1750],
};

/* ---------------- ground ---------------- */

/** A flat sheet of coloured stock: one colour, print grain, fibres. No light falloff. `grid`: a chart grid printed on it. */
export const Ground: React.FC<{ color: string; grid?: { color: string; cell?: number; line?: number }; grain?: number }> = ({ color, grid, grain = 0.8 }) => {
  const f = stepped(useCurrentFrame(), 4);
  return (
    <AbsoluteFill style={{ background: color }}>
      {grid && <AbsoluteFill style={{ backgroundImage: `linear-gradient(to right, ${grid.color} ${grid.line ?? 3}px, transparent ${grid.line ?? 3}px), linear-gradient(to bottom, ${grid.color} ${grid.line ?? 3}px, transparent ${grid.line ?? 3}px)`, backgroundSize: `${grid.cell ?? 90}px ${grid.cell ?? 90}px`, backgroundPosition: "12px 20px" }} />}
      <AbsoluteFill style={{ mixBlendMode: "overlay", opacity: grain, backgroundImage: url("collage/ground.png"), backgroundSize: "1080px 1920px", backgroundPosition: `${(f % 5) * 7}px ${(f % 3) * 5}px` }} />
    </AbsoluteFill>
  );
};

export const Push: React.FC<{ dur: number; amt?: number; x?: number; y?: number; children: React.ReactNode }> = ({ dur, amt = 0.04, x = 0, y = 0, children }) => (
  <Camera keys={[{ f: 0, scale: 1 }, { f: dur, scale: 1 + amt, x, y }]}>{children}</Camera>
);

/** Smooth keyframes on 2s (window sizes, positions). */
export const useKeys = (keys: [number, number][]) => {
  const f = stepped(useCurrentFrame(), 2);
  return interpolate(f, keys.map((k) => k[0]), keys.map((k) => k[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

/* ---------------- shapes ---------------- */

export type CutShape = "rect" | "ellipse" | "blob" | "drop" | "semi" | "tri";
const blobPath = (w: number, h: number, seed: number) => {
  const n = 9, pts: [number, number][] = [];
  const p1 = rand(seed) * 6.28, p2 = rand(seed + 1) * 6.28, p3 = rand(seed + 2) * 6.28;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 0.74 + 0.18 * Math.sin(2 * a + p1) + 0.12 * Math.sin(3 * a + p2) + 0.08 * Math.sin(5 * a + p3);
    pts.push([w / 2 + Math.cos(a) * (w / 2) * r * 1.15, h / 2 + Math.sin(a) * (h / 2) * r * 1.15]);
  }
  // closed Catmull-Rom to cubic beziers
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1_ = pts[i], p2_ = pts[(i + 1) % n], p3_ = pts[(i + 2) % n];
    const c1 = [p1_[0] + (p2_[0] - p0[0]) / 6, p1_[1] + (p2_[1] - p0[1]) / 6], c2 = [p2_[0] - (p3_[0] - p1_[0]) / 6, p2_[1] - (p3_[1] - p1_[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2_[0].toFixed(1)} ${p2_[1].toFixed(1)}`;
  }
  return d + " Z";
};
const shapeStyle = (shape: CutShape, w: number, h: number, seed: number): React.CSSProperties => {
  switch (shape) {
    case "ellipse": return { borderRadius: "50%" };
    case "drop": return { borderRadius: "50% 50% 50% 50% / 64% 64% 36% 36%" };
    case "semi": return { borderRadius: "50% 50% 0 0 / 100% 100% 0 0" };
    case "tri": return { clipPath: "polygon(50% 0, 100% 100%, 0 100%)" };
    case "blob": return { clipPath: `path("${blobPath(w, h, seed)}")` };
    default: return {};
  }
};

type Entry = { x?: number; y?: number; r?: number };
type Common = { x: number; y: number; w: number; h: number; rotate?: number; at?: number; seed?: number; from?: Entry; alpha?: number; multiply?: boolean; rough?: boolean };

/** The outer shell of every piece: stepped placement, scissor-wobble edge, optional translucent multiply overlap. */
const Shell: React.FC<Common & { children: React.ReactNode }> = ({ x, y, w, h, rotate = 0, at = 0, seed = 1, from, alpha = 1, multiply, rough = true, children }) => {
  const p = usePlace(at, seed, from ?? { x: (rand(seed) - 0.5) * 70, y: (rand(seed + 1) - 0.5) * 70, r: (rand(seed + 2) - 0.5) * 5 });
  if (!p.visible) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate + p.r}deg)`, opacity: alpha, mixBlendMode: multiply ? "multiply" : "normal",
      filter: rough ? `url(#cut-${seed % EDGE_VARIANTS})` : undefined }}>
      {children}
    </div>
  );
};

export type Tex = "orange" | "mustard" | "red" | "cream" | "orange-lite" | "mustard-lite";

/** A cut sheet: flat colour, or a CSS background (patterns), or a marbled ink texture. */
export const Cut: React.FC<Common & { color?: string; bg?: string; tex?: Tex; shape?: CutShape; round?: string; children?: React.ReactNode }> = ({ color, bg, tex, shape = "rect", round, children, ...c }) => {
  const seed = c.seed ?? 1;
  const fill: React.CSSProperties = tex
    ? { backgroundImage: url(`collage/marble-${tex}.png`), backgroundSize: `${Math.round(Math.max(c.w, c.h) * 1.5)}px`, backgroundPosition: `${-Math.round(rand(seed) * 400)}px ${-Math.round(rand(seed + 3) * 400)}px` }
    : bg ? { background: bg } : { background: color };
  return (
    <Shell {...c}>
      <div style={{ position: "absolute", inset: 0, ...fill, ...shapeStyle(shape, c.w, c.h, seed), ...(round ? { borderRadius: round } : {}), overflow: "hidden" }}>
        {c.w * c.h > 14000 && !tex && <div style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", opacity: 0.85, backgroundImage: url("collage/ground.png"), backgroundSize: "1080px 1920px", backgroundPosition: `${-Math.round(rand(seed + 5) * 600)}px ${-Math.round(rand(seed + 6) * 1200)}px` }} />}
        {children}
      </div>
    </Shell>
  );
};

/**
 * A real photograph, printed as a one-colour halftone: ink on a sheet of paper colour (a risograph / newsprint print).
 * `view` crops the source in image pixels (left, top, width), which is how a photo gets cut into strips.
 */
export const Duo: React.FC<Common & { src: string; paper: string; ink: string; view?: { x: number; y: number; w: number }; shape?: CutShape }> = ({ src, paper, ink, view, shape = "rect", ...c }) => {
  const [iw, ih] = IMG[src] ?? [900, 900];
  const k = view ? c.w / view.w : Math.max(c.w / iw, c.h / ih);
  const ox = view ? -view.x * k : -(iw * k - c.w) / 2, oy = view ? -view.y * k : -(ih * k - c.h) / 2;
  const mask = {
    WebkitMaskImage: url(`assets/${src}`), maskImage: url(`assets/${src}`),
    WebkitMaskSize: `${iw * k}px ${ih * k}px`, maskSize: `${iw * k}px ${ih * k}px`,
    WebkitMaskPosition: `${ox}px ${oy}px`, maskPosition: `${ox}px ${oy}px`,
    WebkitMaskRepeat: "no-repeat" as const, maskRepeat: "no-repeat" as const,
  };
  return (
    <Shell {...c}>
      <div style={{ position: "absolute", inset: 0, background: paper, ...shapeStyle(shape, c.w, c.h, c.seed ?? 1), overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: ink, ...mask }} />
      </div>
    </Shell>
  );
};

/** A photograph in its own colours (the landing). Flat, no border, no shadow. */
export const Photo: React.FC<Common & { src: string; pos?: string }> = ({ src, pos = "50% 50%", ...c }) => (
  <Shell {...c}>
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}><div style={{ position: "absolute", inset: 0, backgroundImage: url(`assets/${src}`), backgroundSize: "cover", backgroundPosition: pos, transform: "scale(1.04)" }} /></div>
  </Shell>
);

/** A dot: the smallest piece of the collage (reference 1 and 2 punctuate with them). */
export const Dot: React.FC<{ x: number; y: number; r: number; color: string; at?: number; seed?: number }> = ({ x, y, r, color, at = 0, seed = 1 }) => (
  <Cut x={x - r} y={y - r} w={r * 2} h={r * 2} color={color} shape="ellipse" at={at} seed={seed} rough={false} from={{ x: 0, y: 0, r: 0 }} />
);

/* ---------------- type ---------------- */

/** Type printed on the sheet: big, flat, tight, no shadow. */
export const T: React.FC<{ x: number; y: number; size: number; color: string; at?: number; seed?: number; w?: number; align?: "left" | "center" | "right"; rotate?: number; lh?: number; from?: Entry; children: React.ReactNode }> = ({
  x, y, size, color, at = 0, seed = 3, w, align = "left", rotate = 0, lh = 1.02, from, children,
}) => {
  const p = usePlace(at, seed, from ?? { x: 0, y: -22, r: 0 });
  if (!p.visible) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate}deg)`, fontFamily: fonts.sans, fontWeight: KRAFTIG, fontSize: size,
      lineHeight: lh, letterSpacing: size > 90 ? "-0.04em" : "-0.02em", color, textAlign: align, whiteSpace: "nowrap" }}>{children}</div>
  );
};

/** A label strip: a block of paper with a line of type on it, width follows the text. */
export const Tag: React.FC<{ x: number; y: number; bg: string; ink: string; size?: number; at?: number; seed?: number; rotate?: number; sub?: string; from?: Entry; children: React.ReactNode }> = ({
  x, y, bg, ink, size = 34, at = 0, seed = 2, rotate = 0, sub, from, children,
}) => {
  const p = usePlace(at, seed, from ?? { x: (rand(seed) - 0.5) * 60, y: 0, r: 0 });
  if (!p.visible) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate + p.r}deg)`, background: bg, color: ink, padding: `${size * 0.32}px ${size * 0.6}px`, fontFamily: fonts.sans, whiteSpace: "nowrap" }}>
      <div style={{ fontWeight: KRAFTIG, fontSize: size, lineHeight: 1.08, letterSpacing: "-0.015em" }}>{children}</div>
      {sub && <div style={{ fontWeight: KRAFTIG, fontSize: size * 0.62, lineHeight: 1.1, opacity: 0.8, marginTop: size * 0.12 }}>{sub}</div>}
    </div>
  );
};

/** A drawn line with a dot on each end (reference 2's chalk lines, reference 4's routed lines). */
export const Line: React.FC<{ d: string; color: string; width?: number; at: number; dur?: number; seed?: number; dots?: [number, number][]; dotR?: number; dotColor?: string }> = ({
  d, color, width = 9, at, dur = 10, seed = 1, dots = [], dotR = 17, dotColor,
}) => (
  <>
    <InkPath d={d} color={color} width={width} tool="paint" at={at} dur={dur} seed={seed} opacity={1} />
    {dots.map(([x, y], i) => <Dot key={i} x={x} y={y} r={dotR} color={dotColor ?? color} at={at + (i ? dur : 0)} seed={seed + i} />)}
  </>
);

/* ---------------- the one book and the paper-cut figures ---------------- */

/** The one book as cut paper: a yellow cover, a darker spine strip, a cream label. Flat. */
export const Book: React.FC<{ x: number; y: number; w?: number; h?: number; at?: number; seed?: number; rotate?: number; color?: string; spine?: string; label?: string; labelBg?: string; ink?: string; from?: Entry }> = ({
  x, y, w = 300, h = 420, at = 0, seed = 1, rotate = 0, color = BOOK, spine = BOOK_SPINE, label = "One", labelBg = "#F6EFD9", ink = "#1B1410", from,
}) => (
  <Cut x={x} y={y} w={w} h={h} color={color} rotate={rotate} at={at} seed={seed} from={from}>
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: w * 0.085, background: spine }} />
    {label && (
      <div style={{ position: "absolute", left: w * 0.22, right: w * 0.16, top: h * 0.14, height: h * 0.19, background: labelBg, display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: fonts.sans, fontWeight: KRAFTIG, fontSize: h * 0.085, letterSpacing: "-0.02em", color: ink }}>{label}</div>
    )}
    <div style={{ position: "absolute", left: w * 0.22, right: w * 0.16, bottom: h * 0.12, height: Math.max(3, h * 0.012), background: spine }} />
  </Cut>
);

/** A paper-cut person seen from above: a round head on a half-oval of shoulders. No face, no shadow. */
export const Person: React.FC<{ x: number; y: number; s?: number; head: string; body: string; at?: number; seed?: number; tex?: Tex; rotate?: number }> = ({ x, y, s = 1, head, body, at = 0, seed = 1, tex, rotate = 0 }) => (
  <>
    <Cut x={x - 62 * s} y={y} w={124 * s} h={78 * s} color={tex ? undefined : body} tex={tex} shape="semi" at={at} seed={seed} rotate={rotate} from={{ x: 0, y: -50, r: 0 }} />
    <Cut x={x - 27 * s} y={y - 36 * s} w={54 * s} h={54 * s} color={head} shape="ellipse" at={at} seed={seed + 1} rotate={rotate} from={{ x: 0, y: -50, r: 0 }} rough={false} />
  </>
);

/** Show children only between two frames of the scene (paper that is picked up again). */
export const Show: React.FC<{ from?: number; to?: number; children: React.ReactNode }> = ({ from = 0, to = 1e9, children }) => {
  const f = useCurrentFrame();
  return f >= from && f < to ? <>{children}</> : null;
};

/** One spoken word, cut out as its own slip of the scene's paper: a degree or three off the line, a few pixels off the baseline, scissor edge, print grain. */
const SubWordSlip: React.FC<{ w: string; at: number; seed: number; paper: string; ink: string }> = ({ w, at, seed, paper, ink }) => {
  const p = usePlace(at, seed, { x: 0, y: 12, r: 0 });
  const lean = (rand(seed + 1) > 0.5 ? 1 : -1) * (1 + rand(seed + 2) * 2.6);      // 1 to 3.6 degrees, left or right
  const dy = Math.round((rand(seed + 3) - 0.5) * 9);                              // up to 4 px off the baseline
  const dx = Math.round((rand(seed + 4) - 0.5) * 5);
  return (
    <div style={{ position: "relative", visibility: p.visible ? "visible" : "hidden", transform: `translate(${p.x + dx}px, ${p.y + dy}px) rotate(${lean + p.r}deg)` }}>
      <div style={{ position: "absolute", inset: 0, background: paper, filter: `url(#cut-${seed % EDGE_VARIANTS})` }}>
        <div style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", opacity: 0.7, backgroundImage: url("collage/ground.png"), backgroundSize: "1080px 1920px", backgroundPosition: `${-Math.round(rand(seed + 5) * 600)}px ${-Math.round(rand(seed + 6) * 1200)}px` }} />
      </div>
      <div style={{ position: "relative", padding: "0 13px 5px", fontFamily: fonts.sans, fontWeight: KRAFTIG, fontSize: 48, lineHeight: 1.16, letterSpacing: "-0.015em", color: ink, whiteSpace: "nowrap" }}>{w}</div>
    </div>
  );
};

export type SubPal = { paper: string; ink: string; alt: string; altInk: string };

/**
 * Subtitles as part of the collage: every word is its own cut slip of the scene's paper, set down on the voice, slightly crooked.
 * The block grows upward from a fixed bottom edge (y 1490), above where Instagram puts the caption and comments (from about y 1500).
 */
export const CollageSubtitle: React.FC<{ words: { w: string; at: number }[]; at: number; until: number; pal: SubPal; id: number; bottom?: number }> = ({ words, at, until, pal, id, bottom = 1490 }) => {
  const f = useCurrentFrame();
  if (f < at || f >= until) return null;
  return (
    <div style={{ position: "absolute", left: 80, right: 80, bottom: 1920 - bottom, display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "8px 9px" }}>
      {words.map((wd, k) => {
        const seed = id * 17 + k * 5 + 3, alt = rand(seed + 7) > 0.78;
        return <SubWordSlip key={k} w={wd.w} at={wd.at} seed={seed} paper={alt ? pal.alt : pal.paper} ink={alt ? pal.altInk : pal.ink} />;
      })}
    </div>
  );
};
