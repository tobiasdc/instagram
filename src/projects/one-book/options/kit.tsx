// Shared pieces for the scene-option stills (one-book). Every option is a frozen, finished frame.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { rand } from "../../../style/time";
import { brand, fonts } from "../../../style/theme";
import { PaperPiece, PaperTable, PrintedPhoto, PaperGround, PaperKind } from "../../../style/paper";
import { Newsprint } from "../../../style/systems";
import { Ghost, NEWS, Tape } from "../../../style/marks";
import { INK, BALLPOINT } from "../OneBook";

export { INK, BALLPOINT };
export const img = (f: string) => staticFile(`one-book/assets/${f}`);

export type GroundKind = "creme" | "wit" | "graph" | "mauve" | "zand" | "hemel" | "geel" | "zwart" | "roze" | "oranje";

/** The table under everything. Light grounds get a ghost newspaper; coloured grounds are riso-printed sheets. */
export const Ground: React.FC<{ kind?: GroundKind; ghost?: boolean }> = ({ kind = "creme", ghost = true }) => {
  if (kind === "creme" || kind === "wit" || kind === "graph" || kind === "mauve") {
    const color = kind === "creme" ? brand.creme : kind === "mauve" ? brand.mauve50 : brand.wit;
    return (
      <AbsoluteFill>
        <PaperTable color={color} folds={false} grid={kind === "graph" ? "graph" : false} cell={40} />
        {ghost && <Ghost src={NEWS.tammany} x={-160} y={-80} width={1400} rotate={-3} opacity={0.035} />}
        {ghost && <Ghost src={NEWS.glasgow} x={-60} y={1150} width={1300} rotate={2} opacity={0.03} />}
      </AbsoluteFill>
    );
  }
  const c = { zand: brand.zand, hemel: brand.hemel, geel: brand.geel, zwart: brand.antraciet, roze: brand.roze, oranje: brand.oranje }[kind];
  return (
    <AbsoluteFill>
      <PaperGround color={c} kind={({ zand: "kraft", hemel: "sugar", geel: "sugar", zwart: "card", roze: "sugar", oranje: "sugar" } as Record<string, PaperKind>)[kind]} />
      {ghost && kind !== "zwart" && <Ghost src={NEWS.glasgow} x={-120} y={-60} width={1400} rotate={2} opacity={0.04} />}
    </AbsoluteFill>
  );
};

/** Söhne type printed on a cut or torn slip (ref 15 "One million households"). */
export const Slip: React.FC<{
  x: number; y: number; w: number; h?: number; text: string; size?: number; weight?: 400 | 500 | 600; color?: string; ink?: string;
  rotate?: number; seed?: number; edge?: "cut" | "torn"; body?: string; align?: "left" | "center";
}> = ({ x, y, w, h, text, size = 64, weight = 600, color = brand.wit, ink = INK, rotate = 0, seed = 1, edge = "torn", body, align = "left" }) => (
  <PaperPiece color={color} edge={edge} seed={seed} rotate={rotate} lift={0.35} style={{ left: x, top: y, width: w, height: h ?? (body ? size * 2.4 + 220 : size * 1.25 * Math.ceil(text.length * size * 0.52 / (w - 40)) + 44) }}
    print={color === brand.zwart || color === brand.antraciet ? "normal" : "multiply"}>
    {body ? (
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}><Newsprint headline={text} body={body.repeat(4)} headSize={size} bodySize={25} ink={ink} /></div>
    ) : (
      <div style={{ padding: "18px 22px", fontFamily: fonts.sans, fontWeight: weight, fontSize: size, lineHeight: 1.08, letterSpacing: "-0.02em", color: ink, textAlign: align, ...({ textWrap: "balance" } as React.CSSProperties) }}>{text}</div>
    )}
  </PaperPiece>
);

/** A halftone print on paper, optionally taped at the top corners. */
export const Print: React.FC<{ src: string; x: number; y: number; w: number; h: number; rotate?: number; seed?: number; tape?: boolean; paper?: string; pos?: string }> = ({
  src, x, y, w, h, rotate = -1, seed = 5, tape = true, paper = "#EFEBE3", pos = "50% 50%",
}) => (
  <>
    <PaperPiece color={paper} seed={seed} rotate={rotate} lift={0.45} style={{ left: x, top: y, width: w, height: h }} fibre={0.45}>
      <Img src={img(src)} style={{ position: "absolute", left: 10, top: 10, width: w - 20, height: h - 20, objectFit: "cover", objectPosition: pos }} />
    </PaperPiece>
    {tape && <Tape x={x + 18} y={y + 10} rotate={-38} seed={seed + 1} width={130} height={40} />}
    {tape && <Tape x={x + w - 18} y={y + 10} rotate={38} seed={seed + 2} width={130} height={40} />}
  </>
);
export { PrintedPhoto };

