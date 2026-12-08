// "Studio" kit: the same cut-paper, stop-motion Vox build as paper mode, set on a craftsman's bench.
// One warm lamp from the upper left, long soft shadows to the lower right, cloth, felt and walnut instead of coloured paper,
// restrained Söhne labels, a few real tools (pencil, ruler). Palette from Tobias's studio board: olive, terracotta,
// burgundy, tobacco, oatmeal, brass; the one book is Geel -20 from his colour system.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { brand, fonts } from "../../../style/theme";
import { PaperPiece, PaperGround, PaperKind, usePlace } from "../../../style/paper";
import { rand, stepped } from "../../../style/time";

export const S = {
  walnut: "#2B1D14", walnutL: "#4A301E", tobacco: "#6E4524", olive: "#5C6338", oliveD: "#3F4727", terra: brand.terracotta,
  burg: "#4E1625", burgD: "#34101A", oat: "#D9CDB4", linen: "#E6DAC0", paper: "#F4EBD8", brass: "#B8924A", ink: "#1D1B1A",
  graphite: "#3A3633", book: "#CF9B14", white: "#FFFFFF",
} as const;

/** A cloth, felt or wood ground. */
export const Ground: React.FC<{ color: string; kind?: PaperKind; seed?: number }> = ({ color, kind = "linen", seed = 1 }) => (
  <PaperGround color={color} kind={kind} seed={seed} />
);

/** The lamp's pool of light: bright inside, falling off to warm darkness. This is the story's attention: it narrows onto what matters. */
export const Pool: React.FC<{ cx: number; cy: number; r: number; dark?: number }> = ({ cx, cy, r, dark = 0.55 }) => {
  const d = Math.round(255 * (1 - dark));
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "multiply",
      background: `radial-gradient(circle ${r * 2.1}px at ${cx}px ${cy}px, #fff 0, #fff ${Math.round(r * 0.55)}px, rgb(${d},${Math.round(d * 0.88)},${Math.round(d * 0.74)}) ${Math.round(r * 2.1)}px)` }} />
  );
};
/** Smooth keyframes for pool radius and position, on 2s. */
export const useKeys = (keys: [number, number][]) => {
  const f = stepped(useCurrentFrame(), 2);
  return interpolate(f, keys.map((k) => k[0]), keys.map((k) => k[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

/** An Aesop-like label card: cream stock, a quiet title, a hairline, a smaller line under it. */
export const Card: React.FC<{ x: number; y: number; w: number; title: string; sub?: string; size?: number; at?: number; seed?: number; rotate?: number; color?: string; ink?: string; align?: "left" | "center" }> = ({
  x, y, w, title, sub, size = 34, at = 0, seed = 1, rotate = 0, color = S.paper, ink = S.ink, align = "left",
}) => {
  const pad = Math.round(size * 0.62), h = Math.round(size * 1.18 + pad * 2 + (sub ? size * 0.92 : 0));
  return (
    <PaperPiece color={color} seed={seed} rotate={rotate} at={at} lift={0.45} fibre={0.35} print="normal" style={{ left: x, top: y, width: w, height: h }}>
      <div style={{ position: "absolute", inset: 0, padding: `${pad}px ${pad * 1.1}px`, color: ink, textAlign: align }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 500, fontSize: size, lineHeight: 1.12, letterSpacing: "-0.01em" }}>{title}</div>
        {sub && <><div style={{ height: 1, background: ink, opacity: 0.28, margin: `${size * 0.3}px 0 ${size * 0.26}px` }} />
          <div style={{ fontFamily: fonts.sans, fontWeight: 400, fontSize: size * 0.62, lineHeight: 1.1, opacity: 0.7 }}>{sub}</div></>}
      </div>
    </PaperPiece>
  );
};

/** Type printed straight onto the cloth (a numeral, a heading): placed on 2s like paper, a faint deboss. */
export const Print: React.FC<{ x: number; y: number; w?: number; size: number; at?: number; seed?: number; color?: string; weight?: 400 | 500 | 600; align?: "left" | "center" | "right"; children: React.ReactNode; rotate?: number }> = ({
  x, y, w, size, at = 0, seed = 3, color = S.paper, weight = 600, align = "left", children, rotate = 0,
}) => {
  const p = usePlace(at, seed, { x: 0, y: -26, r: 0 });
  if (!p.visible) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate}deg)`, fontFamily: fonts.sans, fontWeight: weight, fontSize: size, lineHeight: 1.04,
      letterSpacing: size > 90 ? "-0.04em" : "-0.015em", color, textAlign: align, whiteSpace: "nowrap", textShadow: "0 -1px 0 rgba(0,0,0,.35), 0 1px 0 rgba(255,255,255,.08)" }}>{children}</div>
  );
};

/** A photograph printed small, with a white border, lying on the bench (the shop photos are low-res, so they are prints, never full bleed). */
export const Photo: React.FC<{ src: string; x: number; y: number; w: number; h: number; at?: number; seed?: number; rotate?: number; border?: number; pos?: string; zoom?: number; mono?: boolean; bare?: boolean }> = ({
  src, x, y, w, h, at = 0, seed = 1, rotate = 0, border = 16, pos = "50% 50%", zoom = 1, mono, bare,
}) => {
  const img = (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#2a2118" }}>
      <Img src={staticFile(`one-book/assets/${src}`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${zoom})`, transformOrigin: pos,
        filter: `${mono ? "grayscale(1) " : ""}sepia(.2) saturate(.9) contrast(1.06) brightness(.98)` }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(140,84,30,.10)", mixBlendMode: "multiply" }} />
    </div>
  );
  if (bare) return <PaperPiece color="#2a2118" seed={seed} rotate={rotate} at={at} lift={0.25} fibre={0} edge="none" print="normal" style={{ left: x, top: y, width: w, height: h }}>{img}</PaperPiece>;
  return (
    <PaperPiece color="#F3ECDC" seed={seed} rotate={rotate} at={at} lift={0.5} fibre={0.4} print="normal" style={{ left: x, top: y, width: w, height: h }}>
      <div style={{ position: "absolute", left: border, top: border, right: border, bottom: border, overflow: "hidden" }}>{img}
        <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 0 1px rgba(0,0,0,.25), inset 0 0 40px rgba(30,15,5,.18)" }} />
      </div>
    </PaperPiece>
  );
};

