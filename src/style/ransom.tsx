// Ransom-note cut-out type: every character cut from a different magazine and stuck down by hand.
// Reference: public/inspiration/11-ransom-years-archive-photo.webp, 12-ransom-1984-closeup.png
import React from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { rand, stepped } from "./time";
import { brand, light, ransomFonts, fonts } from "./theme";

const luminance = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};

/** A scissor-cut quadrilateral with slightly uneven corners. */
const cutPolygon = (seed: number, j = 4) => {
  const r = (k: number) => (rand(seed * 17 + k) * j).toFixed(2);
  return `polygon(${r(1)}% ${r(2)}%, ${100 - +r(3)}% ${r(4)}%, ${100 - +r(5)}% ${100 - +r(6)}%, ${r(7)}% ${100 - +r(8)}%)`;
};

export type RansomProps = {
  text: string;
  at?: number; // frame the first letter lands
  stagger?: number; // frames between letters (2 = on 2s)
  size?: number; // base glyph size in px
  seed?: number; // change to reshuffle fonts, swatches and angles
  swatches?: readonly string[];
  entrance?: "stick" | "none";
  boil?: boolean; // tiny re-settle of angles every 6 frames
  style?: React.CSSProperties;
};

export const RansomText: React.FC<RansomProps> = ({
  text, at = 0, stagger = 2, size = 180, seed = 1, swatches = light.swatches, entrance = "stick", boil = true, style,
}) => {
  const frame = useCurrentFrame();
  const chars = [...text];
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: size * 0.06, ...style }}>
      {chars.map((ch, i) => {
        if (ch === " ") return <span key={i} style={{ width: size * 0.3 }} />;
        const s = seed * 1000 + i * 31;
        const font = ransomFonts[Math.floor(rand(s + 1) * ransomFonts.length)];
        const sw = swatches[Math.floor(rand(s + 2) * swatches.length)];
        const darkSwatch = luminance(sw) < 0.55;
        const outlined = !darkSwatch && rand(s + 3) < 0.2; // white glyph with dark edge, like the "1"
        const ink = darkSwatch ? brand.creme : outlined ? brand.wit : brand.zwart;
        const scale = 0.78 + rand(s + 4) * 0.5; // reference: the 9 is ~2x the 1
        const rot = (rand(s + 5) - 0.5) * 10;
        const ty = (rand(s + 6) - 0.5) * size * 0.12;
        const padX = size * (0.04 + rand(s + 7) * 0.2);
        const padY = size * (0.02 + rand(s + 8) * 0.12);

        const f = frame - (at + i * stagger);
        if (entrance === "stick" && f < 0) return <span key={i} style={{ width: size * 0.6 * scale }} />;
        const pop = entrance === "stick" ? interpolate(f, [0, 1, 2, 3], [1.35, 1.1, 0.97, 1], { extrapolateRight: "clamp" }) : 1;
        const snap = entrance === "stick" ? interpolate(f, [0, 3], [8, 0], { extrapolateRight: "clamp" }) : 0;
        const wobble = boil ? (rand(s + stepped(frame, 6)) - 0.5) * 1.2 : 0;

        return (
          <div key={i} style={{
            transform: `translateY(${ty}px) rotate(${rot + snap + wobble}deg) scale(${scale * pop})`,
            filter: "drop-shadow(0 3px 3px rgba(13,12,11,.22))",
          }}>
            <div style={{
              background: sw, clipPath: cutPolygon(s), padding: `${padY}px ${padX}px`,
              backgroundImage: "linear-gradient(160deg, rgba(255,255,255,.18), rgba(0,0,0,.06))",
            }}>
              <span style={{
                display: "block", fontFamily: `"${font.family}"`, fontWeight: font.weight, fontStyle: font.style ?? "normal",
                fontSize: size, lineHeight: 0.9, color: ink,
                WebkitTextStroke: outlined ? `${Math.max(3, size * 0.025)}px ${brand.zwart}` : undefined,
                paintOrder: "stroke fill",
              }}>{ch}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Soft radial light on paper with a warm vignette (reference 11, brand colours). */
export const LightStudio: React.FC<{ warm?: boolean; vignette?: number }> = ({ warm = false, vignette = 0.75 }) => (
  <AbsoluteFill style={{
    background: `radial-gradient(ellipse 75% 60% at 50% 46%, ${warm ? light.centreWarm : light.centre} 0%, ${warm ? light.centreWarm : light.centre} 38%, color-mix(in srgb, ${light.edge} ${Math.round(vignette * 100)}%, ${light.centre}) 110%)`,
  }} />
);

/** Archival B/W photo, slightly lifted blacks, thin pale border, soft shadow. */
export const ArchivalPhoto: React.FC<{ src: string; width: number; height: number; style?: React.CSSProperties; objectPosition?: string }> = ({
  src, width, height, style, objectPosition = "50% 50%",
}) => (
  <div style={{ width, height, padding: 6, background: light.photoBorder, boxShadow: "0 10px 30px rgba(13,12,11,.18)", ...style }}>
    <Img src={src} style={{
      width: "100%", height: "100%", objectFit: "cover", objectPosition,
      filter: "grayscale(1) contrast(1.12) brightness(1.04) sepia(0.06)",
    }} />
  </div>
);

/** Documentary subtitle: black box, white Söhne, sentence case, up to two lines (reference 11). */
export const Subtitle: React.FC<{ text: string; at: number; until?: number; top: number; maxWidth?: number }> = ({
  text, at, until = Infinity, top, maxWidth = 640,
}) => {
  const f = useCurrentFrame();
  if (f < at || f >= until) return null;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center" }}>
      <div style={{
        background: light.subtitleBox, color: brand.wit, fontFamily: fonts.sans, fontWeight: 400,
        fontSize: 44, lineHeight: 1.22, padding: "6px 16px", maxWidth, width: "fit-content", textAlign: "center",
        ...({ textWrap: "balance" } as React.CSSProperties),
      }}>{text}</div>
    </div>
  );
};
