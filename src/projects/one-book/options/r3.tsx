// Round 3 options, from Tobias's round 2 picks and notes (db collection picks2). Same format as earlier rounds:
// { t: title, n: note, C: frame }; `f` sets the frame a still is taken at (animated options), `anim` marks a clip.
import React from "react";
import { staticFile } from "remotion";
import { brand, fonts } from "../../../style/theme";
import { PaperPiece, PaperBar, PaperDashes, PaperGround, PaperKind, usePlace, Fibre } from "../../../style/paper";
import { InkPath, loopPath, polyline, arrowPath, Tape, Ghost, NEWS } from "../../../style/marks";
import { rand } from "../../../style/time";
import { Hand, Label } from "../OneBook";
import { INK, BALLPOINT } from "./kit";
import { Riso, Photo, Snap, Ticket, Sticker, Shape, Cover, Shelf, Person, Pillar, Gallery, Notebook, plan, lum, SPINE, NAVY } from "./kit2";
import { STUFF } from "./r2a";

export type Opt3 = { t: string; n: string; C: React.FC; f?: number; anim?: boolean };
const pen = BALLPOINT;
export const H = (text: string, x: number, y: number, size = 60, color: string = pen, rotate = 0) => (
  <Hand text={text} at={0} style={{ left: x, top: y, fontSize: size, transform: `rotate(${rotate}deg)`, whiteSpace: "nowrap" }} color={color} />
);

/* ---------------- shared pieces ---------------- */

/** A sheet of paper with a deckle (hand-made) edge: fine ragged border, soft and fibrous rather than torn. */
const deckle = (w: number, h: number, seed: number, amp = 5) => {
  const pts: string[] = [];
  const edge = (n: number, f: (t: number, o: number) => [number, number]) => {
    for (let i = 0; i < n; i++) {
      const t = i / n, r = rand(seed * 131 + pts.length);
      const o = amp * (0.35 + 0.65 * r) + (r > 0.93 ? amp * 1.2 : 0);
      const [x, y] = f(t, o); pts.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
    }
  };
  edge(Math.round(w / 5), (t, o) => [t * w, o]);
  edge(Math.round(h / 5), (t, o) => [w - o, t * h]);
  edge(Math.round(w / 5), (t, o) => [w - t * w, h - o]);
  edge(Math.round(h / 5), (t, o) => [o, h - t * h]);
  return `polygon(${pts.join(",")})`;
};
export const Sheet: React.FC<{ x: number; y: number; w: number; h: number; color: string; kind?: PaperKind; rotate?: number; seed?: number; lift?: number; deck?: boolean; children?: React.ReactNode }> = ({
  x, y, w, h, color, kind = "cotton", rotate = 0, seed = 1, lift = 0.5, deck = true, children,
}) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${rotate}deg)`,
    filter: `drop-shadow(0 ${1 + lift * 2}px ${1 + lift * 2}px rgba(13,12,11,${0.16 + lift * 0.1})) drop-shadow(0 ${4 + lift * 12}px ${8 + lift * 16}px rgba(13,12,11,${0.07 + lift * 0.06}))` }}>
    <div style={{ position: "absolute", inset: 0, clipPath: deck ? deckle(w, h, seed) : undefined, overflow: "hidden" }}>
      <PaperGround color={color} kind={kind} seed={seed} />
      {children}
    </div>
  </div>
);
/** Squared paper ("block raster"): printed grid on a sheet, the ink slightly broken by the paper. */
export const GridSheet: React.FC<{ x: number; y: number; w: number; h: number; rotate?: number; color?: string; line?: string; cell?: number; seed?: number; major?: boolean; deck?: boolean; lift?: number }> = ({
  x, y, w, h, rotate = 0, color = brand.wit, line = "rgba(70,127,178,.34)", cell = 38, seed = 1, major = false, deck = false, lift = 0.45,
}) => (
  <Sheet x={x} y={y} w={w} h={h} color={color} kind="card" rotate={rotate} seed={seed} deck={deck} lift={lift}>
    <div style={{ position: "absolute", inset: 0, mixBlendMode: "multiply",
      backgroundImage: `${major ? `linear-gradient(${line} 2px, transparent 2px), linear-gradient(90deg, ${line} 2px, transparent 2px), ` : ""}linear-gradient(${line} 1.2px, transparent 1.2px), linear-gradient(90deg, ${line} 1.2px, transparent 1.2px)`,
      backgroundSize: `${major ? `${cell * 5}px ${cell * 5}px, ${cell * 5}px ${cell * 5}px, ` : ""}${cell}px ${cell}px, ${cell}px ${cell}px`, backgroundPosition: "14px 22px",
      WebkitMaskImage: `url(${staticFile("assets/textures/paper-relief.png")})`, WebkitMaskSize: "1440px 2560px" }} />
    <Fibre opacity={0.35} relief={0.4} seed={seed} />
  </Sheet>
);
/** Paper arrives on 2s from where the hand came from (wraps any piece; no rotation of the wrapper). */
const Drop: React.FC<{ at: number; seed: number; dy?: number; children: React.ReactNode }> = ({ at, seed, dy = -70, children }) => {
  const p = usePlace(at, seed, { x: (rand(seed + 5) - 0.5) * 80, y: dy - rand(seed + 6) * 50, r: 0 });
  if (!p.visible) return null;
  return <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${p.x}px, ${p.y}px)` }}>{children}</div>;
};
export const Txt: React.FC<{ x: number; y: number; w?: number; size: number; color?: string; weight?: number; children: React.ReactNode; align?: "left" | "center" | "right"; style?: React.CSSProperties }> = ({
  x, y, w, size, color = INK, weight = 400, children, align = "left", style,
}) => <div style={{ position: "absolute", left: x, top: y, width: w, fontFamily: fonts.sans, fontWeight: weight, fontSize: size, lineHeight: 1.1, color, textAlign: align, ...style }}>{children}</div>;

