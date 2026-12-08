// "Why does this bookstore only sell one book?" Animatic v1.
// Every entrance is keyed to a word in the voice-over (timing.ts, generated from public/one-book/vo).
// Missing assets are labelled paper placeholders ("to come: ..."), swapped for real prints later.
import React from "react";
import { AbsoluteFill, Audio, Composition, Img, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";
import { FPS, W, H, brand, fonts, light } from "../../style/theme";
import { PaperDefs, PaperPiece, PaperTable, PaperLetters, PaperDashes, OverheadCamera, usePlace } from "../../style/paper";
import { SystemsDefs, Distress, Marker, Pin } from "../../style/systems";
import { MarksDefs, InkPath, polyline, loopPath, arrowPath, Tape, Ghost, NEWS } from "../../style/marks";
import { Subtitle } from "../../style/ransom";
import { RGBSplit, Grain, Camera } from "../../style/surface";
import { rand, stepped } from "../../style/time";
import { BEATS, TOTAL, Beat } from "./timing";

export const INK = "#1D1B1A";
// Pen ink from the palette (D-010): antraciet reads as a real black ballpoint on cream and white paper.
export const BALLPOINT = brand.antraciet;
export const asset = (f: string) => staticFile(`one-book/assets/${f}`);

/* ---------------- timing helpers ---------------- */

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9%]/g, "");
/** Local frame of the nth word in a beat that starts with `key` (as heard by the transcriber). */
const wf = (b: Beat, key: string, n = 0) => {
  const k = norm(key);
  const hits = b.words.filter((w) => norm(w.w).startsWith(k));
  return (hits[n] ?? hits[hits.length - 1] ?? { f: 0 }).f;
};
const beat = (id: string) => BEATS.find((b) => b.id === id)!;

/** Things fall off the board after `at`: accelerating on 2s, a little drift and spin. */
const useFall = (at: number, seed = 1) => {
  const f = useCurrentFrame();
  const t = Math.max(0, stepped(f - at, 2));
  return { y: t * t * 3.2, x: (rand(seed) - 0.5) * t * 6, r: (rand(seed + 1) - 0.5) * t * 1.6 };
};

/* ---------------- shared pieces ---------------- */

/** A placeholder for an asset still to be sourced: a paper card with a small sentence-case note. */
export const ToCome: React.FC<{ label: string; color?: string; at: number; seed: number; style: React.CSSProperties; rotate?: number; children?: React.ReactNode; from?: { x?: number; y?: number; r?: number } }> = ({
  label, color = brand.zand, at, seed, style, rotate = 0, children, from,
}) => (
  <PaperPiece color={color} at={at} seed={seed} rotate={rotate} lift={0.3} style={style} from={from}>
    {children}
    <div style={{ position: "absolute", left: 12, right: 12, bottom: 10, fontFamily: fonts.sans, fontSize: 20, lineHeight: 1.2, color: brand.mauve }}>to come: {label}</div>
  </PaperPiece>
);

/** A black label block with a number on it (moodboard 01). */
export const Label: React.FC<{ text: string; at: number; seed: number; style: React.CSSProperties; size?: number; rotate?: number; from?: { x?: number; y?: number; r?: number } }> = ({
  text, at, seed, style, size = 96, rotate = -1, from,
}) => (
  <PaperPiece color={brand.zwart} at={at} seed={seed} rotate={rotate} lift={0.3} print="normal" style={style} from={from}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: fonts.sans, fontWeight: 600, fontSize: size, letterSpacing: "-0.03em", color: brand.creme }}>{text}</div>
  </PaperPiece>
);

export const SPINE_COLORS = [brand.rood, brand.oranje, brand.geel, brand.hemel, brand.zwart, brand.creme, brand.terracotta, brand.olijf, brand.rozeBruin, brand.mauve, brand.zand, brand.bos];

/** A printed shelf of book spines: rows of standing books, a dark shelf board under each row. */
export const SpinesPrint: React.FC<{ seed: number; rows?: number }> = ({ seed, rows = 3 }) => (
  <div style={{ position: "absolute", inset: 10, display: "flex", flexDirection: "column", gap: 8 }}>
    {Array.from({ length: rows }).map((_, r) => (
      <div key={r} style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 2, borderBottom: `7px solid ${INK}`, overflow: "hidden" }}>
        {Array.from({ length: 26 }).map((_, i) => {
          const s = seed * 997 + r * 61 + i * 7;
          return <div key={i} style={{ flex: `0 0 ${10 + rand(s) * 22}px`, height: `${66 + rand(s + 1) * 32}%`, background: SPINE_COLORS[Math.floor(rand(s + 2) * SPINE_COLORS.length)], borderTop: `3px solid rgba(0,0,0,.25)` }} />;
        })}
      </div>
    ))}
  </div>
);

/** The shopfront from the cold open (placeholder drawing until the real facade arrives). */
export const Shopfront: React.FC<{ at: number; from?: { x?: number; y?: number; r?: number } }> = ({ at, from = { y: 260, x: 0, r: 0 } }) => (
  <ToCome label="Morioka Shoten shopfront, halftone" at={at} seed={11} from={from} style={{ left: 360, top: 760, width: 360, height: 460 }}>
    <div style={{ position: "absolute", left: 30, right: 30, top: 40, height: 26, background: INK, opacity: 0.85 }} />
    <div style={{ position: "absolute", left: 40, top: 100, width: 100, height: 120, border: `5px solid ${INK}` }} />
    <div style={{ position: "absolute", left: 200, top: 100, width: 120, height: 300, background: brand.mauve800 }} />
  </ToCome>
);
export const ShopBook: React.FC<{ at: number }> = ({ at }) => (
  <PaperPiece color={brand.rood} at={at} seed={12} lift={0.4} from={{ y: -90, x: 0, r: 6 }} style={{ left: 573, top: 1072, width: 54, height: 78 }} />
);

