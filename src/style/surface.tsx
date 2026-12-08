// Surfaces and global finish. See style/05-textures-and-surface.md.
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing, Img } from "remotion";
import { noise2D } from "@remotion/noise";
import { stepped } from "./time";
import { dark, finish, fonts, bands, H } from "./theme";

const hexToUnit = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

/** Tint: desaturate, then map black -> `black` and white -> `white` (the AE Tint move). */
export const Tint: React.FC<{ id: string; black?: string; white?: string; children: React.ReactNode; opacity?: number }> = ({
  id, black = "#1C1C1C", white = dark.bone, children, opacity = 1,
}) => {
  const b = hexToUnit(black);
  const w = hexToUnit(white);
  return (
    <AbsoluteFill style={{ opacity }}>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id={id} colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues={`${b[0]} ${w[0]}`} />
            <feFuncG type="table" tableValues={`${b[1]} ${w[1]}`} />
            <feFuncB type="table" tableValues={`${b[2]} ${w[2]}`} />
          </feComponentTransfer>
        </filter>
      </svg>
      <AbsoluteFill style={{ filter: `url(#${id})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Background image layer that fades into the base colour toward one edge. */
export const FadeImage: React.FC<{
  src: string; style?: React.CSSProperties; fade?: "bottom" | "top" | "left" | "right"; fadeStart?: number; fadeEnd?: number;
}> = ({ src, style, fade = "bottom", fadeStart = 40, fadeEnd = 95 }) => {
  const dir = { bottom: "to bottom", top: "to top", left: "to left", right: "to right" }[fade];
  const mask = `linear-gradient(${dir}, black ${fadeStart}%, transparent ${fadeEnd}%)`;
  return <Img src={src} style={{ position: "absolute", objectFit: "cover", WebkitMaskImage: mask, maskImage: mask, ...style }} />;
};

/** Film grain, monochrome, re-seeded every 2 frames so it boils with the hand clock. */
export const Grain: React.FC<{ opacity?: number; step?: number; freq?: number }> = ({
  opacity = finish.grainOpacity, step = 2, freq = 0.85,
}) => {
  const seed = stepped(useCurrentFrame(), step);
  return (
    <AbsoluteFill style={{ mixBlendMode: "overlay", opacity, pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id={`grain-${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={2} seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Fine regular dot screen over everything: "printed, then photographed". */
export const HalftoneMesh: React.FC<{ opacity?: number; pitch?: number; light?: boolean }> = ({
  opacity = finish.meshOpacity, pitch = 4, light = false,
}) => (
  <AbsoluteFill style={{
    pointerEvents: "none", opacity,
    backgroundImage: `radial-gradient(${light ? "#000" : "#fff"} 0.9px, transparent 1.1px)`,
    backgroundSize: `${pitch}px ${pitch}px`,
  }} />
);

/** Faint, slightly irregular grid (scanned graph paper, not a CSS grid). */
export const Grid: React.FC<{ cell?: number; color?: string; opacity?: number }> = ({ cell = 68, color = "#fff", opacity = 0.06 }) => (
  <AbsoluteFill style={{
    pointerEvents: "none", opacity,
    backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
    backgroundSize: `${cell}px ${cell + 1}px, ${cell + 1}px ${cell}px`,
    transform: "rotate(0.3deg) scale(1.02)",
  }} />
);

export const Vignette: React.FC<{ amount?: number }> = ({ amount = finish.vignette }) => (
  <AbsoluteFill style={{ pointerEvents: "none", background: `radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,${amount}) 100%)` }} />
);

/**
 * Tiny RGB split. Radial: clean centre, full offset at the edges.
 * `kickAt`: frames (cuts, slams) where the split jumps to `kickPx` for 2 frames.
 * Renders children twice (clean + split copy), so wrap the whole scene once, not every element.
 */
export const RGBSplit: React.FC<{
  children: React.ReactNode; px?: number; kickAt?: number[]; kickPx?: number; id?: string;
  /** "rb": red right, blue left, radial (Tobias's brief). "blueLift": blue channel lifted vertically,
   *  yellow fringe on top edges and violet below, uniform (measured on reference 12). */
  variant?: "rb" | "blueLift" | "lens";
}> = ({ children, px = finish.rgbSplitPx, kickAt = [], kickPx = finish.rgbKickPx, id = "rgb", variant = "rb" }) => {
  const f = useCurrentFrame();
  const kicking = kickAt.some((k) => f >= k && f < k + 2);
  const amt = kicking ? kickPx : px;
  if (amt <= 0) return <AbsoluteFill>{children}</AbsoluteFill>;
  const fid = `${id}-${variant}-${kicking ? "k" : "n"}`;
  const mask = kicking || variant !== "rb" ? "none" : "radial-gradient(ellipse at center, transparent 35%, black 95%)";
  // "lens" (measured on refs 20 to 22): red slips right-down, blue left-up, about 1px at 1080w,
  // so light-on-dark edges get cyan on the upper left and yellow/magenta on the lower right
  const rdx = variant === "rb" ? amt : variant === "lens" ? amt * 0.8 : 0;
  const rdy = variant === "lens" ? amt * 0.6 : 0;
  const bdx = variant === "rb" ? -amt : variant === "lens" ? -amt * 0.8 : 0;
  const bdy = variant === "blueLift" ? -amt : variant === "lens" ? -amt * 0.6 : 0;
  return (
    <AbsoluteFill>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <filter id={fid} colorInterpolationFilters="sRGB" x="-2%" y="-2%" width="104%" height="104%">
          <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
          <feOffset in="r" dx={rdx} dy={rdy} result="r2" />
          <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
          <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
          <feOffset in="b" dx={bdx} dy={bdy} result="b2" />
          <feBlend in="r2" in2="g" mode="screen" result="rg" />
          <feBlend in="rg" in2="b2" mode="screen" />
        </filter>
      </svg>
      <AbsoluteFill>{children}</AbsoluteFill>
      {/* clip the offset copy where a channel slid off the frame edge, so no coloured line shows there */}
      <AbsoluteFill style={{ filter: `url(#${fid})`, WebkitMaskImage: mask, maskImage: mask, clipPath: `inset(${Math.ceil(Math.abs(bdy)) + 1}px ${Math.ceil(Math.abs(rdx)) + 1}px ${Math.ceil(Math.max(Math.abs(bdy), Math.abs(rdy))) + 1}px ${Math.ceil(Math.abs(bdx)) + 1}px)` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Virtual camera over a board. Keyframes in frames; smooth (camera clock). */
export type CamKey = { f: number; x?: number; y?: number; scale?: number; rotate?: number };
export const Camera: React.FC<{ keys: CamKey[]; children: React.ReactNode }> = ({ keys, children }) => {
  const f = useCurrentFrame();
  const fs = keys.map((k) => k.f);
  const pick = (p: keyof Omit<CamKey, "f">, d: number) =>
    keys.length < 2 ? keys[0]?.[p] ?? d : interpolate(f, fs, keys.map((k) => k[p] ?? d), {
      extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic),
    });
  const x = pick("x", 0), y = pick("y", 0), s = pick("scale", 1), r = pick("rotate", 0);
  return (
    <AbsoluteFill style={{ transform: `scale(${s}) translate(${-x}px, ${-y}px) rotate(${r}deg)`, transformOrigin: "50% 50%" }}>
      {children}
    </AbsoluteFill>
  );
};

/** A screen filmed with a phone: perspective, depth-of-field falloff, moiré, handheld drift. */
export const ScreenRecording: React.FC<{ children: React.ReactNode; tiltX?: number; tiltY?: number; blur?: number }> = ({
  children, tiltX = 12, tiltY = -14, blur = 7,
}) => {
  const f = useCurrentFrame();
  const t = f / 24;
  const dx = noise2D("sx", t * 0.3, 0) * 6;
  const dy = noise2D("sy", 0, t * 0.3) * 6;
  const dr = noise2D("sr", t * 0.3, t * 0.3) * 0.4;
  const dof = "linear-gradient(115deg, black 0%, transparent 30%, transparent 55%, black 100%)";
  const screen = (
    <AbsoluteFill style={{ filter: "brightness(1.06) contrast(1.04)" }}>
      {children}
      <AbsoluteFill style={{
        opacity: 0.05, mixBlendMode: "multiply",
        backgroundImage: "repeating-linear-gradient(0deg, #000 0 1px, transparent 1px 3px), repeating-linear-gradient(2deg, #000 0 1px, transparent 1px 3px)",
      }} />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{ perspective: 1600, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px) rotate(${dr}deg) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.25)` }}>
        {screen}
        <AbsoluteFill style={{ filter: `blur(${blur}px)`, WebkitMaskImage: dof, maskImage: dof }}>{screen}</AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Burned-in caption pill. Pops in over 3 frames. See style/08-captions.md. */
export const Caption: React.FC<{ text: string; at: number; variant?: "pill" | "tag" }> = ({ text, at, variant = "pill" }) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  const s = interpolate(f, [0, 1, 2], [0.9, 1.04, 1], { extrapolateRight: "clamp" });
  const pill = variant === "pill";
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: bands.caption * H, display: "flex", justifyContent: "center" }}>
      <div style={{
        transform: `translateY(-50%) scale(${s})`,
        background: pill ? dark.red : "rgba(42,42,42,0.85)",
        borderRadius: pill ? 999 : 8,
        padding: pill ? "14px 26px" : "10px 18px",
        boxShadow: "0 4px 12px rgba(0,0,0,.35)",
        color: "#fff", fontFamily: fonts.caption, fontWeight: 700,
        fontSize: pill ? 44 : 38, letterSpacing: "0.01em", textTransform: "uppercase", lineHeight: 1.1, whiteSpace: "nowrap",
      }}>{text}</div>
    </div>
  );
};

/** Captions from word-timed chunks: each chunk holds until the next. */
export const Captions: React.FC<{ chunks: { text: string; at: number }[]; variant?: "pill" | "tag" }> = ({ chunks, variant }) => {
  const f = useCurrentFrame();
  let i = -1;
  chunks.forEach((c, k) => { if (f >= c.at) i = k; });
  if (i < 0) return null;
  return <Caption key={i} text={chunks[i].text} at={chunks[i].at} variant={variant} />;
};