/* ================================================================== */
/* 2. The flex: a digital calendar with the shop slotted in.            */
/* Tobias's five colours, matched to the nearest swatch in his system:  */
/* #19522F → Groen −60, #F85C20 → Oranje (nothing redder in the system), */
/* #E48609 → Oranje +20, #070702 → Zwart, #F9D4AA → Oranje +70.          */
/* ================================================================== */
const C = { green: "#0A4C1F", orange: brand.oranje, amber: "#F18E33", black: brand.zwart, peach: "#FAD5B3", paper: "#FFF8F0" } as const;
type Ev = { d: number; h0: number; h1: number; t: string; c: string; slot?: boolean };
/** A week view of a calendar app, printed and cut: the grid is ink on paper, every event is its own cut-paper block. */
export const WeekGrid: React.FC<{ w: number; h: number; start: number; hours: number; events: Ev[]; ink?: string; head?: number; gut?: number; days?: string[]; size?: number; seed?: number }> = ({
  w, h, start, hours, events, ink = C.black, head = 70, gut = 64, days = ["Mon 8", "Tue 9", "Wed 10", "Thu 11", "Fri 12", "Sat 13", "Sun 14"], size = 22, seed = 1,
}) => {
  const cw = (w - gut) / 7, rh = (h - head) / hours;
  return (
    <>
      {days.map((d, i) => <Txt key={d} x={gut + i * cw} y={14} w={cw} size={size} align="center" color={ink} weight={500}>{d.split(" ")[0]}<br /><span style={{ fontSize: size * 1.35, fontWeight: 600 }}>{d.split(" ")[1]}</span></Txt>)}
      {Array.from({ length: hours + 1 }).map((_, i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: gut, right: 0, top: head + i * rh, height: 1.5, background: ink, opacity: 0.18 }} />
          {i < hours && <Txt x={4} y={head + i * rh - size * 0.55} w={gut - 12} size={size * 0.8} align="right" color={ink} style={{ opacity: 0.6 }}>{start + i}:00</Txt>}
        </React.Fragment>))}
      {Array.from({ length: 8 }).map((_, i) => <div key={i} style={{ position: "absolute", left: gut + i * cw, top: head, bottom: 0, width: 1.5, background: ink, opacity: 0.14 }} />)}
      {events.map((e, i) => {
        const x = gut + e.d * cw + 4, y = head + (e.h0 - start) * rh + 3, ww = cw - 8, hh = (e.h1 - e.h0) * rh - 6;
        const k = lum(e.c) < 0.5 ? C.paper : C.black;
        const body = (
          <PaperPiece color={e.c} seed={seed * 50 + i} lift={e.slot ? 0.9 : 0.3} rotate={e.slot ? 4 : (rand(seed + i) - 0.5) * 1.2} print="normal"
            style={{ left: x + (e.slot ? 38 : 0), top: y - (e.slot ? 46 : 0), width: ww, height: hh }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 6, background: k, opacity: 0.35 }} />
            <Txt x={12} y={8} w={ww - 16} size={size * 0.82} weight={600} color={k}>{e.t}</Txt>
          </PaperPiece>);
        return (
          <React.Fragment key={i}>
            {e.slot && <div style={{ position: "absolute", left: x, top: y, width: ww, height: hh, border: `3px dashed ${C.orange}`, borderRadius: 4 }} />}
            {body}
          </React.Fragment>);
      })}
    </>
  );
};
const MO = (d: number, slot = false, h0 = 11, h1 = 13): Ev => ({ d, h0, h1, t: "Morioka Shoten", c: C.orange, slot });
/** Flex B: the desktop week. Round 4 drops the 'This week' heading (head=false) and lifts the calendar to the optical centre. */
export const DesktopWeek: React.FC<{ head?: boolean; Y?: number }> = ({ head = false, Y = head ? 300 : 250 }) => {
    const X = 60, Wd = 960, Ht = 1020;
    return (
      <><PaperGround color={C.green} kind="card" />
        {head && <Txt x={70} y={150} size={64} weight={600} color={C.peach}>This week</Txt>}
        <PaperPiece color={C.paper} seed={1} lift={0.6} rotate={-1} print="normal" style={{ left: X, top: Y, width: Wd, height: Ht }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 64, background: C.black }} />
          <Txt x={28} y={16} size={28} weight={500} color={C.peach}>‹  ›   June 2026</Txt>
          <Txt x={Wd - 200} y={16} w={170} size={26} color={C.peach} align="right" style={{ opacity: 0.8 }}>Week 24</Txt>
          <div style={{ position: "absolute", left: 20, top: 84, width: Wd - 40, height: Ht - 110 }}>
            <div style={{ position: "absolute", left: 64, right: 0, top: 70, height: 70, background: "rgba(250,213,179,.35)" }} />
            <Txt x={0} y={92} w={56} size={18} align="right" style={{ opacity: 0.6 }}>all day</Txt>
            <div style={{ position: "absolute", left: 0, top: 70, width: Wd - 40, height: Ht - 180 }}>
              <WeekGrid w={Wd - 40} h={Ht - 180} start={9} hours={9} size={22} head={70} seed={4} days={["", "", "", "", "", "", ""]} events={[
                { d: 0, h0: 10, h1: 12, t: "Arrive", c: C.green }, { d: 1, h0: 13, h1: 15, t: "Itoya", c: C.amber }, { d: 2, h0: 9, h1: 10.5, t: "Tsukiji", c: C.peach },
                { d: 3, h0: 14, h1: 16, t: "21_21 Design Sight", c: C.green }, { d: 4, h0: 10, h1: 12, t: "Nezu museum", c: C.amber }, { d: 5, h0: 12, h1: 15, t: "Daikanyama", c: C.green }, { d: 6, h0: 9, h1: 11, t: "Fly home", c: C.peach }]} />
            </div>
            {["Mon 8", "Tue 9", "Wed 10", "Thu 11", "Fri 12", "Sat 13", "Sun 14"].map((d, i) => <Txt key={d} x={64 + i * ((Wd - 104) / 7)} y={10} w={(Wd - 104) / 7} size={22} align="center" weight={500}>{d}</Txt>)}
          </div>
        </PaperPiece>
        <div style={{ position: "absolute", left: X + 104, top: Y + 158, width: Wd - 124, height: 56, border: `3px dashed ${C.orange}`, transform: "rotate(-1deg)" }} />
        <PaperPiece color={C.orange} seed={5} lift={1} rotate={2.5} print="normal" style={{ left: X + 150, top: Y + 92, width: Wd - 124, height: 60 }}>
          <Txt x={18} y={14} size={28} weight={600} color={C.paper}>Morioka Shoten · one book, all week</Txt>
        </PaperPiece>
        <Shape x={X + 640} y={Y + 120} w={70} h={100} color={C.black} seed={6} lift={0.8} d="M 0 0 L 0 78 L 20 60 L 34 96 L 48 90 L 34 55 L 62 55 Z" /></>);
};
export const FLEX3: Opt3[] = [
  { t: "Phone week, slotted in every day", n: "Your colours: a black paper phone on peach, a week view on its screen. Other plans in green and amber, and the same orange 'Morioka Shoten' block at 11:00 every day. Thursday's block is still being slotted in.", C: () => (
    <><PaperGround color={C.peach} kind="sugar" />
      <PaperPiece color={C.black} seed={1} lift={0.8} radius="88px" print="normal" style={{ left: 150, top: 150, width: 780, height: 1320 }}>
        <div style={{ position: "absolute", left: 26, top: 26, right: 26, bottom: 26, borderRadius: 64, overflow: "hidden", background: C.paper }}>
          <Fibre opacity={0.4} relief={0.3} seed={2} />
          <Txt x={40} y={52} size={52} weight={600}>Tokyo</Txt>
          <Txt x={40} y={114} size={26} style={{ opacity: 0.6 }}>8 to 14 June</Txt>
          <div style={{ position: "absolute", left: 0, top: 170, width: 728, height: 1080 }}>
            <WeekGrid w={720} h={1080} start={8} hours={11} size={21} seed={3} events={[
              { d: 0, h0: 8, h1: 10, t: "Land HND", c: C.green }, { d: 0, h0: 14, h1: 16, t: "Hotel", c: C.amber }, { d: 1, h0: 15, h1: 17, t: "Itoya", c: C.green },
              { d: 2, h0: 8, h1: 9.5, t: "Tsukiji", c: C.amber }, { d: 3, h0: 14, h1: 16, t: "21_21", c: C.green }, { d: 4, h0: 16, h1: 18, t: "Nezu", c: C.amber },
              { d: 5, h0: 14, h1: 17, t: "Daikan-yama", c: C.green }, { d: 6, h0: 15, h1: 18, t: "Fly home", c: C.amber },
              ...[0, 1, 2, 4, 5, 6].map((d) => MO(d)), MO(3, true)]} />
          </div>
        </div>
      </PaperPiece></>) },
  { t: "Desktop week, dragged into place", n: "A desktop calendar printed big on cream, laid on dark green. In the all-day row, a long orange cut-paper bar 'Morioka Shoten · one book, all week' is being dragged in by a black paper cursor, its dashed slot waiting.", C: () => <DesktopWeek head /> },
  { t: "One day, a gap kept for the shop", n: "A Saturday day view, printed on a tall peach card on black: breakfast, stationery, a museum, a garden, all in green and amber. At 12:00 an empty dashed slot, and the orange 'Morioka Shoten, Ginza' block going into it from the side.", C: () => {
    const X = 150, Y = 160, Wd = 780, Ht = 1260, t0 = 8, n = 11, rh = (Ht - 220) / n, top = Y + 200;
    const ev: [number, number, string, string][] = [[8.5, 9.75, "Breakfast, Tsukiji", C.green], [10, 11.5, "Itoya, stationery", C.amber], [14, 15.75, "21_21 Design Sight", C.green], [16.25, 18, "Nezu museum garden", C.amber]];
    return (
      <><PaperGround color={C.black} kind="card" />
        <Sheet x={X} y={Y} w={Wd} h={Ht} color={C.peach} kind="card" seed={1} deck={false} lift={0.7}>
          <Txt x={50} y={44} size={30} style={{ opacity: 0.7 }}>Tokyo · day 3</Txt>
          <Txt x={50} y={84} size={78} weight={600}>Saturday</Txt>
          {Array.from({ length: n + 1 }).map((_, i) => <React.Fragment key={i}>
            <div style={{ position: "absolute", left: 150, right: 40, top: 200 + i * rh, height: 2, background: C.black, opacity: 0.2 }} />
            {i < n && <Txt x={40} y={200 + i * rh - 14} w={96} size={24} align="right" style={{ opacity: 0.65 }}>{t0 + i}:00</Txt>}</React.Fragment>)}
        </Sheet>
        {ev.map(([a, b, t, c], i) => (
          <PaperPiece key={i} color={c} seed={10 + i} lift={0.35} rotate={(rand(i) - 0.5) * 1.5} print="normal" style={{ left: X + 160, top: top + (a - t0) * rh + 4, width: Wd - 210, height: (b - a) * rh - 8 }}>
            <Txt x={22} y={16} size={34} weight={600} color={lum(c) < 0.5 ? C.paper : C.black}>{t}</Txt>
          </PaperPiece>))}
        <div style={{ position: "absolute", left: X + 160, top: top + 4 * rh + 4, width: Wd - 210, height: 2 * rh - 8, border: `4px dashed ${C.orange}` }} />
        <PaperPiece color={C.orange} seed={20} lift={1} rotate={-5} print="normal" style={{ left: X + 330, top: top + 4 * rh - 20, width: Wd - 210, height: 2 * rh - 8 }}>
          <Txt x={24} y={20} size={40} weight={600} color={C.paper}>Morioka Shoten</Txt>
          <Txt x={24} y={70} size={28} color={C.paper} style={{ opacity: 0.85 }}>Ginza · this week's one book</Txt>
        </PaperPiece></>);
  } },
  { t: "Month view and a notification", n: "A phone on dark green: a month view with one whole week struck through by an orange paper strip, and a peach notification card laid over it: 'Morioka Shoten, Ginza. This week: one book.' Amber dots for everything else.", C: () => {
    const X = 200, Y = 230, Wd = 680, cw = (Wd - 80) / 7;
    return (
      <><PaperGround color={C.green} kind="laid" />
        <PaperPiece color={C.black} seed={1} lift={0.8} radius="80px" print="normal" style={{ left: X - 30, top: Y - 60, width: Wd + 60, height: 1260 }}>
          <div style={{ position: "absolute", left: 24, top: 24, right: 24, bottom: 24, borderRadius: 58, overflow: "hidden", background: C.paper }}>
            <Fibre opacity={0.4} relief={0.3} seed={2} />
            <Txt x={46} y={60} size={60} weight={600}>June</Txt>
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <Txt key={i} x={40 + i * cw} y={170} w={cw} size={26} align="center" style={{ opacity: 0.55 }}>{d}</Txt>)}
            {Array.from({ length: 35 }).map((_, i) => {
              const day = i - 0, r = Math.floor(i / 7), c = i % 7;
              return day < 30 ? <React.Fragment key={i}>
                <Txt x={40 + c * cw} y={232 + r * 150} w={cw} size={34} align="center" weight={r === 1 ? 600 : 400}>{day + 1}</Txt>
                {rand(i * 3) < 0.35 && r !== 1 && <div style={{ position: "absolute", left: 40 + c * cw + cw / 2 - 6, top: 286 + r * 150, width: 12, height: 12, borderRadius: 6, background: C.amber }} />}
              </React.Fragment> : null;
            })}
          </div>
        </PaperPiece>
        <PaperPiece color={C.orange} seed={3} lift={0.4} rotate={-1} print="normal" style={{ left: X + 20, top: Y + 352, width: Wd - 40, height: 110 }}>
          <Txt x={20} y={66} size={24} weight={600} color={C.paper}>Morioka Shoten, all week</Txt>
        </PaperPiece>
        {[8, 9, 10, 11, 12, 13, 14].map((d, i) => <Txt key={d} x={X + 34 + i * cw} y={Y + 348} w={cw} size={34} align="center" weight={600} color={C.paper}>{d}</Txt>)}
        <PaperPiece color={C.peach} seed={4} lift={0.9} rotate={2} radius="34px" print="normal" style={{ left: X - 20, top: Y + 840, width: Wd + 40, height: 230 }}>
          <div style={{ position: "absolute", left: 30, top: 34, width: 64, height: 64, borderRadius: 16, background: C.green }} />
          <Txt x={118} y={30} size={24} style={{ opacity: 0.6 }}>Calendar · now</Txt>
          <Txt x={118} y={66} size={38} weight={600}>Morioka Shoten, Ginza</Txt>
          <Txt x={118} y={120} w={560} size={32}>This week: one book.</Txt>
        </PaperPiece></>);
  } },
];

