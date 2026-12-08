// Round 2 kit for the one-book option stills: Frey-style frames and tickets, real store photos, products, real shelves.
import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { rand } from "../../../style/time";
import { brand, fonts } from "../../../style/theme";
import { PaperPiece, Fibre, PaperGround, PaperKind } from "../../../style/paper";
import { Ghost, NEWS } from "../../../style/marks";
import { img, INK } from "./kit";

/** Frey collage ground (your navy reference). Not a palette colour: it only appears where the Frey look is asked for. */
export const NAVY = "#24304A";
/** The restrained (Aesop) side of the palette, for products, frames and strips. */
export const AESOP = [brand.zand, brand.rozeBruin, brand.olijf, brand.bos, brand.mauve, brand.terracotta, brand.mauve800, brand.donkerrood] as const;

const drop = (l = 0.5) =>
  `drop-shadow(0 ${1 + l * 2}px ${1 + l * 1.5}px rgba(13,12,11,${0.3 + l * 0.1})) drop-shadow(0 ${3 + l * 9}px ${5 + l * 12}px rgba(13,12,11,${0.12 + l * 0.07}))`;
export const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};

/** A full sheet of coloured paper as the ground. The paper kind follows the colour unless given (D-012). */
const KIND: Record<string, PaperKind> = {
  [NAVY]: "laid", [brand.bos]: "laid", [brand.mauve800]: "card", [brand.donkerrood]: "card", [brand.antraciet]: "card", [brand.terracotta]: "sugar",
  [brand.olijf]: "kraft", [brand.zand]: "kraft", [brand.tintCreme]: "laid", [brand.mauve50]: "laid", [brand.tintHemel]: "laid", [brand.roze]: "sugar", [brand.hemel]: "sugar",
};
export const Riso: React.FC<{ color: string; ghost?: boolean; kind?: PaperKind }> = ({ color, ghost = false, kind }) => (
  <AbsoluteFill>
    <PaperGround color={color} kind={kind ?? KIND[color] ?? "card"} />
    {ghost && <Ghost src={NEWS.glasgow} x={-120} y={-60} width={1400} rotate={2} opacity={0.04} />}
  </AbsoluteFill>
);

/* ---------------- photos ---------------- */