/** The one book: cloth hardback in ochre with a pasted cream label. Seen from above. */
export const Book: React.FC<{ x: number; y: number; w?: number; h?: number; at?: number; seed?: number; rotate?: number; color?: string; label?: string }> = ({
  x, y, w = 300, h = 420, at = 0, seed = 1, rotate = 0, color = S.book, label = "One",
}) => (
  <PaperPiece color={color} seed={seed} rotate={rotate} at={at} lift={0.8} fibre={0.6} print="normal" style={{ left: x, top: y, width: w, height: h }}>
    <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,.07) 0 1px, transparent 1px 4px), repeating-linear-gradient(-45deg, rgba(0,0,0,.08) 0 1px, transparent 1px 4px)" }} />
    <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: w * 0.075, background: "linear-gradient(90deg, rgba(0,0,0,.34), rgba(255,255,255,.1) 60%, rgba(0,0,0,.12))" }} />
    <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 0 3px rgba(0,0,0,.1)" }} />
    <div style={{ position: "absolute", left: w * 0.2, right: w * 0.18, top: h * 0.14, height: h * 0.2, background: S.paper, boxShadow: "0 1px 1px rgba(0,0,0,.3)" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.sans, fontWeight: 500, fontSize: h * 0.085, letterSpacing: "-0.01em", color: S.ink }}>{label}</div>
    </div>
  </PaperPiece>
);

