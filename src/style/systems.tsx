// Systems and print kit: wiring boards, overprinted inks, line-screen prints, clipping stacks.
// Studied on public/inspiration/13 (blue network board), 14 (circuit head 36), 15 (WE clippings).
// Builds on paper.tsx: every element is still a piece of paper, placed on 2s, never scaled.
import React from "react";
import { useCurrentFrame } from "remotion";
import { rand, stepped } from "./time";
import { brand, fonts } from "./theme";
import { Fibre, PaperPiece, usePlace } from "./paper";

/* ------------------------------------------------------------------ */
/* Filters. Mount <SystemsDefs /> once, next to <PaperDefs />.          */
/* ------------------------------------------------------------------ */

export const SystemsDefs: React.FC = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <defs>
      {/* sparse white spray specks on a coloured ground (ref 15) */}
      <filter id="speckle" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={1} seed={3} />
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  26 0 0 0 -17.6" />
      </filter>
      {/* worn ink: paper-coloured specks knocked out of heavy type (ref 15 "WE") */}
      <filter id="distress" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves={3} seed={8} />
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  16 0 0 0 -10.2" />
      </filter>
      {/* screenprint ink density: large soft blotches (ref 13 ground) */}
      <filter id="riso" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves={3} seed={13} />
        <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0.1  0.3 0 0 0 -0.1" />
      </filter>
    </defs>
  </svg>
);

/* ------------------------------------------------------------------ */
/* Grounds                                                              */
/* ------------------------------------------------------------------ */

/** A screenprinted ground: one flat ink with uneven density, scanner streaks and fibre (ref 13). */
export const RisoGround: React.FC<{ color: string; style?: React.CSSProperties; streaks?: boolean }> = ({ color, style, streaks = true }) => (
  <div style={{ position: "absolute", background: color, overflow: "hidden", ...style }}>
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", mixBlendMode: "multiply" }}>
      <rect width="100%" height="100%" filter="url(#riso)" />
    </svg>
    {streaks && (
      <div style={{ position: "absolute", inset: 0, mixBlendMode: "soft-light",
        background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,.0) 18%, rgba(255,255,255,.35) 21%, transparent 26%, transparent 57%, rgba(255,255,255,.22) 60%, transparent 63%)" }} />
    )}
    <Fibre opacity={0.55} relief={0.6} dust={0.5} />
  </div>
);

/** White spray specks on a ground (ref 15). */
export const Speckle: React.FC<{ opacity?: number }> = ({ opacity = 0.8 }) => (
  <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity, pointerEvents: "none" }}>
    <rect width="100%" height="100%" filter="url(#speckle)" />
  </svg>
);

/** Knock paper-coloured wear out of the ink underneath. Put it last inside a print. */
export const Distress: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => (
  <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity, pointerEvents: "none" }}>
    <rect width="100%" height="100%" filter="url(#distress)" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Wires: orthogonal routes of cut paper strips (ref 13)               */
/* ------------------------------------------------------------------ */

/**
 * A wire is a route of axis-aligned points. Each segment is a separate strip of paper,
 * laid down one after the other on 2s, so the route builds out like someone gluing it.
 * Render wires BEFORE the nodes: the prints are glued over the wire ends.
 */
export const Wire: React.FC<{ pts: [number, number][]; at: number; step?: number; color?: string; thick?: number; seed?: number }> = ({
  pts, at, step = 2, color = brand.geel, thick = 9, seed = 1,
}) => (
  <>
    {pts.slice(1).map(([x2, y2], i) => {
      const [x1, y1] = pts[i];
      const s = seed * 100 + i;
      return (
        <PaperPiece key={i} color={color} edge="cut" seed={s} rotate={(rand(s) - 0.5) * 0.3} lift={0.05} fibre={0.25} at={at + i * step}
          from={{ x: -Math.sign(x2 - x1) * 10, y: -Math.sign(y2 - y1) * 10, r: 0 }}
          style={{ left: Math.min(x1, x2) - thick / 2, top: Math.min(y1, y2) - thick / 2, width: Math.abs(x2 - x1) + thick, height: Math.abs(y2 - y1) + thick }} />
      );
    })}
  </>
);

/** Arrival frame of the last segment of a wire, so the node it feeds can land right after. */
export const wireEnd = (pts: [number, number][], at: number, step = 2) => at + (pts.length - 2) * step + 2;

/* ------------------------------------------------------------------ */
/* Pins and thread (ref 14): map pins, then string pulled between them  */
/* ------------------------------------------------------------------ */

export const Pin: React.FC<{ x: number; y: number; at: number; r?: number; seed?: number }> = ({ x, y, at, r = 11, seed = 1 }) => {
  const p = usePlace(at, seed, { x: 0, y: -12, r: 0 });
  if (!p.visible) return null;
  return (
    <div style={{
      position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%",
      background: "radial-gradient(circle at 35% 30%, #5a5450 0%, #1D1B1A 55%)",
      transform: `translate(${p.x}px, ${p.y}px)`, filter: "drop-shadow(0 2px 1.5px rgba(13,12,11,.45))",
    }} />
  );
};