/** Floorplan of the room in ballpoint on graph paper. `speed` > 1 redraws it fast. */
export const FLOOR = { x: 140, y: 380, w: 800, h: 900 };
export const Floorplan: React.FC<{ at: number; speed?: number; labels?: boolean }> = ({ at, speed = 1, labels = true }) => {
  const { x, y, w, h } = FLOOR;
  const walls = polyline([[x + 300, y + h], [x, y + h], [x, y], [x + w, y], [x + w, y + h], [x + 460, y + h]], 3);
  return (
    <>
      <InkPath d={walls} color={BALLPOINT} width={6} tool="pen" at={at} dur={Math.round(14 / speed)} seed={1} />
      <InkPath d={`M ${x + 300} ${y + h} A 160 160 0 0 0 ${x + 460} ${y + h - 160}`} color={BALLPOINT} width={3} tool="pen" at={at + Math.round(12 / speed)} dur={4} seed={2} />
      {labels && (
        <>
          <InkPath d={arrowPath(x + 380, y - 40, x + 10, y - 40, 0, 18) + " " + arrowPath(x + 420, y - 40, x + w - 10, y - 40, 0, 18)} color={BALLPOINT} width={3} tool="pen" at={at + 14} dur={6} seed={3} />
          <Hand text="5.4 m" at={at + 16} style={{ left: x + 340, top: y - 90, fontSize: 44 }} />
          <Hand text="6.1 m" at={at + 18} style={{ left: x + w + 14, top: y + h / 2 - 30, fontSize: 44, transform: "rotate(90deg)", transformOrigin: "0 0" }} />
        </>
      )}
    </>
  );
};

/** Handwriting in Underbush, Tobias's own hand. Appears whole, the way a quick note does on 2s. */
export const Hand: React.FC<{ text: string; at: number; style: React.CSSProperties; color?: string }> = ({ text, at, style, color = BALLPOINT }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const n = Math.min(text.length, Math.ceil(stepped(f - at, 2) * 1.6) + 1);
  return <div style={{ position: "absolute", fontFamily: fonts.hand, fontWeight: 400, color, mixBlendMode: "multiply", whiteSpace: "nowrap", ...style }}>{text.slice(0, n)}</div>;
};

/** Serif line typing on in stepped chunks; children can wrap words in <Hl> for a highlighter swipe. */
export const TypeLine: React.FC<{ text: string; at: number; until: number; style: React.CSSProperties }> = ({ text, at, until, style }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const n = Math.round(interpolate(stepped(f, 2), [at, until], [0, text.length], { extrapolateRight: "clamp" }));
  return <div style={{ position: "absolute", fontFamily: fonts.serif, color: INK, mixBlendMode: "multiply", ...style }}>{text.slice(0, n)}</div>;
};

/** A rubber stamp: thumps down (placed, not scaled), patchy ink, multiplied into the paper. */
export const Stamp: React.FC<{ text: string; at: number; style: React.CSSProperties }> = ({ text, at, style }) => {
  const p = usePlace(at, 55, { x: 0, y: -24, r: 3 });
  if (!p.visible) return null;
  return (
    <div style={{ position: "absolute", ...style, transform: `translate(${p.x}px, ${p.y}px) rotate(${-16 + p.r}deg)`, mixBlendMode: "multiply" }}>
      <div style={{ position: "relative", border: `9px solid ${brand.rood}`, borderRadius: 10, padding: "6px 34px", fontFamily: fonts.sans, fontWeight: 600, fontSize: 118, letterSpacing: "-0.02em", color: brand.rood, opacity: 0.9, filter: "url(#cut-2)" }}>
        {text}
        <Distress />
      </div>
    </div>
  );
};

/* ---------------- 1. Cold open ---------------- */

const ColdOpen: React.FC<{ b: Beat }> = ({ b }) => {
  const one = wf(b, "one"), book = wf(b, "book", 1);
  return (
    <AbsoluteFill>
      <PaperTable color={brand.creme} folds={false} />
      <Ghost src={NEWS.tammany} opacity={0.03} />
      <Camera keys={[{ f: 0, scale: 1 }, { f: one - 1, scale: 1 }, { f: one + 1, scale: 1.22, y: 170 }, { f: b.dur, scale: 1.24, y: 172 }]}>
        <Shopfront at={wf(b, "bookstore")} />
        <ShopBook at={one + 2} />
        <InkPath d={loopPath(600, 1112, 70, 82, 3)} color={BALLPOINT} width={5} tool="pen" at={book + 2} dur={6} seed={1} />
        <Label text="1" at={book} seed={13} size={240} style={{ left: 250, top: 600, width: 200, height: 260 }} />
      </Camera>
    </AbsoluteFill>
  );
};

/* ---------------- 2. The flex ---------------- */