/** A real store photo in colour, with its own halftone multiplied in so it reads as printed, optionally tinted. */
export const Photo: React.FC<{ src: string; pos?: string; tint?: string; mono?: boolean; zoom?: number; ht?: number }> = ({ src, pos = "50% 50%", tint, mono, zoom = 1, ht = 0.3 }) => {
  const half = src.endsWith(".jpg") && src.startsWith("store/") ? src.replace(".jpg", "-halftone.png") : undefined;
  const st: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom})`, transformOrigin: pos };
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: src.endsWith(".png") ? "#EFEBE3" : "#2a2522" }}>
      <Img src={img(src)} style={{ ...st, filter: mono ? "grayscale(1) contrast(1.15) brightness(1.05)" : "saturate(.82) contrast(1.05)" }} />
      {half && ht > 0 && <Img src={img(half)} style={{ ...st, mixBlendMode: "multiply", opacity: ht }} />}
      {tint && <div style={{ position: "absolute", inset: 0, background: tint, mixBlendMode: "color", opacity: 0.5 }} />}
      {tint && <div style={{ position: "absolute", inset: 0, background: tint, mixBlendMode: "multiply", opacity: 0.16 }} />}
    </div>
  );
};

/** A photo print with a white paper border, as a polaroid (caption space) or a plain print. */
export const Snap: React.FC<{
  src: string; x: number; y: number; w: number; h: number; rotate?: number; seed?: number; border?: number; polaroid?: boolean; pos?: string; tint?: string; mono?: boolean;
  paper?: string; caption?: string; zoom?: number;
}> = ({ src, x, y, w, h, rotate = 0, seed = 1, border = 14, polaroid, pos, tint, mono, paper = "#F6F3EC", caption, zoom }) => {
  const bottom = polaroid ? border * 4.4 : border;
  return (
    <PaperPiece color={paper} seed={seed} rotate={rotate} lift={0.5} fibre={0.4} print="normal" style={{ left: x, top: y, width: w, height: h + bottom - border }}>
      <div style={{ position: "absolute", left: border, top: border, width: w - border * 2, height: h - border * 2, overflow: "hidden" }}>
        <Photo src={src} pos={pos} tint={tint} mono={mono} zoom={zoom} />
        <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 0 1px rgba(0,0,0,.25)" }} />
      </div>
      {caption && <div style={{ position: "absolute", left: border, right: border, bottom: border * 0.9, fontFamily: fonts.hand, fontSize: border * 2.2, color: INK, textAlign: "center" }}>{caption}</div>}
    </PaperPiece>
  );
};

/* ---------------- Frey pieces ---------------- */

type Tone = "gold" | "wood" | "black" | "creme" | "silver";
const TONES: Record<Tone, [string, string, string]> = {
  gold: ["#E8CF8C", "#B68E43", "#5E4519"],
  wood: ["#A9774C", "#6E472A", "#2F1C10"],
  black: ["#5A5552", "#2A2725", "#0E0D0C"],
  creme: ["#FFFAEB", "#DDD2BA", "#9C8F74"],
  silver: ["#EEEDE8", "#A9A7A0", "#55534E"],
};

/** A carved picture frame, cut out of a photograph (Frey collage). Rectangle or oval; the picture goes in `children`. */
export const OrnateFrame: React.FC<{ x: number; y: number; w: number; h: number; oval?: boolean; tone?: Tone; border?: number; rotate?: number; seed?: number; children?: React.ReactNode }> = ({
  x, y, w, h, oval = false, tone = "gold", border, rotate = 0, seed = 1, children,
}) => {
  const b = border ?? Math.min(w, h) * 0.12;
  const T = TONES[tone];
  const id = `of${seed}${tone}${Math.round(w)}`;
  const S = (i: number, p: React.SVGProps<SVGEllipseElement> & React.SVGProps<SVGRectElement>) =>
    oval ? <ellipse cx={w / 2} cy={h / 2} rx={w / 2 - i} ry={h / 2 - i} {...p} /> : <rect x={i} y={i} width={w - 2 * i} height={h - 2 * i} rx={Math.max(0, b * 0.18 - i * 0.1)} {...p} />;
  const corners = oval ? [] : [[b * 0.5, b * 0.5], [w - b * 0.5, b * 0.5], [b * 0.5, h - b * 0.5], [w - b * 0.5, h - b * 0.5]];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${rotate}deg)`, filter: drop(0.75) }}>
      <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={T[0]} /><stop offset=".45" stopColor={T[1]} /><stop offset=".7" stopColor={T[0]} /><stop offset="1" stopColor={T[2]} />
          </linearGradient>
          <filter id={`${id}n`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={2} seed={seed} />
            <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.08  0 0 0 0 0.05  0 0 0 0.55 -0.12" />
          </filter>
          <mask id={`${id}m`}>
            {S(0, { fill: "#fff" })}
            {S(b, { fill: "#000" })}
          </mask>
        </defs>
        <g mask={`url(#${id}m)`}>
          {S(0, { fill: `url(#${id}g)` })}
          {S(b * 0.07, { fill: "none", stroke: T[0], strokeWidth: b * 0.08 })}
          {S(b * 0.25, { fill: "none", stroke: T[2], strokeWidth: b * 0.14, strokeDasharray: `0 ${b * 0.22}`, strokeLinecap: "round", transform: "translate(1.5 2.5)", opacity: 0.7 })}
          {S(b * 0.25, { fill: "none", stroke: T[0], strokeWidth: b * 0.13, strokeDasharray: `0 ${b * 0.22}`, strokeLinecap: "round" })}
          {S(b * 0.5, { fill: "none", stroke: T[2], strokeWidth: b * 0.3, opacity: 0.55 })}
          {S(b * 0.5, { fill: "none", stroke: T[0], strokeWidth: b * 0.22, strokeDasharray: `${b * 0.16} ${b * 0.09}`, opacity: 0.9 })}
          {S(b * 0.5, { fill: "none", stroke: T[1], strokeWidth: b * 0.06, strokeDasharray: `${b * 0.16} ${b * 0.09}`, strokeDashoffset: b * 0.08 })}
          {S(b * 0.72, { fill: "none", stroke: T[2], strokeWidth: b * 0.05 })}
          {S(b * 0.86, { fill: "none", stroke: T[0], strokeWidth: b * 0.12 })}
          {S(b * 0.97, { fill: "none", stroke: T[2], strokeWidth: b * 0.07 })}
          {corners.map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={b * 0.42} fill={T[1]} stroke={T[2]} strokeWidth={b * 0.05} />
              <circle cx={cx} cy={cy} r={b * 0.26} fill="none" stroke={T[0]} strokeWidth={b * 0.07} strokeDasharray={`${b * 0.09} ${b * 0.06}`} />
              <circle cx={cx - b * 0.05} cy={cy - b * 0.06} r={b * 0.1} fill={T[0]} />
            </g>
          ))}
          <rect width={w} height={h} filter={`url(#${id}n)`} />
        </g>
      </svg>
      <div style={{ position: "absolute", inset: b, borderRadius: oval ? "50%" : b * 0.06, overflow: "hidden", background: "#1e1b19" }}>
        {children}
        <div style={{ position: "absolute", inset: 0, borderRadius: oval ? "50%" : 0, boxShadow: "inset 0 4px 10px rgba(0,0,0,.55), inset 0 0 2px rgba(0,0,0,.6)" }} />
      </div>
    </div>
  );
};

/** A brass tack. */
export const Tack: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 11 }) => (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%",
    background: "radial-gradient(circle at 35% 30%, #FFF2C4 0 14%, #D4B062 34%, #8A6A2A 78%, #5A4218 100%)", filter: "drop-shadow(0 2px 1.5px rgba(0,0,0,.45))" }} />
);