/* ================================================================== */
/* 3. The problem: your round 1 A, no photo, bars centred, fine paper.  */
/* ================================================================== */
const Bars: React.FC = () => (
  <>
    <PaperBar x={220} bottom={1330} width={240} height={960} color={brand.oranje} at={0} seed={1} />
    <PaperBar x={620} bottom={1330} width={240} height={480} color={brand.oranje} at={0} seed={2} />
    <PaperDashes x={100} y={850} width={880} seed={4} thick={7} />
    <Label text="≈21,000" at={0} seed={51} size={66} style={{ left: 180, top: 250, width: 320, height: 110 }} />
    <Label text="half" at={0} seed={52} size={66} style={{ left: 610, top: 700, width: 260, height: 110 }} />
    <InkPath d={loopPath(740, 755, 180, 92, 8)} color={brand.rood} width={10} at={0} dur={4} seed={8} />
    <Txt x={220} y={1350} w={240} size={30} align="center" weight={500}>2000</Txt>
    <Txt x={620} y={1350} w={240} size={30} align="center" weight={500}>today</Txt>
  </>
);
export const PROBLEM3: Opt3[] = [
  { t: "Your A on cotton rag paper", n: "Round 1 A without the photo, the bars centred. The ground is now one sheet of warm mould-made cotton paper: soft cloudy formation and the felt's weave instead of paint. Years under the bars.", C: () => (
    <><PaperGround color="#FBF6EA" kind="cotton" /><Bars /></>) },
  { t: "On a deckled sheet", n: "The same chart on a cool off-white cotton sheet with a real deckle edge, lying on sand-coloured card, so you can see it is one heavy sheet of paper.", C: () => (
    <><PaperGround color={brand.zand} kind="card" />
      <Sheet x={46} y={120} w={988} h={1360} color={brand.mauve50} kind="cotton" seed={3} lift={0.5} />
      <Bars /></>) },
  { t: "Printmaking paper, plate mark", n: "Like an etching: a thick white cotton sheet with the chart inside a blind-embossed plate mark, the deckle showing on the left. Reads as a print you'd buy, not a slide.", C: () => (
    <><PaperGround color={brand.tintCreme} kind="laid" />
      <Sheet x={30} y={80} w={1100} h={1460} color="#FCFAF4" kind="cotton" seed={5} lift={0.45} />
      <div style={{ position: "absolute", left: 80, top: 200, width: 920, height: 1220, background: "rgba(255,255,255,.25)",
        boxShadow: "inset 3px 3px 4px rgba(0,0,0,.09), inset -3px -3px 4px rgba(255,255,255,.8), 2px 2px 3px rgba(255,255,255,.9), -1px -1px 2px rgba(0,0,0,.08)" }} />
      <Bars />
      <Txt x={90} y={1432} size={22} style={{ opacity: 0.5, fontStyle: "normal" }}>1/1</Txt></>) },
];

