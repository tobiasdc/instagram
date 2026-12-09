// Loose clips for Tobias's Premiere cut, part 2: Virgil in one big frame, start plates to lay himself over, photo-only clips.
// Same kit, same rules as Scenes.tsx: centered, no subtitles, no music, 1080x1920 at his 23.976 fps.
import React from "react";
import { AbsoluteFill, Composition, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { W, H, fonts } from "../../../style/theme";
import { PAL, KRAFTIG, Ground, Push, Show, Cut, Duo, Dot, Tag, Book, useKeys } from "../collage/kit";
import { CUT_FPS } from "./timing-cut";
import { Stage } from "./Scenes";
import { CX, CY, Dashed, Ghost, Starburst, Barcode, Tape, prog } from "./kit2";

const NO = { x: 0, y: 0, r: 0 };
const sec = (s: number) => Math.round(s * CUT_FPS);

/* ---------------- VIRGIL: his own words, one big frame in the middle, his audio only ---------------- */

export const VIRGIL_FILE = "one-book/pieces/virgil-45.mp4";    // 840x1050 crop of the 640x360 source, upscaled (scripts/pieces-media.sh)
export const VIRGIL_DUR = sec(10.05);
const VText: React.FC<{ cx: number; cy: number; size: number; color: string; rot: number; children: React.ReactNode }> = ({ cx, cy, size, color, rot, children }) => (
  <div style={{ position: "absolute", left: cx - 600, top: cy - size / 2, width: 1200, textAlign: "center", fontFamily: fonts.sans, fontWeight: KRAFTIG, fontSize: size, lineHeight: 1, letterSpacing: "-0.03em", color, whiteSpace: "nowrap", transform: `rotate(${rot}deg)` }}>{children}</div>
);
const VirgilPiece: React.FC = () => {
  const P = PAL.C;
  const tGal = sec(3.58), tArt = sec(5.46), tGar = sec(7.7), tTrash = sec(9.24);
  const sc = useKeys([[0, 1], [tGal - 2, 1], [tGal + 2, 1.06], [tArt - 4, 1.06], [tArt, 1.16], [tGar - 4, 1.16], [tGar, 1.0], [tTrash - 4, 1.0], [tTrash, 1.18]]);
  const X = 120, Y = 435, FW = 840, FH = 1050;
  return (
    <Push dur={VIRGIL_DUR} amt={0.02}>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      <Cut x={X - 16} y={Y - 16} w={FW + 32} h={FH + 32} color={P.cream} at={0} seed={3} from={NO} rough={false} round="34px" />
      <div style={{ position: "absolute", left: X, top: Y, width: FW, height: FH, borderRadius: 22, overflow: "hidden", background: "#000" }}>
        <div style={{ position: "absolute", inset: 0, transform: `scale(${sc})`, transformOrigin: "50% 38%" }}>
          <OffthreadVideo src={staticFile(VIRGIL_FILE)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.05) saturate(1.05)" }} />
        </div>
      </div>
      <Show to={sec(2.4)}><Tag x={X + 24} y={Y + FH - 130} bg={P.ink} ink={P.cream} size={54} at={sec(0.4)} seed={4}>Virgil Abloh</Tag></Show>
      <Show from={tGal} to={tGar}><Tag x={X + 24} y={Y + 24} bg={P.cream} ink={P.ink} size={46} at={tGal} seed={5}>White gallery</Tag></Show>
      <Show from={tArt}>
        <Cut x={22} y={560} w={160} h={400} color={P.cream} at={tArt} seed={6} rotate={-1.5} from={{ x: -160, y: 0, r: 0 }} />
        <VText cx={102} cy={760} size={150} color={P.ink} rot={-90}>ART</VText>
      </Show>
      <Show from={tGar}><Tag x={X + 24} y={Y + 24} bg={P.ink} ink={P.cream} size={46} at={tGar} seed={7}>Garage</Tag></Show>
      <Show from={tTrash}>
        <Cut x={900} y={820} w={160} h={560} color={P.ink} at={tTrash} seed={8} rotate={1.5} from={{ x: 160, y: 0, r: 0 }} />
        <VText cx={980} cy={1100} size={112} color={P.cream} rot={90}>TRASH</VText>
      </Show>
    </Push>
  );
};

/* ---------------- START PLATES: the store in a frame, more frames and marks around it, room left for him ---------------- */

type Plate = { ground: string; grid: string; frame: string; paper: string; ink: string; mark: string; hi: string };
const PLATES: Record<string, Plate> = {
  blue: { ground: PAL.D.ground, grid: "#2A6DB2", frame: PAL.D.yellow, paper: PAL.D.cream, ink: PAL.D.deep, mark: PAL.D.cream, hi: PAL.D.orange },
  olive: { ground: PAL.A.ground, grid: "#4C6130", frame: PAL.A.pink, paper: PAL.A.cream, ink: PAL.A.dark, mark: PAL.A.cream, hi: PAL.A.red },
  green: { ground: PAL.B.ground, grid: "#195236", frame: PAL.B.mustard, paper: PAL.B.cream, ink: PAL.B.ink, mark: PAL.B.cream, hi: PAL.B.orange },
};
/** A framed photo that swaps to the next print every `per` frames (a new slip of paper each time, like the rest of the collage). */
const Swap: React.FC<{ srcs: string[]; x: number; y: number; w: number; h: number; start: number; per: number; paper: string; ink: string; rotate?: number; seed: number }> = ({ srcs, x, y, w, h, start, per, paper, ink, rotate = 0, seed }) => (
  <>
    {srcs.map((s, i) => (
      <Show key={i} from={start + i * per} to={i === srcs.length - 1 ? 1e9 : start + (i + 1) * per}>
        <Duo src={s} x={x} y={y} w={w} h={h} paper={paper} ink={ink} rotate={rotate} at={start + i * per} seed={seed + i * 3} />
      </Show>
    ))}
  </>
);
const bar = (x: number, y: number, w: number, h: number, c: string, at: number, seed: number) => <Cut key={seed} x={x} y={y} w={w} h={h} color={c} at={at} seed={seed} rough={false} from={NO} />;
const StartPlate: React.FC<{ p: Plate; dur: number }> = ({ p, dur }) => {
  const MX = 150, MY = 380, MW = 780, MH = 1100;
  const corner = (cx: number, cy: number, sx: number, sy: number, at: number, seed: number) => (
    <>
      {bar(sx > 0 ? cx : cx - 80, cy, 80, 8, p.mark, at, seed)}
      {bar(cx, sy > 0 ? cy : cy - 80, 8, 80, p.mark, at, seed + 1)}
    </>
  );
  const reg = (x: number, y: number, at: number, seed: number) => (
    <>
      <Dashed x={x - 30} y={y - 30} w={60} h={60} color={p.mark} ellipse sw={5} dash="9 8" at={at} seed={seed} />
      {bar(x - 4, y - 44, 8, 88, p.mark, at, seed + 1)}{bar(x - 44, y - 4, 88, 8, p.mark, at, seed + 2)}
    </>
  );
  const plus = [[240, 240], [540, 200], [840, 250], [90, 700], [1000, 640], [80, 1300], [1010, 1250], [260, 1700], [560, 1780], [850, 1700], [330, 1560], [760, 300]];
  return (
    <Push dur={dur} amt={0.03}>
      <Ground color={p.ground} grid={{ color: p.grid, cell: 90 }} />
      {/* the shop, in its frame */}
      <Cut x={MX} y={MY} w={MW} h={MH} color={p.frame} at={0} seed={700} from={{ x: 0, y: -80, r: 0 }} />
      <Duo src="store/storefront-halftone.png" x={MX + 20} y={MY + 20} w={MW - 40} h={MH - 40} paper={p.paper} ink={p.ink} view={{ x: 120, y: 0, w: 724 * (MW - 40) / (MH - 40) }} at={4} seed={701} from={NO} />
      {/* the marks */}
      {corner(MX - 50, MY - 50, 1, 1, 12, 710)}{corner(MX + MW + 50, MY - 50, -1, 1, 14, 712)}{corner(MX - 50, MY + MH + 50, 1, -1, 16, 714)}{corner(MX + MW + 50, MY + MH + 50, -1, -1, 18, 716)}
      <Dashed x={MX - 80} y={MY - 80} w={MW + 160} h={MH + 160} color={p.mark} at={20} seed={720} rx={10} alpha={0.55} />
      {reg(66, 76, 22, 721)}{reg(1014, 76, 24, 725)}{reg(66, 1846, 26, 729)}{reg(1014, 1846, 28, 733)}
      {/* more frames, some overlapping the main one */}
      <Swap srcs={["store/room-halftone.png", "store/lamp-halftone.png", "store/desk-halftone.png"]} x={34} y={120} w={240} h={310} start={30} per={60} paper={p.paper} ink={p.ink} rotate={-5} seed={740} />
      <Dashed x={700} y={116} w={300} h={210} color={p.mark} at={34} seed={750} rotate={3} />
      <Swap srcs={["store/roundwindow-halftone.png", "store/door-night-halftone.png", "store/facade-small-halftone.png"]} x={790} y={1580} w={250} h={210} start={38} per={60} paper={p.paper} ink={p.ink} rotate={4} seed={760} />
      <Dashed x={40} y={1560} w={230} h={290} color={p.mark} at={42} seed={770} rotate={-3} />
      <Swap srcs={["store/desk-halftone.png", "store/roundwindow-halftone.png", "store/lamp-halftone.png"]} x={868} y={480} w={190} h={250} start={46} per={60} paper={p.paper} ink={p.ink} rotate={6} seed={780} />
      <Swap srcs={["store/facade-small-halftone.png", "store/room-visitor-halftone.png", "store/building-halftone.png"]} x={6} y={880} w={190} h={240} start={50} per={60} paper={p.paper} ink={p.ink} rotate={-5} seed={790} />
      {/* measuring, tape, barcode, plus signs */}
      {bar(MX, MY - 112, MW, 6, p.hi, 54, 800)}{bar(MX - 3, MY - 128, 6, 38, p.hi, 56, 801)}{bar(MX + MW - 3, MY - 128, 6, 38, p.hi, 56, 802)}
      {bar(MX, MY + MH + 106, MW, 6, p.hi, 58, 803)}{bar(MX - 3, MY + MH + 90, 6, 38, p.hi, 60, 804)}{bar(MX + MW - 3, MY + MH + 90, 6, 38, p.hi, 60, 805)}
      <Tape x={MX + 40} y={MY + 6} at={62} seed={806} /><Tape x={MX + MW - 40} y={MY + 6} at={64} seed={807} rotate={8} />
      <Barcode x={330} y={1700} w={300} h={64} color={p.mark} seed={11} at={66} />
      {plus.map(([x, y], i) => <React.Fragment key={i}>{bar(x - 16, y - 2, 32, 4, p.mark, 68 + i, 810 + i * 2)}{bar(x - 2, y - 16, 4, 32, p.mark, 68 + i, 811 + i * 2)}</React.Fragment>)}
      <Dot x={MX + MW - 50} y={MY - 112} r={14} color={p.hi} at={70} seed={840} />
    </Push>
  );
};

/* ---------------- PHOTO CLIPS: only the photographs of the shop, set the way the reel sets things ---------------- */

const PHOTO_DUR = sec(7.0);

/** Storefront, with three details lifted out of it and pointed at. */
const PhotoStorefront: React.FC = () => {
  const P = PAL.D;
  const crops: [number, number, number][] = [[40, 110, 250], [330, 210, 250], [620, 70, 250]];   // (x, y, w) in image pixels
  const mx = (i: number) => 110 + (crops[i][0] / 900) * 860;
  return (
    <Push dur={PHOTO_DUR} amt={0.04}>
      <Ground color={P.ground} />
      <Duo src="store/storefront-halftone.png" x={110} y={380} w={860} h={692} paper={P.cream} ink={P.deep} view={{ x: 0, y: 0, w: 900 }} rotate={-0.6} at={0} seed={900} />
      {crops.map(([x, y, w], i) => {
        const dx = 110 + (x / 900) * 860, dy = 380 + (y / 900) * 860, dw = (w / 900) * 860;
        const fx = 110 + i * 322;
        return (
          <React.Fragment key={i}>
            <Dashed x={dx} y={dy} w={dw} h={dw} color={P.yellow} at={30 + i * 22} seed={910 + i} rx={6} />
            <Cut x={mx(i) + dw / 2 - 3} y={dy + dw} w={6} h={1180 - dy - dw} color={P.yellow} at={36 + i * 22} seed={920 + i} rough={false} from={{ x: 0, y: -40, r: 0 }} />
            <Duo src="store/storefront-halftone.png" x={fx} y={1180} w={276} h={276} paper={P.cream} ink={P.deep} view={{ x, y, w }} rotate={(i - 1) * 1.6} at={40 + i * 22} seed={930 + i} />
          </React.Fragment>
        );
      })}
    </Push>
  );
};

/** Three details (lamp, round window, desk) set as a cluster. */
const PhotoDetails: React.FC = () => {
  const P = PAL.A;
  return (
    <Push dur={PHOTO_DUR} amt={0.05}>
      <Ground color={P.ground} />
      <Duo src="store/lamp-halftone.png" x={70} y={380} w={470} h={620} paper={P.cream} ink={P.dark} rotate={-2} at={0} seed={940} />
      <Duo src="store/roundwindow-halftone.png" x={560} y={520} w={460} h={510} paper={P.pink} ink={P.dark} rotate={2} at={34} seed={941} />
      <Duo src="store/desk-halftone.png" x={330} y={1060} w={400} h={560} paper={P.cream} ink={P.dark} rotate={-1} at={68} seed={942} />
      <Cut x={300} y={1000} w={160} h={44} color={P.red} at={100} seed={943} rotate={-8} />
      <Dot x={940} y={1130} r={44} color={P.red} at={104} seed={944} />
      <Dashed x={60} y={370} w={490} h={640} color={P.cream} at={118} seed={945} rotate={-2} />
    </Push>
  );
};

/** The building rises out of the ground floor by floor, with the floors ticked off beside it. */
const PhotoBuilding: React.FC = () => {
  const P = PAL.B;
  const f = useCurrentFrame();
  const BW = 700, BH = Math.round(700 * 1309 / 900), X = 190, Y = 470;   // 700 x 1018
  const h = Math.round(BH * prog(f, 6, 84));
  return (
    <Push dur={PHOTO_DUR} amt={0.03}>
      <Ground color={P.ground} />
      <div style={{ position: "absolute", left: X, top: Y + BH - h, width: BW, height: h, overflow: "hidden" }}>
        <Duo src="store/building-halftone.png" x={0} y={-(BH - h)} w={BW} h={BH} paper={P.cream} ink={P.ink} at={0} seed={950} from={NO} />
      </div>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
        <React.Fragment key={k}>
          <Cut x={X + BW + 24} y={Y + BH - (k + 1) * (BH / 8)} w={k % 2 ? 70 : 110} h={8} color={P.mustard} at={10 + k * 9} seed={960 + k} rough={false} from={{ x: -30, y: 0, r: 0 }} />
        </React.Fragment>
      ))}
      <Cut x={X + BW + 24} y={Y + 8} w={8} h={BH - 8} color={P.mustard} at={8} seed={970} rough={false} from={{ x: 0, y: 60, r: 0 }} />
      <Dashed x={X - 40} y={Y - 40} w={BW + 80} h={BH + 80} color={P.cream} at={90} seed={971} rx={10} alpha={0.7} />
      <Starburst cx={X + 60} cy={Y + 80} r={130} n={16} color={P.orange} at={96} seed={972} rotate={8}>
        <div style={{ fontFamily: fonts.sans, fontWeight: KRAFTIG, fontSize: 64, letterSpacing: "-0.03em", color: P.ink }}>1929</div>
      </Starburst>
    </Push>
  );
};

