// Photo clips and a start plate in the red style (palette C: red ground, darker red grid, cream mounts), D-268.
// The photographs are the real ones, in colour, at their natural framing (no halftone, no tight crops), printed
// on a cream mount and treated like film: warm grade, halation round the lights, live grain, dust and hairs,
// gate weave, a little flicker, a slow light leak. Everything else is the same kit as Extras.tsx.
import React, { useId } from "react";
import { Composition, staticFile, useCurrentFrame } from "remotion";
import { W, H, fonts } from "../../../style/theme";
import { EDGE_VARIANTS, usePlace } from "../../../style/paper";
import { rand } from "../../../style/time";
import { PAL, KRAFTIG, Ground, Push, Show, Cut, Dot, Tag, useKeys } from "../collage/kit";
import { CUT_FPS } from "./timing-cut";
import { Stage } from "./Scenes";
import { Dashed, Tape, Starburst, Barcode, Ghost, prog } from "./kit2";

export const P = PAL.C;
const NO = { x: 0, y: 0, r: 0 };
const sec = (s: number) => Math.round(s * CUT_FPS);

/* ---------------- the photographs: path under public/one-book, natural size ---------------- */

type Ph = { src: string; iw: number; ih: number; mono?: boolean };
const PH: Record<string, Ph> = {
  storefront: { src: "assets/store/storefront.jpg", iw: 1004, ih: 808 },
  room: { src: "assets/store/room.jpg", iw: 788, ih: 1092 },
  visitor: { src: "pieces/photos/visitor-clean.jpg", iw: 512, ih: 621 },
  building: { src: "pieces/photos/building-clean.jpg", iw: 909, ih: 1351 },
  lamp: { src: "assets/store/lamp.jpg", iw: 428, ih: 564, mono: true },
  window: { src: "assets/store/roundwindow.jpg", iw: 476, ih: 524 },
  desk: { src: "assets/store/desk.jpg", iw: 328, ih: 460 },
  door: { src: "assets/store/door-night.jpg", iw: 332, ih: 456 },
  facade: { src: "assets/store/facade-small.jpg", iw: 316, ih: 480 },
  ginza1900: { src: "pieces/photos/ginza1900.jpg", iw: 916, ih: 1010, mono: true },
  ginzaNight: { src: "pieces/photos/ginza-night.jpg", iw: 1152, ih: 833, mono: true },
  map: { src: "assets/map-ginza-1946.jpg", iw: 1350, ih: 1750 },
};
const ph = (k: string) => PH[k];
export const hOf = (k: string, w: number) => Math.round((w * ph(k).ih) / ph(k).iw);

/* ---------------- film ---------------- */

/** Grain that changes every frame (as real film does), as a gray overlay. */
const Grain: React.FC<{ w: number; h: number; amt: number; id: string }> = ({ w, h, amt, id }) => {
  const f = useCurrentFrame();
  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", opacity: amt }}>
      <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={(f % 24) + 3} stitchTiles="stitch" />
        <feColorMatrix type="matrix" values="0.8 0.8 0.8 0 -0.9  0.8 0.8 0.8 0 -0.9  0.8 0.8 0.8 0 -0.9  0 0 0 0 1" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
};

