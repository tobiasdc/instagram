// Round 2 options, beats 9 to 12. Format per option: { t: title, n: note, C: frame }; the picker reads t and n from this file.
import React from "react";
import { brand, fonts, light } from "../../../style/theme";
import { PaperPiece, PaperLetters } from "../../../style/paper";
import { InkPath, loopPath, polyline, arrowPath, Tape } from "../../../style/marks";
import { rand } from "../../../style/time";
import { Img } from "remotion";
import { Hand } from "../OneBook";
import { Ground, INK, BALLPOINT, img } from "./kit";
import { Opt } from "./beatsA";
import { STUFF } from "./r2a";
import { Riso, Photo, Snap, OrnateFrame, Ticket, YearTag, Sticker, Starburst, Strip, Shape, Cover, Shelf, Bookcase, Pillar, Gallery, NAVY, AESOP } from "./kit2";

const pen = BALLPOINT;
const H = (text: string, x: number, y: number, size = 60, color: string = pen, rotate = 0) => <Hand text={text} at={0} style={{ left: x, top: y, fontSize: size, transform: `rotate(${rotate}deg)`, whiteSpace: "nowrap" }} color={color} />;
const QUOTE = "“If I put this candle in an all-white gallery space, it looks like a piece of art. If I put it in a garage, it looks like a piece of trash.”";
/** The candle, placed inside a frame's picture (coordinates inside the frame). */
const InFrame: React.FC<{ children: React.ReactNode; x: number; y: number; s?: number }> = ({ children, x, y, s = 1 }) => (
  <>{children}<div style={{ position: "absolute", left: x, top: y }}><Pillar x={0} y={0} s={s} /></div></>
);
const Garage: React.FC = () => <Photo src="garage-halftone.png" pos="50% 60%" />;