/** Two interior photographs and an empty frame: where a portrait of Morioka would go. */
const PhotoInterior: React.FC = () => {
  const P = PAL.C;
  return (
    <Push dur={PHOTO_DUR} amt={0.03}>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      <Duo src="store/room-halftone.png" x={100} y={360} w={480} h={680} paper={P.cream} ink={P.dark} rotate={-1.5} at={0} seed={980} />
      <Duo src="store/room-visitor-halftone.png" x={520} y={560} w={460} h={490} paper={P.tan} ink={P.dark} rotate={1.5} at={34} seed={981} />
      <Dashed x={300} y={1120} w={480} h={560} color={P.cream} at={70} seed={982} rx={10} rotate={-1} />
      <Ghost cx={540} y={1590} s={2.7} color={P.cream} at={78} seed={983} sw={9} />
    </Push>
  );
};

/** Night: the street, the door, the facade, with a few lit windows that blink. */
const PhotoNight: React.FC = () => {
  const P = PAL.D;
  const f = useCurrentFrame();
  const lit = [[200, 1560], [300, 1500], [820, 1600], [900, 1540], [760, 1480]];
  return (
    <Push dur={PHOTO_DUR} amt={0.04}>
      <Ground color={P.deep} />
      <Duo src="ginza-night-halftone.png" x={90} y={400} w={900} h={655} paper={P.sky} ink={P.deep} rotate={-0.8} at={0} seed={990} />
      <Duo src="store/door-night-halftone.png" x={110} y={1090} w={400} h={550} paper={P.cream} ink={P.deep} rotate={-1.5} at={34} seed={991} />
      <Duo src="store/facade-small-halftone.png" x={560} y={1090} w={380} h={550} paper={P.yellow} ink={P.deep} rotate={1.5} at={60} seed={992} />
      {lit.map(([x, y], i) => (Math.floor((f + i * 7) / 12) % 3 !== 0 ? <Dot key={i} x={x} y={y} r={13} color={P.yellow} at={80 + i * 3} seed={993 + i} /> : null))}
    </Push>
  );
};

