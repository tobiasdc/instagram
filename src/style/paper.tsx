// Physical paper kit: everything looks cut from paper, laid on a table and filmed from above.
// Studied on public/inspiration/01..12 (see style/14-reference-study.md).
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { noise2D } from "@remotion/noise";
import { rand, stepped } from "./time";
import { brand, ransomFonts } from "./theme";

/* ------------------------------------------------------------------ */
/* 1. Global SVG filters. Mount <PaperDefs /> once at the root.        */
/* ------------------------------------------------------------------ */

export const EDGE_VARIANTS = 6;

export const PaperDefs: React.FC = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <defs>
      {/* Scissor cut: straight-ish edges with a tiny wobble (refs 05, 07, 12) */}
      {Array.from({ length: EDGE_VARIANTS }).map((_, i) => (
        <filter key={`c${i}`} id={`cut-${i}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={i + 1} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={3} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      ))}
      {/* Torn: ragged edge (refs 05, 06 orange sheets, 10 sky patch) */}
      {Array.from({ length: EDGE_VARIANTS }).map((_, i) => (
        <filter key={`t${i}`} id={`torn-${i}`} x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves={4} seed={i + 11} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={14} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      ))}
      {/* Paper fibre: fine speckle + soft blotches, used as a multiply overlay */}
      <filter id="fibre" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} seed={5} result="fine" />
        <feColorMatrix in="fine" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -1.4 0 0 0 1.05" result="speck" />
        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={3} seed={9} result="blot" />
        <feColorMatrix in="blot" type="matrix" values="0 0 0 0 0.93  0 0 0 0 0.91  0 0 0 0 0.88  0 0 0 -0.9 0.75" result="blotA" />
        <feBlend in="speck" in2="blotA" mode="multiply" />
      </filter>
      {/* Digitiser: the footage was sharpened once on its way to video, so dark edges get a faint light halo (refs 21, 22) */}
      <filter id="digitise" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="b" />
        <feComposite in="SourceGraphic" in2="b" operator="arithmetic" k1={0} k2={1.45} k3={-0.45} k4={0} />
      </filter>
      {/* Watercolour bleed for bars (ref 01): blotchy alpha */}
      <filter id="bleed" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018 0.03" numOctaves={4} seed={21} />
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -2.2 1.6" />
      </filter>
    </defs>
  </svg>
);

/** Fibre texture overlay for a paper surface. */
export const Fibre: React.FC<{ opacity?: number; relief?: number; dust?: number; seed?: number }> = ({ opacity = 0.55, relief = 0.55, dust = 0, seed = 0 }) => (
  <>
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", mixBlendMode: "multiply", opacity, pointerEvents: "none" }}>
      <rect width="100%" height="100%" filter="url(#fibre)" />
    </svg>
    {relief > 0 && <Relief opacity={relief} seed={seed} />}
    {dust > 0 && <Dust opacity={dust} seed={seed} />}
  </>
);

/**
 * Paper relief: cold-press grain with a horizontal fibre, lit from the upper left
 * (scripts/textures.py relief). Rendered 1:1 so the grain has a real, fixed size on screen.
 */
export const Relief: React.FC<{ opacity?: number; seed?: number }> = ({ opacity = 0.55, seed = 0 }) => (
  <div style={{
    position: "absolute", inset: 0, pointerEvents: "none", mixBlendMode: "overlay", opacity,
    backgroundImage: `url(${staticFile("assets/textures/paper-relief.png")})`, backgroundSize: "1440px 2560px",
    backgroundPosition: `${-Math.round(rand(seed + 71) * 900)}px ${-Math.round(rand(seed + 72) * 1500)}px`,
  }} />
);

export type PaperKind = "card" | "kraft" | "laid" | "sugar" | "cotton" | "linen" | "felt" | "walnut";
/**
 * A full sheet of coloured paper as the ground (D-012): flat colour + a real paper surface
 * (scripts/textures.py papers). Card, kraft, laid or sugar paper, never blotchy "riso" clouds.
 */
export const PaperGround: React.FC<{ color: string; kind?: PaperKind; style?: React.CSSProperties; seed?: number }> = ({ color, kind = "card", style, seed = 0 }) => {
  const n = parseInt(color.slice(1), 16);
  const l = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return (
    <div style={{ position: "absolute", inset: 0, background: color, overflow: "hidden", ...style }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", mixBlendMode: "overlay", opacity: l < 0.3 ? 1 : 0.8,
        backgroundImage: `url(${staticFile(`assets/textures/paper-${kind}.png`)})`, backgroundSize: "1080px 1920px" }} />
      {l < 0.3 && <div style={{ position: "absolute", inset: 0, pointerEvents: "none", mixBlendMode: "screen", opacity: 0.16,
        backgroundImage: `url(${staticFile(`assets/textures/paper-${kind}.png`)})`, backgroundSize: "1080px 1920px", filter: "contrast(2.2) brightness(.55)" }} />}
      <Relief opacity={0.3} seed={seed} />
      <Dust opacity={0.35} seed={seed} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(165deg, rgba(255,255,255,.07), rgba(255,255,255,0) 45%, rgba(0,0,0,.07))" }} />
    </div>
  );
};

/** Dust specks and stray hairs that landed on the sheet (scripts/textures.py dust). */
export const Dust: React.FC<{ opacity?: number; seed?: number }> = ({ opacity = 0.5, seed = 0 }) => (
  <div style={{
    position: "absolute", inset: 0, pointerEvents: "none", mixBlendMode: "multiply", opacity,
    backgroundImage: `url(${staticFile("assets/textures/dust.png")})`, backgroundSize: "1440px 2560px",
    backgroundPosition: `${-Math.round(rand(seed + 73) * 400)}px ${-Math.round(rand(seed + 74) * 600)}px`,
  }} />
);

/* ------------------------------------------------------------------ */
/* 2. Stop-motion placement: paper never scales, it gets put down.     */
/* ------------------------------------------------------------------ */

/**
 * Placement on 2s: the piece arrives from an offset (where the hand came from) in two
 * stepped positions, then stays, nudged by a sub-pixel "re-shoot" jitter every 2 frames.
 */
export const usePlace = (at: number, seed: number, from: { x?: number; y?: number; r?: number } = {}) => {
  const frame = useCurrentFrame();
  const f = stepped(frame - at, 2);
  const visible = frame >= at;
  const k = interpolate(f, [0, 2, 4], [1, 0.25, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fx = from.x ?? (rand(seed + 1) - 0.5) * 60;
  const fy = from.y ?? 40 + rand(seed + 2) * 40;
  const fr = from.r ?? (rand(seed + 3) - 0.5) * 8;
  const t = stepped(frame, 2);
  const jx = (rand(seed * 7 + t) - 0.5) * 0.8;
  const jy = (rand(seed * 11 + t) - 0.5) * 0.8;
  const jr = (rand(seed * 13 + t) - 0.5) * 0.25;
  return { visible, x: fx * k + jx, y: fy * k + jy, r: fr * k + jr };
};

/* ------------------------------------------------------------------ */
/* 3. Paper pieces                                                     */
/* ------------------------------------------------------------------ */

type PieceProps = {
  color: string;
  edge?: "cut" | "torn" | "none";
  seed?: number;
  rotate?: number;
  /** Lift above the table: 0 = flat (glued), 1 = loose sheet. Drives the shadow. */
  lift?: number;
  fibre?: number;
  at?: number;
  from?: { x?: number; y?: number; r?: number };
  style?: React.CSSProperties; // position/size of the piece
  innerStyle?: React.CSSProperties;
  children?: React.ReactNode; // printed content (text, halftone) sits on top, multiplied into the paper
  /** Show the white paper core along a torn edge (coloured paper tears white). */
  core?: boolean;
  /** How the printed content sits in the paper. "auto": multiply on light paper, normal on dark paper. */
  print?: "auto" | "multiply" | "normal";
  /** Border radius of the cut shape (circles, half discs, rounded tickets). Clips fibre and print too. */
  radius?: string;
};

const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};

/** Overhead light from slightly above: shadows fall down, short and soft. */
const shadow = (lift: number) =>
  `drop-shadow(0 ${0.8 + lift * 2}px ${0.8 + lift * 1.5}px rgba(13,12,11,${0.26 + lift * 0.08})) drop-shadow(0 ${2 + lift * 8}px ${4 + lift * 10}px rgba(13,12,11,${0.1 + lift * 0.06}))`;

/** Where the light comes from. "overhead": a flat lamp straight above (short soft shadows, the paper reels).
 *  "studio": one warm lamp from the upper left, so shadows fall long and soft to the lower right. */
export const LightCtx = createContext<"overhead" | "studio">("overhead");
const shadowStudio = (lift: number) =>
  `drop-shadow(${1 + lift * 3}px ${1.5 + lift * 4}px ${1 + lift * 2}px rgba(26,12,4,${0.3 + lift * 0.08})) drop-shadow(${3 + lift * 14}px ${5 + lift * 20}px ${6 + lift * 16}px rgba(26,12,4,${0.15 + lift * 0.07}))`;

export const PaperPiece: React.FC<PieceProps> = ({
  color, edge = "cut", seed = 1, rotate = 0, lift = 0.4, fibre = 0.5, at = 0, from, style, innerStyle, children, core = true, print = "auto", radius,
}) => {
  const mode = useContext(LightCtx);
  const blend = print === "auto" ? (lum(color) < 0.55 ? "normal" : "multiply") : print;
  const p = usePlace(at, seed, from);
  if (!p.visible) return null;
  const v = Math.floor(rand(seed + 40) * EDGE_VARIANTS);
  const edgeFilter = edge === "none" ? undefined : `url(#${edge}-${v})`;
  return (
    <div style={{ position: "absolute", ...style, transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate + p.r}deg)`, filter: mode === "studio" ? shadowStudio(lift) : shadow(lift) }}>
      {edge === "torn" && core && (
        <div style={{ position: "absolute", inset: -4, background: brand.creme, filter: `url(#torn-${(v + 3) % EDGE_VARIANTS})` }} />
      )}
      <div style={{ position: "absolute", inset: 0, filter: edgeFilter }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: radius, overflow: radius ? "hidden" : undefined }}>
          <div style={{ position: "absolute", inset: 0, background: color, ...innerStyle }} />
          <Fibre opacity={fibre} relief={0.45} seed={seed} />
        </div>
      </div>
      {/* print layer: not displaced by the edge filter, so type and halftone stay intact */}
      <div style={{ position: "relative", width: "100%", height: "100%", mixBlendMode: blend, borderRadius: radius, overflow: radius ? "hidden" : undefined }}>{children}</div>
    </div>
  );
};

/** A strip of coloured paper used as an underline or highlight (replaces vector strokes). Ref 07 tape labels. */
export const PaperStrip: React.FC<{
  x: number; y: number; width: number; height?: number; color?: string; rotate?: number; at?: number; seed?: number; torn?: boolean;
}> = ({ x, y, width, height = 22, color = brand.geel, rotate = -1.5, at = 0, seed = 3, torn = false }) => (
  <PaperPiece color={color} edge={torn ? "torn" : "cut"} seed={seed} rotate={rotate} lift={0.15} at={at}
    from={{ x: -width * 0.35, y: 0, r: -3 }} style={{ left: x, top: y, width, height }} />
);

/* ------------------------------------------------------------------ */
/* 4. Cut-out letters and numbers (ransom), as real paper              */
/* ------------------------------------------------------------------ */

const luminance = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};

/** What else was printed on the page a letter was cut from: halftone dots, newsprint lines, a photo edge, or nothing. */
const scrap = (s: number, sw: string): React.CSSProperties => {
  const r = rand(s + 13);
  const ink = luminance(sw) < 0.55 ? "rgba(255,250,235,.16)" : "rgba(29,27,26,.13)";
  if (r < 0.2) return { backgroundImage: `radial-gradient(${ink} 28%, transparent 31%)`, backgroundSize: "7px 7px" };
  if (r < 0.36) return { backgroundImage: `repeating-linear-gradient(0deg, ${ink} 0 2px, transparent 2px 9px)` };
  if (r < 0.46) return { backgroundImage: `linear-gradient(${90 + rand(s + 14) * 180}deg, transparent 62%, ${ink.replace(/\.1[36]\)/, ".5)")} 62%)` };
  return {};
};

export const PaperLetters: React.FC<{
  text: string; at?: number; stagger?: number; size?: number; seed?: number; swatches: readonly string[];
  style?: React.CSSProperties; gap?: number;
}> = ({ text, at = 0, stagger = 2, size = 170, seed = 1, swatches, style, gap }) => {
  const chars = [...text];
  return (
    <div style={{ position: "absolute", display: "flex", alignItems: "center", justifyContent: "center", gap: gap ?? size * 0.05, ...style }}>
      {chars.map((ch, i) => {
        if (ch === " ") return <span key={i} style={{ width: size * 0.3 }} />;
        const s = seed * 1000 + i * 31;
        const font = ransomFonts[Math.floor(rand(s + 1) * ransomFonts.length)];
        const sw = swatches[Math.floor(rand(s + 2) * swatches.length)];
        const darkPaper = luminance(sw) < 0.55;
        const outlined = !darkPaper && rand(s + 3) < 0.2;
        const scale = 0.68 + rand(s + 4) * 0.7;
        const fs = size * scale;
        const padX = fs * (0.05 + rand(s + 7) * 0.18);
        const padY = fs * (0.02 + rand(s + 8) * 0.1);
        const rot = (rand(s + 5) - 0.5) * 9;
        const ty = (rand(s + 6) - 0.5) * size * 0.12;
        return (
          <div key={i} style={{ position: "relative", transform: `translateY(${ty}px)` }}>
            {/* invisible sizer keeps layout stable before the letter is placed */}
            <div style={{ visibility: "hidden", padding: `${padY}px ${padX}px`, fontFamily: `"${font.family}"`, fontWeight: font.weight, fontStyle: font.style ?? "normal", fontSize: fs, lineHeight: 0.9 }}>{ch}</div>
            <PaperPiece color={sw} edge="cut" seed={s} rotate={rot} lift={0.35} at={at + i * stagger} fibre={0.6} print={darkPaper || outlined ? "normal" : "multiply"}
              innerStyle={scrap(s, sw)}
              from={{ y: -50 - rand(s + 9) * 50, x: (rand(s + 10) - 0.5) * 50 }}
              style={{ left: 0, top: 0, width: "100%", height: "100%" }}>
              <div style={{
                padding: `${padY}px ${padX}px`, fontFamily: `"${font.family}"`, fontWeight: font.weight, fontStyle: font.style ?? "normal",
                fontSize: fs, lineHeight: 0.9, color: darkPaper ? brand.creme : outlined ? brand.wit : rand(s + 11) < 0.18 ? brand.rood : "#1D1B1A",
                transform: `scaleX(${0.84 + rand(s + 12) * 0.36})`, // stretched or squeezed by the print

                WebkitTextStroke: outlined ? `${Math.max(3, fs * 0.025)}px #1D1B1A` : undefined, paintOrder: "stroke fill",
                filter: "blur(0.35px)", // printed, not rendered
              }}>{ch}</div>
            </PaperPiece>
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 5. Surfaces                                                         */
/* ------------------------------------------------------------------ */

/**
 * The table: a big sheet of paper with relief, dust, optional fold creases (ref 01) and grid.
 * grid "graph": printed graph paper with a major line every 5 cells (Vox explainers, ref 16).
 */
export const PaperTable: React.FC<{ color?: string; folds?: boolean; grid?: boolean | "graph"; gridColor?: string; cell?: number }> = ({
  color = brand.mauve50, folds = true, grid = false, gridColor = "rgba(90,110,120,.22)", cell = 72,
}) => {
  const graph = grid === "graph";
  const gc = graph ? "rgba(120,170,140,.32)" : gridColor;
  const gm = "rgba(120,170,140,.5)";
  return (
    <AbsoluteFill style={{ background: color }}>
      {grid && (
        <AbsoluteFill style={{
          backgroundImage: graph
            ? `linear-gradient(${gm} 1.6px, transparent 1.6px), linear-gradient(90deg, ${gm} 1.6px, transparent 1.6px), linear-gradient(${gc} 1px, transparent 1px), linear-gradient(90deg, ${gc} 1px, transparent 1px)`
            : `linear-gradient(${gc} 1.5px, transparent 1.5px), linear-gradient(90deg, ${gc} 1.5px, transparent 1.5px)`,
          backgroundSize: graph ? `${cell * 5}px ${cell * 5}px, ${cell * 5}px ${cell * 5}px, ${cell}px ${cell}px, ${cell}px ${cell}px` : `${cell}px ${cell}px`,
          backgroundPosition: "-10px -6px",
          // printed with a worn plate: the ink of the grid breaks up with the paper grain
          WebkitMaskImage: `url(${staticFile("assets/textures/paper-relief.png")})`, WebkitMaskSize: "1440px 2560px",
        }} />
      )}
      <Fibre opacity={0.7} relief={0.6} dust={0.55} />
      {folds && (
        <>
          {/* a sheet folded in four: one vertical, one horizontal crease, light on one side, shadow on the other */}
          <div style={{ position: "absolute", top: 0, bottom: 0, left: "51%", width: 6, background: "linear-gradient(90deg, rgba(0,0,0,.05), rgba(255,255,255,.35), rgba(0,0,0,.07))" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "47%", height: 6, background: "linear-gradient(180deg, rgba(0,0,0,.05), rgba(255,255,255,.35), rgba(0,0,0,.07))" }} />
        </>
      )}
    </AbsoluteFill>
  );
};

/** A halftone print (from scripts/halftone.py) on a paper piece. */
export const PrintedPhoto: React.FC<{
  src: string; width: number; height: number; paper?: string; at?: number; seed?: number; rotate?: number; style?: React.CSSProperties; border?: number;
}> = ({ src, width, height, paper = "#EFEBE3", at = 0, seed = 5, rotate = -0.8, style, border = 10 }) => (
  <PaperPiece color={paper} edge="cut" seed={seed} rotate={rotate} lift={0.5} at={at} style={{ width, height, ...style }} fibre={0.45}>
    <Img src={src} style={{ position: "absolute", left: border, top: border, width: width - border * 2, height: height - border * 2, objectFit: "cover" }} />
  </PaperPiece>
);

/**
 * Watercolour bar (ref 01): flat pigment body multiplied into the paper (fibre shows through),
 * and on the tall bars a paler wash at the top with one blotchy, irregular boundary.
 * Grows in stop-motion steps (on 2s).
 */
export const PaperBar: React.FC<{ x: number; bottom: number; width: number; height: number; color: string; wash?: string; at?: number; seed?: number; bleed?: number }> = ({
  x, bottom, width, height, color, wash = "#F6B79A", at = 0, seed = 1, bleed = 0.35,
}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const g = interpolate(stepped(frame - at, 2), [0, 8], [0.15, 1], { extrapolateRight: "clamp" });
  const h = height * g;
  const id = `wash-${seed}`;
  return (
    <div style={{ position: "absolute", left: x, top: bottom - h, width, height: h, mixBlendMode: "multiply", filter: `url(#cut-${seed % EDGE_VARIANTS})` }}>
      <div style={{ position: "absolute", inset: 0, background: color }} />
      {bleed > 0 && (
        <svg style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }} preserveAspectRatio="none" viewBox={`0 0 ${width} ${h}`}>
          <defs>
            <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={wash} stopOpacity="0.95" />
              <stop offset={String(bleed * 0.7)} stopColor={wash} stopOpacity="0.85" />
              <stop offset={String(bleed)} stopColor={wash} stopOpacity="0" />
            </linearGradient>
            <filter id={`${id}-f`} x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={seed + 30} result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale={38} xChannelSelector="R" yChannelSelector="G" />
              <feGaussianBlur stdDeviation="1.2" />
            </filter>
          </defs>
          <rect x={-20} y={-20} width={width + 40} height={h + 20} fill={`url(#${id}-g)`} filter={`url(#${id}-f)`} />
        </svg>
      )}
      {/* granulation: pigment pools unevenly, so the whole body is mottled (ref 01 crops) */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", mixBlendMode: "screen", opacity: 0.32 }}>
        <filter id={`${id}-m`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves={4} seed={seed + 50} />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -2.4 0 0 0 1.45" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${id}-m)`} />
      </svg>
      <Fibre opacity={0.35} />
    </div>
  );
};

/** Dashed line made of cut black paper bits (ref 01): uneven lengths, gaps and angles, a slight wave. */
export const PaperDashes: React.FC<{ x: number; y: number; width: number; at?: number; seed?: number; color?: string; dash?: number; thick?: number }> = ({
  x, y, width, at = 0, seed = 4, color = brand.zwart, dash = 34, thick = 9,
}) => {
  const frame = useCurrentFrame();
  const bits: React.ReactNode[] = [];
  let cx = 0, i = 0;
  while (cx < width) {
    const len = dash * (0.75 + rand(seed + i) * 0.5);
    const gap = dash * (0.55 + rand(seed + i + 50) * 0.35);
    const appear = at + Math.floor(i / 3) * 2; // laid down three at a time, on 2s
    if (frame >= appear) {
      const wy = Math.sin((cx / width) * Math.PI * 2.2 + seed) * 4;
      bits.push(<div key={i} style={{
        position: "absolute", left: x + cx, top: y + wy + (rand(seed + i + 9) - 0.5) * 3, width: len, height: thick * (0.85 + rand(seed + i + 3) * 0.3),
        background: color, transform: `rotate(${(rand(seed + i + 7) - 0.5) * 4}deg)`, filter: `url(#cut-${i % EDGE_VARIANTS}) drop-shadow(0 1px 0.8px rgba(0,0,0,.25))`,
      }} />);
    }
    cx += len + gap; i++;
  }
  return <>{bits}</>;
};

/* ------------------------------------------------------------------ */
/* 6. The overhead camera                                              */
/* ------------------------------------------------------------------ */

/**
 * Everything is filmed: a camera on a copy stand above the table.
 * - uneven light: brighter top-left, falling off to the corners (refs 07, 11)
 * - tiny exposure flicker on 2s, micro drift (stand vibration), soft lens
 * Wrap the whole reel once, inside RGBSplit (blueLift) and under Grain.
 */
export const OverheadCamera: React.FC<{ children: React.ReactNode; light?: number }> = ({ children, light = 1 }) => {
  const frame = useCurrentFrame();
  const t = frame / 24;
  const dx = noise2D("cam-x", t * 0.25, 0) * 1.2;
  const dy = noise2D("cam-y", 0, t * 0.25) * 1.2;
  const flicker = 1 + (rand(stepped(frame, 2) + 900) - 0.5) * 0.025;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px) scale(1.01)`, filter: `brightness(${flicker}) blur(0.45px) url(#digitise) contrast(1.03) saturate(0.96)` }}>
        {children}
      </AbsoluteFill>
      {/* light falloff of a single soft lamp, upper left */}
      <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "multiply", opacity: light,
        background: "radial-gradient(ellipse 85% 70% at 38% 34%, rgba(255,250,235,0) 0%, rgba(255,250,235,0) 35%, rgba(120,105,90,.32) 100%)" }} />
      <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "soft-light", opacity: 0.35 * light,
        background: "radial-gradient(ellipse 60% 45% at 35% 30%, rgba(255,248,230,.9), transparent 70%)" }} />
    </AbsoluteFill>
  );
};