/* 9. Virgil: "...If I put this candle in an all-white gallery space, it looks like a piece of art. If I put it in a garage, it looks like a piece of trash." In the Frey style, the candle moving through rooms. */
export const VIRGIL2: Opt[] = [
  { t: "Gallery frame, garage frame", n: "Frey board in navy: Abloh small in an oval frame with his line on a ticket, then the same paper candle in a gilt gallery frame and in a black garage frame, a dotted pen route between them. Tickets: 'art' and 'trash'.", C: () => (
    <><Riso color={NAVY} />
      <OrnateFrame x={60} y={150} w={290} h={370} oval tone="wood" seed={1}><Photo src="abloh-halftone.png" pos="50% 20%" /></OrnateFrame>
      <Ticket x={380} y={180} w={640} h={310} text={QUOTE} color={brand.creme} seed={2} rotate={1.5} size={34} weight={500} tacks align="left" />
      <OrnateFrame x={60} y={600} w={470} h={560} tone="gold" seed={3}><InFrame x={170} y={190} s={1.1}><Gallery plinth={false} /></InFrame></OrnateFrame>
      <OrnateFrame x={560} y={660} w={460} h={540} tone="black" seed={4} rotate={2}><InFrame x={170} y={200} s={1.1}><Garage /></InFrame></OrnateFrame>
      <InkPath d="M 400 900 C 470 860, 560 860, 700 940" color={brand.creme} width={6} tool="paint" at={0} dur={3} seed={5} />
      <Ticket x={110} y={1200} w={330} h={92} text="a piece of art" color={brand.creme} seed={6} rotate={-3} size={36} tacks />
      <Ticket x={620} y={1240} w={350} h={92} text="a piece of trash" color={brand.zand} seed={7} rotate={2} size={36} tacks />
      <Strip x={-30} y={560} w={300} h={40} color={brand.terracotta} rotate={-6} seed={8} /></>) },
  { t: "The candle's tour", n: "Four framed rooms in a zigzag on a dark green board: gallery, the shop room, a kitchen counter, a garage. The same candle stands in each, a pen route with arrows carries it from room to room. Only the first and last are named, as in the quote.", C: () => {
    const R: [number, number, number, number, "gold" | "wood" | "silver" | "black", React.ReactNode, string][] = [
      [70, 150, 440, 480, "gold", <Gallery key="g" plinth={false} />, "art"], [570, 300, 440, 480, "wood", <Photo key="r" src="store/room.jpg" pos="50% 60%" />, "?"],
      [70, 820, 440, 480, "silver", <Photo key="d" src="store/desk.jpg" pos="50% 60%" />, "?"], [570, 960, 440, 480, "black", <Garage key="ga" />, "trash"],
    ];
    return (
      <><Riso color={brand.bos} />
        <InkPath d={`M 420 420 C 520 420, 560 460, 640 520 M 760 700 C 700 800, 560 860, 420 960 M 420 1160 C 540 1200, 600 1220, 680 1200`} color={brand.creme} width={6} tool="paint" at={0} dur={3} seed={1} />
        {R.map(([x, y, w, h, t, kid, l], i) => (
          <React.Fragment key={i}>
            <OrnateFrame x={x} y={y} w={w} h={h} tone={t} seed={10 + i} rotate={(rand(i) - 0.5) * 3}><InFrame x={w / 2 - 90} y={h / 2 - 90}>{kid}</InFrame></OrnateFrame>
            <Ticket x={x + w - 210} y={y + h - 60} w={180} h={74} text={l} color={l === "?" ? brand.zand : brand.creme} seed={20 + i} rotate={(rand(i + 4) - 0.5) * 8} size={34} tacks />
          </React.Fragment>))}
        <Ticket x={640} y={170} w={300} h={80} text="same candle" color={brand.geel} seed={30} rotate={-4} size={34} /></>);
  } },
  { t: "Abloh, framed, his words on a ticket", n: "Abloh's halftone in a big gilt oval on dark mauve, the whole quote on a long cream ticket with brass tacks, the candle on a little white plinth in front, a typed name tag.", C: () => (
    <><Riso color={brand.mauve800} />
      <OrnateFrame x={170} y={150} w={740} h={860} oval tone="gold" seed={1}><Photo src="abloh-halftone.png" pos="50% 22%" /></OrnateFrame>
      <YearTag x={120} y={150} text="Virgil Abloh" size={38} seed={2} rotate={-5} />
      <PaperPiece color={brand.wit} seed={3} lift={0.6} style={{ left: 790, top: 890, width: 200, height: 170 }} />
      <Pillar x={850} y={740} s={0.8} />
      <Ticket x={70} y={1060} w={940} h={330} text={QUOTE} color={brand.creme} seed={4} rotate={-1} size={42} weight={500} shape="chamfer" tacks align="left" />
      <Strip x={700} y={120} w={380} h={40} color={brand.olijf} rotate={8} seed={5} /></>) },
  { t: "Same candle, two price tags", n: "The candle in a gallery frame with a swing tag reading ¥120,000, and in a garage frame with one reading ¥100. Deep red board, torn sand strip. The room sets the price, not the candle.", C: () => (
    <><Riso color={brand.donkerrood} />
      <OrnateFrame x={140} y={150} w={800} h={560} tone="gold" seed={1}><InFrame x={320} y={170} s={1.2}><Gallery plinth={false} /></InFrame></OrnateFrame>
      <Ticket x={640} y={500} w={300} h={120} shape="tag" text="¥120,000" sub="gallery" color={brand.creme} seed={2} rotate={-8} size={44} />
      <OrnateFrame x={140} y={790} w={800} h={560} tone="black" seed={3} rotate={1}><InFrame x={320} y={180} s={1.2}><Garage /></InFrame></OrnateFrame>
      <Ticket x={640} y={1140} w={300} h={120} shape="tag" text="¥100" sub="garage" color={brand.zand} seed={4} rotate={6} size={44} />
      <Strip x={-20} y={720} w={600} h={44} color={brand.zand} rotate={-3} seed={5} /></>) },
  { t: "The candle stays, the rooms turn", n: "A big cut-paper candle in the middle of the navy board, four framed rooms around it: gallery, the shop's room, a book stall, a garage. Yellow paint arrows out from the candle; 'art' and 'trash' at the two ends.", C: () => (
    <><Riso color={NAVY} />
      <OrnateFrame x={60} y={150} w={430} h={470} tone="gold" seed={1}><Gallery /></OrnateFrame>
      <OrnateFrame x={590} y={170} w={430} h={470} oval tone="wood" seed={2}><Photo src="store/room.jpg" /></OrnateFrame>
      <OrnateFrame x={60} y={950} w={430} h={470} oval tone="silver" seed={3}><Photo src="bookshop-halftone.png" /></OrnateFrame>
      <OrnateFrame x={590} y={930} w={430} h={470} tone="black" seed={4}><Garage /></OrnateFrame>
      {[[470, 720, 380, 560], [610, 720, 700, 560], [470, 900, 380, 1000], [610, 900, 700, 1000]].map(([a, b, c, d], i) => <InkPath key={i} d={arrowPath(a, b, c, d, 0.1, 24)} color={brand.geel} width={9} tool="paint" at={0} dur={3} seed={i + 5} />)}
      <Pillar x={460} y={640} s={1.9} />
      <Ticket x={150} y={560} w={200} h={74} text="art" color={brand.creme} seed={9} rotate={-4} size={36} tacks />
      <Ticket x={720} y={1340} w={200} h={74} text="trash" color={brand.zand} seed={10} rotate={3} size={36} tacks /></>) },
];