const Flex: React.FC<{ b: Beat }> = ({ b }) => {
  const not = wf(b, "not"), time = wf(b, "time"), week = wf(b, "week"), some = wf(b, "somehow"), itin = wf(b, "itinerary");
  const books = [brand.rood, brand.hemel, brand.geel, brand.oranje];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <AbsoluteFill>
      <PaperTable color={brand.creme} folds={false} />
      <Ghost src={NEWS.glasgow} opacity={0.03} rotate={2} />
      {books.map((c, i) => (
        <PaperPiece key={i} color={c} seed={20 + i} lift={0.35} at={i === 0 ? 0 : not + i * 2} rotate={(rand(i + 4) - 0.5) * 6}
          from={i === 0 ? { x: 0, y: 0, r: 0 } : { x: 160, y: 0, r: 4 }} style={{ left: 170 + i * 190, top: 300, width: 120, height: 170 }} />
      ))}
      <InkPath d="M 330 410 L 950 360" color={brand.rood} width={16} at={time} dur={6} seed={2} />
      {days.map((d, i) => (
        <PaperPiece key={d} color={brand.wit} seed={30 + i} lift={0.25} at={week + i * 2} rotate={(rand(i + 9) - 0.5) * 3} from={{ x: -40, y: 0, r: 0 }}
          style={{ left: 40 + i * 145, top: 640, width: 132, height: 180 }}>
          <div style={{ fontFamily: fonts.sans, fontWeight: 500, fontSize: 30, textAlign: "center", paddingTop: 14, color: INK }}>{d}</div>
          <div style={{ position: "absolute", left: 46, top: 76, width: 40, height: 58, background: brand.rood, mixBlendMode: "multiply", opacity: 0.9, filter: "url(#cut-1)" }} />
        </PaperPiece>
      ))}
      <PaperPiece color={brand.wit} seed={40} rotate={8} lift={0.4} at={some} from={{ x: 80, y: 120, r: 6 }} style={{ left: 270, top: 930, width: 560, height: 520 }}
        innerStyle={{ backgroundImage: `linear-gradient(transparent 63px, rgba(43,58,140,.25) 64px)`, backgroundSize: "100% 66px", backgroundColor: brand.wit }}>
        <Hand text="Morioka Shoten" at={some + 2} style={{ left: 40, top: 18, fontSize: 60 }} />
        {[0, 1, 2].map((k) => (
          <InkPath key={k} d={`M 40 ${96 + k * 10} Q 220 ${92 + k * 10} 400 ${98 + k * 10}`} color={BALLPOINT} width={3.5} tool="pen" at={some + 8 + k * 3} dur={3} seed={k + 4} />
        ))}
        {["temple", "temple", "ramen", "temple"].map((t, k) => (
          <Hand key={k} text={t} at={some + 6 + k * 3} style={{ left: 60, top: 160 + k * 66, fontSize: 48 }} />
        ))}
        {useCurrentFrame() >= itin && <Marker color={brand.geel} seed={3} style={{ left: 28, top: 30, width: 400, height: 56 }} />}
      </PaperPiece>
    </AbsoluteFill>
  );
};

/* ---------------- 3. The problem ---------------- */

