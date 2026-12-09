// Reel cover in the red start-plate world (D-271): the framed shop photo with its film look, Tobias cut out on top (cream die-cut
// edge), and the hook set the way the subtitles are set: one cut slip of paper per word, crooked, cream with the odd black one.
// Two layouts (A stacked, B poster) x two hooks (with and without "in Tokyo"). Stills only: render frame 150.
import React from "react";
import { Composition, staticFile } from "remotion";
import { W, H, fonts } from "../../../style/theme";
import { EDGE_VARIANTS, usePlace } from "../../../style/paper";
import { rand } from "../../../style/time";
import { KRAFTIG, Book, Tag } from "../collage/kit";
import { CUT_FPS } from "./timing-cut";
import { Stage } from "./Scenes";
import { Dashed, Tape, Barcode } from "./kit2";
import { Print, RedGround, bar, hOf, P } from "./RedPhotos";

type Kind = "paper" | "ink" | "tan";
type Row = [string, Kind?][];

/** One word, cut out as its own slip of paper (same build as the subtitle slips, any size). */
const Slip: React.FC<{ w: string; at: number; seed: number; kind: Kind; size: number }> = ({ w, at, seed, kind, size }) => {
  const p = usePlace(at, seed, { x: 0, y: size * 0.25, r: 0 });
  const lean = (rand(seed + 1) > 0.5 ? 1 : -1) * (1 + rand(seed + 2) * 2.6);
  const dy = Math.round((rand(seed + 3) - 0.5) * size * 0.19);
  const dx = Math.round((rand(seed + 4) - 0.5) * size * 0.1);
  const paper = kind === "ink" ? P.ink : kind === "tan" ? P.tan : P.cream;
  const ink = kind === "ink" ? P.cream : P.ink;
  return (
    <div style={{ position: "relative", visibility: p.visible ? "visible" : "hidden", transform: `translate(${p.x + dx}px, ${p.y + dy}px) rotate(${lean + p.r}deg)` }}>
      <div style={{ position: "absolute", inset: 0, background: paper, filter: `url(#cut-${seed % EDGE_VARIANTS})` }}>
        <div style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", opacity: 0.7, backgroundImage: `url(${staticFile("one-book/collage/ground.png")})`, backgroundSize: "1080px 1920px", backgroundPosition: `${-Math.round(rand(seed + 5) * 600)}px ${-Math.round(rand(seed + 6) * 1200)}px` }} />
      </div>
      <div style={{ position: "relative", padding: `0 ${size * 0.27}px ${size * 0.1}px`, fontFamily: fonts.sans, fontWeight: KRAFTIG, fontSize: size, lineHeight: 1.16, letterSpacing: "-0.015em", color: ink, whiteSpace: "nowrap" }}>{w}</div>
    </div>
  );
};

/** The hook: rows of slips, centred, set down one word after the other. */
const Title: React.FC<{ rows: Row[]; top: number; size: number; left?: number; width?: number; seed?: number }> = ({ rows, top, size, left = 40, width = 1000, seed = 900 }) => {
  let n = 0;
  return (
    <div style={{ position: "absolute", left, top, width, display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.1 }}>
      {rows.map((row, r) => (
        <div key={r} style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: size * 0.1 }}>
          {row.map(([w, k], i) => <Slip key={i} w={w} kind={k ?? "paper"} size={size} at={10 + 4 * n++} seed={seed + r * 11 + i * 5 + 3} />)}
        </div>
      ))}
    </div>
  );
};

const HOOKS: Record<string, { rows: Row[] }> = {
  tokyo: { rows: [[["Why"], ["does"], ["this"]], [["bookstore"], ["in"]], [["Tokyo", "tan"], ["only"], ["sell"]], [["one", "ink"], ["book?", "ink"]]] },
  short: { rows: [[["Why"], ["does"], ["this"]], [["bookstore"], ["only"]], [["sell"], ["one", "ink"], ["book?", "ink"]]] },
};