/* 10. The point: "Most stores try to sell you the candle. Morioka designs the room." Five new ones, each its own colours. */
export const POINT2: Opt[] = [
  { t: "Terracotta and cream: candle up top, room below", n: "Terracotta ground. Top: the candle with a loud cream SALE burst, ticket 'most stores: the candle'. A torn cream strip, then the real room big in cream paper, ticket 'Morioka: the room'.", C: () => (
    <><Riso color={brand.terracotta} />
      <Pillar x={270} y={330} s={1.3} />
      <Starburst x={560} y={360} r={150} text="SALE ¥2,800" color={brand.creme} size={40} seed={1} />
      <Ticket x={460} y={540} w={480} h={90} text="most stores: the candle" color={brand.creme} seed={2} rotate={-2} size={36} />
      <Strip x={-30} y={680} w={1140} h={54} color={brand.creme} rotate={-1} seed={3} />
      <Snap src="store/room.jpg" x={120} y={780} w={840} h={600} seed={4} rotate={1} paper={brand.creme} border={20} pos="50% 55%" />
      <Ticket x={520} y={1320} w={440} h={96} text="Morioka: the room" color={brand.antraciet} seed={5} rotate={2} size={40} tacks /></>) },
  { t: "Sky blue blueprint", n: "Sky blue ground printed like a blueprint: the room drawn in cream pen with door swing, table, lamp, frames on the wall and dimensions, a title block in the corner. The candle, tiny, struck out in red.", C: () => {
    const X = 150, Y = 330, Wd = 780, Ht = 820, c = brand.wit;
    return (
      <><Riso color={brand.hemel} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,250,235,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,250,235,.18) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <InkPath d={polyline([[X + Wd * 0.36, Y + Ht], [X, Y + Ht], [X, Y], [X + Wd, Y], [X + Wd, Y + Ht], [X + Wd * 0.64, Y + Ht]], 2)} color={c} width={11} tool="paint" at={0} dur={3} seed={1} />
        <InkPath d={`M ${X + Wd * 0.64} ${Y + Ht} A ${Wd * 0.28} ${Wd * 0.28} 0 0 0 ${X + Wd * 0.36} ${Y + Ht - Wd * 0.28}`} color={c} width={4} tool="paint" at={0} dur={3} seed={2} />
        <InkPath d={`M ${X + 290} ${Y + 380} L ${X + 490} ${Y + 380} L ${X + 490} ${Y + 470} L ${X + 290} ${Y + 470} Z`} color={c} width={5} tool="paint" at={0} dur={3} seed={3} />
        <InkPath d={loopPath(X + 390, Y + 260, 46, 46, 4, 1)} color={c} width={4} tool="paint" at={0} dur={3} seed={4} />
        {[120, 330, 540].map((dx, i) => <InkPath key={i} d={`M ${X + dx} ${Y + 18} L ${X + dx + 110} ${Y + 18}`} color={c} width={10} tool="paint" at={0} dur={2} seed={5 + i} />)}
        <InkPath d={`M ${X} ${Y - 60} L ${X + Wd} ${Y - 60} M ${X} ${Y - 75} L ${X} ${Y - 45} M ${X + Wd} ${Y - 75} L ${X + Wd} ${Y - 45}`} color={c} width={4} tool="paint" at={0} dur={2} seed={9} />
        <div style={{ position: "absolute", left: X + Wd / 2 - 60, top: Y - 110, fontFamily: fonts.sans, fontSize: 30, color: c }}>one room</div>
        {[["table, one book", X + 290, Y + 490], ["lamp", X + 450, Y + 240], ["prints", X + 140, Y + 40]].map(([t, x, y], i) => <div key={i} style={{ position: "absolute", left: x as number, top: y as number, fontFamily: fonts.sans, fontSize: 28, color: c }}>{t}</div>)}
        <div style={{ position: "absolute", left: 560, top: 1220, width: 420, border: `3px solid ${c}`, padding: "14px 20px", fontFamily: fonts.sans, color: c, fontSize: 26, lineHeight: 1.5 }}>
          <div style={{ fontWeight: 600, fontSize: 36 }}>Morioka designs the room</div><div>Ginza · scale 1:50 · rev. every week</div></div>
        <Pillar x={160} y={1250} s={0.6} />
        <InkPath d="M 130 1230 L 240 1400 M 240 1230 L 130 1400" color={brand.rood} width={8} at={0} dur={3} seed={11} /></>);
  } },
  { t: "Dark green and yellow: a window into the room", n: "A dark green sheet with a window cut out of it, the real room seen through the hole. Ransom 'the room' in yellow and cream paper on the sheet. Outside the window, the candle, crossed out in yellow paint.", C: () => (
    <><Ground kind="creme" ghost={false} />
      <Snap src="store/room.jpg" x={120} y={280} w={840} h={880} border={0} seed={1} pos="50% 55%" />
      <Shape x={-20} y={-20} w={1120} h={1960} evenodd color={brand.bos} seed={2} lift={0.8} d="M 0 0 L 100 0 L 100 100 L 0 100 Z M 14 18 L 86 18 L 86 59 L 14 59 Z" />
      <PaperLetters text="the room" seed={91} size={120} swatches={[brand.geel, brand.creme, brand.geel, brand.zand]} style={{ left: 0, right: 0, top: 150 }} />
      <Pillar x={180} y={1240} s={0.9} />
      <InkPath d="M 130 1200 L 330 1420 M 330 1200 L 130 1420" color={brand.geel} width={14} tool="paint" at={0} dur={3} seed={3} />
      <Ticket x={460} y={1260} w={480} h={96} text="not the candle" color={brand.geel} seed={4} rotate={-2} size={40} /></>) },
  { t: "Pink and mauve: two index cards", n: "Pink ground, two ruled index cards. Card one: 'Most stores', a paper candle stapled on, crossed. Card two: 'Morioka', a pen sketch of the room with one book on the table, ticked in red.", C: () => {
    const card = (x: number, y: number, r: number, title: string, seed: number, kids: React.ReactNode) => (
      <PaperPiece color={brand.wit} seed={seed} rotate={r} lift={0.45} style={{ left: x, top: y, width: 820, height: 520 }} innerStyle={{ backgroundImage: "repeating-linear-gradient(180deg, transparent 0 46px, rgba(70,127,178,.3) 46px 48px)", backgroundPosition: "0 80px" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 86, height: 3, background: "rgba(164,28,37,.55)" }} />
        <div style={{ position: "absolute", left: 36, top: 22, fontFamily: fonts.sans, fontWeight: 600, fontSize: 48, color: brand.mauve }}>{title}</div>
        {kids}
      </PaperPiece>
    );
    return (
      <><Riso color={brand.roze} />
        {card(130, 190, -3, "Most stores", 1, <>
          <div style={{ position: "absolute", left: 340, top: 160 }}><Pillar x={0} y={0} s={1.2} /></div>
          <div style={{ position: "absolute", left: 340, top: 250, width: 100, height: 8, background: "#9a9a9a" }} />
          <div style={{ position: "absolute", left: 500, top: 200, fontFamily: fonts.hand, fontSize: 50, color: brand.mauve }}>sell the candle</div></>)}
        <InkPath d="M 220 330 L 880 640 M 880 330 L 220 640" color={brand.mauve} width={8} tool="pen" at={0} dur={3} seed={2} />
        {card(130, 800, 2, "Morioka", 3, <>
          <svg style={{ position: "absolute", left: 60, top: 120, width: 380, height: 360 }}><path d="M 130 340 L 10 340 L 10 10 L 370 10 L 370 340 L 250 340 M 150 170 L 230 170 L 230 220 L 150 220 Z" fill="none" stroke={pen} strokeWidth={5} /><rect x={178} y={172} width={24} height={34} fill={brand.rood} /></svg>
          <div style={{ position: "absolute", left: 480, top: 220, fontFamily: fonts.hand, fontSize: 50, color: brand.mauve }}>designs the room</div></>)}
        <InkPath d="M 720 1220 L 780 1290 L 920 1100" color={brand.rood} width={12} at={0} dur={3} seed={4} /></>);
  } },
  { t: "Navy, gold and dusty pink: Frey", n: "The Frey collage: the real room in a big gilt frame on navy, a yellow burst 'the room', and down in the corner a small dusty-pink ticket with the candle on it, struck through in pen. Red and olive torn strips.", C: () => (
    <><Riso color={NAVY} />
      <Strip x={-30} y={240} w={520} h={48} color={brand.rood} rotate={-7} seed={1} />
      <OrnateFrame x={110} y={280} w={860} h={900} tone="gold" seed={2} rotate={-1}><Photo src="store/room.jpg" pos="50% 55%" /></OrnateFrame>
      <Starburst x={860} y={290} r={160} text="the room" size={50} seed={3} />
      <Strip x={560} y={1170} w={560} h={44} color={brand.olijf} rotate={6} seed={4} />
      <Ticket x={100} y={1230} w={430} h={170} text="the candle" color={brand.rozeBruin} seed={5} rotate={-3} size={46} tacks />
      <Pillar x={420} y={1220} s={0.6} />
      <InkPath d="M 120 1320 L 520 1290" color={brand.antraciet} width={7} tool="pen" at={0} dur={3} seed={6} /></>) },
];