/** Dust specks and an occasional hair or scratch, a new set every third frame. */
const Dust: React.FC<{ w: number; h: number; seed: number }> = ({ w, h, seed }) => {
  const f = useCurrentFrame();
  const t = Math.floor(f / 3);
  const specks = Array.from({ length: 9 }, (_, i) => {
    const r = (k: number) => rand(seed * 17 + t * 31 + i * 7 + k);
    return { x: r(1) * w, y: r(2) * h, s: 1.2 + r(3) * 3.4, light: r(4) > 0.35, a: 0.35 + r(5) * 0.5, on: r(6) > 0.28 };
  });
  const hair = rand(seed + t * 5) > 0.82;
  const hx = rand(seed * 3 + t) * w, hy = rand(seed * 5 + t) * h * 0.8, hl = 40 + rand(seed + t) * 120;
  const scratch = rand(seed * 9 + t * 3) > 0.9;
  const sx = rand(seed * 2 + t * 7) * w;
  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
      {specks.map((s, i) => s.on && <circle key={i} cx={s.x} cy={s.y} r={s.s} fill={s.light ? "#FFF3DE" : "#140806"} opacity={s.a} />)}
      {hair && <path d={`M${hx} ${hy} q ${hl * 0.4} ${-hl * 0.5} ${hl * 0.7} ${hl * 0.1} t ${hl * 0.5} ${hl * 0.6}`} fill="none" stroke="#FFF3DE" strokeWidth={1.6} opacity={0.55} />}
      {scratch && <line x1={sx} y1={0} x2={sx + (rand(seed + t) - 0.5) * 8} y2={h} stroke="#FFF3DE" strokeWidth={1.1} opacity={0.22} />}
    </svg>
  );
};

/** A photograph with the film treatment. Natural aspect, no crop. `reveal` shows it from the bottom up. */
const Film: React.FC<{ k: string; w: number; seed: number; leak?: "l" | "r" | "t" | "b" | null; reveal?: number; tone?: number }> = ({ k, w, seed, leak = null, reveal = 1, tone = 1 }) => {
  const f = useCurrentFrame();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const p = ph(k), h = hOf(k, w);
  const wx = (rand(seed * 3 + f) - 0.5) * 2.2, wy = (rand(seed * 5 + f) - 0.5) * 2.2;       // gate weave
  const flick = 0.965 + rand(seed * 7 + f) * 0.07;                                         // exposure flicker
  const base = p.mono
    ? `grayscale(1) sepia(${0.5 * tone}) contrast(1.04) brightness(${flick * 1.04})`
    : `contrast(1.05) saturate(${1.06 * tone}) sepia(${0.06 * tone}) brightness(${flick * 1.05})`;
  const url = staticFile(`one-book/${p.src}`);
  const leakA = 0.2 + 0.16 * Math.sin(f / 19 + seed);
  const leakBg: Record<string, string> = {
    l: "linear-gradient(90deg, rgba(255,86,40,0.9) 0%, rgba(255,150,60,0.35) 14%, rgba(255,150,60,0) 34%)",
    r: "linear-gradient(270deg, rgba(255,86,40,0.9) 0%, rgba(255,150,60,0.35) 14%, rgba(255,150,60,0) 34%)",
    t: "linear-gradient(180deg, rgba(255,86,40,0.9) 0%, rgba(255,150,60,0.3) 12%, rgba(255,150,60,0) 30%)",
    b: "linear-gradient(0deg, rgba(255,86,40,0.9) 0%, rgba(255,150,60,0.3) 12%, rgba(255,150,60,0) 30%)",
  };
  return (
    <div style={{ position: "relative", width: w, height: h, overflow: "hidden", clipPath: reveal < 1 ? `inset(${(1 - reveal) * 100}% 0 0 0)` : undefined, background: "#1b0a0a" }}>
      <div style={{ position: "absolute", inset: -4, transform: `translate(${wx}px, ${wy}px)` }}>
        <img src={url} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: base }} />
        {/* halation: the brightest parts bleed a warm red glow */}
        <img src={url} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", mixBlendMode: "screen", opacity: p.mono ? 0.1 : 0.3, filter: "brightness(1.1) contrast(2.5) blur(14px) sepia(1) saturate(3.2) hue-rotate(-28deg)" }} />
      </div>
      {leak && <div style={{ position: "absolute", inset: 0, mixBlendMode: "screen", opacity: leakA, background: leakBg[leak] }} />}
      <div style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", background: "radial-gradient(ellipse at 50% 46%, rgba(255,255,255,0) 60%, rgba(70,10,10,0.34) 100%)" }} />
      <Grain w={w} h={h} amt={0.6} id={`g${uid}`} />
      <Dust w={w} h={h} seed={seed} />
    </div>
  );
};