/** A paper book seen from the front: a cover with a spine shadow and a printed title band. */
export const Book: React.FC<{ x: number; y: number; w?: number; h?: number; color?: string; rotate?: number; seed?: number; title?: string }> = ({
  x, y, w = 120, h = 170, color = brand.rood, rotate = 0, seed = 7, title,
}) => (
  <PaperPiece color={color} seed={seed} rotate={rotate} lift={0.45} style={{ left: x, top: y, width: w, height: h }} print="normal">
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: w * 0.08, background: "rgba(0,0,0,.22)" }} />
    <div style={{ position: "absolute", left: w * 0.18, right: w * 0.1, top: h * 0.14, height: h * 0.05, background: "rgba(255,250,235,.85)" }} />
    {title && <div style={{ position: "absolute", left: w * 0.18, right: w * 0.08, top: h * 0.24, fontFamily: fonts.sans, fontWeight: 600, fontSize: w * 0.13, lineHeight: 1.05, color: brand.creme }}>{title}</div>}
  </PaperPiece>
);

/** Tiny paper squares in a grid; `filled` of them in `on`, the rest in `off` (or left as glue marks). */
export const DotGrid: React.FC<{ x: number; y: number; cols: number; rows: number; cell: number; filled: number; on?: string; off?: string; gap?: number; glue?: boolean; seed?: number }> = ({
  x, y, cols, rows, cell, filled, on = brand.rood, off = brand.zand, gap = 6, glue = false, seed = 1,
}) => (
  <>
    {Array.from({ length: cols * rows }).map((_, i) => {
      const left = x + (i % cols) * (cell + gap), top = y + Math.floor(i / cols) * (cell + gap);
      if (i >= filled && glue) return <div key={i} style={{ position: "absolute", left, top, width: cell, height: cell, border: `2px dashed rgba(110,85,78,.35)` }} />;
      return <PaperPiece key={i} color={i < filled ? on : off} seed={seed * 300 + i} lift={0.2} style={{ left, top, width: cell, height: cell }} />;
    })}
  </>
);

/* ---------------- reference templates ---------------- */

/** A coloured paper disc with a print inside it, multiplied in (ref 20: duotone portrait in a red disc). */
export const Disc: React.FC<{ x: number; y: number; d: number; color: string; src?: string; pos?: string; seed?: number; children?: React.ReactNode; zoom?: number }> = ({
  x, y, d, color, src, pos = "50% 30%", seed = 3, children, zoom = 1,
}) => (
  <PaperPiece color={color} seed={seed} lift={0.4} radius="50%" print="multiply" style={{ left: x - d / 2, top: y - d / 2, width: d, height: d }}>
    {src && <Img src={img(src)} style={{ position: "absolute", left: "50%", top: "50%", width: d * zoom, height: d * zoom, transform: "translate(-50%,-50%)", objectFit: "cover", objectPosition: pos }} />}
    {children}
  </PaperPiece>
);

/** Bold Söhne printed straight onto a photo or ground (ref 19 "Republic of China"). */
export const Shout: React.FC<{ text: string; x: number; y: number; w: number; size?: number; color?: string; rotate?: number }> = ({
  text, x, y, w, size = 110, color = brand.geel, rotate = -1,
}) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, transform: `rotate(${rotate}deg)`, fontFamily: fonts.sans, fontWeight: 600, fontSize: size, lineHeight: 0.98,
    letterSpacing: "-0.025em", color, filter: "url(#cut-1) drop-shadow(0 2px 1px rgba(0,0,0,.25))", ...({ textWrap: "balance" } as React.CSSProperties) }}>{text}</div>
);