/** A taut thread between two pins. Appears whole (pulled tight), with a sub-pixel boil. */
export const Thread: React.FC<{ a: [number, number]; b: [number, number]; at: number; color?: string; width?: number; seed?: number }> = ({
  a, b, at, color = "#1D1B1A", width = 2.2, seed = 1,
}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = stepped(f, 2);
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI + (rand(seed * 3 + t) - 0.5) * 0.15;
  return (
    <div style={{
      position: "absolute", left: a[0], top: a[1] - width / 2, width: len, height: width, background: color, borderRadius: width,
      transformOrigin: "0 50%", transform: `rotate(${ang}deg)`, filter: "drop-shadow(0 1.5px 1px rgba(13,12,11,.3))",
    }} />
  );
};

/* ------------------------------------------------------------------ */
/* Prints: line art that is printed on a paper piece (ink colour only)  */
/* ------------------------------------------------------------------ */

const svgBox: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%" };

/** Polar / radar chart print (ref 13 top right). */
export const PolarPrint: React.FC<{ ink: string }> = ({ ink }) => (
  <svg style={svgBox} viewBox="0 0 100 100" preserveAspectRatio="none">
    <g fill="none" stroke={ink} strokeWidth={0.35}>
      {Array.from({ length: 11 }).map((_, i) => (
        <ellipse key={i} cx={50 - i * 0.6} cy={52 + i * 0.25} rx={6 + i * 3.8} ry={5 + i * 3.4} />
      ))}
      <line x1={50} y1={6} x2={50} y2={96} /><line x1={6} y1={52} x2={94} y2={52} />
      {Array.from({ length: 12 }).map((_, i) => {
        const t = (i / 12) * Math.PI * 2;
        return <line key={`t${i}`} x1={50 + Math.cos(t) * 44} y1={52 + Math.sin(t) * 40} x2={50 + Math.cos(t) * 47} y2={52 + Math.sin(t) * 43} />;
      })}
    </g>
  </svg>
);

/** Fan / comb print (ref 13 bottom left): radial strokes ending in small loops. */
export const FanPrint: React.FC<{ ink: string }> = ({ ink }) => (
  <svg style={svgBox} viewBox="0 0 160 100" preserveAspectRatio="none">
    <g fill="none" stroke={ink} strokeWidth={0.7}>
      {Array.from({ length: 41 }).map((_, i) => {
        const t = Math.PI * (1.02 + (i / 40) * 0.96);
        const x = 80 + Math.cos(t) * 70, y = 96 + Math.sin(t) * 82;
        return (
          <g key={i}>
            <line x1={80} y1={96} x2={x} y2={y} />
            <ellipse cx={x} cy={y} rx={1.4} ry={2.6} transform={`rotate(${(t * 180) / Math.PI + 90} ${x} ${y})`} />
          </g>
        );
      })}
      <path d="M 14 96 A 66 76 0 0 1 146 96" /><path d="M 30 96 A 50 58 0 0 1 130 96" />
    </g>
  </svg>
);

/** Wavy line pattern, like the guilloche on ref 06 and the swatches on ref 13. */
export const WavePrint: React.FC<{ ink: string; lines?: number }> = ({ ink, lines = 16 }) => (
  <svg style={svgBox} viewBox="0 0 100 100" preserveAspectRatio="none">
    <g fill="none" stroke={ink} strokeWidth={1.6}>
      {Array.from({ length: lines }).map((_, i) => {
        const y = 4 + (i * 92) / (lines - 1);
        let d = `M -2 ${y}`;
        for (let x = 0; x <= 102; x += 4) d += ` L ${x} ${y + Math.sin(x / 7 + i * 0.6) * 2.4}`;
        return <path key={i} d={d} />;
      })}
    </g>
  </svg>
);

/** Botanical diagram print: leaf with spine and veins (ref 13 bottom right). */
export const LeafPrint: React.FC<{ ink: string }> = ({ ink }) => (
  <svg style={svgBox} viewBox="0 0 60 100" preserveAspectRatio="none">
    <g fill="none" stroke={ink} strokeWidth={0.45}>
      <path d="M 30 6 C 52 26, 50 70, 30 94 C 10 70, 8 26, 30 6 Z" />
      <line x1={30} y1={6} x2={30} y2={97} />
      {Array.from({ length: 16 }).map((_, i) => {
        const y = 14 + i * 4.8, w = Math.sin(((y - 6) / 88) * Math.PI) * 17;
        return (
          <g key={i}>
            <line x1={30} y1={y + 3} x2={30 - w} y2={y - 2} /><line x1={30} y1={y + 3} x2={30 + w} y2={y - 2} />
          </g>
        );
      })}
    </g>
  </svg>
);