/* 11. The turn: "You can't design a room around 10,000 books. You can only do it for one." Your B, rebuilt with real books. */
const Designed: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 55% at 50% 30%, #FFF6DF, #E8DCC2 60%, #C9BA9C)" }}>
    <div style={{ position: "absolute", left: w / 2 - 1, top: 0, width: 2, height: h * 0.22, background: INK }} />
    <div style={{ position: "absolute", left: w / 2 - 26, top: h * 0.22, width: 52, height: 24, clipPath: "polygon(30% 0, 70% 0, 100% 100%, 0 100%)", background: brand.creme, boxShadow: "0 0 30px rgba(255,230,160,.9)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h * 0.1, background: "#A88A63" }} />
    <div style={{ position: "absolute", left: w / 2 - 40, bottom: h * 0.1, width: 80, height: h * 0.07, background: "#6B4F35" }} />
    <Cover x={w / 2 - 38} y={h * 0.44} w={76} h={h * 0.4} color={brand.geel} seed={5} ink={INK} title="One" />
  </div>
);
export const TURN2: Opt[] = [
  { t: "Your B, with real books", n: "B rebuilt: a wooden bookcase of 20 cubbies, every one packed its own way with titled spines, gaps, leaning books and flat stacks. One cubby is designed instead: a pendant lamp, a little stand, one yellow book. Red loop around it.", C: () => (
    <><Riso color={brand.tintCreme} />
      <Bookcase x={40} y={190} cols={4} rows={5} cw={245} ch={220} seed={7} special={13} content={<Designed w={227} h={202} />} />
      <InkPath d={loopPath(416, 969, 150, 135, 3)} color={brand.rood} width={11} at={0} dur={4} seed={3} />
      {H("this one", 600, 1330, 60, pen, -3)}</>) },
  { t: "Long shelves, one gap", n: "A dark wall of long shelves, ten thousand spines of every height, some leaning, some stacked. In the middle shelf a wide gap is left on purpose: one book face-out, a pool of light on it.", C: () => (
    <><Riso color={brand.mauve800} />
      {[0, 1, 2, 4, 5].map((i) => <Shelf key={i} x={30} y={150 + i * 216} w={1020} h={216} seed={90 + i} gaps={0.05} lean={0.6} />)}
      <Shelf x={30} y={150 + 3 * 216} w={300} h={216} seed={97} gaps={0.02} />
      <Shelf x={750} y={150 + 3 * 216} w={300} h={216} seed={98} gaps={0.02} />
      <div style={{ position: "absolute", left: 330, top: 150 + 3 * 216, width: 420, height: 216, background: "radial-gradient(ellipse 50% 70% at 50% 40%, #F3E3C0, #6B5440 75%, #3A2C20)" }} />
      <div style={{ position: "absolute", left: 330, top: 150 + 4 * 216 - 20, width: 420, height: 20, background: "#7A5636" }} />
      <Cover x={490} y={150 + 3 * 216 + 30} w={110} h={160} color={brand.geel} seed={3} ink={INK} title="One" />
      <Ticket x={340} y={1270} w={400} h={90} text="10,000 books, 1 room" color={brand.creme} seed={4} rotate={-2} size={34} tacks /></>) },
];

/* 12. The landing: "You don't become a destination by carrying everything. You become one by choosing." */
const greyShop = (i: number) => i % 2 ? <Photo src="bookshop-halftone.png" pos={`${20 + (i * 37) % 60}% ${30 + (i * 23) % 50}%`} zoom={1 + (i % 3) * 0.4} /> :
  <div style={{ position: "absolute", inset: 0, filter: "grayscale(1) contrast(.9) brightness(1.05)" }}><Shelf x={0} y={0} w={300} h={170} seed={200 + i} /><Shelf x={0} y={170} w={300} h={170} seed={300 + i} /></div>;
export const LANDING2: Opt[] = [
  { t: "Spotlight on one shop, the rest grey", n: "Your idea: a dark wall of twelve bookshop prints, eleven of them grey (generic stalls and shelves), one in colour: the real storefront, in a spotlight, looped in red.", C: () => (
    <><Riso color={brand.antraciet} />
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 50 + (i % 3) * 335, y = 160 + Math.floor(i / 3) * 315, me = i === 7;
        return me ? null : (
          <PaperPiece key={i} color="#E6E3DC" seed={i + 1} rotate={(rand(i) - 0.5) * 4} lift={0.4} print="normal" style={{ left: x, top: y, width: 300, height: 280 }}>
            <div style={{ position: "absolute", inset: 10, overflow: "hidden", filter: "grayscale(1)", opacity: 0.85 }}>{greyShop(i)}</div>
          </PaperPiece>);
      })}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle 300px at 552px 950px, rgba(255,240,200,.12), rgba(0,0,0,.55) 100%)" }} />
      <Snap src="store/storefront.jpg" x={385} y={790} w={330} h={300} seed={20} rotate={-2} />
      <InkPath d={loopPath(552, 940, 220, 200, 3)} color={brand.rood} width={11} at={0} dur={4} seed={4} />
      <Ticket x={560} y={1340} w={400} h={90} text="by choosing" color={brand.creme} seed={30} rotate={-3} size={40} tacks /></>) },
  { t: "The map: grey stickers, one red", n: "The 1946 map in one ink, sprinkled with sixty small grey stickers for every other bookshop. One red sticker in Ginza, looped in pen, ticketed 'destination'.", C: () => {
    const mx = -20, my = 120, w = 1120, h = Math.round(1120 * 1750 / 1350), sx = mx + 0.515 * w, sy = my + 0.322 * h;
    return (
      <><Ground kind="creme" />
        <Img src={img("map-ginza-1946-ink.png")} style={{ position: "absolute", left: mx, top: my, width: w, height: h, opacity: 0.75, mixBlendMode: "multiply" }} />
        {Array.from({ length: 60 }).map((_, i) => <Sticker key={i} x={60 + rand(i * 3) * 960} y={180 + rand(i * 3 + 1) * 1240} d={26} color="#A9A49B" />)}
        <Sticker x={sx} y={sy} d={38} />
        <InkPath d={loopPath(sx, sy, 60, 56, 5)} color={pen} width={6} tool="pen" at={0} dur={3} seed={2} />
        <Ticket x={sx + 70} y={sy - 40} w={300} h={86} text="destination" color={brand.rood} seed={3} rotate={-3} size={38} tacks /></>);
  } },
  { t: "Pulled from the shelf", n: "Ransom 'choosing' over a grey wall of spines. One red book is pulled up out of the row, taped above it with a cream ticket: 'this one'. The gap it left stays dark.", C: () => (
    <><Ground kind="creme" />
      <PaperLetters text="choosing" seed={95} size={140} swatches={light.swatches} style={{ left: 0, right: 0, top: 200 }} />
      <div style={{ position: "absolute", left: 0, top: 900, width: 1080, height: 440, filter: "grayscale(.9) brightness(1.05)" }}>
        <Shelf x={0} y={0} w={1080} h={220} seed={400} gaps={0.01} lean={0} /><Shelf x={0} y={220} w={1080} h={220} seed={401} gaps={0.01} lean={0} />
      </div>
      <div style={{ position: "absolute", left: 500, top: 920, width: 60, height: 180, background: "#1e1712", boxShadow: "inset 0 6px 10px rgba(0,0,0,.7)" }} />
      <Cover x={440} y={470} w={210} h={330} color={brand.rood} seed={3} rotate={4} title="" />
      <Tape x={480} y={470} rotate={-30} seed={4} /><Tape x={620} y={490} rotate={30} seed={5} />
      <InkPath d="M 530 830 L 530 900" color={pen} width={5} tool="pen" at={0} dur={2} seed={6} />
      <Ticket x={680} y={650} w={260} h={86} text="this one" color={brand.creme} seed={7} rotate={-4} size={38} tacks /></>) },
  { t: "Luggage tag: destination", n: "Navy board, a big sand luggage tag on a string: 'Destination: one book'. The storefront print clipped to it, a red sticker on the tag's corner, a yellow burst 'by choosing'.", C: () => (
    <><Riso color={NAVY} />
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}><path d="M 180 110 C 230 300, 200 480, 262 712" fill="none" stroke="#C9B48A" strokeWidth={6} style={{ filter: "drop-shadow(0 2px 1px rgba(0,0,0,.4))" }} /></svg>
      <Ticket x={150} y={520} w={820} h={420} shape="tag" text="Destination: one book" sub="Ginza, Tokyo" color={brand.zand} seed={1} rotate={-4} size={80} />
      <Sticker x={930} y={560} d={40} />
      <Snap src="store/storefront.jpg" x={360} y={900} w={560} h={460} seed={2} rotate={5} />
      <Starburst x={240} y={1200} r={150} text="by choosing" size={42} seed={3} /></>) },
  { t: "Everything, then one", n: "Top half: everything a shop can carry, piled up in grey. A torn edge. Bottom half: cream and empty except one book in a pool of light. Underbush: 'by choosing'.", C: () => {
    const items: React.ReactNode[] = [];
    for (let i = 0; i < 40; i++) items.push(<React.Fragment key={i}>{STUFF(Math.floor(rand(i * 5) * 6), -60 + rand(i * 5 + 1) * 1100, 60 + rand(i * 5 + 2) * 560, 0.8 + rand(i * 5 + 3) * 0.5, (rand(i * 5 + 4) - 0.5) * 50, AESOP[i % AESOP.length])}</React.Fragment>);
    return (
      <><Ground kind="creme" />
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 860, filter: "grayscale(1) brightness(1.05) contrast(.9)" }}>
          <Riso color={brand.mauve800} />
          {items}
        </div>
        <PaperPiece color={brand.creme} edge="torn" seed={7} lift={0.7} style={{ left: -40, top: 800, width: 1160, height: 1200 }} />
        <div style={{ position: "absolute", left: 240, top: 900, width: 600, height: 520, background: "radial-gradient(ellipse 50% 50% at 50% 55%, rgba(255,226,160,.55), transparent 70%)" }} />
        <Cover x={455} y={980} w={170} h={250} color={brand.rood} seed={8} rotate={-3} />
        {H("by choosing", 380, 1290, 70, pen, -3)}</>);
  } },
];

void Shape; void Tape; void YearTag; void Strip;
