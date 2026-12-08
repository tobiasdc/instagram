// Proof for refs 13, 14, 15: systems and tactility.
//  1. Board: a wiring diagram of prints on a screenprinted ground, camera pulls out as it gets wired (ref 13)
//  2. Head: schematic print, paper dots, pins and thread, line-screen portrait (ref 14)
//  3. Stack: newspaper clippings piled on a yellow ground, worn type, marker, show-through (ref 15)
// Test images come from the moodboard (public/assets/test): never publish.
import React from "react";
import { AbsoluteFill, Composition, Img, Sequence, staticFile } from "remotion";
import { FPS, W, H, brand, fonts } from "./style/theme";
import { PaperDefs, PaperPiece, PaperTable, OverheadCamera, usePlace } from "./style/paper";
import {
  SystemsDefs, RisoGround, Speckle, Distress, Pin, Thread,
  PolarPrint, FanPrint, WavePrint, LeafPrint, BarPrint, SchematicPrint, Newsprint, Marker, Wash,
} from "./style/systems";
import { Subtitle } from "./style/ransom";
import { RGBSplit, Grain, Camera } from "./style/surface";
import { MarksDefs, InkPath, polyline, Tape, Ghost, NEWS } from "./style/marks";

const S1 = 120, S2 = 72, S3 = 72;
const INK = "#1D1B1A";
const hemelDeep = "#5E99B0"; // Hemel printed twice: the blank cards on ref 13
const img = (f: string) => staticFile(`assets/test/${f}`);

/* ---------------- 1. Board ---------------- */

type P = [number, number][];
const routes: { pts: P; at: number }[] = [
  { pts: [[540, 640], [540, 510], [830, 510]], at: 8 },                  // to polar
  { pts: [[790, 900], [1040, 900], [1040, 720]], at: 12 },               // polar, second feed
  { pts: [[290, 980], [-10, 980], [-10, 860]], at: 14 },                 // to line-screen print
  { pts: [[540, 1280], [540, 1480], [290, 1480]], at: 18 },              // to fan
  { pts: [[790, 1180], [980, 1180], [980, 1330]], at: 22 },              // to newsprint
  { pts: [[1040, 300], [1040, -30]], at: 26 },                           // polar to bars
  { pts: [[-10, 300], [-10, 40], [200, 40]], at: 30 },                   // line-screen to parliament
  { pts: [[540, 1480], [540, 1700]], at: 32 },                           // to wave swatch
  { pts: [[1000, 1890], [1000, 2050], [1030, 2050]], at: 40 },           // newsprint to leaf
  { pts: [[30, 1680], [30, 2200], [560, 2200]], at: 44 },                // fan to blank card
  { pts: [[1250, 470], [1420, 470]], at: 38 },                           // runs off the board
  { pts: [[820, -180], [600, -180], [600, -520]], at: 48 },
  { pts: [[-300, 1530], [-230, 1530]], at: 50 },
  { pts: [[1310, 2190], [1420, 2190]], at: 56 },
];
// wires are drawn with a paint marker: duration follows the length of the route
const routeLen = (pts: P) => pts.slice(1).reduce((a, [x, y], i) => a + Math.hypot(x - pts[i][0], y - pts[i][1]), 0);
const drawDur = (pts: P) => Math.max(6, Math.round(routeLen(pts) / 55));
const arrive = (i: number) => routes[i].at + drawDur(routes[i].pts);

const Parliament: React.FC<{ at: number }> = ({ at }) => {
  const p = usePlace(at, 77, { y: 30, x: 0, r: 0 });
  if (!p.visible) return null;
  return <Img src={img("parliament-halftone.png")} style={{ position: "absolute", left: -260, top: -170, width: 760, transform: `translate(${p.x}px, ${p.y}px)`, filter: "drop-shadow(0 2px 2px rgba(13,12,11,.3))" }} />;
};