export const Slab: React.FC<{ x: number; y: number; w: number; at: number; seed: number; fallAt?: number }> = ({ x, y, w, at, seed, fallAt }) => {
  const fall = useFall(fallAt ?? 1e9, seed);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${fall.x}px, ${fall.y}px) rotate(${fall.r}deg)` }}>
      <PaperPiece color={SPINE_COLORS[seed % SPINE_COLORS.length]} seed={seed} lift={0.2} at={at} from={{ x: 0, y: -40, r: 0 }} rotate={(rand(seed) - 0.5) * 2.5}
        style={{ left: x + (rand(seed + 1) - 0.5) * 16, top: y, width: w, height: 44 }}>
        <div style={{ position: "absolute", left: 14, right: 14, top: 18, height: 6, background: "rgba(255,255,255,.35)" }} />
      </PaperPiece>
    </div>
  );
};

const Problem: React.FC<{ b: Beat }> = ({ b }) => {
  const japan = wf(b, "japan"), n21 = wf(b, "21"), today = wf(b, "today"), half = wf(b, "half");
  const base = 1360, slabH = 46, n = 16;
  return (
    <AbsoluteFill>
      <PaperTable color={brand.wit} folds={false} grid="graph" cell={40} />
      <Ghost src={NEWS.tammany} opacity={0.03} rotate={-2} />
      <PaperLetters text="2000" at={japan} seed={31} size={110} swatches={light.swatches} style={{ left: 40, width: 480, top: 250 }} />
      {Array.from({ length: n }).map((_, i) => <Slab key={i} x={120} y={base - (i + 1) * slabH} w={270} at={n21 + Math.floor(i / 2)} seed={100 + i} />)}
      <Label text="≈21,000" at={n21 + 8} seed={33} size={64} style={{ left: 110, top: base - n * slabH - 120, width: 300, height: 96 }} />
      <PaperLetters text="2024" at={today} seed={32} size={110} swatches={light.swatches} style={{ left: 540, width: 480, top: 250 }} />
      {Array.from({ length: n }).map((_, i) => (
        <Slab key={i} x={640} y={base - (i + 1) * slabH} w={270} at={today + 2} seed={200 + i} fallAt={i >= n / 2 ? half + (n - i) : undefined} />
      ))}
      <Label text="≈11,000" at={half + 12} seed={34} size={64} style={{ left: 630, top: base - (n / 2) * slabH - 120, width: 300, height: 96 }} />
      <PaperDashes x={60} y={base - n * slabH - 8} width={960} at={half} seed={5} thick={7} />
      <ToCome label="engraved pointing hand" at={half + 8} seed={35} from={{ x: 300, y: 0, r: 0 }} style={{ left: 760, top: 760, width: 300, height: 150 }} />
    </AbsoluteFill>
  );
};

/* ---------------- 4. The usual fix ---------------- */

/** Wall of shelf tiles: n x n, filling the frame. */
export const ShelfWall: React.FC<{ n: number; at: number; seed?: number; tileHole?: number; holeContent?: React.ReactNode }> = ({ n, at, seed = 1, tileHole, holeContent }) => {
  const tw = W / n, th = H / n;
  return (
    <>
      {Array.from({ length: n * n }).map((_, i) => (
        <PaperPiece key={`${n}-${i}`} color={brand.mauve50} seed={seed * 100 + i} lift={0.2} at={at + (i % 8)} from={{ x: 0, y: -20, r: 1 }} rotate={(rand(seed + i) - 0.5) * 1.2}
          style={{ left: (i % n) * tw + 3, top: Math.floor(i / n) * th + 3, width: tw - 6, height: th - 6 }}>
          {tileHole === i ? holeContent : <SpinesPrint seed={seed * 50 + i} rows={n === 1 ? 3 : 2} />}
        </PaperPiece>
      ))}
    </>
  );
};

const UsualFix: React.FC<{ b: Beat }> = ({ b }) => {
  const m1 = wf(b, "more", 0), m2 = wf(b, "more", 1), m3 = wf(b, "more", 2), check = wf(b, "checkout");
  const f = useCurrentFrame();
  const n = f < m1 ? 1 : f < m2 ? 2 : 4;
  const stuff = [
    { c: brand.geel, w: 200, h: 140, x: 120, label: "notebook" }, { c: brand.creme, w: 220, h: 240, x: 380, label: "tote" },
    { c: brand.wit, w: 90, h: 210, x: 640, label: "candle" }, { c: brand.hemel, w: 120, h: 90, x: 780, label: "keychain" },
    { c: brand.oranje, w: 260, h: 34, x: 300, label: "pencil" },
  ];
  return (
    <AbsoluteFill>
      <PaperTable color={brand.creme} folds={false} />
      <Camera keys={[{ f: 0, scale: n === 1 ? 1 : 1 }, { f: check - 1, scale: 1 }, { f: check, scale: 0.84 }, { f: check + 5, scale: 0.84 }, { f: check + 6, scale: 0.7 }, { f: check + 11, scale: 0.7 }, { f: check + 12, scale: 0.58 }]}>
        {n === 1 ? (
          <PaperPiece color={brand.mauve50} seed={401} lift={0.3} at={2} style={{ left: 140, top: 640, width: 800, height: 560 }}><SpinesPrint seed={7} /></PaperPiece>
        ) : (
          <ShelfWall n={n} at={n === 2 ? m1 : m2} seed={n} />
        )}
        {f >= m3 && stuff.map((s, i) => (
          <ToCome key={i} label={s.label} color={s.c} at={m3 + 4 + i * 2} seed={410 + i} rotate={(rand(i + 30) - 0.5) * 24}
            from={{ x: 0, y: -260, r: 10 }} style={{ left: s.x, top: 1480 - s.h - (i === 4 ? 150 : 0), width: s.w, height: s.h }} />
        ))}
      </Camera>
    </AbsoluteFill>
  );
};

/* ---------------- 5. The jam experiment ---------------- */

export const JAM = [brand.rood, brand.oranje, brand.terracotta, brand.rozeBruin, brand.geel, brand.donkerrood, brand.roze, brand.mauve];
export const Jar: React.FC<{ x: number; y: number; w: number; h: number; at: number; seed: number; hl?: number }> = ({ x, y, w, h, at, seed, hl }) => {
  const f = useCurrentFrame();
  return (
    <PaperPiece color={JAM[seed % JAM.length]} seed={seed} lift={0.3} at={at} from={{ x: 0, y: -18, r: 0 }} radius={`${w * 0.18}px ${w * 0.18}px ${w * 0.1}px ${w * 0.1}px`} style={{ left: x, top: y, width: w, height: h }}>
      <div style={{ position: "absolute", left: "8%", right: "8%", top: 0, height: "16%", background: INK }} />
      <div style={{ position: "absolute", left: "14%", right: "14%", top: "42%", height: "26%", background: brand.creme, opacity: 0.9 }} />
      {hl !== undefined && f >= hl && <Marker color={brand.geel} seed={seed} style={{ left: "-6%", right: "-6%", top: "36%", height: "38%" }} />}
    </PaperPiece>
  );
};

const JamTable: React.FC<{ at: number }> = ({ at }) => (
  <ToCome label="shop table, halftone" at={at} seed={501} from={{ x: 0, y: 80, r: 0 }} style={{ left: 60, top: 1170, width: 960, height: 150 }} />
);

const Jam: React.FC<{ b: Beat }> = ({ b }) => {
  const y2000 = wf(b, "2000"), n24 = wf(b, "24"), p3 = wf(b, "3"), with6 = wf(b, "with", 1), p30 = wf(b, "30"), did = wf(b, "did");
  const f = useCurrentFrame();
  const second = f >= with6;
  return (
    <AbsoluteFill>
      <PaperTable color={brand.creme} folds={false} />
      <Ghost src={NEWS.glasgow} opacity={0.03} />
      <PaperLetters text="2000" at={y2000} seed={31} size={64} swatches={light.swatches} style={{ left: 640, width: 400, top: 250 }} />
      <JamTable at={y2000 + 4} />
      <PaperPiece color={brand.wit} seed={502} rotate={-12} lift={0.3} at={y2000 + 8} style={{ left: 120, top: 1300, width: 200, height: 96 }}>
        <Hand text="jam tasting" at={y2000 + 10} style={{ left: 16, top: 18, fontSize: 40 }} />
      </PaperPiece>
      {!second && Array.from({ length: 24 }).map((_, i) => (
        <Jar key={i} x={150 + (i % 6) * 134} y={560 + Math.floor(i / 6) * 150} w={110} h={130} at={n24 + i} seed={i} hl={i === 9 ? p3 + 4 : undefined} />
      ))}
      {!second && <Label text="3%" at={p3} seed={503} size={90} style={{ left: 100, top: 330, width: 240, height: 140 }} />}
      {second && Array.from({ length: 6 }).map((_, i) => (
        <Jar key={i} x={150 + (i % 3) * 270} y={560 + Math.floor(i / 3) * 300} w={220} h={260} at={with6 + i * 2} seed={i + 3} hl={i < 5 ? p30 + 4 + i * 2 : undefined} />
      ))}
      {second && f < did && <Label text="30%" at={p30} seed={504} size={90} style={{ left: 100, top: 330, width: 280, height: 140 }} />}
      {f >= did && (
        <>
          <Label text="3%" at={did} seed={505} size={90} from={{ x: -200, y: 0, r: 0 }} style={{ left: 170, top: 1360, width: 300, height: 140 }} />
          <Label text="30%" at={did + 2} seed={506} size={90} from={{ x: 200, y: 0, r: 0 }} style={{ left: 600, top: 1360, width: 300, height: 140 }} />
        </>
      )}
    </AbsoluteFill>
  );
};

/* ---------------- 6. The honest asterisk ---------------- */

const Asterisk: React.FC<{ b: Beat }> = ({ b }) => {
  const rep = wf(b, "replicate"), anyone = wf(b, "anyone"), empty = wf(b, "empty");
  const f = useCurrentFrame();
  if (f >= anyone) {
    const flat = f >= empty + 8;
    return (
      <AbsoluteFill>
        <PaperTable color={brand.creme} folds={false} />
        <ShelfWall n={4} at={anyone} seed={4} />
        {!flat && <ToCome label="empty tote, halftone" color={brand.creme} at={empty} seed={601} from={{ x: 0, y: -300, r: 6 }} style={{ left: 380, top: 900, width: 320, height: 380 }} />}
        {flat && <ToCome label="empty tote, flat" color={brand.creme} at={empty + 8} seed={602} from={{ x: 0, y: -12, r: 0 }} rotate={-4} style={{ left: 330, top: 1150, width: 420, height: 150 }} />}
      </AbsoluteFill>
    );
  }
  const ax = 760, ay = 820;
  return (
    <AbsoluteFill>
      <PaperTable color={brand.creme} folds={false} />
      <Label text="3%" at={0} seed={505} size={110} from={{ x: 0, y: 0, r: 0 }} style={{ left: 120, top: 760, width: 340, height: 170 }} />
      <Label text="30%" at={0} seed={506} size={110} from={{ x: 0, y: 0, r: 0 }} style={{ left: 520, top: 760, width: 380, height: 170 }} />
      <Stamp text="Contested" at={rep} style={{ left: 170, top: 760 }} />
      <InkPath d={`M ${ax} ${ay - 40} L ${ax + 70} ${ay + 40} M ${ax + 70} ${ay - 40} L ${ax} ${ay + 40} M ${ax - 10} ${ay} L ${ax + 80} ${ay}`} color={BALLPOINT} width={6} tool="pen" at={rep + 8} dur={6} seed={2} />
    </AbsoluteFill>
  );
};

/* ---------------- 7. Enter Morioka ---------------- */

/** A printed city map: a dense irregular street grid, a few main roads, the river (Sumida-ish), parks. */
export const MapPrint: React.FC = () => {
  const streets: string[] = [];
  for (let i = 0; i < 46; i++) {
    const y = i * 34 + (rand(i) - 0.5) * 14, tilt = (rand(i + 50) - 0.5) * 40;
    streets.push(`M -20 ${y} L 1320 ${y + tilt}`);
  }
  for (let i = 0; i < 40; i++) {
    const x = i * 34 + (rand(i + 100) - 0.5) * 14, tilt = (rand(i + 150) - 0.5) * 60;
    streets.push(`M ${x} -20 L ${x + tilt} 1520`);
  }
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 1300 1500">
      {[[180, 260, 160, 120], [860, 1080, 220, 150], [420, 1240, 120, 90]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill={brand.groen} opacity={0.22} />)}
      <g stroke={brand.mauve} strokeWidth={1.6} fill="none" opacity={0.55}>{streets.map((d, i) => <path key={i} d={d} />)}</g>
      <g stroke={brand.mauve} fill="none" opacity={0.8}>
        <path d="M 60 1460 L 1240 180" strokeWidth={8} /><path d="M -20 820 C 400 780, 800 900, 1320 820" strokeWidth={8} />
        <path d="M 300 -20 C 340 500, 520 900, 560 1520" strokeWidth={6} />
      </g>
      <path d="M 1150 -20 C 1080 300, 1250 600, 1140 900 S 1060 1300, 1180 1520" fill="none" stroke={brand.hemel} strokeWidth={60} opacity={0.85} />
    </svg>
  );
};

const Morioka: React.FC<{ b: Beat }> = ({ b }) => {
  const went = wf(b, "went"), y2015 = wf(b, "2015"), ginza = wf(b, "jinza"), building = wf(b, "building"), y1929 = wf(b, "1929"), his = wf(b, "his");
  const f = useCurrentFrame();
  const px = 620, py = 820;
  if (f >= his) {
    const s1 = wf(b, "single", 0), s2 = wf(b, "single", 1);
    return (
      <AbsoluteFill>
        <PaperTable color={brand.creme} folds={false} />
        <TypeLine text="A single room," at={his + 6} until={s1 + 8} style={{ left: 0, right: 0, top: 700, textAlign: "center", fontSize: 104 }} />
        <TypeLine text="a single book." at={s2 - 4} until={b.dur - 6} style={{ left: 0, right: 0, top: 840, textAlign: "center", fontSize: 104 }} />
        {f >= s1 + 4 && <Marker color={brand.geel} seed={1} style={{ left: 330, top: 760, width: 300, height: 58 }} />}
        {f >= s2 + 4 && <Marker color={brand.geel} seed={2} style={{ left: 300, top: 900, width: 300, height: 58 }} />}
      </AbsoluteFill>
    );
  }
  const z = (k: number) => ({ scale: k, x: (px - 540) * (1 - 1 / k) * 1.0, y: (py - 960) * (1 - 1 / k) });
  return (
    <AbsoluteFill>
      <PaperTable color={brand.creme} folds={false} />
      <Camera keys={[
        { f: 0, ...z(1) }, { f: went - 1, ...z(1) }, { f: went + 1, ...z(1.3) }, { f: y2015 - 1, ...z(1.3) }, { f: y2015 + 1, ...z(1.7) },
        { f: ginza - 1, ...z(1.7) }, { f: ginza + 1, ...z(2.2) }, { f: his, ...z(2.25) },
      ]}>
        <ToCome label="central Tokyo map, Zand and Hemel" color={brand.creme} at={0} seed={701} from={{ x: 0, y: 0, r: 0 }} rotate={-1.5} style={{ left: -110, top: 210, width: 1300, height: 1500 }}>
          <MapPrint />
        </ToCome>
        <Tape x={0} y={240} rotate={-40} at={2} seed={5} />
        <Tape x={1100} y={250} rotate={38} at={4} seed={6} />
        <PaperLetters text="2015" at={y2015} seed={71} size={64} swatches={light.swatches} style={{ left: px - 70, width: 300, top: py - 150 }} />
        <Pin x={px} y={py} at={ginza} r={14} seed={3} />
        <Hand text="Ginza" at={ginza + 2} style={{ left: px + 24, top: py - 10, fontSize: 48 }} />
        <ToCome label="1929 facade, halftone" color={brand.zand} at={building} seed={702} from={{ x: 0, y: 120, r: 0 }} style={{ left: px - 190, top: py + 40, width: 170, height: 210 }} />
        <Label text="1929" at={y1929} seed={703} size={36} style={{ left: px - 210, top: py + 220, width: 110, height: 52 }} />
      </Camera>
    </AbsoluteFill>
  );
};

/* ---------------- 8. The room changes ---------------- */

const Room: React.FC<{ b: Beat }> = ({ b }) => {
  const nw = wf(b, "new"), cook = wf(b, "cookbook"), cer = wf(b, "ceramics"), photo = wf(b, "photo"), prints = wf(b, "prints"), author = wf(b, "author"), talk = wf(b, "talking");
  const f = useCurrentFrame();
  const { x, y, w, h } = FLOOR;
  const cx = x + w / 2, cy = y + h / 2;
  const bookColor = f < cook ? brand.geel : f < photo ? brand.oranje : brand.hemel;
  const sweep = Math.max(0, stepped(f - photo, 2)) * 90;
  const ceramics = [{ x: cx - 260, y: cy - 220, r: 56, l: "bowl" }, { x: cx + 200, y: cy - 200, r: 50, l: "bowl" }, { x: cx + 180, y: cy + 180, r: 80, l: "teapot" }];
  return (
    <AbsoluteFill>
      <PaperTable color={brand.wit} folds={false} grid="graph" cell={40} />
      <Floorplan at={0} />
      <PaperPiece key={bookColor} color={bookColor} seed={801} lift={0.35} at={f < cook ? nw : f < photo ? cook : photo} from={{ x: 0, y: -30, r: 4 }} style={{ left: cx - 60, top: cy - 85, width: 120, height: 170 }} />
      {f >= cook && f < photo && <Hand text="cookbook" at={cook + 2} style={{ left: cx - 70, top: cy + 100, fontSize: 40 }} />}
      {f >= photo && <Hand text="photobook" at={photo + 2} style={{ left: cx - 80, top: cy + 100, fontSize: 40 }} />}
      {f >= cer && sweep < 900 && (
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${sweep}px)` }}>
          {ceramics.map((c, i) => (
            <React.Fragment key={i}>
              <PaperPiece color={brand.creme} seed={810 + i} lift={0.35} at={cer + i * 2} radius="50%" style={{ left: c.x - c.r, top: c.y - c.r, width: c.r * 2, height: c.r * 2 }}>
                <div style={{ position: "absolute", inset: "22%", borderRadius: "50%", border: `4px solid ${brand.rozeBruin}` }} />
              </PaperPiece>
              <Hand text={c.l} at={cer + 4 + i * 2} style={{ left: c.x - 30, top: c.y + c.r + 4, fontSize: 36 }} />
            </React.Fragment>
          ))}
        </div>
      )}
      {f >= prints && [[x + 120, y - 24], [x + w - 240, y - 24], [x - 24, y + 300], [x + w - 96, y + 520]].map(([px, py], i) => (
        <React.Fragment key={i}>
          <PaperPiece color={brand.wit} seed={820 + i} lift={0.3} at={prints + i * 2} style={{ left: px, top: py, width: i < 2 ? 130 : 110, height: i < 2 ? 100 : 130 }}>
            <div style={{ position: "absolute", inset: 10, background: brand.antraciet, opacity: 0.85 }} />
          </PaperPiece>
          <Tape x={px + 60} y={py + 4} width={70} height={24} rotate={-6 + i * 4} at={prints + i * 2 + 2} seed={20 + i} />
        </React.Fragment>
      ))}
      {f >= author && (
        <>
          <InkPath d={`M ${cx + 110} ${cy - 40} h 120 v 120 h -120 Z`} color={BALLPOINT} width={4} tool="pen" at={author} dur={4} seed={3} />
          <ToCome label="author, seated cut-out" color={brand.creme} at={author + 2} seed={830} from={{ x: 0, y: -80, r: 4 }} style={{ left: cx + 100, top: cy - 200, width: 160, height: 250 }} />
          <InkPath d={`M ${cx + 300} ${cy - 300} q 60 -70 140 -10 q 50 60 -40 90 l -40 40 l 0 -36 q -90 -20 -60 -84`} color={BALLPOINT} width={4} tool="pen" at={talk} dur={6} seed={4} />
          <Hand text="..." at={talk + 6} style={{ left: cx + 350, top: cy - 330, fontSize: 60 }} />
        </>
      )}
    </AbsoluteFill>
  );
};