/** A print: the film photograph on a cream mount, picked up and placed on 2s like the rest of the cut. */
export const Print: React.FC<{ k: string; x: number; y: number; w: number; mount?: number; rotate?: number; at?: number; seed: number; paper?: string; leak?: "l" | "r" | "t" | "b" | null; reveal?: number; from?: { x?: number; y?: number; r?: number }; bottom?: number }> = ({
  k, x, y, w, mount = 22, rotate = 0, at = 0, seed, paper = P.cream, leak = null, reveal = 1, from, bottom,
}) => {
  const h = hOf(k, w);
  const pl = usePlace(at, seed, from ?? { x: (rand(seed) - 0.5) * 70, y: (rand(seed + 1) - 0.5) * 70, r: (rand(seed + 2) - 0.5) * 5 });
  if (!pl.visible) return null;
  const bt = bottom ?? mount;
  return (
    <div style={{ position: "absolute", left: x - mount, top: y - mount, width: w + mount * 2, height: h + mount + bt, transform: `translate(${pl.x}px, ${pl.y}px) rotate(${rotate + pl.r}deg)`, filter: `url(#cut-${seed % EDGE_VARIANTS})` }}>
      <div style={{ position: "absolute", inset: 0, background: paper }}>
        <div style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", opacity: 0.8, backgroundImage: `url(${staticFile("one-book/collage/ground.png")})`, backgroundSize: "1080px 1920px", backgroundPosition: `${-Math.round(rand(seed + 5) * 600)}px ${-Math.round(rand(seed + 6) * 1200)}px` }} />
      </div>
      <div style={{ position: "absolute", left: mount, top: mount }}><Film k={k} w={w} seed={seed} leak={leak} reveal={reveal} /></div>
    </div>
  );
};

export const bar = (x: number, y: number, w: number, h: number, c: string, at: number, seed: number) => <Cut key={seed} x={x} y={y} w={w} h={h} color={c} at={at} seed={seed} rough={false} from={NO} />;
export const RedGround = () => <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />;
const DUR = sec(7.0);

/* ---------------- the seven clips ---------------- */

/** The shop front, whole, big; a tag with the name. */
const RStorefront: React.FC = () => {
  const w = 940, x = 70, y = 500;
  const h = hOf("storefront", w);
  return (
    <Push dur={DUR} amt={0.03}>
      <RedGround />
      <Print k="storefront" x={x} y={y} w={w} mount={26} rotate={-0.8} at={0} seed={1100} leak="l" />
      <Tape x={x + 120} y={y - 20} at={20} seed={1101} rotate={-7} />
      <Tape x={x + w - 110} y={y - 18} at={22} seed={1102} rotate={9} />
      <Dashed x={x - 44} y={y - 44} w={w + 88} h={h + 88} color={P.cream} at={46} seed={1104} rx={10} alpha={0.7} />
      <Tag x={x} y={y + h + 90} bg={P.ink} ink={P.cream} size={60} at={34} seed={1103}>Morioka Shoten</Tag>
      {bar(x + 590, y + h + 126, 260, 8, P.tan, 52, 1105)}
      <Dot x={x + w - 20} y={y + h + 130} r={22} color={P.gold} at={60} seed={1107} />
    </Push>
  );
};

/** Three small photographs, each whole, as a cluster: the lamp, the round window, the desk. */
const RDetails: React.FC = () => (
  <Push dur={DUR} amt={0.04}>
    <RedGround />
    <Print k="lamp" x={80} y={400} w={430} mount={20} rotate={-2.2} at={0} seed={1110} leak="t" />
    <Print k="window" x={540} y={520} w={450} mount={20} rotate={2} at={34} seed={1111} leak="r" />
    <Print k="desk" x={330} y={1100} w={390} mount={20} rotate={-1.2} at={68} seed={1112} leak="b" />
    <Cut x={280} y={1040} w={150} h={40} color={P.tan} at={96} seed={1113} rotate={-8} />
    <Dot x={900} y={1230} r={42} color={P.gold} at={100} seed={1114} />
    <Dashed x={60} y={380} w={470} h={640} color={P.cream} at={112} seed={1115} rotate={-2.2} />
  </Push>
);