/** All nine store photographs pinned up one by one, a tenth slot left open. */
const PhotoWall: React.FC = () => {
  const P = PAL.A;
  const srcs = ["store/storefront-halftone.png", "store/room-halftone.png", "store/lamp-halftone.png", "store/building-halftone.png", "store/roundwindow-halftone.png", "store/desk-halftone.png", "store/door-night-halftone.png", "store/room-visitor-halftone.png", "store/facade-small-halftone.png"];
  return (
    <Push dur={PHOTO_DUR} amt={0.05}>
      <Ground color={P.ground} />
      {srcs.map((s, i) => {
        const x = 70 + (i % 3) * 330, y = 330 + Math.floor(i / 3) * 440;
        return (
          <React.Fragment key={i}>
            <Duo src={s} x={x} y={y} w={300} h={400} paper={i % 2 ? P.pink : P.cream} ink={P.dark} rotate={((i * 7) % 5 - 2) * 0.9} at={i * 9} seed={1000 + i} />
            <Tape x={x + 150} y={y + 4} at={i * 9 + 3} seed={1020 + i} rotate={((i * 3) % 5 - 2) * 4} />
          </React.Fragment>
        );
      })}
      <Dashed x={60} y={1660} w={960} h={120} color={P.cream} at={100} seed={1040} rx={10} />
    </Push>
  );
};