/** Graphite pencil (hexagonal body, brass ferrule, eraser), lying at an angle. Length along x. */
export const Pencil: React.FC<{ x: number; y: number; len?: number; rotate?: number; at?: number; seed?: number }> = ({ x, y, len = 460, rotate = -12, at = 0, seed = 5 }) => {
  const p = usePlace(at, seed, { x: 0, y: -30, r: 0 });
  if (!p.visible) return null;
  const T = 30;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: len, height: T, transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate}deg)`, transformOrigin: "0 50%",
      filter: "drop-shadow(5px 8px 5px rgba(26,12,4,.4)) drop-shadow(14px 20px 14px rgba(26,12,4,.25))" }}>
      <svg width={len} height={T} viewBox={`0 0 ${len} ${T}`}>
        <defs>
          <linearGradient id="pc-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a423d" /><stop offset=".25" stopColor="#2e2824" /><stop offset=".55" stopColor="#1f1a17" /><stop offset="1" stopColor="#0f0c0b" /></linearGradient>
          <linearGradient id="pc-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0d9ad" /><stop offset=".6" stopColor="#d9b97f" /><stop offset="1" stopColor="#a9854e" /></linearGradient>
          <linearGradient id="pc-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1dfae" /><stop offset=".35" stopColor="#c9a24f" /><stop offset=".7" stopColor="#8d6c2c" /><stop offset="1" stopColor="#5c4519" /></linearGradient>
          <linearGradient id="pc-rub" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9694b" /><stop offset=".5" stopColor="#a74025" /><stop offset="1" stopColor="#6b2412" /></linearGradient>
        </defs>
        <polygon points={`0,${T / 2} 74,1 74,${T - 1}`} fill="url(#pc-wood)" />
        <polygon points={`0,${T / 2} 15,${T / 2 - 4.2} 15,${T / 2 + 4.2}`} fill="#37322f" />
        <rect x="74" y="1" width={len - 74 - 56} height={T - 2} fill="url(#pc-body)" />
        <rect x="74" y="1" width={len - 74 - 56} height="3" fill="rgba(255,255,255,.18)" />
        <rect x={len - 56} y="1" width="34" height={T - 2} fill="url(#pc-brass)" />
        {[len - 50, len - 42, len - 34, len - 28].map((xx) => <rect key={xx} x={xx} y="1" width="1.6" height={T - 2} fill="rgba(60,40,10,.5)" />)}
        <rect x={len - 22} y="2" width="22" height={T - 4} rx="6" fill="url(#pc-rub)" />
      </svg>
    </div>
  );
};

/** A boxwood ruler with millimetre ticks, 1 tick = 6px. */
export const Ruler: React.FC<{ x: number; y: number; len?: number; rotate?: number; at?: number; seed?: number }> = ({ x, y, len = 900, rotate = 0, at = 0, seed = 6 }) => {
  const p = usePlace(at, seed, { x: -40, y: 0, r: 0 });
  if (!p.visible) return null;
  const T = 76;
  const ticks = [];
  for (let i = 0, t = 0; i <= len - 16; i += 6, t++) {
    const big = t % 10 === 0, mid = t % 5 === 0;
    ticks.push(<line key={i} x1={8 + i} x2={8 + i} y1={0} y2={big ? 26 : mid ? 18 : 11} stroke="rgba(40,24,8,.75)" strokeWidth={big ? 1.6 : 1} />);
    if (big) ticks.push(<text key={`n${i}`} x={8 + i + 3} y={42} fontFamily={fonts.sans} fontSize="14" fill="rgba(40,24,8,.75)">{t / 10}</text>);
  }
  return (
    <div style={{ position: "absolute", left: x, top: y, width: len, height: T, transform: `translate(${p.x}px, ${p.y}px) rotate(${rotate}deg)`, transformOrigin: "0 0",
      filter: "drop-shadow(4px 7px 4px rgba(26,12,4,.4)) drop-shadow(12px 18px 14px rgba(26,12,4,.25))" }}>
      <svg width={len} height={T} viewBox={`0 0 ${len} ${T}`}>
        <defs><linearGradient id="rl-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6c98f" /><stop offset="1" stopColor="#c9a566" /></linearGradient></defs>
        <rect width={len} height={T} rx="2" fill="url(#rl-wood)" />
        <rect width={len} height={T} rx="2" fill="none" stroke="rgba(60,36,10,.35)" />
        {ticks}
      </svg>
    </div>
  );
};

/** Subtitle: the documentary box, kept, but warm espresso and a touch smaller. */
export const StudioSubtitle: React.FC<{ text: string; at: number; until: number; top?: number }> = ({ text, at, until, top = 1500 }) => {
  const f = useCurrentFrame();
  if (f < at || f >= until) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "rgba(24,16,11,.92)", color: "#FBF4E4", fontFamily: fonts.sans, fontWeight: 400, fontSize: 42, lineHeight: 1.22, padding: "6px 16px", maxWidth: 660, width: "fit-content", textAlign: "center",
        ...({ textWrap: "balance" } as React.CSSProperties) }}>{text}</div>
    </div>
  );
};

/** Warm lamp over the whole frame: a soft bloom upper left, a brown-black falloff to the corners. */
export const Lamp: React.FC = () => (
  <>
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "soft-light", background: "radial-gradient(ellipse 70% 55% at 28% 22%, rgba(255,226,170,.75), rgba(255,226,170,0) 70%)" }} />
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "multiply", background: "radial-gradient(ellipse 95% 80% at 42% 38%, rgba(255,240,215,0) 45%, rgba(54,34,20,.55) 115%)" }} />
  </>
);

export const seedOf = (n: number) => rand(n);