const ticketPath = (shape: "notch" | "chamfer" | "tag" | "flag", w: number, h: number) => {
  const r = Math.min(h * 0.24, 34), c = Math.min(h * 0.26, 36);
  if (shape === "notch") return `M ${r} 0 L ${w - r} 0 A ${r} ${r} 0 0 0 ${w} ${r} L ${w} ${h - r} A ${r} ${r} 0 0 0 ${w - r} ${h} L ${r} ${h} A ${r} ${r} 0 0 0 0 ${h - r} L 0 ${r} A ${r} ${r} 0 0 0 ${r} 0 Z`;
  if (shape === "chamfer") return `M ${c} 0 L ${w - c} 0 L ${w} ${c} L ${w} ${h - c} L ${w - c} ${h} L ${c} ${h} L 0 ${h - c} L 0 ${c} Z`;
  if (shape === "flag") return `M 0 0 L ${w} 0 L ${w - h * 0.32} ${h / 2} L ${w} ${h} L 0 ${h} Z`;
  return `M ${h * 0.42} 0 L ${w} 0 L ${w} ${h} L ${h * 0.42} ${h} L 0 ${h * 0.62} L 0 ${h * 0.38} Z`;
};

/** A label printed on a little card: ticket (notched), museum (chamfered), swing tag (with a hole) or flag. Tacked on, if asked. */
export const Ticket: React.FC<{
  x: number; y: number; w: number; h?: number; text: string; sub?: string; color?: string; ink?: string; rotate?: number; seed?: number; size?: number;
  shape?: "notch" | "chamfer" | "tag" | "flag"; tacks?: boolean; rule?: boolean; weight?: 400 | 500 | 600; align?: "center" | "left"; hand?: boolean;
}> = ({ x, y, w, h = 110, text, sub, color = brand.creme, ink, rotate = 0, seed = 1, size, shape = "notch", tacks = false, rule = true, weight = 600, align = "center", hand = false }) => {
  const d = ticketPath(shape, w, h);
  const k = ink ?? (lum(color) < 0.5 ? brand.creme : INK);
  const fs = size ?? h * (sub ? 0.34 : 0.44);
  const pad = Math.max(tacks ? 48 : 0, shape === "tag" ? h * 0.55 : Math.min(shape === "notch" ? h * 0.3 : h * 0.22, 60));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${rotate}deg)`, filter: drop(0.35) }}>
      <div style={{ position: "absolute", inset: 0, clipPath: `path("${d}")` }}>
        <div style={{ position: "absolute", inset: 0, background: color }} />
        <Fibre opacity={0.5} relief={0.45} seed={seed} />
        {rule && (
          <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
            <path d={d} fill="none" stroke={k} strokeOpacity={0.55} strokeWidth={2.2} transform={`translate(${w * 0.04} ${h * 0.09}) scale(${0.92} ${0.82})`} />
          </svg>
        )}
        {shape === "tag" && <div style={{ position: "absolute", left: h * 0.16, top: h / 2 - h * 0.09, width: h * 0.18, height: h * 0.18, borderRadius: "50%", background: "#1d1b1a", boxShadow: `0 0 0 ${h * 0.05}px ${brand.zand}` }} />}
        <div style={{ position: "absolute", left: pad, right: shape === "flag" ? h * 0.42 : pad * 0.8, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center",
          alignItems: align === "center" ? "center" : "flex-start", textAlign: align, color: k, mixBlendMode: lum(color) < 0.5 ? "normal" : "multiply" }}>
          <div style={{ fontFamily: hand ? fonts.hand : fonts.sans, fontWeight: hand ? 400 : weight, fontSize: fs, lineHeight: 1.02, letterSpacing: hand ? 0 : "-0.015em" }}>{text}</div>
          {sub && <div style={{ fontFamily: fonts.sans, fontWeight: 400, fontSize: fs * 0.52, marginTop: fs * 0.12, letterSpacing: "0.04em", textTransform: "uppercase", opacity: 0.85 }}>{sub}</div>}
        </div>
      </div>
      {tacks && <><Tack x={shape === "tag" ? h * 0.25 : Math.min(h * 0.22, 26)} y={h / 2} r={Math.min(12, Math.max(8, h * 0.09))} /><Tack x={w - Math.min(h * 0.22, 26)} y={h / 2} r={Math.min(12, Math.max(8, h * 0.09))} /></>}
    </div>
  );
};

/** A small typed year tag (Frey "1887"): white card, Söhne figures, slightly crooked. */
export const YearTag: React.FC<{ x: number; y: number; text: string; size?: number; rotate?: number; seed?: number; color?: string }> = ({ x, y, text, size = 46, rotate = -3, seed = 3, color = brand.wit }) => (
  <PaperPiece color={color} seed={seed} rotate={rotate} lift={0.35} style={{ left: x, top: y, width: text.length * size * 0.62 + size * 0.7, height: size * 1.45 }}>
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.sans, fontWeight: 500, fontSize: size, letterSpacing: "0.04em", color: INK, filter: "blur(.3px)" }}>{text}</div>
  </PaperPiece>
);

/** A round sticker: the kind you put on a scrum board. Matte with a soft sheen. */
export const Sticker: React.FC<{ x: number; y: number; d?: number; color?: string }> = ({ x, y, d = 34, color = "#D5262C" }) => (
  <div style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: "50%",
    background: `radial-gradient(circle at 34% 28%, rgba(255,255,255,.7) 0 7%, rgba(255,255,255,0) 26%), radial-gradient(circle at 50% 50%, ${color} 62%, rgba(0,0,0,.25) 100%), ${color}`,
    filter: "drop-shadow(0 1px 0.6px rgba(0,0,0,.45)) drop-shadow(0 2px 3px rgba(0,0,0,.18))" }} />
);

/** A cut-paper starburst with a word on it (Frey's yellow burst). */
export const Starburst: React.FC<{ x: number; y: number; r: number; text?: string; size?: number; color?: string; ink?: string; points?: number; seed?: number; rotate?: number }> = ({
  x, y, r, text, size, color = brand.geel, ink = INK, points = 16, seed = 5, rotate = -6,
}) => {
  const pts = Array.from({ length: points * 2 }).map((_, i) => {
    const a = (i / (points * 2)) * Math.PI * 2, rr = i % 2 ? 0.74 + rand(seed + i) * 0.06 : 0.98 - rand(seed + i) * 0.06;
    return `${(50 + Math.cos(a) * rr * 50).toFixed(2)}% ${(50 + Math.sin(a) * rr * 50).toFixed(2)}%`;
  });
  return (
    <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, transform: `rotate(${rotate}deg)`, filter: drop(0.4) }}>
      <div style={{ position: "absolute", inset: 0, clipPath: `polygon(${pts.join(",")})`, background: color, filter: `url(#cut-${seed % 6})` }}>
        <Fibre opacity={0.55} relief={0.45} seed={seed} />
      </div>
      {text && <div style={{ position: "absolute", inset: r * 0.3, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: size ?? r * 0.34, lineHeight: 0.98, letterSpacing: "-0.02em", color: ink, mixBlendMode: "multiply" }}>{text}</div>}
    </div>
  );
};