const Marks: React.FC<{ x: number; y: number; w: number; h: number; gap?: number; seed: number }> = ({ x, y, w, h, gap = 44, seed }) => {
  const c = (cx: number, cy: number, sx: number, sy: number, k: number) => (
    <>{bar(sx > 0 ? cx : cx - 70, cy, 70, 7, P.cream, 12 + k, seed + k * 2)}{bar(cx, sy > 0 ? cy : cy - 70, 7, 70, P.cream, 12 + k, seed + k * 2 + 1)}</>
  );
  return <>{c(x - gap, y - gap, 1, 1, 0)}{c(x + w + gap, y - gap, -1, 1, 1)}{c(x - gap, y + h + gap, 1, -1, 2)}{c(x + w + gap, y + h + gap, -1, -1, 3)}</>;
};
const Reg: React.FC<{ x: number; y: number; seed: number }> = ({ x, y, seed }) => (
  <>
    <Dashed x={x - 30} y={y - 30} w={60} h={60} color={P.cream} ellipse sw={5} dash="9 8" at={20} seed={seed} />
    {bar(x - 4, y - 44, 8, 88, P.cream, 20, seed + 1)}{bar(x - 44, y - 4, 88, 8, P.cream, 20, seed + 2)}
  </>
);
const Plus: React.FC<{ pts: [number, number][]; seed: number }> = ({ pts, seed }) => (
  <>{pts.map(([x, y], i) => <React.Fragment key={i}>{bar(x - 16, y - 2, 32, 4, P.cream, 40 + i, seed + i * 2)}{bar(x - 2, y - 16, 4, 32, P.cream, 40 + i, seed + i * 2 + 1)}</React.Fragment>)}</>
);

/** A: title on top, the photo behind his head, him from the chest up bleeding off the bottom. */
const CoverA: React.FC<{ hook: string }> = ({ hook }) => {
  const tokyo = hook === "tokyo";
  const px = 90, py = tokyo ? 800 : 770, pw = 900, ph = hOf("storefront", pw);
  return (
    <>
      <RedGround />
      <Print k="storefront" x={px} y={py} w={pw} mount={26} rotate={-1} at={0} seed={2100} paper={P.tan} leak="l" />
      <Marks x={px - 26} y={py - 26} w={pw + 52} h={ph + 52} seed={2110} />
      <Dashed x={px - 78} y={py - 78} w={pw + 156} h={ph + 156} color={P.cream} at={24} seed={2120} rx={10} alpha={0.5} />
      <Tape x={px + 150} y={py - 14} at={30} seed={2121} rotate={-7} /><Tape x={px + pw - 150} y={py - 12} at={32} seed={2122} rotate={8} />
      <Reg x={66} y={90} seed={2130} /><Reg x={1014} y={90} seed={2134} />
      <Plus pts={[[70, 760], [1010, 1000], [60, 1560], [1020, 1620], [540, 160]]} seed={2140} />
      <Book x={880} y={tokyo ? 700 : 690} w={128} h={178} rotate={9} at={36} seed={2150} />
      <img src={staticFile("one-book/covers/hook-cut-A.png")} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />
      <Barcode x={680} y={1790} w={300} h={64} color={P.cream} seed={11} at={44} />
      <Title rows={HOOKS[hook].rows} top={tokyo ? 262 : 270} size={tokyo ? 98 : 110} />
    </>
  );
};

/** B: him big, the photo peeking out behind his shoulder, the hook across his chest. */
const CoverB: React.FC<{ hook: string }> = ({ hook }) => {
  const tokyo = hook === "tokyo";
  const px = 640, py = 800, pw = 400, ph = hOf("storefront", pw);
  return (
    <>
      <RedGround />
      <Print k="storefront" x={px} y={py} w={pw} mount={20} rotate={3} at={0} seed={2200} paper={P.tan} leak="r" />
      <Marks x={px - 20} y={py - 20} w={pw + 40} h={ph + 40} seed={2210} gap={30} />
      <Tape x={px + 90} y={py - 10} at={30} seed={2221} rotate={-6} />
      <Reg x={66} y={90} seed={2230} /><Reg x={1014} y={90} seed={2234} />
      <Plus pts={[[80, 330], [1020, 260], [90, 760], [1000, 1250], [540, 150]]} seed={2240} />
      <Book x={930} y={690} w={104} h={144} rotate={10} at={36} seed={2250} />
      <img src={staticFile("one-book/covers/hook-cut-B.png")} style={{ position: "absolute", left: 0, top: 0, width: W, height: H }} />
      <Barcode x={90} y={1790} w={300} h={64} color={P.cream} seed={11} at={44} />
      <Title rows={HOOKS[hook].rows} top={tokyo ? 255 : 262} size={tokyo ? 86 : 104} />
    </>
  );
};

const PIECES = [
  { id: "OBP-cover-A-tokyo", C: () => <CoverA hook="tokyo" /> },
  { id: "OBP-cover-A-short", C: () => <CoverA hook="short" /> },
  { id: "OBP-cover-B-tokyo", C: () => <CoverB hook="tokyo" /> },
  { id: "OBP-cover-B-short", C: () => <CoverB hook="short" /> },
];
const WRAPPED = PIECES.map((p) => ({ id: p.id, W: (() => <Stage><p.C /></Stage>) as React.FC }));

export const OneBookCoverRedComp: React.FC = () => (
  <>
    {WRAPPED.map((p) => <Composition key={p.id} id={p.id} component={p.W} durationInFrames={160} fps={CUT_FPS} width={W} height={H} />)}
  </>
);

void Tag;