/* ================================================================== */
/* 4. The usual fix: your B, animated. The book alone first, then the  */
/* stuff comes in, slow and then fast. Real clips, not stills.          */
/* ================================================================== */
const CLUTTER = (() => {
  const items: { k: number; x: number; y: number; s: number; r: number; c: string; d: number }[] = [];
  const AES = [brand.zand, brand.rozeBruin, brand.olijf, brand.bos, brand.mauve, brand.terracotta, brand.mauve800, brand.donkerrood];
  for (let i = 0; i < 46; i++) {
    const a = rand(i * 7 + 1) * Math.PI * 2, d = 40 + rand(i * 7 + 2) * 520 * (i < 22 ? 0.5 : 1);
    const x = 440 + Math.cos(a) * d * 1.05 - 90, y = 780 + Math.sin(a) * d * 1.25 - 90;
    const c = i % 5 === 0 ? [brand.oranje, brand.roze, brand.hemel, brand.geel][i % 4] : AES[Math.floor(rand(i * 7 + 3) * AES.length)];
    items.push({ k: Math.floor(rand(i * 7 + 4) * 6), x, y, s: 0.7 + rand(i * 7 + 5) * 0.5, r: (rand(i * 7 + 6) - 0.5) * 50, c, d });
  }
  return items.slice(0, 44).sort((p, q) => q.d - p.d); // far ones first, the book gets buried last
})();
const TheBook: React.FC = () => <Cover x={380} y={640} w={300} h={420} rotate={-6} seed={1} />;
const Corner: React.FC = () => <div style={{ position: "absolute", inset: 0, clipPath: "polygon(360px 610px, 480px 600px, 372px 740px)" }}><TheBook /></div>;
export const USUAL3: Opt3[] = [
  { t: "Slow, then an avalanche (clip)", n: "Your B as motion, no handwriting. The red book is put down alone and stays alone while the line starts. Then one notebook, a sock, a candle, each a beat apart, the gaps shrinking until the last twenty land almost at once on 'checkout'. A red loop finds the corner that's left.", f: 136, anim: true, C: () => {
    const N = CLUTTER.length;
    return (
      <><PaperGround color={brand.creme} kind="cotton" />
        <Drop at={2} seed={1} dy={-40}><TheBook /></Drop>
        {CLUTTER.map((it, i) => <Drop key={i} at={Math.round(34 + 92 * Math.pow(i / N, 0.5))} seed={i + 9}>{STUFF(it.k, it.x, it.y, it.s, it.r, it.c)}</Drop>)}
        <Drop at={127} seed={99} dy={0}><Corner /></Drop>
        <Loop at={129} /></>);
  } },
  { t: "Three waves on the VO (clip)", n: "Timed to the words. The book alone. 'More titles': other books slide in around it. 'More shelves': brown shelf planks drop across. 'More stuff at the checkout': the products pour in, faster and faster, until only a corner of the red book shows.", f: 136, anim: true, C: () => {
    const books = Array.from({ length: 10 }).map((_, i) => ({ x: 120 + rand(i * 3) * 760, y: 260 + rand(i * 3 + 1) * 980, r: (rand(i * 3 + 2) - 0.5) * 40, c: SPINE[(i * 5) % SPINE.length] }));
    const planks = [[60, 520, -4], [140, 1010, 3], [-40, 760, -8], [320, 1240, 5], [380, 300, 2]] as const;
    const N = CLUTTER.length;
    return (
      <><PaperGround color={brand.creme} kind="cotton" />
        <Drop at={2} seed={1} dy={-40}><TheBook /></Drop>
        {books.map((b, i) => <Drop key={`b${i}`} at={62 + Math.round(i * 2.2)} seed={i + 40}><Cover x={b.x} y={b.y} w={170} h={240} rotate={b.r} color={b.c} seed={i + 40} /></Drop>)}
        {planks.map(([x, y, r], i) => <Drop key={`p${i}`} at={86 + i * 3} seed={i + 60}><PaperPiece color="#8A6340" seed={i + 60} rotate={r} lift={0.6} print="normal" style={{ left: x, top: y, width: 760, height: 46 }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(90deg, rgba(0,0,0,.1) 0 2px, transparent 2px 19px)" }} /></PaperPiece></Drop>)}
        {CLUTTER.map((it, i) => <Drop key={i} at={Math.round(104 + 22 * Math.pow(i / N, 0.6))} seed={i + 9}>{STUFF(it.k, it.x, it.y, it.s, it.r, it.c)}</Drop>)}
        <Drop at={127} seed={99} dy={0}><Corner /></Drop></>);
  } },
];
const Loop: React.FC<{ at: number }> = ({ at }) => <InkPath d={loopPath(402, 660, 64, 50, 3)} color={brand.rood} width={10} at={at} dur={5} seed={3} />;

/* ================================================================== */
/* 5. Jam: your A, 'bought a jar' gone, 'bought' on the labels.         */
/* ================================================================== */
const GlassJar: React.FC<{ x: number; y: number; w: number; h: number; pct: number; label: string; seed: number }> = ({ x, y, w, h, pct, label, seed }) => (
  <>
    <div style={{ position: "absolute", left: x, top: y + h * 0.08, width: w, height: h * 0.92, borderRadius: `${w * 0.2}px ${w * 0.2}px ${w * 0.1}px ${w * 0.1}px`, overflow: "hidden",
      background: "linear-gradient(90deg, rgba(255,255,255,.42), rgba(255,255,255,.12) 35%, rgba(255,255,255,.08) 65%, rgba(255,255,255,.34))", border: "6px solid rgba(255,255,255,.8)",
      boxShadow: "0 14px 24px rgba(0,0,0,.16), inset 0 0 24px rgba(255,255,255,.5)" }}>
      <PaperPiece color={brand.rood} seed={seed} lift={0} edge="torn" core={false} style={{ left: -10, top: `${(1 - pct) * 100}%`, width: w + 20, height: `${pct * 100 + 4}%` }} />
      <div style={{ position: "absolute", left: "12%", top: "8%", width: "8%", bottom: "10%", borderRadius: 20, background: "rgba(255,255,255,.55)" }} />
    </div>
    <PaperPiece color="#B68E43" seed={seed + 1} lift={0.5} radius="10px" style={{ left: x + w * 0.08, top: y, width: w * 0.84, height: h * 0.1 }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(90deg, rgba(0,0,0,.18) 0 3px, transparent 3px 9px)" }} />
    </PaperPiece>
    <Ticket x={x + w * 0.12} y={y + h * 0.36} w={w * 0.76} h={92} text={label} color={brand.creme} seed={seed + 2} size={34} shape="chamfer" />
  </>
);
const Stacked: React.FC<{ x: number; y: number; w: number; big: string; seed: number }> = ({ x, y, w, big, seed }) => (
  <PaperPiece color={brand.zwart} seed={seed} rotate={-1} lift={0.3} print="normal" style={{ left: x, top: y, width: w, height: 200 }}>
    <Txt x={0} y={14} w={w} size={110} weight={600} align="center" color={brand.creme} style={{ letterSpacing: "-0.03em" }}>{big}</Txt>
    <Txt x={0} y={142} w={w} size={38} weight={500} align="center" color={brand.creme} style={{ opacity: 0.85 }}>bought</Txt>
  </PaperPiece>
);
export const JAM3: Opt3[] = [
  { t: "'bought' inside the black labels", n: "Your A with the handwriting gone. Each black label now says it in two lines: '3%' big, 'bought' small under it, so the number reads as shoppers who bought.", C: () => (
    <><Riso color={brand.zand} />
      <Stacked x={140} y={230} w={330} big="3%" seed={1} />
      <Stacked x={600} y={230} w={350} big="30%" seed={2} />
      <GlassJar x={110} y={500} w={390} h={860} pct={0.03} label="24 flavours" seed={10} />
      <GlassJar x={580} y={500} w={390} h={860} pct={0.3} label="6 flavours" seed={20} /></>) },
  { t: "'bought' on a slip under each label", n: "The labels stay as they were; a small cream slip with 'bought' is pasted just under each one, half over the lid. Lighter touch, same reading.", C: () => (
    <><Riso color={brand.zand} />
      <Label text="3%" at={0} seed={1} size={110} style={{ left: 150, top: 230, width: 300, height: 170 }} />
      <Label text="30%" at={0} seed={2} size={110} style={{ left: 600, top: 230, width: 340, height: 170 }} />
      <Ticket x={200} y={392} w={200} h={70} text="bought" color={brand.creme} seed={3} rotate={2} size={34} shape="chamfer" />
      <Ticket x={670} y={392} w={200} h={70} text="bought" color={brand.creme} seed={4} rotate={-2} size={34} shape="chamfer" />
      <GlassJar x={110} y={500} w={390} h={860} pct={0.03} label="24 flavours" seed={10} />
      <GlassJar x={580} y={500} w={390} h={860} pct={0.3} label="6 flavours" seed={20} /></>) },
];

/* ================================================================== */
/* 6. Empty-handed: a door closing behind you. A generic bookshop,     */
/* never Morioka's.                                                     */
/* ================================================================== */
const Interior: React.FC<{ w: number; h: number; seed: number }> = ({ w, h, seed }) => (
  <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "radial-gradient(ellipse 80% 70% at 50% 35%, #F6DDA6, #C99A5C 60%, #6E4B2C)" }}>
    {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 0, top: 30 + i * (h / 4.4), opacity: 0.92 }}><Shelf x={0} y={0} w={w} h={h / 4.6} seed={seed + i} gaps={0.02} lean={0.3} back="#7A5636" plank="#5A3E26" /></div>)}
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(255,236,190,.35), transparent 70%)" }} />
  </div>
);
/** A shop door seen from outside: painted frame, a glass panel (children behind it), push bar. `open` in degrees swings it on its left hinge. */
const Door: React.FC<{ x: number; y: number; w: number; h: number; open?: number; color?: string; children?: React.ReactNode; sign?: string; seed?: number }> = ({ x, y, w, h, open = 0, color = brand.bos, children, sign, seed = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, perspective: 1600 }}>
    <div style={{ position: "absolute", inset: 0, transformOrigin: "0% 50%", transform: `rotateY(${-open}deg)`, filter: "drop-shadow(8px 10px 10px rgba(0,0,0,.35))" }}>
      <PaperPiece color={color} seed={seed} lift={0} print="normal" style={{ left: 0, top: 0, width: w, height: h }}>
        <div style={{ position: "absolute", left: w * 0.12, right: w * 0.12, top: h * 0.08, bottom: h * 0.3, overflow: "hidden", boxShadow: "inset 0 0 0 6px rgba(0,0,0,.25)" }}>
          {children}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, rgba(255,255,255,.28), transparent 30%, transparent 60%, rgba(255,255,255,.14) 70%, transparent 80%)" }} />
        </div>
        <div style={{ position: "absolute", left: w * 0.16, right: w * 0.16, bottom: h * 0.2, height: 18, borderRadius: 9, background: "linear-gradient(180deg, #EBD9A8, #9C7A3C)", boxShadow: "0 3px 3px rgba(0,0,0,.4)" }} />
        {sign && <div style={{ position: "absolute", left: w * 0.27, width: w * 0.46, top: h * 0.12, height: 80, background: brand.creme, transform: "rotate(-5deg)", boxShadow: "0 3px 4px rgba(0,0,0,.35)",
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 28, color: INK, textAlign: "center", lineHeight: 1.05 }}>{sign}</div>}
      </PaperPiece>
    </div>
  </div>
);
const Facade: React.FC<{ y: number; h: number }> = ({ y, h }) => (
  <PaperPiece color="#2F3B33" seed={30} lift={0.2} print="normal" style={{ left: -20, top: y, width: 1120, height: h }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 120, background: brand.bos }} />
    <Txt x={0} y={28} w={1120} size={62} weight={600} align="center" color={brand.creme} style={{ letterSpacing: "0.18em" }}>BOOKS</Txt>
    <div style={{ position: "absolute", left: 0, right: 0, top: 120, height: 10, background: "rgba(0,0,0,.35)" }} />
  </PaperPiece>
);
export const ASTERISK3: Opt3[] = [
  { t: "The door swings shut behind you", n: "Outside a generic bookshop at dusk: a green fascia, a warm window full of shelves, the door still swinging shut on its hinge, pen swing marks at its edge. A small black paper figure walks off along the pavement, hands empty.", C: () => (
    <><PaperGround color={NAVY} kind="card" />
      <Facade y={230} h={1100} />
      <div style={{ position: "absolute", left: 70, top: 470, width: 500, height: 660, boxShadow: "0 0 0 14px #1E2621" }}><Interior w={500} h={660} seed={11} /></div>
      <div style={{ position: "absolute", left: 640, top: 420, width: 360, height: 900, boxShadow: "0 0 0 14px #1E2621" }}><Interior w={360} h={900} seed={21} /></div>
      <Door x={640} y={420} w={360} h={900} open={28} sign="OPEN" seed={2}><Interior w={260} h={560} seed={31} /></Door>
      {[0, 1, 2].map((i) => <InkPath key={i} d={`M ${955 + i * 22} ${560 + i * 40} C ${985 + i * 22} ${700 + i * 30}, ${985 + i * 22} ${900 - i * 30}, ${955 + i * 22} ${1040 - i * 40}`} color={brand.creme} width={6} tool="paint" at={0} dur={3} seed={i + 4} />)}
      <PaperPiece color="#7C776C" seed={40} lift={0.3} style={{ left: -20, top: 1320, width: 1120, height: 200 }} />
      <Person x={420} y={1170} h={230} />
      <Ticket x={640} y={1370} w={340} h={84} text="0 books" color={brand.creme} seed={5} rotate={-3} size={38} tacks /></>) },
  { t: "The bell, the last thing you hear", n: "A close-up at the top of a shop door: a brass bell on its curled bracket still swinging, the door almost shut, a thin warm line of light down its edge. On the glass, a cream card: 'Thank you, come again.' A ticket: 'ding.'", C: () => (
    <><PaperGround color={brand.antraciet} kind="card" />
      <div style={{ position: "absolute", left: 520, top: 150, width: 20, height: 1300, background: "linear-gradient(90deg, rgba(255,210,130,0), #FFD889 45%, #FFF0C8 50%, #FFD889 55%, rgba(255,210,130,0))", filter: "blur(2px)" }} />
      <Door x={-140} y={300} w={680} h={1500} open={6} color={brand.bos} seed={2}><div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #2A3544, #1A2029)" }} /></Door>
      <PaperPiece color="#4A3828" seed={3} lift={0.4} print="normal" style={{ left: -20, top: 150, width: 1120, height: 150 }} />
      <svg style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, overflow: "visible" }}><path d="M 700 300 L 700 360 C 700 420, 780 420, 790 380" fill="none" stroke="#9C7A3C" strokeWidth={14} strokeLinecap="round" style={{ filter: "drop-shadow(0 3px 2px rgba(0,0,0,.5))" }} /></svg>
      <div style={{ position: "absolute", left: 620, top: 420, width: 180, height: 170, transformOrigin: "50% 0%", transform: "rotate(16deg)", borderRadius: "50% 50% 18% 18% / 70% 70% 14% 14%",
        background: "radial-gradient(circle at 34% 30%, #F8E7B0, #C99B45 50%, #6E5321)", filter: "drop-shadow(0 8px 8px rgba(0,0,0,.45))" }} />
      <div style={{ position: "absolute", left: 692, top: 580, width: 36, height: 36, borderRadius: 18, background: "#6E5321", transform: "rotate(16deg)" }} />
      {[0, 1].map((i) => <InkPath key={i} d={`M ${850 + i * 40} ${430 + i * 10} C ${880 + i * 40} ${480}, ${880 + i * 40} ${540}, ${850 + i * 40} ${590 - i * 10}`} color={brand.creme} width={7} tool="paint" at={0} dur={3} seed={i + 3} />)}
      <Ticket x={700} y={680} w={240} h={96} text="ding." color={brand.creme} seed={5} rotate={4} size={46} tacks />
      <div style={{ position: "absolute", left: 90, top: 820, width: 300, height: 200, background: brand.creme, transform: "rotate(-4deg)", boxShadow: "0 4px 6px rgba(0,0,0,.45)", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center",
        fontFamily: fonts.sans, fontWeight: 600, fontSize: 40, lineHeight: 1.1, color: INK }}>Thank you,<br />come again</div>
      <Ticket x={520} y={1250} w={420} h={96} text="out, empty-handed" color={brand.zand} seed={6} rotate={-2} size={38} /></>) },
  { t: "A slit of light on the pavement", n: "Night. The shop is a dark paper block, the door all but shut. One wedge of warm light still spills out across the pavement, and in it a small figure walking away, hands empty, its shadow long.", C: () => (
    <><PaperGround color="#1B1F29" kind="card" />
      <PaperPiece color="#262B36" seed={1} lift={0.3} print="normal" style={{ left: -20, top: 140, width: 1120, height: 960 }}>
        <Txt x={0} y={90} w={1120} size={54} weight={600} align="center" color="#4A5160" style={{ letterSpacing: "0.2em" }}>BOOKS</Txt>
      </PaperPiece>
      <div style={{ position: "absolute", left: 500, top: 420, width: 26, height: 680, background: "linear-gradient(90deg, #FFE6A8, #FFF4D6 50%, #FFE6A8)", boxShadow: "0 0 30px rgba(255,220,150,.6)" }} />
      <Door x={526} y={420} w={300} h={680} open={2} color="#2F3B33" seed={2}><div style={{ position: "absolute", inset: 0, background: "#141821" }} /></Door>
      <PaperPiece color="#3A3F48" seed={3} lift={0.1} style={{ left: -20, top: 1100, width: 1120, height: 440 }} />
      <div style={{ position: "absolute", left: 0, top: 1100, width: 1080, height: 440, clipPath: "polygon(500px 0, 526px 0, 980px 440px, 180px 440px)", background: "linear-gradient(180deg, rgba(255,226,160,.95), rgba(255,206,120,.55))", mixBlendMode: "screen" }} />
      <div style={{ position: "absolute", left: 510, top: 1300, width: 40, height: 200, background: "rgba(0,0,0,.45)", transform: "skewX(-18deg)", transformOrigin: "50% 0%", filter: "blur(3px)" }} />
      <Person x={470} y={1150} h={170} color={brand.zwart} />
      <Ticket x={600} y={1210} w={380} h={86} text="empty-handed" color={brand.creme} seed={4} rotate={-3} size={38} tacks /></>) },
  { t: "From inside: the door, the street", n: "We stay in the shop. Shelves either side, the door just closed in the middle, its glass showing the blue street outside and you, small, walking off with nothing. A 'come again' card still swinging on the glass.", C: () => (
    <><PaperGround color={brand.creme} kind="cotton" />
      <div style={{ position: "absolute", left: 0, top: 120, width: 300, height: 1360, filter: "drop-shadow(6px 0 10px rgba(0,0,0,.3))" }}>{[0, 1, 2, 3, 4].map((i) => <Shelf key={i} x={0} y={i * 272} w={300} h={272} seed={70 + i} gaps={0.04} lean={0.5} />)}</div>
      <div style={{ position: "absolute", left: 780, top: 120, width: 300, height: 1360, filter: "drop-shadow(-6px 0 10px rgba(0,0,0,.3))" }}>{[0, 1, 2, 3, 4].map((i) => <Shelf key={i} x={0} y={i * 272} w={300} h={272} seed={80 + i} gaps={0.04} lean={0.5} />)}</div>
      <Door x={340} y={300} w={400} h={1060} color={brand.bos} seed={2}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #8DB3C9, #5D7F96 70%, #7C776C 70%, #6B675F)" }} />
        <Person x={150} y={420} h={130} color={brand.zwart} />
      </Door>
      <div style={{ position: "absolute", left: 420, top: 430, width: 240, height: 150, background: brand.wit, transform: "rotate(7deg)", transformOrigin: "50% 0", boxShadow: "0 4px 6px rgba(0,0,0,.3)",
        display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 34, lineHeight: 1.1, color: INK }}>come<br />again</div>
      <InkPath d="M 680 470 C 700 500, 700 540, 680 570" color={pen} width={6} tool="pen" at={0} dur={3} seed={3} />
      <Ticket x={330} y={1370} w={420} h={90} text="you know the feeling" color={brand.antraciet} seed={4} rotate={-2} size={34} tacks /></>) },
];