/** The building rises out of the street floor by floor, floors ticked off beside it, the year on a sticker. */
const RBuilding: React.FC = () => {
  const f = useCurrentFrame();
  const w = 740, X = 110, Y = 400, mount = 22;
  const h = hOf("building", w);
  const rev = prog(f, 6, 84);
  return (
    <Push dur={DUR} amt={0.03}>
      <RedGround />
      <Print k="building" x={X} y={Y} w={w} mount={mount} rotate={0} at={0} seed={1120} reveal={Math.max(rev, 0.02)} from={NO} leak="b" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => bar(X + w + 44, Y + h - (k + 1) * (h / 8), k % 2 ? 70 : 110, 8, P.tan, 10 + k * 9, 1130 + k))}
      {bar(X + w + 44, Y + 8, 8, h - 8, P.tan, 8, 1140)}
      <Dashed x={X - 40} y={Y - 40} w={w + 80} h={h + 80} color={P.cream} at={90} seed={1141} rx={10} alpha={0.7} />
      <Starburst cx={X + 70} cy={Y + 80} r={130} n={16} color={P.gold} at={96} seed={1142} rotate={8}>
        <div style={{ fontFamily: fonts.sans, fontWeight: KRAFTIG, fontSize: 64, letterSpacing: "-0.03em", color: P.ink }}>1929</div>
      </Starburst>
    </Push>
  );
};

/** Two interior photographs and an empty frame where a portrait of Morioka would go. */
const RInterior: React.FC = () => (
  <Push dur={DUR} amt={0.03}>
    <RedGround />
    <Print k="room" x={70} y={380} w={500} mount={22} rotate={-1.5} at={0} seed={1150} leak="l" />
    <Print k="visitor" x={560} y={520} w={440} mount={22} rotate={1.8} at={34} seed={1151} leak="r" />
    <Dashed x={330} y={1180} w={420} h={500} color={P.cream} at={70} seed={1152} rx={10} rotate={-1} />
    <Ghost cx={540} y={1620} s={2.4} color={P.cream} at={78} seed={1153} sw={9} />
  </Push>
);

/** Night: the street from above and the shop at dusk, three whole photographs. */
const RNight: React.FC = () => (
  <Push dur={DUR} amt={0.04}>
    <RedGround />
    <Print k="ginzaNight" x={60} y={380} w={960} mount={22} rotate={-0.8} at={0} seed={1160} leak="t" />
    <Print k="door" x={90} y={1030} w={420} mount={20} rotate={-1.6} at={34} seed={1161} leak="l" />
    <Print k="facade" x={570} y={1000} w={360} mount={20} rotate={1.6} at={60} seed={1162} leak="r" />
    <Cut x={480} y={1000} w={150} h={40} color={P.tan} at={84} seed={1163} rotate={6} />
    <Dot x={960} y={1620} r={30} color={P.gold} at={92} seed={1164} />
  </Push>
);

/** All nine store photographs pinned up one by one, each whole, a tenth slot left open. */
const RWall: React.FC = () => {
  const ks = ["storefront", "room", "lamp", "building", "window", "desk", "door", "visitor", "facade"];
  return (
    <Push dur={DUR} amt={0.05}>
      <RedGround />
      {ks.map((k, i) => {
        const cw = 300, ch = 400;
        const w = Math.min(cw - 36, Math.round(((ch - 36) * ph(k).iw) / ph(k).ih));
        const h = hOf(k, w);
        const cx = 70 + (i % 3) * 330 + cw / 2, cy = 340 + Math.floor(i / 3) * 440 + ch / 2;
        return (
          <React.Fragment key={i}>
            <Print k={k} x={cx - w / 2} y={cy - h / 2} w={w} mount={14} rotate={((i * 7) % 5 - 2) * 0.9} at={i * 9} seed={1170 + i} />
            <Tape x={cx} y={cy - h / 2 - 6} at={i * 9 + 3} seed={1190 + i} rotate={((i * 3) % 5 - 2) * 4} w={120} h={36} />
          </React.Fragment>
        );
      })}
      <Dashed x={60} y={1660} w={960} h={120} color={P.cream} at={100} seed={1210} rx={10} />
    </Push>
  );
};