/* ---------------- 9. Virgil ---------------- */

const QUOTE1 = "If I put this candle in an all-white gallery space, it looks like a piece of art.";
const QUOTE2 = "If I put it in a garage, it looks like a piece of trash.";

export const Candle: React.FC<{ at?: number }> = ({ at = 0 }) => (
  <>
    <PaperPiece color={brand.creme} seed={901} lift={0.4} at={at} from={{ x: 0, y: 0, r: 0 }} style={{ left: 485, top: 900, width: 110, height: 300 }} />
    <PaperPiece color={brand.oranje} seed={902} lift={0.3} at={at} from={{ x: 0, y: 0, r: 0 }} radius="50% 50% 50% 50% / 60% 60% 40% 40%" style={{ left: 518, top: 838, width: 44, height: 70 }} />
  </>
);

const Virgil: React.FC<{ b: Beat }> = ({ b }) => {
  const designer = wf(b, "designer"), virgil = wf(b, "virgil"), if1 = wf(b, "if", 0), if2 = wf(b, "if", 1), garage = wf(b, "garage"), art = wf(b, "art");
  const f = useCurrentFrame();
  const p = usePlace(designer, 91, { x: -500, y: 0, r: -3 });
  if (f < if1) {
    return (
      <AbsoluteFill>
        <PaperTable color={brand.creme} folds={false} />
        <Ghost src={NEWS.tammany} opacity={0.03} />
        {p.visible && <Img src={asset("abloh-halftone.png")} style={{ position: "absolute", left: 210, top: 300, width: 660, transform: `translate(${p.x}px, ${p.y}px) rotate(${p.r}deg)`, filter: "drop-shadow(0 2px 2px rgba(13,12,11,.3)) drop-shadow(0 8px 12px rgba(13,12,11,.12))" }} />}
        <PaperPiece color={brand.wit} seed={903} rotate={-2} lift={0.3} at={virgil + 4} style={{ left: 250, top: 1240, width: 580, height: 100 }}>
          <div style={{ fontFamily: fonts.sans, fontWeight: 500, fontSize: 48, lineHeight: "100px", textAlign: "center", color: INK }}>Virgil Abloh, designer</div>
        </PaperPiece>
        <Tape x={260} y={1250} rotate={-30} at={virgil + 6} seed={9} width={110} height={34} />
      </AbsoluteFill>
    );
  }
  const inGarage = f >= garage;
  return (
    <AbsoluteFill>
      {!inGarage ? (
        <>
          <PaperTable color={brand.wit} folds={false} />
          <div style={{ position: "absolute", left: 180, right: 180, top: 360, bottom: 520, background: "radial-gradient(ellipse 50% 60% at 50% 30%, rgba(255,250,235,.9), transparent 70%)", mixBlendMode: "screen" }} />
          <InkPath d="M 540 360 L 300 1240 M 540 360 L 780 1240" color={BALLPOINT} width={3} tool="pen" at={if1 + 2} dur={6} seed={2} opacity={0.6} />
          <PaperPiece color={brand.wit} seed={904} lift={0.25} at={if1 + 8} style={{ left: 700, top: 1120, width: 180, height: 110 }}>
            {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 16, right: 30 + k * 20, top: 22 + k * 24, height: 6, background: INK, opacity: 0.6 }} />)}
          </PaperPiece>
        </>
      ) : (
        <>
          <PaperTable color="#9B958C" folds={false} />
          <ToCome label="garage, B/W halftone photo" color="#8C867E" at={garage} seed={905} from={{ x: 0, y: 0, r: 0 }} style={{ left: 30, top: 230, width: 1020, height: 1220 }}>
            {[[220, 980, 130], [420, 1010, 110]].map(([cx, cy, r], i) => <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `26px solid ${INK}`, opacity: 0.8 }} />)}
          </ToCome>
          <PaperPiece color={brand.wit} edge="torn" seed={906} rotate={9} lift={0.35} at={garage + 2} style={{ left: 700, top: 1120, width: 160, height: 220 }}>
            {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: 14, right: 20 + (k % 2) * 30, top: 24 + k * 34, height: 5, background: INK, opacity: 0.55 }} />)}
          </PaperPiece>
        </>
      )}
      <Candle />
      <TypeLine text={QUOTE1} at={if1} until={art} style={{ left: 90, right: 90, top: 240, fontSize: 56, lineHeight: 1.18, color: inGarage ? brand.creme : INK, mixBlendMode: "normal" }} />
      {f >= if2 && <TypeLine text={QUOTE2} at={if2} until={b.dur - 4} style={{ left: 90, right: 90, top: 520, fontSize: 56, lineHeight: 1.18, color: brand.creme, mixBlendMode: "normal" }} />}
    </AbsoluteFill>
  );
};