/** A torn strip of coloured paper, laid across things (Frey's red and green strips). */
export const Strip: React.FC<{ x: number; y: number; w: number; h?: number; color: string; rotate?: number; seed?: number }> = ({ x, y, w, h = 40, color, rotate = 0, seed = 1 }) => (
  <PaperPiece color={color} edge="torn" seed={seed} rotate={rotate} lift={0.3} style={{ left: x, top: y, width: w, height: h }} />
);

/** A steel paperclip seen from above. */
export const Clip: React.FC<{ x: number; y: number; s?: number; rotate?: number }> = ({ x, y, s = 1, rotate = 0 }) => {
  const d = "M 14 92 L 14 18 C 14 6, 34 6, 34 18 L 34 104 C 34 122, 4 122, 4 104 L 4 30";
  return (
    <svg width={44 * s} height={128 * s} viewBox="0 0 44 128" style={{ position: "absolute", left: x, top: y, transform: `rotate(${rotate}deg)`, overflow: "visible", filter: "drop-shadow(1px 2px 1.5px rgba(0,0,0,.4))" }}>
      <path d={d} fill="none" stroke="#7E7C78" strokeWidth={4.2} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#E6E4DE" strokeWidth={1.4} strokeLinecap="round" transform="translate(-0.8 -0.6)" />
    </svg>
  );
};

/** Tracing paper laid over things: frosted, with a soft edge. Draw on it with `children`. */
export const Tracing: React.FC<{ x: number; y: number; w: number; h: number; rotate?: number; children?: React.ReactNode }> = ({ x, y, w, h, rotate = 0, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${rotate}deg)`, filter: "drop-shadow(0 2px 3px rgba(0,0,0,.14))" }}>
    <div style={{ position: "absolute", inset: 0, background: "rgba(250,249,244,.58)", backdropFilter: "blur(2.2px) saturate(.7)", WebkitBackdropFilter: "blur(2.2px)" }} />
    <Fibre opacity={0.25} relief={0.2} seed={7} />
    {children}
  </div>
);

/* ---------------- cut-paper products ---------------- */

/** Scale a path written with M/L/C/Q/Z and x,y pairs only. */
const sc = (d: string, kx: number, ky: number) => {
  let i = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (n) => ((i++ % 2 === 0 ? kx : ky) * parseFloat(n)).toFixed(1));
};
/** A cut-paper shape from a path (in a 100×100 box, stretched to w×h). Print on it with children. */
export const Shape: React.FC<{ x: number; y: number; w: number; h: number; d: string; color: string; rotate?: number; seed?: number; lift?: number; children?: React.ReactNode; evenodd?: boolean }> = ({
  x, y, w, h, d, color, rotate = 0, seed = 1, lift = 0.45, children, evenodd = false,
}) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${rotate}deg)`, filter: drop(lift) }}>
    <div style={{ position: "absolute", inset: 0, clipPath: `path(${evenodd ? "evenodd, " : ""}"${sc(d, w / 100, h / 100)}")`, filter: `url(#cut-${seed % 6})` }}>
      <div style={{ position: "absolute", inset: 0, background: color }} />
      <Fibre opacity={0.5} relief={0.5} seed={seed} />
      <div style={{ position: "absolute", inset: 0, mixBlendMode: lum(color) < 0.5 ? "normal" : "multiply" }}>{children}</div>
    </div>
  </div>
);