/** A printed bar chart with a sentence-case caption (ref 13 top right). */
export const BarPrint: React.FC<{ ink: string; spot: string; caption: string; values: number[] }> = ({ ink, spot, caption, values }) => (
  <div style={{ position: "absolute", inset: 0, padding: "18px 18px 0" }}>
    <div style={{ fontFamily: fonts.sans, fontWeight: 500, fontSize: 22, color: spot, lineHeight: 1.1, maxWidth: "60%" }}>{caption}</div>
    <div style={{ position: "absolute", left: 18, right: 18, bottom: 0, top: 70, display: "flex", alignItems: "flex-end", gap: 8 }}>
      {values.map((v, i) => (
        <div key={i} style={{ flex: 1, height: `${v * 100}%`, background: i % 2 ? spot : ink }} />
      ))}
    </div>
  </div>
);

/** Electrical schematic print (ref 14 top): wires, resistor zigzags, tube circles, tiny values. */
export const SchematicPrint: React.FC<{ ink: string; seed?: number }> = ({ ink, seed = 4 }) => {
  const rows = [12, 30, 48, 66, 84];
  const parts: React.ReactNode[] = [];
  rows.forEach((y, r) => {
    let x = 2;
    while (x < 98) {
      const s = seed * 50 + r * 10 + x;
      const len = 6 + rand(s) * 14;
      const kind = rand(s + 1);
      if (kind < 0.25) {
        let d = `M ${x} ${y}`;
        for (let k = 0; k < 6; k++) d += ` L ${x + 1 + k * 1.2} ${y + (k % 2 ? -1.6 : 1.6)}`;
        d += ` L ${x + 9} ${y}`;
        parts.push(<path key={`z${s}`} d={d} />);
        parts.push(<text key={`l${s}`} x={x} y={y - 3} fontSize={2.6} fill={ink} stroke="none" fontFamily="IBM Plex Mono">{`${Math.round(rand(s + 2) * 90 + 10)} K`}</text>);
        x += 9;
      } else if (kind < 0.35) {
        parts.push(<circle key={`c${s}`} cx={x + 3} cy={y} r={3} />);
        x += 6;
      } else {
        parts.push(<line key={`w${s}`} x1={x} y1={y} x2={Math.min(98, x + len)} y2={y} />);
        if (rand(s + 3) < 0.4 && r < rows.length - 1) parts.push(<line key={`v${s}`} x1={x + len} y1={y} x2={x + len} y2={rows[r + 1]} />);
        x += len;
      }
    }
  });
  return (
    <svg style={svgBox} viewBox="0 0 100 100" preserveAspectRatio="none">
      <g fill="none" stroke={ink} strokeWidth={0.45}>{parts}</g>
    </svg>
  );
};

/** Newsprint: a headline and justified body columns, optionally with the reverse side showing through. */
export const Newsprint: React.FC<{
  headline?: string; body: string; ink?: string; headSize?: number; bodySize?: number; columns?: number; showThrough?: boolean; headFont?: string; pad?: number;
}> = ({ headline, body, ink = "#1D1B1A", headSize = 64, bodySize = 17, columns = 2, showThrough = true, headFont = fonts.sans, pad = 22 }) => (
  <div style={{ position: "absolute", inset: 0, padding: pad, overflow: "hidden" }}>
    {showThrough && (
      // thin paper: the other side of the page reads through, mirrored, very faint
      <div style={{ position: "absolute", inset: 0, padding: pad, transform: "scaleX(-1)", opacity: 0.08, fontFamily: fonts.serif, fontSize: bodySize * 1.6, lineHeight: 1.3, color: ink, columnCount: 2 }}>
        {body}
      </div>
    )}
    {headline && <div style={{ fontFamily: headFont, fontWeight: 600, fontSize: headSize, lineHeight: 1.02, letterSpacing: "-0.02em", color: ink, marginBottom: 12 }}>{headline}</div>}
    <div style={{ fontFamily: fonts.serif, fontSize: bodySize, lineHeight: 1.32, color: ink, columnCount: columns, columnGap: 16, textAlign: "justify", hyphens: "auto" }}>{body}</div>
  </div>
);

/** Translucent marker stroke (refs 08, 15): pigment multiplied into the paper, ragged ends. */
export const Marker: React.FC<{ color: string; style: React.CSSProperties; seed?: number }> = ({ color, style, seed = 1 }) => (
  <div style={{ position: "absolute", background: color, opacity: 0.75, mixBlendMode: "multiply", filter: `url(#torn-${seed % 6})`, ...style }} />
);

/** Pigment wash patch (ref 15 cyan on "WE"). */
export const Wash: React.FC<{ color: string; style: React.CSSProperties; seed?: number }> = ({ color, style, seed = 1 }) => (
  <div style={{ position: "absolute", mixBlendMode: "multiply", ...style }}>
    <div style={{ position: "absolute", inset: 0, background: color, opacity: 0.85, filter: `url(#torn-${seed % 6})` }} />
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", mixBlendMode: "screen", opacity: 0.4 }}>
      <rect width="100%" height="100%" filter="url(#bleed)" />
    </svg>
  </div>
);