/* ---------------- 10. The point ---------------- */

const Point: React.FC<{ b: Beat }> = ({ b }) => {
  const sell = wf(b, "sell"), candle = wf(b, "candle"), mor = wf(b, "morioka");
  const f = useCurrentFrame();
  if (f >= mor) {
    return (
      <AbsoluteFill>
        <PaperTable color={brand.wit} folds={false} grid="graph" cell={40} />
        <Floorplan at={mor} speed={2.5} labels={false} />
        <PaperPiece color={brand.geel} seed={1001} lift={0.35} at={mor + 8} style={{ left: FLOOR.x + FLOOR.w / 2 - 60, top: FLOOR.y + FLOOR.h / 2 - 85, width: 120, height: 170 }} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <PaperTable color={brand.wit} folds={false} />
      <Candle />
      <PaperPiece color={brand.geel} seed={1002} lift={0.3} at={sell} radius="50%" rotate={-12} style={{ left: 560, top: 980, width: 150, height: 150 }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 36, lineHeight: "150px", textAlign: "center", color: INK }}>¥3,000</div>
      </PaperPiece>
      <ToCome label="pointing hand, engraving" at={candle} seed={1003} from={{ x: 260, y: 0, r: 0 }} style={{ left: 700, top: 820, width: 300, height: 140 }} />
    </AbsoluteFill>
  );
};