/** Letters cut out of newsprint: each glyph sits on its own scrap of printed page (ref 15 "WE"). */
export const NewsLetters: React.FC<{ text: string; x: number; y: number; size: number; seed?: number; ink?: string }> = ({ text, x, y, size, seed = 1, ink = INK }) => (
  <div style={{ position: "absolute", left: x, top: y, display: "flex", gap: size * 0.02 }}>
    {[...text].map((ch, i) => {
      const s = seed * 100 + i;
      return (
        <div key={i} style={{ position: "relative", transform: `translateY(${(rand(s) - 0.5) * size * 0.1}px) rotate(${(rand(s + 1) - 0.5) * 6}deg)` }}>
          <PaperPiece color={i % 3 === 1 ? brand.creme : brand.wit} edge="torn" seed={s} lift={0.35} style={{ position: "relative", left: 0, top: 0, width: "auto", height: "auto" }}>
            <div style={{ position: "absolute", inset: 0, overflow: "hidden", padding: 6, fontFamily: fonts.sans, fontSize: 13, lineHeight: 1.25, color: INK, opacity: 0.55, wordBreak: "break-all" }}>
              {"Neighbours who share a roof can share a battery. Nobody owns the sun, so the question is who owns the panel. ".repeat(8)}
            </div>
            <div style={{ position: "relative", padding: `${size * 0.02}px ${size * 0.06}px`, fontFamily: fonts.sans, fontWeight: 600, fontSize: size, lineHeight: 0.92, letterSpacing: "-0.03em", color: ink }}>{ch}</div>
          </PaperPiece>
        </div>
      );
    })}
  </div>
);

/** An old printed map of the Tokyo bay area: pink land, pale blue water, red rail lines, small printed place names (ref 21). */
export const OldMap: React.FC<{ x?: number; y?: number; w?: number; h?: number; rotate?: number }> = ({ x = -40, y = 120, w = 1160, h = 1500, rotate = -1 }) => (
  <PaperPiece color={brand.tintCreme} seed={404} lift={0.3} rotate={rotate} style={{ left: x, top: y, width: w, height: h }}>
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 1160 1500" preserveAspectRatio="none">
      <rect width="1160" height="1500" fill="#EDF5F7" />
      <path d="M 0 0 L 1160 0 L 1160 520 C 1040 560, 980 700, 900 760 C 820 820, 860 960, 760 1040 C 660 1120, 700 1300, 600 1380 C 520 1440, 420 1500, 400 1500 L 0 1500 Z" fill="#F7EDF7" stroke="#B99F99" strokeWidth={3} />
      <g stroke="#B99F99" strokeWidth={1.2} fill="none" opacity={0.7}>
        {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M ${-20 + i * 40} 0 Q ${i * 40 + 30} 700 ${-60 + i * 38} 1500`} />)}
        {Array.from({ length: 34 }).map((_, i) => <path key={i} d={`M 0 ${i * 46} Q 500 ${i * 46 + 30} 1160 ${i * 44}`} />)}
      </g>
      <g stroke={brand.rood} strokeWidth={5} fill="none" opacity={0.75}>
        <path d="M 120 140 C 380 420, 520 700, 640 980" /><path d="M 40 820 C 300 760, 560 820, 820 760" /><path d="M 300 20 C 360 500, 300 1000, 420 1480" />
      </g>
      <g fill="#6E554E" fontFamily="Soehne" fontSize="22" letterSpacing="1">
        <text x="150" y="300">Shinjuku</text><text x="420" y="520">Chiyoda</text><text x="560" y="760">Chuo</text><text x="240" y="1100">Minato</text><text x="900" y="1000" fill="#467FB2">Tokyo Bay</text>
      </g>
    </svg>
  </PaperPiece>
);

/** Dots on a line (ref 22): `n` dots, the first `on` coloured. */
export const DotRow: React.FC<{ x: number; y: number; cols: number; rows: number; on: number; cell: number; color: string; off?: string; r?: number }> = ({
  x, y, cols, rows, on, cell, color, off = "rgba(110,85,78,.22)", r = 0.36,
}) => (
  <svg style={{ position: "absolute", left: x, top: y, width: cols * cell, height: rows * cell, overflow: "visible" }}>
    {Array.from({ length: cols * rows }).map((_, i) => (
      <circle key={i} cx={(i % cols) * cell + cell / 2} cy={Math.floor(i / cols) * cell + cell / 2} r={cell * r} fill={i < on ? color : off} />
    ))}
  </svg>
);

/** Caption under an object in a Vox row (ref 18 passports): Söhne, black, centred. */
export const RowLabel: React.FC<{ x: number; y: number; w: number; text: string; size?: number }> = ({ x, y, w, text, size = 44 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: "center", fontFamily: fonts.sans, fontWeight: 500, fontSize: size, color: INK, mixBlendMode: "multiply" }}>{text}</div>
);