const Board: React.FC = () => (
  <AbsoluteFill style={{ background: brand.hemel }}>
    <Camera keys={[
      { f: 0, scale: 1.55, x: 0, y: -20 },
      { f: 10, scale: 1.5, x: 0, y: -20 },
      { f: 52, scale: 0.95, x: 110, y: -120 },
      { f: 92, scale: 0.675, x: 0, y: 0 },
      { f: S1, scale: 0.7, x: 0, y: 0 },
    ]}>
      <div style={{ position: "absolute", left: -270, top: -480, width: 1620, height: 2880 }}>
        <RisoGround color={brand.hemel} style={{ left: 0, top: 0, width: 1620, height: 2880 }} />
        <div style={{ position: "absolute", left: 270, top: 480 }}>
          <Ghost src={NEWS.tammany} x={-200} y={-300} width={2000} rotate={-2} opacity={0.035} />
          <Ghost src={NEWS.glasgow} x={300} y={1300} width={1500} rotate={3} opacity={0.03} />
          {routes.map((r, i) => <InkPath key={i} d={polyline(r.pts)} color={brand.geel} width={9} tool="paint" at={r.at} dur={drawDur(r.pts)} seed={i} />)}

          {/* blank cards: rhythm and rest, a darker pass of the same ink */}
          <PaperPiece color={hemelDeep} seed={81} lift={0.1} at={20} style={{ left: -120, top: 1020, width: 300, height: 150 }} />
          <PaperPiece color={hemelDeep} seed={82} lift={0.1} at={arrive(9)} style={{ left: 560, top: 2120, width: 340, height: 160 }} />
          <PaperPiece color={hemelDeep} seed={83} lift={0.1} at={46} style={{ left: 1130, top: 860, width: 220, height: 200 }} />
          <PaperPiece color={hemelDeep} seed={84} lift={0.1} at={54} style={{ left: 60, top: -420, width: 260, height: 140 }} />

          {/* nodes, each landing when its wire arrives */}
          <PaperPiece color={brand.zwart} seed={91} rotate={0.6} lift={0.15} at={arrive(0)} style={{ left: 830, top: 300, width: 420, height: 420 }}>
            <PolarPrint ink={brand.creme} />
          </PaperPiece>
          <PaperPiece color={brand.mauve50} seed={92} rotate={-0.4} lift={0.15} at={arrive(5)} style={{ left: 820, top: -330, width: 470, height: 300 }}>
            <BarPrint ink={brand.zwart} spot={brand.oranje} caption="Short-term debt, per decade" values={[0.35, 0.5, 0.42, 0.62, 0.55, 0.78, 0.7, 0.92, 0.8, 1]} />
          </PaperPiece>
          <PaperPiece color={brand.creme} seed={93} rotate={-0.8} lift={0.15} at={arrive(2)} style={{ left: -220, top: 300, width: 420, height: 560 }}>
            <Img src={img("archive-lines.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "40% 30%" }} />
          </PaperPiece>
          <Parliament at={arrive(6)} />
          <Tape x={-200} y={318} rotate={-30} at={arrive(2) + 4} seed={3} width={130} height={40} />
          <Tape x={1230} y={-318} rotate={28} at={arrive(5) + 4} seed={4} width={130} height={40} />
          <PaperPiece color={brand.zand} seed={94} rotate={0.5} lift={0.15} at={arrive(3)} style={{ left: -230, top: 1380, width: 520, height: 300 }}>
            <FanPrint ink={INK} />
          </PaperPiece>
          <PaperPiece color={brand.tintCreme} edge="torn" seed={95} rotate={1.1} lift={0.2} at={arrive(4)} style={{ left: 760, top: 1330, width: 470, height: 560 }}>
            <Newsprint headline="Who holds the debt" headSize={52} columns={2} body={BODY} />
          </PaperPiece>
          <PaperPiece color={brand.terracotta} seed={96} rotate={-0.6} lift={0.15} at={arrive(7)} style={{ left: 330, top: 1700, width: 330, height: 330 }}>
            <WavePrint ink={brand.creme} />
          </PaperPiece>
          <PaperPiece color={brand.zwart} seed={97} rotate={0.3} lift={0.15} at={arrive(8)} style={{ left: 1030, top: 1980, width: 280, height: 420 }}>
            <LeafPrint ink={brand.creme} />
          </PaperPiece>

          {/* the centre node goes down first; the spot colour is the paper, the photo is ink on it */}
          <PaperPiece color={brand.oranje} seed={90} rotate={-0.5} lift={0.2} at={2} style={{ left: 290, top: 640, width: 500, height: 640 }}>
            <Img src={img("archive-photo-halftone.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          </PaperPiece>
        </div>
      </div>
    </Camera>
  </AbsoluteFill>
);

const BODY =
  "Every loan is somebody else's savings. When a country borrows, the money comes from pension funds, banks and households, some at home and some abroad, and each of them expects to be paid back on time. " +
  "That is why a small change in one place moves everything else: rates, prices, the value of the currency, the mood in parliament. Nobody runs the whole system. Everybody holds a piece of it.";

/* ---------------- 2. Head ---------------- */

const dots = [
  { x: 300, y: 330, r: 150, c: brand.tintHemel, tone: "#9FB8B9" },
  { x: 560, y: 300, r: 112, c: "#E98A7A" },
  { x: 235, y: 470, r: 88, c: brand.oranje },
  { x: 430, y: 470, r: 70, c: "#E98A7A" },
  { x: 610, y: 450, r: 105, c: brand.geel },
  { x: 140, y: 500, r: 60, c: brand.geel },
];
const pins: [number, number][] = [[250, 260], [420, 220], [190, 400], [330, 470], [520, 400], [600, 470], [700, 500], [470, 490], [130, 440]];
const threads: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 7], [4, 5], [5, 6], [4, 7], [0, 8], [1, 4]];

const Head: React.FC = () => {
  const cx = 110, cy = 380; // card origin
  return (
    <AbsoluteFill>
      <PaperTable color={brand.tintHemel} folds={false} />
      <Ghost src={NEWS.glasgow} x={-150} y={-100} width={1400} rotate={1.5} opacity={0.035} />
      <div style={{ position: "absolute", left: cx, top: cy, width: 860, height: 1000 }}>
        {/* top: schematic printed on ochre-ish paper; bottom: line-screen portrait */}
        <PaperPiece color={brand.zand} seed={51} rotate={0} lift={0.2} at={2} style={{ left: 0, top: 0, width: 860, height: 560 }} innerStyle={{ background: "#D9A55A" }}>
          <SchematicPrint ink="#5B3A1E" />
        </PaperPiece>
        <PaperPiece color={brand.creme} seed={52} rotate={0} lift={0.2} at={6} style={{ left: 0, top: 540, width: 860, height: 460 }}>
          <Img src={img("archive-lines.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }} />
        </PaperPiece>
        <PaperPiece color={brand.wit} seed={53} lift={0.25} at={12} style={{ left: 100, top: 215, width: 660, height: 330 }} radius="330px 330px 0 0" />
        {dots.map((d, i) => (
          <PaperPiece key={i} color={d.tone ?? d.c} seed={60 + i} lift={0.25} at={16 + i * 2} style={{ left: d.x - d.r, top: d.y - d.r, width: d.r * 2, height: d.r * 2 }} radius="50%" />
        ))}
        {pins.map((p, i) => <Pin key={i} x={p[0]} y={p[1]} at={30 + i * 2} seed={i + 5} />)}
        {threads.map(([a, b], i) => <Thread key={i} a={pins[a]} b={pins[b]} at={48 + i * 2} seed={i + 1} />)}
        {/* the number is printed on its own small slip of the dark ink, so it holds against the line screen */}
        <PaperPiece color={brand.bos} seed={58} rotate={-2} lift={0.2} at={60} style={{ left: 34, top: 880, width: 150, height: 100 }}>
          <div style={{ fontFamily: fonts.punch, fontStyle: "italic", fontWeight: 900, fontSize: 84, lineHeight: "100px", textAlign: "center", color: brand.oranje }}>36</div>
        </PaperPiece>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- 3. Stack ---------------- */

const CLIP = "Neighbours who share a roof can share what it makes. The co-op meets on Thursdays, splits the bill by the hour and argues about the battery. Nobody owns the sun, so the question is who owns the panel.";

const Stack: React.FC = () => (
  <AbsoluteFill style={{ background: brand.geel }}>
    <PaperTable color={brand.geel} folds={false} />
    <Ghost src={NEWS.tammany} x={-100} y={-200} width={1300} rotate={-4} opacity={0.035} />
    <Speckle opacity={0.75} />
    <PaperPiece color={brand.zand} seed={71} rotate={-4} lift={0.3} at={2} style={{ left: 190, top: 700, width: 300, height: 430 }} />
    <PaperPiece color="#E7E4DE" seed={72} edge="torn" rotate={9} lift={0.3} at={6} style={{ left: 420, top: 520, width: 560, height: 430 }}>
      <Newsprint headline="One million households" headSize={58} body={CLIP} columns={2} />
    </PaperPiece>
    <PaperPiece color={brand.wit} seed={73} edge="torn" rotate={-12} lift={0.3} at={10} style={{ left: 690, top: 930, width: 290, height: 520 }}>
      <Newsprint body={CLIP + " " + CLIP} bodySize={19} columns={1} />
    </PaperPiece>
    <PaperPiece color={brand.wit} seed={74} edge="torn" rotate={-3} lift={0.35} at={14} print="normal" style={{ left: 150, top: 770, width: 660, height: 430 }}>
      <Newsprint body={CLIP + " " + CLIP + " " + CLIP} bodySize={20} columns={3} pad={18} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,.82)" }} />
      <Wash color={brand.hemel} seed={3} style={{ left: -6, top: -4, width: 90, height: 230 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: -40, textAlign: "center", fontFamily: '"DM Serif Display"', fontSize: 470, lineHeight: 1, letterSpacing: "-0.04em", color: INK }}>We</div>
      <Distress />
    </PaperPiece>
    <PaperPiece color={brand.oranje} seed={75} rotate={-1.5} lift={0.3} at={20} style={{ left: 190, top: 1170, width: 660, height: 120 }}>
      <div style={{ position: "absolute", left: 24, right: 24, top: 18, height: 4, background: INK }} />
      <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 66, lineHeight: "130px", paddingLeft: 26, color: INK }}>Community energy</div>
    </PaperPiece>
    <PaperPiece color={brand.wit} seed={76} edge="torn" rotate={8} lift={0.25} at={26} style={{ left: 200, top: 1340, width: 240, height: 100 }}>
      <Newsprint body={CLIP} bodySize={14} columns={1} showThrough={false} pad={8} />
      <Marker color={brand.hemel} seed={2} style={{ left: 0, right: 0, top: 18, height: 16 }} />
      <Marker color="#E98A7A" seed={4} style={{ left: 0, right: 0, top: 52, height: 16 }} />
    </PaperPiece>
    <PaperPiece color={brand.wit} seed={77} edge="torn" rotate={4} lift={0.25} at={30} style={{ left: 520, top: 1370, width: 270, height: 54 }}>
      <Marker color="#E98A7A" seed={5} style={{ left: 4, right: 10, top: 8, height: 30 }} />
    </PaperPiece>
  </AbsoluteFill>
);

/* ---------------- Assembly ---------------- */

const Proof: React.FC = () => (
  <AbsoluteFill style={{ background: brand.mauve50 }}>
    <PaperDefs />
    <SystemsDefs />
    <MarksDefs />
    <RGBSplit variant="lens" px={1.1} kickAt={[S1, S1 + S2]} kickPx={2.5}>
      <OverheadCamera>
        <Sequence durationInFrames={S1}><Board /></Sequence>
        <Sequence from={S1} durationInFrames={S2}><Head /></Sequence>
        <Sequence from={S1 + S2} durationInFrames={S3}><Stack /></Sequence>
      </OverheadCamera>
    </RGBSplit>
    <Subtitle text="nobody runs the whole system" at={24} until={S1} top={1560} />
    <Subtitle text="every part is wired to another" at={S1 + 20} until={S1 + S2} top={1560} />
    <Subtitle text="and the smallest unit is us" at={S1 + S2 + 30} top={1560} />
    <Grain opacity={0.045} />
  </AbsoluteFill>
);

export const SystemsProofComp: React.FC = () => (
  <Composition id="SystemsProof" component={Proof} durationInFrames={S1 + S2 + S3} fps={FPS} width={W} height={H} />
);