/* ---------------- 11. The turn ---------------- */

const Turn: React.FC<{ b: Beat }> = ({ b }) => {
  const design = wf(b, "design"), n10 = wf(b, "10"), books = wf(b, "books"), only = wf(b, "only"), one = wf(b, "one");
  const f = useCurrentFrame();
  // tile 9 of a 4x4 wall holds the floorplan; the camera starts inside it and backs out in steps
  const tile = 9, tw = W / 4, th = H / 4;
  const tcx = (tile % 4) * tw + tw / 2, tcy = Math.floor(tile / 4) * th + th / 2;
  const z = (k: number) => ({ scale: k, x: (tcx - 540) * Math.min(1, (k - 1) / 3), y: (tcy - 960) * Math.min(1, (k - 1) / 3) });
  const fall = useFall(one + 8, 3);
  const miniPlan = (
    <div style={{ position: "absolute", inset: 0, background: brand.wit, backgroundImage: "linear-gradient(rgba(120,170,140,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(120,170,140,.35) 1px, transparent 1px)", backgroundSize: "10px 10px" }}>
      <div style={{ position: "absolute", left: "14%", right: "14%", top: "20%", bottom: "20%", border: `3px solid ${BALLPOINT}` }} />
      <div style={{ position: "absolute", left: "44%", top: "42%", width: "12%", height: "16%", background: brand.geel }} />
    </div>
  );
  return (
    <AbsoluteFill>
      <PaperTable color={brand.creme} folds={false} />
      <div style={{ position: "absolute", inset: 0, transform: `translate(${fall.x}px, ${fall.y}px) rotate(${fall.r}deg)` }}>
        <Camera keys={[{ f: 0, ...z(4) }, { f: design - 1, ...z(4) }, { f: design + 1, ...z(2.6) }, { f: n10 - 1, ...z(2.6) }, { f: n10 + 1, ...z(1.6) }, { f: books - 1, ...z(1.6) }, { f: books + 1, ...z(1) }]}>
          <ShelfWall n={4} at={0} seed={11} tileHole={tile} holeContent={miniPlan} />
          {f >= only && (
            // tracing paper laid over the wall: everything goes flat and lifeless under it
            <div style={{ position: "absolute", inset: 0, opacity: 0.82 }}>
              <PaperPiece color={brand.zand} seed={1101} lift={0.1} at={only} from={{ x: 0, y: -60, r: 1 }} style={{ left: -20, top: -20, width: W + 40, height: H + 40 }} />
            </div>
          )}
        </Camera>
      </div>
      <PaperPiece color={brand.geel} seed={1102} lift={0.7} at={one} from={{ x: 220, y: 300, r: 8 }} style={{ left: 495, top: 760, width: 90, height: 400 }} />
    </AbsoluteFill>
  );
};