/** The street the shop is on: the 1946 map, a stereograph from 1900, a pin. */
const RGinza: React.FC = () => {
  const mw = 820, mh = 780;                    // map window (image px 230..?): the sheet cropped around Ginza, printed at about 1:1.5
  const view = { x: 250, y: 360, w: 760 };
  return (
    <Push dur={DUR} amt={0.04}>
      <RedGround />
      <MapPrint x={110} y={380} w={mw} h={mh} view={view} at={0} seed={1220} />
      <Print k="ginza1900" x={420} y={1030} w={560} mount={20} rotate={2} at={40} seed={1221} leak="r" />
      <Cut x={382} y={590} w={92} h={92} color={P.ink} shape="ellipse" at={80} seed={1222} from={{ x: 0, y: -200, r: 0 }} />
      <Dot x={428} y={636} r={18} color={P.cream} at={82} seed={1223} />
      <Dashed x={328} y={536} w={200} h={200} color={P.cream} ellipse at={88} seed={1224} />
      <Dashed x={300} y={1180} w={260} h={300} color={P.cream} at={96} seed={1225} rotate={-2} />
    </Push>
  );
};

/** The 1946 sheet as a printed map on a cream mount (a window onto the scan, no film grain on a map: just print tooth). */
const MapPrint: React.FC<{ x: number; y: number; w: number; h: number; view: { x: number; y: number; w: number }; at: number; seed: number }> = ({ x, y, w, h, view, at, seed }) => {
  const p = ph("map");
  const pl = usePlace(at, seed, { x: 0, y: -60, r: 0 });
  if (!pl.visible) return null;
  const k = w / view.w, m = 22;
  return (
    <div style={{ position: "absolute", left: x - m, top: y - m, width: w + m * 2, height: h + m * 2, transform: `translate(${pl.x}px, ${pl.y}px) rotate(-1deg)`, filter: `url(#cut-${seed % EDGE_VARIANTS})` }}>
      <div style={{ position: "absolute", inset: 0, background: P.cream }} />
      <div style={{ position: "absolute", left: m, top: m, width: w, height: h, overflow: "hidden", backgroundImage: `url(${staticFile(`one-book/${p.src}`)})`, backgroundSize: `${p.iw * k}px ${p.ih * k}px`, backgroundPosition: `${-view.x * k}px ${-view.y * k}px`, filter: "contrast(1.05) saturate(0.95)" }} />
    </div>
  );
};

/* ---------------- start plate in red: a normal photograph of the shop in a frame, room around it for him ---------------- */