/** The street the shop is on: old Ginza, the 1946 map, a pin. */
const PhotoGinza: React.FC = () => {
  const P = PAL.C;
  return (
    <Push dur={PHOTO_DUR} amt={0.04}>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      <Duo src="map-ginza-1946-ink.png" x={110} y={380} w={860} h={800} paper={P.cream} ink={P.dark} view={{ x: 160, y: 290, w: 960 }} rotate={-1} at={0} seed={1050} />
      <Duo src="ginza1900-halftone.png" x={380} y={1000} w={600} h={652} paper={P.tan} ink={P.dark} rotate={2} at={40} seed={1051} />
      <Cut x={400} y={560} w={92} h={92} color={P.dark} shape="ellipse" at={80} seed={1052} from={{ x: 0, y: -200, r: 0 }} />
      <Dot x={446} y={606} r={18} color={P.cream} at={82} seed={1053} />
      <Dashed x={346} y={506} w={200} h={200} color={P.cream} ellipse at={88} seed={1054} />
      <Dashed x={300} y={1180} w={260} h={300} color={P.cream} at={96} seed={1055} rotate={-2} />
    </Push>
  );
};

/* ---------------- registration ---------------- */

type Piece = { id: string; dur: number; C: React.FC };
const PLATE_DUR = sec(8.0);
const PIECES: Piece[] = [
  { id: "OBP-virgil", dur: VIRGIL_DUR, C: VirgilPiece },
  ...(["blue", "olive", "green"] as const).map((k) => ({ id: `OBP-start-${k}`, dur: PLATE_DUR, C: (() => <StartPlate p={PLATES[k]} dur={PLATE_DUR} />) as React.FC })),
  { id: "OBP-photo-storefront", dur: PHOTO_DUR, C: PhotoStorefront },
  { id: "OBP-photo-details", dur: PHOTO_DUR, C: PhotoDetails },
  { id: "OBP-photo-building", dur: PHOTO_DUR, C: PhotoBuilding },
  { id: "OBP-photo-interior", dur: PHOTO_DUR, C: PhotoInterior },
  { id: "OBP-photo-night", dur: PHOTO_DUR, C: PhotoNight },
  { id: "OBP-photo-wall", dur: PHOTO_DUR, C: PhotoWall },
  { id: "OBP-photo-ginza", dur: PHOTO_DUR, C: PhotoGinza },
];
const WRAPPED = PIECES.map((p) => ({ ...p, W: (() => <Stage><p.C /></Stage>) as React.FC }));

export const OneBookExtrasComp: React.FC = () => (
  <>
    {WRAPPED.map((p) => <Composition key={p.id} id={p.id} component={p.W} durationInFrames={p.dur} fps={CUT_FPS} width={W} height={H} />)}
  </>
);

void AbsoluteFill; void Book; void CX; void CY;