/* ---------------- 12. The landing ---------------- */

const Landing: React.FC<{ b: Beat }> = ({ b }) => {
  const choosing = wf(b, "choosing");
  const f = useCurrentFrame();
  const vig = interpolate(stepped(f, 3), [0, b.dur], [0, 0.22], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <PaperTable color={brand.creme} folds={false} />
      <Ghost src={NEWS.tammany} opacity={0.03} />
      <Camera keys={[{ f: 0, scale: 1.22, y: 170 }]}>
        <Shopfront at={0} from={{ x: 0, y: 0, r: 0 }} />
        <ShopBook at={0} />
        <InkPath d={loopPath(600, 1112, 70, 82, 3)} color={BALLPOINT} width={5} tool="pen" at={choosing} dur={22} seed={1} />
      </Camera>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 40%, rgba(60,50,40,1) 100%)", opacity: vig, mixBlendMode: "multiply" }} />
    </AbsoluteFill>
  );
};

/* ---------------- assembly ---------------- */

const SCENES: Record<string, React.FC<{ b: Beat }>> = {
  "cold-open": ColdOpen, flex: Flex, problem: Problem, "usual-fix": UsualFix, jam: Jam, asterisk: Asterisk,
  morioka: Morioka, room: Room, virgil: Virgil, point: Point, turn: Turn, landing: Landing,
};

/** What the transcriber misheard, and number glue ("21 ,000", "3 %"). */
const fixWords = (t: string) =>
  t.replace(/ ,(\d)/g, ",$1").replace(/ %/g, "%").replace(/\s+-/g, "-").replace(/[.,;:]$/, "")
    .replace(/Yashiyuki/g, "Yoshiyuki").replace(/Jinza/g, "Ginza").replace(/LeBlot/g, "Abloh");

/** Subtitles: clause-sized chunks from the word timings, burned in after the camera. */
const chunks = (() => {
  const out: { text: string; at: number }[] = [];
  const glue = (w?: string) => !!w && /^[,%\-]/.test(w);
  BEATS.forEach((b) => {
    let cur: string[] = [], start = 0;
    b.words.forEach((w, i) => {
      if (!cur.length) start = b.from + w.f;
      cur.push(w.w);
      const next = b.words[i + 1]?.w;
      // words left before the next punctuation: don't leave a one or two word tail on its own
      let left = 0;
      for (let k = i + 1; k < b.words.length; k++) { left++; if (/[.,?!:;]$/.test(b.words[k].w)) break; }
      const punct = /[.,?!:;]$/.test(w.w) && !glue(next);
      const long = cur.length >= 6 && left > 2 && !glue(next);
      if (punct || long || i === b.words.length - 1) { out.push({ text: fixWords(cur.join(" ")), at: start }); cur = []; }
    });
  });
  return out;
})();

const OneBook: React.FC = () => (
  <AbsoluteFill style={{ background: brand.creme }}>
    <PaperDefs />
    <SystemsDefs />
    <MarksDefs />
    <Audio src={staticFile("one-book/vo/vo.wav")} />
    <RGBSplit variant="lens" px={1.1} kickAt={BEATS.map((b) => b.from)} kickPx={2.5}>
      <OverheadCamera>
        {BEATS.map((b) => {
          const S = SCENES[b.id];
          return <Sequence key={b.id} from={b.from} durationInFrames={b.dur} name={b.id}><S b={b} /></Sequence>;
        })}
      </OverheadCamera>
    </RGBSplit>
    {chunks.map((c, i) => <Subtitle key={i} text={c.text} at={c.at} until={chunks[i + 1]?.at ?? TOTAL} top={1500} />)}
    <Grain opacity={0.045} />
  </AbsoluteFill>
);

export const OneBookComp: React.FC = () => (
  <Composition id="OneBook" component={OneBook} durationInFrames={TOTAL} fps={FPS} width={W} height={H} />
);
export { beat };