const RStartPlate: React.FC<{ dur: number }> = ({ dur }) => {
  const MW = 920, MX = (1080 - MW) / 2, MY = 590;
  const fh = hOf("storefront", MW - 60) + 60;       // frame = photo + 30 px mount each side
  const corner = (cx: number, cy: number, sx: number, sy: number, at: number, seed: number) => (
    <>{bar(sx > 0 ? cx : cx - 80, cy, 80, 8, P.cream, at, seed)}{bar(cx, sy > 0 ? cy : cy - 80, 8, 80, P.cream, at, seed + 1)}</>
  );
  const reg = (x: number, y: number, at: number, seed: number) => (
    <>
      <Dashed x={x - 30} y={y - 30} w={60} h={60} color={P.cream} ellipse sw={5} dash="9 8" at={at} seed={seed} />
      {bar(x - 4, y - 44, 8, 88, P.cream, at, seed + 1)}{bar(x - 44, y - 4, 88, 8, P.cream, at, seed + 2)}
    </>
  );
  const plus = [[240, 240], [540, 200], [840, 250], [90, 700], [1000, 640], [80, 1300], [1010, 1250], [260, 1700], [560, 1780], [850, 1700]];
  const rows: [string, number, number, number, number, number][] = [
    ["room", 40, 130, 220, 4, 36], ["lamp", 780, 110, 230, -4, 44], ["window", 52, 1480, 250, -3, 52], ["desk", 800, 1470, 210, 5, 58],
  ];
  return (
    <Push dur={dur} amt={0.03}>
      <RedGround />
      <Print k="storefront" x={MX + 30} y={MY + 30} w={MW - 60} mount={30} rotate={0} at={0} seed={1300} paper={P.tan} leak="l" from={{ x: 0, y: -80, r: 0 }} />
      {corner(MX - 40, MY - 40, 1, 1, 12, 1310)}{corner(MX + MW + 40, MY - 40, -1, 1, 14, 1312)}{corner(MX - 40, MY + fh + 40, 1, -1, 16, 1314)}{corner(MX + MW + 40, MY + fh + 40, -1, -1, 18, 1316)}
      <Dashed x={MX - 70} y={MY - 70} w={MW + 140} h={fh + 140} color={P.cream} at={20} seed={1320} rx={10} alpha={0.55} />
      {reg(66, 76, 22, 1321)}{reg(1014, 76, 24, 1325)}{reg(66, 1846, 26, 1329)}{reg(1014, 1846, 28, 1333)}
      {rows.map(([k, x, y, w, r, at], i) => <Print key={k} k={k} x={x} y={y} w={w} mount={14} rotate={r} at={at} seed={1340 + i * 3} />)}
      {bar(MX, MY - 100, MW, 6, P.gold, 54, 1360)}{bar(MX - 3, MY - 116, 6, 38, P.gold, 56, 1361)}{bar(MX + MW - 3, MY - 116, 6, 38, P.gold, 56, 1362)}
      {bar(MX, MY + fh + 94, MW, 6, P.gold, 58, 1363)}{bar(MX - 3, MY + fh + 78, 6, 38, P.gold, 60, 1364)}{bar(MX + MW - 3, MY + fh + 78, 6, 38, P.gold, 60, 1365)}
      <Tape x={MX + 60} y={MY + 8} at={62} seed={1366} /><Tape x={MX + MW - 60} y={MY + 8} at={64} seed={1367} rotate={8} />
      <Barcode x={400} y={1700} w={280} h={64} color={P.cream} seed={11} at={66} />
      {plus.map(([x, y], i) => <React.Fragment key={i}>{bar(x - 16, y - 2, 32, 4, P.cream, 68 + i, 1370 + i * 2)}{bar(x - 2, y - 16, 4, 32, P.cream, 68 + i, 1371 + i * 2)}</React.Fragment>)}
      <Dot x={MX + MW - 50} y={MY - 100} r={14} color={P.gold} at={70} seed={1390} />
    </Push>
  );
};

/* ---------------- registration ---------------- */

type Piece = { id: string; dur: number; C: React.FC };
const PLATE_DUR = sec(8.0);
const PIECES: Piece[] = [
  { id: "OBP-red-start", dur: PLATE_DUR, C: () => <RStartPlate dur={PLATE_DUR} /> },
  { id: "OBP-red-storefront", dur: DUR, C: RStorefront },
  { id: "OBP-red-details", dur: DUR, C: RDetails },
  { id: "OBP-red-building", dur: DUR, C: RBuilding },
  { id: "OBP-red-interior", dur: DUR, C: RInterior },
  { id: "OBP-red-night", dur: DUR, C: RNight },
  { id: "OBP-red-wall", dur: DUR, C: RWall },
  { id: "OBP-red-ginza", dur: DUR, C: RGinza },
];
const WRAPPED = PIECES.map((p) => ({ ...p, W: (() => <Stage><p.C /></Stage>) as React.FC }));

export const OneBookRedPhotosComp: React.FC = () => (
  <>
    {WRAPPED.map((p) => <Composition key={p.id} id={p.id} component={p.W} durationInFrames={p.dur} fps={CUT_FPS} width={W} height={H} />)}
  </>
);

void Show; void useKeys;