type P = { x: number; y: number; s?: number; color?: string; rotate?: number; seed?: number };
const SOCK = "M 18 0 L 60 0 L 60 54 C 60 61, 64 65, 72 68 L 92 77 C 104 83, 102 100, 88 100 L 44 96 C 30 95, 18 89, 16 78 Z";
export const Sock: React.FC<P & { stripe?: string }> = ({ x, y, s = 1, color = brand.terracotta, rotate = 0, seed = 1, stripe = brand.creme }) => (
  <Shape x={x} y={y} w={150 * s} h={200 * s} d={SOCK} color={color} rotate={rotate} seed={seed}>
    {[6, 14].map((t) => <div key={t} style={{ position: "absolute", left: 0, right: 0, top: `${t}%`, height: "4%", background: stripe, opacity: 0.85 }} />)}
    <div style={{ position: "absolute", left: "58%", top: "72%", width: "40%", height: "30%", background: stripe, opacity: 0.55, borderRadius: "0 0 40% 0" }} />
    <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(90deg, rgba(0,0,0,.09) 0 2px, transparent 2px 7px)" }} />
  </Shape>
);
export const Notebook: React.FC<P & { band?: string; w?: number; h?: number }> = ({ x, y, w = 150, h = 210, color = brand.olijf, rotate = 0, seed = 1, band = brand.antraciet }) => (
  <PaperPiece color={color} seed={seed} rotate={rotate} lift={0.45} radius="6px 16px 16px 6px" print="normal" style={{ left: x, top: y, width: w, height: h }}>
    <div style={{ position: "absolute", left: "76%", top: 0, bottom: 0, width: "6%", background: band, opacity: 0.9 }} />
    <div style={{ position: "absolute", left: "16%", top: "18%", width: "44%", height: "16%", background: brand.creme, opacity: 0.92, borderRadius: 3 }} />
    <div style={{ position: "absolute", left: "20%", top: "23%", width: "30%", height: "2%", background: INK, opacity: 0.6 }} />
    <div style={{ position: "absolute", left: "34%", bottom: -h * 0.1, width: "7%", height: "14%", background: brand.rood }} />
  </PaperPiece>
);
export const CandleJar: React.FC<P> = ({ x, y, s = 1, color = brand.zand, rotate = 0, seed = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rotate}deg)` }}>
    <PaperPiece color={color} seed={seed} lift={0.45} radius={`${14 * s}px`} style={{ left: 0, top: 30 * s, width: 120 * s, height: 140 * s }}>
      <div style={{ position: "absolute", left: "12%", right: "12%", top: "34%", height: "36%", background: brand.creme, opacity: 0.92 }} />
      <div style={{ position: "absolute", left: "22%", right: "22%", top: "47%", height: "5%", background: INK, opacity: 0.55 }} />
    </PaperPiece>
    <PaperPiece color={brand.creme} seed={seed + 1} lift={0.2} radius="50%" style={{ left: 8 * s, top: 22 * s, width: 104 * s, height: 26 * s }} />
    <div style={{ position: "absolute", left: 58 * s, top: 6 * s, width: 3 * s, height: 22 * s, background: INK }} />
    <PaperPiece color={brand.oranje} seed={seed + 2} lift={0.25} radius="50% 50% 50% 50% / 62% 62% 38% 38%" style={{ left: 49 * s, top: -26 * s, width: 22 * s, height: 36 * s }} />
  </div>
);
export const GameBox: React.FC<P & { w?: number; h?: number }> = ({ x, y, w = 220, h = 160, color = brand.donkerrood, rotate = 0, seed = 1 }) => (
  <PaperPiece color={color} seed={seed} rotate={rotate} lift={0.5} print="normal" style={{ left: x, top: y, width: w, height: h }}>
    <div style={{ position: "absolute", inset: "8%", border: `3px solid ${brand.creme}`, opacity: 0.8 }} />
    <div style={{ position: "absolute", left: "18%", top: "26%", width: "64%", height: "48%", display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 2 }}>
      {Array.from({ length: 24 }).map((_, i) => <div key={i} style={{ background: (i + Math.floor(i / 6)) % 2 ? brand.creme : "transparent", opacity: 0.85 }} />)}
    </div>
    {[[0.12, 0.8, brand.geel], [0.82, 0.14, brand.hemel]].map(([l, t, c], i) => <div key={i} style={{ position: "absolute", left: `${(l as number) * 100}%`, top: `${(t as number) * 100}%`, width: w * 0.08, height: w * 0.08, borderRadius: "50%", background: c as string }} />)}
  </PaperPiece>
);
export const Tote: React.FC<P & { w?: number; h?: number; text?: string }> = ({ x, y, w = 210, h = 230, color = brand.zand, rotate = 0, seed = 1, text = "BOOKS ETC." }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rotate}deg)` }}>
    <div style={{ position: "absolute", left: w * 0.24, top: -h * 0.34, width: w * 0.52, height: h * 0.5, border: `${w * 0.06}px solid ${color}`, borderBottom: "none", borderRadius: "50% 50% 0 0", filter: drop(0.3) }} />
    <PaperPiece color={color} seed={seed} lift={0.45} style={{ left: 0, top: 0, width: w, height: h, clipPath: "polygon(3% 0, 97% 0, 100% 100%, 0 100%)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: "40%", textAlign: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: w * 0.11, letterSpacing: "0.06em", color: INK, opacity: 0.85 }}>{text}</div>
    </PaperPiece>
  </div>
);
export const Mug: React.FC<P> = ({ x, y, s = 1, color = brand.rozeBruin, rotate = 0, seed = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rotate}deg)` }}>
    <div style={{ position: "absolute", left: 92 * s, top: 26 * s, width: 44 * s, height: 64 * s, border: `${12 * s}px solid ${color}`, borderRadius: "40%", filter: drop(0.3) }} />
    <PaperPiece color={color} seed={seed} lift={0.45} radius={`${8 * s}px ${8 * s}px ${20 * s}px ${20 * s}px`} style={{ left: 0, top: 0, width: 110 * s, height: 120 * s }}>
      <div style={{ position: "absolute", left: "20%", top: "36%", width: "60%", height: "22%", border: `3px solid ${brand.creme}`, borderRadius: "50%", opacity: 0.8 }} />
    </PaperPiece>
  </div>
);
/** A front-facing book, quieter than kit Book: cloth texture, a title, an author line. */
export const Cover: React.FC<P & { w?: number; h?: number; title?: string; author?: string; ink?: string }> = ({ x, y, w = 160, h = 230, color = brand.rood, rotate = 0, seed = 1, title, author, ink }) => {
  const k = ink ?? (lum(color) < 0.5 ? brand.creme : INK);
  return (
    <PaperPiece color={color} seed={seed} rotate={rotate} lift={0.5} print="normal" style={{ left: x, top: y, width: w, height: h }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,.05) 0 1px, transparent 1px 4px), repeating-linear-gradient(-45deg, rgba(0,0,0,.06) 0 1px, transparent 1px 4px)" }} />
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: w * 0.07, background: "linear-gradient(90deg, rgba(0,0,0,.3), rgba(255,255,255,.08))" }} />
      {title && <div style={{ position: "absolute", left: w * 0.16, right: w * 0.1, top: h * 0.12, fontFamily: fonts.sans, fontWeight: 600, fontSize: w * 0.12, lineHeight: 1.02, color: k }}>{title}</div>}
      {author && <div style={{ position: "absolute", left: w * 0.16, bottom: h * 0.08, fontFamily: fonts.sans, fontSize: w * 0.075, letterSpacing: "0.05em", textTransform: "uppercase", color: k, opacity: 0.8 }}>{author}</div>}
    </PaperPiece>
  );
};

/* ---------------- real shelves ---------------- */

export const TITLES = ["Quiet Rooms", "The Salt Year", "Paper City", "North of Here", "Small Hours", "On Tea", "Field Notes", "The Long Table", "Winter Light", "Glass", "Second Light",
  "A Year of Bread", "The Orchard", "Margins", "Rain Index", "Stone and Moss", "Night Train", "The Lamp", "Harbour", "Wild Rice", "Ink", "The Gardener", "Low Tide", "Common Birds",
  "Letters Home", "The Kiln", "Slow Fire", "Maps", "Snow Country Notes", "Copper", "Thin Walls", "A Short History of Chairs", "Indigo", "The Ferry", "Plain Food", "Sea Glass",
  "Old Streets", "Dust", "The Weaver", "Moss", "Orange Grove", "Ten Walks", "Fieldwork", "Clay", "The Archive", "Noon", "Cedar", "Tide Tables", "Landfall", "Paper Boats"];
const AUTH = ["Ito", "Mori", "Sato", "Hale", "Varga", "Okafor", "Lind", "Abe", "Ruiz", "Kato", "Moss", "Berg", "Ono", "Park", "Vos", "Diaz"];
export const SPINE = ["#A41C25", "#3B3836", "#473C2B", "#685017", "#6E554E", "#A74025", "#C8C0A8", "#B99F99", "#FFFAEB", "#212121", "#641602", "#2E4A5E", "#5D6B4C", "#D8C9A3", "#8A6E4B", "#E4DBC6", "#3E5470", "#7A2E2E"];

export type BookSpec = { w: number; h: number; c: string; t: string; a: string; lean: number; flat: boolean; band: number };
export const plan = (width: number, h: number, seed: number, gaps: number, lean: number) => {
  const out: ({ kind: "book" } & BookSpec & { x: number } | { kind: "gap"; x: number; w: number } | { kind: "stack"; x: number; books: BookSpec[] })[] = [];
  let x = 6, i = 0;
  while (x < width - 30) {
    const s = seed * 977 + i * 13;
    i++;
    const r = rand(s);
    if (r < gaps && x > 30) { const w = 50 + rand(s + 1) * 120; out.push({ kind: "gap", x, w }); x += w; continue; }
    if (r < gaps + 0.05 && x < width - 220) {
      const n = 2 + Math.floor(rand(s + 2) * 3), bw = 150 + rand(s + 3) * 60;
      out.push({ kind: "stack", x, books: Array.from({ length: n }).map((_, k) => ({ w: bw - k * 8 * rand(s + k), h: 22 + rand(s + 4 + k) * 14, c: SPINE[Math.floor(rand(s + 5 + k) * SPINE.length)], t: TITLES[Math.floor(rand(s + 6 + k) * TITLES.length)], a: "", lean: 0, flat: true, band: 0 })) });
      x += bw + 10; continue;
    }
    const bw = 22 + rand(s + 7) * 34, bh = h * (0.66 + rand(s + 8) * 0.3);
    const prevGap = out.length && out[out.length - 1].kind === "gap";
    const l = prevGap && rand(s + 9) < lean ? -(8 + rand(s + 10) * 12) : 0;
    out.push({ kind: "book", x: x + (l ? bh * Math.sin(-l * Math.PI / 180) * 0.9 : 0), w: bw, h: bh, c: SPINE[Math.floor(rand(s + 11) * SPINE.length)], t: TITLES[Math.floor(rand(s + 12) * TITLES.length)], a: AUTH[Math.floor(rand(s + 13) * AUTH.length)], lean: l, flat: false, band: Math.floor(rand(s + 14) * 3) });
    x += bw + (l ? bh * Math.sin(-l * Math.PI / 180) * 0.9 : 0) + 1;
  }
  return out;
};

const Spine: React.FC<{ b: BookSpec; x: number; bottom: number }> = ({ b, x, bottom }) => {
  const k = lum(b.c) < 0.5 ? "rgba(255,250,235,.9)" : "rgba(29,27,26,.85)";
  const fs = Math.max(10, Math.min(19, b.w * 0.42));
  return (
    <div style={{ position: "absolute", left: x, bottom, width: b.w, height: b.h, transformOrigin: "100% 100%", transform: `rotate(${b.lean}deg)`, borderRadius: "2px 2px 1px 1px",
      background: `linear-gradient(90deg, rgba(0,0,0,.28), rgba(255,255,255,.12) 28%, rgba(255,255,255,0) 55%, rgba(0,0,0,.26)), ${b.c}`, boxShadow: "1px 0 1px rgba(0,0,0,.35)" }}>
      {b.band > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: b.h * 0.07, height: 3, background: k, opacity: 0.6 }} />}
      {b.band > 1 && <div style={{ position: "absolute", left: 0, right: 0, bottom: b.h * 0.1, height: 3, background: k, opacity: 0.6 }} />}
      <div style={{ position: "absolute", left: 0, right: 0, top: b.h * 0.14, bottom: b.h * 0.2, writingMode: "vertical-rl", display: "flex", alignItems: "center", justifyContent: "flex-start", overflow: "hidden",
        fontFamily: fonts.sans, fontWeight: 500, fontSize: fs, letterSpacing: "0.02em", color: k, whiteSpace: "nowrap", filter: "blur(.25px)" }}>{b.t}</div>
      {b.a && <div style={{ position: "absolute", left: 0, right: 0, bottom: b.h * 0.04, textAlign: "center", fontFamily: fonts.sans, fontSize: Math.max(8, fs * 0.6), color: k, opacity: 0.8 }}>{b.a.slice(0, 4)}</div>}
    </div>
  );
};

/** A shelf of real-looking books: titled spines, gaps, a few leaning, the odd stack lying flat. Plank at the bottom. */
export const Shelf: React.FC<{ x: number; y: number; w: number; h: number; seed?: number; gaps?: number; lean?: number; back?: string; plank?: string; fill?: number }> = ({
  x, y, w, h, seed = 1, gaps = 0.08, lean = 0.6, back = "#3A2C20", plank = "#7A5636", fill = 1,
}) => {
  const items = plan(w * fill, h - 22, seed, gaps, lean);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", background: `linear-gradient(180deg, rgba(0,0,0,.35), rgba(0,0,0,0) 40%), ${back}` }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,.025) 0 3px, transparent 3px 11px)" }} />
      {items.map((it, i) => {
        if (it.kind === "gap") return null;
        if (it.kind === "stack") {
          let b = 18;
          return <React.Fragment key={i}>{it.books.map((bk, k) => { const el = (
            <div key={k} style={{ position: "absolute", left: it.x + k * 4, bottom: b, width: bk.w, height: bk.h, background: `linear-gradient(180deg, rgba(255,255,255,.12), rgba(0,0,0,.25)), ${bk.c}`, boxShadow: "0 1px 1px rgba(0,0,0,.4)" }}>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", paddingLeft: 10, fontFamily: fonts.sans, fontWeight: 500, fontSize: Math.min(16, bk.h * 0.5), color: lum(bk.c) < 0.5 ? "rgba(255,250,235,.85)" : "rgba(29,27,26,.8)", whiteSpace: "nowrap", overflow: "hidden" }}>{bk.t}</div>
            </div>); b += bk.h; return el; })}</React.Fragment>;
        }
        return <Spine key={i} b={it} x={it.x} bottom={18} />;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 20, background: `repeating-linear-gradient(90deg, rgba(0,0,0,.08) 0 2px, transparent 2px 17px), linear-gradient(180deg, rgba(255,255,255,.18), rgba(0,0,0,.3)), ${plank}` }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 20, height: 26, background: "linear-gradient(0deg, rgba(0,0,0,.35), transparent)" }} />
      <Fibre opacity={0.35} relief={0.35} seed={seed} />
    </div>
  );
};

/** A bookcase of cubbies, each shelf packed its own way. `special` cell gets `content` instead of books. */
export const Bookcase: React.FC<{ x: number; y: number; cols: number; rows: number; cw: number; ch: number; seed?: number; special?: number; content?: React.ReactNode; frame?: string; gaps?: number }> = ({
  x, y, cols, rows, cw, ch, seed = 1, special = -1, content, frame = "#8A6340", gaps = 0.1,
}) => {
  const t = 18;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: cols * cw + t, height: rows * ch + t, filter: drop(0.8) }}>
      <div style={{ position: "absolute", inset: 0, background: `repeating-linear-gradient(0deg, rgba(0,0,0,.07) 0 2px, transparent 2px 13px), linear-gradient(135deg, rgba(255,255,255,.15), rgba(0,0,0,.2)), ${frame}` }} />
      {Array.from({ length: cols * rows }).map((_, i) => {
        const cx = t + (i % cols) * cw, cy = t + Math.floor(i / cols) * ch;
        return (
          <div key={i} style={{ position: "absolute", left: cx, top: cy, width: cw - t, height: ch - t, overflow: "hidden", boxShadow: "inset 0 6px 10px rgba(0,0,0,.5)" }}>
            {i === special ? content : <Shelf x={0} y={0} w={cw - t} h={ch - t} seed={seed * 31 + i} gaps={gaps + rand(seed + i) * 0.12} plank="rgba(0,0,0,0)" lean={0.7} />}
          </div>
        );
      })}
      <Fibre opacity={0.3} relief={0.3} seed={seed} />
    </div>
  );
};

/* ---------------- props for the candle beats ---------------- */

/** A pillar candle, cut from paper: the one Abloh talks about. */
export const Pillar: React.FC<{ x: number; y: number; s?: number; color?: string; rotate?: number; seed?: number }> = ({ x, y, s = 1, color = brand.creme, rotate = 0, seed = 91 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rotate}deg)` }}>
    <PaperPiece color={color} seed={seed} lift={0.5} radius={`${10 * s}px ${10 * s}px ${4 * s}px ${4 * s}px`} style={{ left: 0, top: 0, width: 80 * s, height: 190 * s }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,.14), rgba(255,255,255,.2) 35%, rgba(0,0,0,.12))" }} />
      <div style={{ position: "absolute", left: "22%", right: "22%", top: "38%", height: "20%", background: brand.zand, opacity: 0.8 }} />
    </PaperPiece>
    <div style={{ position: "absolute", left: 39 * s, top: -14 * s, width: 2.5 * s, height: 16 * s, background: INK }} />
    <PaperPiece color={brand.oranje} seed={seed + 1} lift={0.25} radius="50% 50% 50% 50% / 62% 62% 38% 38%" style={{ left: 30 * s, top: -50 * s, width: 21 * s, height: 38 * s }}>
      <div style={{ position: "absolute", left: "30%", right: "30%", top: "45%", bottom: "12%", borderRadius: "50%", background: brand.geel }} />
    </PaperPiece>
  </div>
);