/* ================================================================== */
/* 7. Morioka: your E on squared paper, thicker marker, a sheet under. */
/* ================================================================== */
export const MoriokaChain: React.FC<{ mk?: string }> = ({ mk = BALLPOINT }) => (
  <>
    <Snap src="map-ginza-1946.jpg" x={60} y={160} w={520} h={480} zoom={2.4} pos="51.5% 32%" seed={1} rotate={-3} />
    <Sticker x={322} y={398} d={34} />
    <Tape x={80} y={150} rotate={-28} seed={11} /><Tape x={520} y={150} rotate={24} seed={12} />
    <Snap src="store/building.jpg" x={600} y={300} w={410} h={590} seed={2} rotate={3} pos="50% 40%" />
    <Tape x={760} y={286} rotate={-6} seed={13} />
    <Snap src="store/room.jpg" x={90} y={760} w={520} h={680} seed={3} rotate={-2} />
    <Tape x={300} y={746} rotate={4} seed={14} />
    <InkPath d={`M 350 410 C 480 420, 560 360, 640 380`} color={mk} width={12} at={0} dur={3} seed={4} />
    <InkPath d={loopPath(920, 790, 74, 62, 2)} color={brand.rood} width={15} at={0} dur={3} seed={5} />
    <InkPath d={`M 870 840 C 780 900, 700 900, 600 930`} color={mk} width={12} at={0} dur={3} seed={6} />
    <Cover x={720} y={1080} w={200} h={290} seed={7} rotate={5} />
    <InkPath d={`M 450 1180 C 560 1220, 620 1240, 700 1220`} color={mk} width={12} at={0} dur={3} seed={8} />
    {H("Ginza", 110, 636, 72, mk, -3)}{H("1929", 850, 900, 72, mk, 2)}{H("one room", 110, 1436, 66, mk, -2)}{H("one book", 740, 1376, 66, mk, -3)}
  </>
);
export const MORIOKA3: Opt3[] = [
  { t: "Squared paper on squared paper", n: "Your E on a sheet of blue squared paper, with a second, coarser green grid sheet under it turned 3°. Marker lines and the red loop about twice as thick, real tape on every print, the handwriting bigger.", C: () => (
    <><PaperGround color={brand.zand} kind="kraft" />
      <GridSheet x={-120} y={-60} w={1320} h={2040} rotate={3} color="#F2F4EC" line="rgba(60,130,90,.4)" cell={64} major seed={2} lift={0.3} />
      <GridSheet x={60} y={100} w={960} h={1420} rotate={-0.6} color={brand.wit} cell={36} major seed={3} deck />
      <MoriokaChain /></>) },
  { t: "Squared paper on newsprint", n: "The squared sheet on top of an old newspaper page, turned 3°, the columns showing at the edges. Thick marker, red loop, tape.", C: () => (
    <><PaperGround color="#EAE4D4" kind="card" />
      <div style={{ position: "absolute", inset: 0, transform: "rotate(3deg) scale(1.12)" }}>
        <Ghost src={NEWS.tammany} x={-80} y={-60} width={1240} rotate={0} opacity={0.75} />
        <Ghost src={NEWS.glasgow} x={-80} y={1060} width={1240} rotate={0} opacity={0.75} />
      </div>
      <GridSheet x={40} y={70} w={1000} h={1460} rotate={-0.8} color="#FBFBF6" cell={36} major seed={3} deck />
      <MoriokaChain /></>) },
  { t: "Exercise-book squares, red margin", n: "A school maths sheet: small squares, a red margin line, holes punched down the side, over a second squared sheet turned 3°. The chain on top, marker in black this time.", C: () => (
    <><PaperGround color={brand.mauve50} kind="card" />
      <GridSheet x={-60} y={20} w={1200} h={1900} rotate={3} color="#EEF1F3" cell={46} seed={4} lift={0.3} />
      <GridSheet x={30} y={70} w={1020} h={1460} rotate={-0.5} color={brand.wit} line="rgba(90,110,150,.32)" cell={30} seed={5} />
      <div style={{ position: "absolute", left: 118, top: 70, width: 4, height: 1460, background: "rgba(200,40,50,.55)", transform: "rotate(-0.5deg)" }} />
      {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: "absolute", left: 56, top: 180 + i * 230, width: 30, height: 30, borderRadius: 15, background: brand.mauve50, boxShadow: "inset 0 2px 3px rgba(0,0,0,.35)" }} />)}
      <MoriokaChain mk={brand.zwart} /></>) },
];