/** An all-white gallery room: wall, floor, a soft spot of light. Fill a frame with it. */
export const Gallery: React.FC<{ plinth?: boolean }> = ({ plinth = true }) => (
  <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 45% at 50% 38%, #FFFFFF, #ECE8E0 70%, #D9D3C8)" }}>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "24%", background: "linear-gradient(180deg, #CFC8BB, #E4DFD6)" }} />
    {plinth && <div style={{ position: "absolute", left: "38%", width: "24%", bottom: "14%", height: "30%", background: "linear-gradient(90deg, #F4F2EE, #FFFFFF 50%, #E6E2DA)", boxShadow: "0 8px 12px rgba(0,0,0,.12)" }} />}
  </div>
);

const PERSON = "M 50 0 C 60 0, 66 8, 66 17 C 66 26, 60 32, 50 32 C 40 32, 34 26, 34 17 C 34 8, 40 0, 50 0 Z M 30 36 L 70 36 C 78 36, 82 42, 82 50 L 80 64 L 72 64 L 70 100 L 56 100 L 52 70 L 48 70 L 44 100 L 30 100 L 28 64 L 20 64 L 18 50 C 18 42, 22 36, 30 36 Z";
/** A small figure cut from black paper, walking, hands empty. */
export const Person: React.FC<{ x: number; y: number; h?: number; color?: string; rotate?: number }> = ({ x, y, h = 160, color = brand.antraciet, rotate = 0 }) => (
  <Shape x={x} y={y} w={h * 0.42} h={h} d={PERSON} color={color} rotate={rotate} seed={4} lift={0.3} />
);

/** A shop pictogram (pitched roof, door, striped awning) for unit charts. */
export const ShopIcon: React.FC<{ x: number; y: number; w?: number; color?: string; seed?: number; rotate?: number }> = ({ x, y, w = 110, color = brand.zand, seed = 1, rotate = 0 }) => (
  <Shape x={x} y={y} w={w} h={w} d="M 0 34 L 50 4 L 100 34 L 100 100 L 0 100 Z" color={color} seed={seed} rotate={rotate} lift={0.3}>
    <div style={{ position: "absolute", left: "8%", right: "8%", top: "42%", height: "14%", backgroundImage: `repeating-linear-gradient(90deg, ${brand.creme} 0 10%, transparent 10% 20%)`, opacity: 0.9 }} />
    <div style={{ position: "absolute", left: "40%", width: "22%", top: "64%", bottom: 0, background: INK, opacity: 0.75 }} />
    <div style={{ position: "absolute", left: "12%", width: "20%", top: "64%", height: "20%", background: brand.creme, opacity: 0.9 }} />
    <div style={{ position: "absolute", right: "12%", width: "20%", top: "64%", height: "20%", background: brand.creme, opacity: 0.9 }} />
  </Shape>
);