/* ================================================================== */
/* 11. The turn: your A, every book cut from paper.                     */
/* ================================================================== */
type Pal = (c: string, k: number) => string;
const PaperBooks: React.FC<{ w: number; h: number; seed: number; gaps?: number; lean?: number; labels?: boolean; pal?: Pal }> = ({ w, h, seed, gaps = 0.1, lean = 0.7, labels = true, pal }) => {
  const items = plan(w, h - 20, seed, gaps, lean).map((it, n) => !pal ? it
    : it.kind === "book" ? { ...it, c: pal(it.c, seed * 7 + n) }
    : it.kind === "stack" ? { ...it, books: it.books.map((b, m) => ({ ...b, c: pal(b.c, seed * 7 + n * 3 + m) })) } : it);
  return (
    <>
      {items.map((it, i) => {
        if (it.kind === "gap") return null;
        if (it.kind === "stack") {
          let b = 16;
          return <React.Fragment key={i}>{it.books.map((bk, k) => { const top = h - b - bk.h; b += bk.h;
            return <PaperPiece key={k} color={bk.c} seed={seed * 13 + i * 5 + k} lift={0.3} rotate={(rand(seed + i + k) - 0.5) * 2} print="normal" style={{ left: it.x + k * 4, top, width: bk.w, height: bk.h - 1 }}>
              {labels && <div style={{ position: "absolute", left: bk.w * 0.2, width: bk.w * 0.55, top: "22%", bottom: "22%", background: lum(bk.c) < 0.5 ? brand.creme : brand.antraciet, opacity: 0.85 }} />}
            </PaperPiece>; })}</React.Fragment>;
        }
        const k = lum(it.c) < 0.5 ? brand.creme : brand.antraciet;
        return (
          <div key={i} style={{ position: "absolute", left: it.x, top: h - 16 - it.h, width: it.w, height: it.h, transformOrigin: "100% 100%", transform: `rotate(${it.lean}deg)` }}>
            <PaperPiece color={it.c} seed={seed * 17 + i} lift={0.28} fibre={0.75} print="normal" style={{ left: 0, top: 0, width: it.w - 1, height: it.h }}>
              {labels && <div style={{ position: "absolute", left: "18%", right: "18%", top: "16%", height: "34%", background: k, opacity: 0.9, boxShadow: "0 1px 1px rgba(0,0,0,.3)",
                writingMode: "vertical-rl", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", fontFamily: fonts.sans, fontWeight: 600, fontSize: Math.max(8, Math.min(13, it.w * 0.3)), color: it.c, whiteSpace: "nowrap" }}>{it.t.split(" ").slice(-1)[0]}</div>}
              {it.band > 0 && <div style={{ position: "absolute", left: 0, right: 0, bottom: "10%", height: 4, background: k, opacity: 0.7 }} />}
            </PaperPiece>
          </div>);
      })}
    </>
  );
};
const CUBBY = (cols: number, rows: number, cw: number, ch: number, t: number) => {
  const W = cols * cw + t, Ht = rows * ch + t;
  let d = "M 0 0 L 100 0 L 100 100 L 0 100 Z";
  for (let i = 0; i < cols * rows; i++) {
    const x = ((t + (i % cols) * cw) / W) * 100, y = ((t + Math.floor(i / cols) * ch) / Ht) * 100, w = ((cw - t) / W) * 100, h = ((ch - t) / Ht) * 100;
    d += ` M ${x.toFixed(3)} ${y.toFixed(3)} L ${(x + w).toFixed(3)} ${y.toFixed(3)} L ${(x + w).toFixed(3)} ${(y + h).toFixed(3)} L ${x.toFixed(3)} ${(y + h).toFixed(3)} Z`;
  }
  return d;
};
type Lit = { glow: [string, string, string]; stand: string; book: string; shade: string };
const LIT: Lit = { glow: ["#FFF1CF", "#E8D5AE", "#B9A27D"], stand: "#6B4F35", book: brand.geel, shade: brand.creme };
const PaperLit: React.FC<{ w: number; h: number; lit?: Lit }> = ({ w, h, lit = LIT }) => (
  <>
    <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 60% 55% at 50% 34%, ${lit.glow[0]}, ${lit.glow[1]} 55%, ${lit.glow[2]})` }} />
    <PaperPiece color={brand.antraciet} seed={81} lift={0.1} style={{ left: w / 2 - 2, top: 0, width: 4, height: h * 0.24 }} />
    <Shape x={w / 2 - 32} y={h * 0.24} w={64} h={30} color={lit.shade} seed={82} lift={0.4} d="M 30 0 L 70 0 L 100 100 L 0 100 Z" />
    <PaperPiece color={lit.stand} seed={83} lift={0.4} style={{ left: w / 2 - 46, top: h * 0.8, width: 92, height: h * 0.08 }} />
    <Cover x={w / 2 - 40} y={h * 0.42} w={80} h={h * 0.39} color={lit.book} seed={84} ink={INK} title="One" />
  </>
);
export type CaseLook = { back: string; frame: string; pal?: Pal; lit?: Lit; shade?: string };
export const PaperCase: React.FC<{ x: number; y: number; cols: number; rows: number; cw: number; ch: number; special: number; seed: number; labels?: boolean; look?: CaseLook }> = ({ x, y, cols, rows, cw, ch, special, seed, labels = true, look }) => {
  const t = 18, W = cols * cw + t, Ht = rows * ch + t;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: W, height: Ht }}>
      <PaperPiece color={look?.back ?? "#3E2E22"} seed={seed} lift={0.9} print="normal" style={{ left: 0, top: 0, width: W, height: Ht }} />
      {Array.from({ length: cols * rows }).map((_, i) => {
        const cx = t + (i % cols) * cw, cy = t + Math.floor(i / cols) * ch;
        return (
          <div key={i} style={{ position: "absolute", left: cx, top: cy, width: cw - t, height: ch - t, overflow: "hidden" }}>
            {i === special ? <PaperLit w={cw - t} h={ch - t} lit={look?.lit} /> : <PaperBooks w={cw - t} h={ch - t} seed={seed * 31 + i} gaps={0.12 + rand(seed + i) * 0.14} labels={labels} pal={look?.pal} />}
            <div style={{ position: "absolute", inset: 0, boxShadow: look?.shade ?? "inset 0 10px 14px rgba(0,0,0,.45), inset 6px 0 10px rgba(0,0,0,.25)", pointerEvents: "none" }} />
          </div>);
      })}
      <Shape x={0} y={0} w={W} h={Ht} evenodd color={look?.frame ?? "#9A7148"} seed={seed + 1} lift={0.6} d={CUBBY(cols, rows, cw, ch, t)}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,.07) 0 2px, transparent 2px 13px)" }} />
      </Shape>
    </div>
  );
};
export const TURN3: Opt3[] = [
  { t: "Your A, all cut paper", n: "The same 20-cubby case, but every book is now a cut piece of coloured paper with its own edge and shadow, a pasted label for the title, and the case itself is cut card laid over dark backing. The lit cubby is paper too: lamp, stand, yellow book.", C: () => (
    <><Riso color={brand.tintCreme} />
      <PaperCase x={40} y={190} cols={4} rows={5} cw={245} ch={220} special={13} seed={7} />
      <InkPath d={loopPath(416, 969, 150, 135, 3)} color={brand.rood} width={13} at={0} dur={4} seed={3} />
      {H("this one", 600, 1330, 64, pen, -3)}</>) },
  { t: "Bigger cubbies, bigger paper", n: "A 3 by 4 case so each paper book is bigger and its cut edge and fibre read clearly on a phone. Plain paper spines without labels, just a band here and there; the lit cubby looped in red.", C: () => (
    <><Riso color={brand.tintCreme} />
      <PaperCase x={51} y={170} cols={3} rows={4} cw={320} ch={290} special={7} seed={9} labels={false} />
      <InkPath d={loopPath(540, 904, 190, 170, 4)} color={brand.rood} width={13} at={0} dur={4} seed={4} />
      {H("this one", 640, 1350, 64, pen, -3)}</>) },
];

/* ================================================================== */
/* 12. The landing: one photo of the shop, centred, on layered cream.   */
/* ================================================================== */
const Layers: React.FC<{ seed: number }> = ({ seed }) => (
  <>
    <PaperGround color={brand.creme} kind="cotton" seed={seed} />
    <Sheet x={110} y={190} w={860} h={1240} color={brand.tintCreme} kind="cotton" rotate={2.2} seed={seed + 1} lift={0.35} />
    <Sheet x={130} y={210} w={820} h={1200} color={brand.wit} kind="cotton" rotate={-1.4} seed={seed + 2} lift={0.4} />
  </>
);
export const LANDING3: Opt3[] = [
  { t: "The shopfront, someone in the door", n: "Just the shop: the lit shopfront at night with a person standing in its doorway, one print with a white border, dead centre, on two cotton sheets (warm white and cream) laid slightly crooked on a cream ground. Nothing else.", C: () => (
    <><Layers seed={1} /><Snap src="store/door-night.jpg" x={210} y={380} w={660} h={820} border={22} seed={4} rotate={0.6} paper={brand.wit} /></>) },
  { t: "Through the open door", n: "The same layers, the print looking in through the open glass door: the room, the counter, the stand. Square-ish, a bit smaller, more cream around it.", C: () => (
    <><Layers seed={2} /><Snap src="store/storefront.jpg" x={240} y={470} w={600} h={660} border={20} seed={5} rotate={-0.8} paper={brand.wit} /></>) },
  { t: "The whole 1929 building", n: "The building at dusk, tall and narrow, centred on the stack, so the shop is the lit window at its foot. Quietest of the four.", C: () => (
    <><Layers seed={3} /><Snap src="store/building.jpg" x={290} y={300} w={500} h={980} border={20} seed={6} rotate={0.4} paper={brand.wit} pos="50% 45%" /></>) },
  { t: "Deckled stack, a visitor inside", n: "Three deckle-edged sheets fanned under one print: a visitor standing in the room, looking at the wall. The softest version: more paper, more air.", C: () => (
    <><PaperGround color={brand.creme} kind="cotton" seed={4} />
      <Sheet x={120} y={240} w={840} h={1160} color={brand.tintCreme} kind="cotton" rotate={-3.5} seed={7} lift={0.3} />
      <Sheet x={130} y={230} w={820} h={1170} color="#FFFDF6" kind="cotton" rotate={2.5} seed={8} lift={0.35} />
      <Sheet x={150} y={250} w={780} h={1130} color={brand.wit} kind="cotton" rotate={-0.6} seed={9} lift={0.4} />
      <Snap src="store/room-visitor.jpg" x={250} y={440} w={580} h={740} border={18} seed={10} rotate={0.5} paper={brand.wit} /></>) },
];

/* ================================================================== */
/* 10. The point, as infographics: A vs B, diagrams.                    */
/* ================================================================== */
const Room: React.FC<{ x: number; y: number; w: number; h: number; c: string; wd?: number }> = ({ x, y, w, h, c, wd = 7 }) => (
  <>
    <InkPath d={polyline([[x + w * 0.38, y + h], [x, y + h], [x, y], [x + w, y], [x + w, y + h], [x + w * 0.62, y + h]], 2)} color={c} width={wd} tool="paint" at={0} dur={2} seed={x} />
    <div style={{ position: "absolute", left: x + w * 0.42, top: y + h * 0.42, width: w * 0.16, height: h * 0.14, background: c, opacity: 0.85 }} />
    <div style={{ position: "absolute", left: x + w * 0.47, top: y + h * 0.44, width: w * 0.06, height: h * 0.09, background: brand.rood }} />
  </>
);
export const POINT3: Opt3[] = [
  { t: "A vs B, the comparison table", n: "Cream card, two columns: 'Most stores' and 'Morioka'. Rows: what you see (shelves of everything / one book), what's designed (the product / the room), what changes (stock / the whole room, weekly). A candle heads one column, a room plan the other.", C: () => {
    const rows: [string, string, string][] = [["You see", "shelves of everything", "one book"], ["Designed", "the product", "the room"], ["Changes", "the stock", "the whole room, weekly"]];
    return (
      <><PaperGround color={brand.antraciet} kind="card" />
        <Sheet x={60} y={170} w={960} h={1250} color={brand.creme} kind="cotton" seed={1} deck={false} lift={0.6}>
          <div style={{ position: "absolute", left: 480, top: 60, width: 3, bottom: 60, background: INK, opacity: 0.8 }} />
          <Txt x={40} y={330} w={420} size={52} weight={600} align="center">Most stores</Txt>
          <Txt x={500} y={330} w={420} size={52} weight={600} align="center" color={brand.rood}>Morioka</Txt>
          {rows.map(([k, a, b], i) => <React.Fragment key={k}>
            <div style={{ position: "absolute", left: 40, right: 40, top: 430 + i * 250, height: 2, background: INK, opacity: 0.3 }} />
            <Txt x={60} y={446 + i * 250} w={380} size={24} align="left" style={{ letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.6 }}>{k}</Txt>
            <Txt x={60} y={510 + i * 250} w={380} size={44} align="center">{a}</Txt>
            <Txt x={520} y={510 + i * 250} w={380} size={44} align="center" weight={600}>{b}</Txt></React.Fragment>)}
        </Sheet>
        <div style={{ position: "absolute", left: 240, top: 230 }}><Pillar x={0} y={0} s={0.9} /></div>
        <Room x={660} y={240} w={200} h={170} c={INK} wd={6} /></>);
  } },
  { t: "Where the design goes: rings", n: "Two target diagrams on sky blue. Rings: the object, the shelf, the room. Most stores colour in the middle ring (the candle); Morioka colours in the outer ring (the room) and leaves a single book in the centre.", C: () => {
    const Rings: React.FC<{ cx: number; cy: number; hit: 0 | 2; title: string; c: string }> = ({ cx, cy, hit, title, c }) => (
      <>
        {[230, 150, 72].map((r, i) => (
          <PaperPiece key={r} color={(2 - i) === hit ? c : i === 2 ? brand.wit : brand.creme} seed={cx + i} radius="50%" lift={0.4} print="normal" style={{ left: cx - r, top: cy - r, width: r * 2, height: r * 2 }} />))}
        {hit === 0 ? <div style={{ position: "absolute", left: cx - 60, top: cy - 120 }}><Pillar x={0} y={0} s={0.8} /></div> : <Cover x={cx - 30} y={cy - 44} w={60} h={88} seed={cx} />}
        <Txt x={cx - 400} y={cy - 310} w={800} size={46} weight={600} align="center" color={INK}>{title}</Txt>
        <Txt x={cx + 128} y={cy + 150} w={120} size={28} weight={500} color={INK}>room</Txt>
        <Txt x={cx + 74} y={cy + 84} w={120} size={28} weight={500} color={INK}>shelf</Txt>
      </>);
    return (
      <><Riso color={brand.hemel} />
        <Rings cx={540} cy={560} hit={0} title="Most stores design the object" c={brand.oranje} />
        <Rings cx={540} cy={1180} hit={2} title="Morioka designs the room" c={brand.rood} /></>);
  } },
  { t: "The equation cards", n: "Three rows of cut-paper sums on olive: candle + gallery = art. Candle + garage = trash. One book + a designed room = a destination. The last row is the big one, in yellow.", C: () => {
    const Row: React.FC<{ y: number; a: React.ReactNode; b: React.ReactNode; res: string; big?: boolean }> = ({ y, a, b, res, big }) => (
      <>
        <PaperPiece color={big ? brand.geel : brand.creme} seed={y} lift={0.5} print="normal" style={{ left: 60, top: y, width: 960, height: big ? 360 : 280 }} />
        <div style={{ position: "absolute", left: 90, top: y + 20, width: 220, height: big ? 320 : 240 }}>{a}</div>
        <Txt x={300} y={y + (big ? 130 : 90)} w={60} size={90} weight={600} align="center">+</Txt>
        <div style={{ position: "absolute", left: 380, top: y + 30, width: 240, height: big ? 300 : 220, overflow: "hidden" }}>{b}</div>
        <Txt x={620} y={y + (big ? 130 : 90)} w={70} size={90} weight={600} align="center">=</Txt>
        <Txt x={700} y={y + (big ? 140 : 105)} w={300} size={big ? 58 : 54} weight={600}>{res}</Txt>
      </>);
    return (
      <><Riso color={brand.olijf} />
        <Row y={160} a={<div style={{ position: "absolute", left: 60, top: 40 }}><Pillar x={0} y={0} s={0.9} /></div>} b={<Gallery plinth={false} />} res="art" />
        <Row y={480} a={<div style={{ position: "absolute", left: 60, top: 40 }}><Pillar x={0} y={0} s={0.9} /></div>} b={<Photo src="garage-halftone.png" pos="50% 60%" />} res="trash" />
        <Row y={800} big a={<Cover x={50} y={40} w={150} h={220} seed={3} />} b={<Photo src="store/room.jpg" pos="50% 55%" />} res="a destination" /></>);
  } },
  { t: "Two flow diagrams", n: "Terracotta and dark green on cream. Top, most stores: product → shelf → till, a straight line that ends. Bottom, Morioka: one book → the room → a visit → next week's book, a loop that keeps going.", C: () => {
    const Box: React.FC<{ x: number; y: number; t: string; c: string; w?: number }> = ({ x, y, t, c, w = 260 }) => <Ticket x={x} y={y} w={w} h={100} text={t} color={c} seed={x + y} size={36} shape="chamfer" />;
    return (
      <><PaperGround color={brand.creme} kind="cotton" />
        <Txt x={80} y={170} size={50} weight={600} color={brand.terracotta}>Most stores</Txt>
        <Box x={60} y={270} t="product" c={brand.terracotta} /><Box x={410} y={270} t="shelf" c={brand.terracotta} /><Box x={760} y={270} t="till" c={brand.terracotta} />
        <InkPath d={arrowPath(330, 320, 400, 320, 0.1, 22)} color={INK} width={7} at={0} dur={2} seed={1} />
        <InkPath d={arrowPath(680, 320, 750, 320, 0.1, 22)} color={INK} width={7} at={0} dur={2} seed={2} />
        <Txt x={760} y={390} w={260} size={30} align="center" style={{ opacity: 0.6 }}>end</Txt>
        <div style={{ position: "absolute", left: 60, right: 60, top: 520, height: 3, background: INK, opacity: 0.25 }} />
        <Txt x={80} y={580} size={50} weight={600} color={brand.bos}>Morioka</Txt>
        <Box x={400} y={680} t="one book" c={brand.bos} w={280} />
        <Box x={700} y={930} t="the room" c={brand.bos} />
        <Box x={400} y={1180} t="a visit" c={brand.bos} w={280} />
        <Box x={100} y={930} t="next week's book" c={brand.bos} w={300} />
        <InkPath d="M 690 760 C 790 780, 830 840, 830 920" color={INK} width={7} at={0} dur={2} seed={3} />
        <InkPath d="M 830 1040 C 830 1130, 780 1190, 690 1220" color={INK} width={7} at={0} dur={2} seed={4} />
        <InkPath d="M 390 1220 C 290 1200, 250 1130, 250 1040" color={INK} width={7} at={0} dur={2} seed={5} />
        <InkPath d={arrowPath(250, 920, 390, 740, 0.25, 24)} color={INK} width={7} at={0} dur={2} seed={6} />
        <Txt x={420} y={970} w={240} size={34} align="center" color={brand.bos} weight={600}>every week</Txt></>);
  } },
  { t: "The map of shops: one dot", n: "A 2×2 on graph paper. Across: one thing → everything on sale. Up: generic room → designed room. Grey stickers crowd the bottom right (most stores). One red sticker sits alone top left: Morioka.", C: () => {
    const X = 130, Y = 300, S = 820;
    return (
      <><PaperGround color={brand.wit} kind="card" />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(120,170,140,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(120,170,140,.3) 1px, transparent 1px)", backgroundSize: "40px 40px", mixBlendMode: "multiply" }} />
        <InkPath d={`M ${X} ${Y + S / 2} L ${X + S} ${Y + S / 2} M ${X + S / 2} ${Y} L ${X + S / 2} ${Y + S}`} color={INK} width={7} at={0} dur={2} seed={1} />
        <Txt x={X} y={Y + S / 2 + 16} size={30} weight={500}>one thing</Txt>
        <Txt x={X + S - 260} y={Y + S / 2 + 16} w={260} size={30} weight={500} align="right">everything</Txt>
        <Txt x={X + S / 2 + 16} y={Y - 10} size={30} weight={500}>designed room</Txt>
        <Txt x={X + S / 2 + 16} y={Y + S - 30} size={30} weight={500}>generic room</Txt>
        {Array.from({ length: 34 }).map((_, i) => <Sticker key={i} x={X + S * (0.58 + rand(i * 5) * 0.36)} y={Y + S * (0.58 + rand(i * 5 + 1) * 0.36)} d={30} color="#A9A49B" />)}
        <Sticker x={X + S * 0.18} y={Y + S * 0.16} d={50} />
        <Ticket x={X + S * 0.18 + 40} y={Y + S * 0.16 - 44} w={250} h={84} text="Morioka" color={brand.rood} seed={3} rotate={-3} size={38} tacks />
        <Ticket x={X + S * 0.55} y={Y + S + 30} w={330} h={84} text="most stores" color={brand.zand} seed={4} rotate={2} size={36} /></>);
  } },
];

void Notebook; void Tape;
