// Scene options, beats 9 to 12: five per beat, each built on a reference template.
import React from "react";
import { brand, fonts, light } from "../../../style/theme";
import { PaperPiece, PaperLetters } from "../../../style/paper";
import { InkPath, loopPath, polyline, Tape } from "../../../style/marks";
import { Wash } from "../../../style/systems";
import { Label, Hand, Candle, ShelfWall, Floorplan, FLOOR, Shopfront, ShopBook, SpinesPrint } from "../OneBook";
import { Ground, Slip, Print, Book, Disc, Shout, NewsLetters, OldMap, DotRow, RowLabel, INK, BALLPOINT, img } from "./kit";
import { Img } from "remotion";
import { Opt, W, Tile } from "./beatsA";

const pen = BALLPOINT;
const QUOTE = "If I put this candle in an all-white gallery space, it looks like a piece of art. If I put it in a garage, it looks like a piece of trash.";
const Abloh: React.FC<{ x: number; y: number; w: number; rotate?: number }> = ({ x, y, w, rotate = 0 }) => (
  <Img src={img("abloh-halftone.png")} style={{ position: "absolute", left: x, top: y, width: w, transform: `rotate(${rotate}deg)`, filter: "drop-shadow(0 2px 2px rgba(13,12,11,.3)) drop-shadow(0 8px 12px rgba(13,12,11,.12))" }} />
);
/** A small paper candle that can stand anywhere (the shared Candle sits at a fixed spot). */
const MiniCandle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <>
    <PaperPiece color={brand.creme} seed={91} lift={0.4} style={{ left: x, top: y, width: 70 * s, height: 190 * s }} />
    <PaperPiece color={brand.oranje} seed={92} lift={0.3} radius="50% 50% 50% 50% / 60% 60% 40% 40%" style={{ left: x + 21 * s, top: y - 44 * s, width: 28 * s, height: 44 * s }} />
  </>
);

/* 9. Virgil: "The designer Virgil Abloh once put it like this. [quote]" (quote wording is a placeholder) */
export const VIRGIL: Opt[] = [
  { t: "Abloh in a red disc", n: "Ref 20 (the Mao frame): Abloh's halftone inside a big red disc, his name on a torn slip, the quote in Söhne on newsprint.", C: () => (
    <><Ground kind="wit" />
      <Disc x={540} y={640} d={760} color={brand.rood} src="abloh-halftone.png" pos="50% 22%" zoom={1.05} seed={1} />
      <Slip x={170} y={1000} w={740} text="Virgil Abloh, designer" size={58} seed={2} edge="cut" />
      <Slip x={110} y={1130} w={860} h={300} text={QUOTE} size={36} weight={400} seed={3} /></>) },
  { t: "Gallery versus garage", n: "Split frame: a white gallery wall with the candle on a plinth above, the garage halftone with the same candle below. 'art' and 'trash' in Underbush.", C: () => (
    <><Ground kind="wit" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, height: 720, background: "radial-gradient(ellipse 60% 70% at 50% 35%, #FFFFFF, #EEE9DF 80%)" }} />
      <PaperPiece color={brand.wit} seed={4} lift={0.5} style={{ left: 420, top: 600, width: 240, height: 230 }} />
      <MiniCandle x={505} y={410} />
      <Hand text="art" at={0} style={{ left: 720, top: 470, fontSize: 90 }} />
      <Print src="garage-halftone.png" x={-30} y={860} w={1140} h={620} rotate={0} seed={5} tape={false} />
      <MiniCandle x={505} y={1180} />
      <Hand text="trash" at={0} style={{ left: 700, top: 1220, fontSize: 90, color: brand.creme }} /></>) },
  { t: "Cut-out with a colour disc", n: "Ref 22 (the Brazil frame): Abloh's cut-out halftone with a green disc behind his head, the quote set beside him.", C: () => (
    <><Ground kind="mauve" />
      <PaperPiece color={brand.groen} radius="50%" seed={6} lift={0.2} style={{ left: 260, top: 250, width: 560, height: 560 }} />
      <Abloh x={180} y={300} w={720} />
      <Slip x={80} y={1060} w={920} h={360} text={QUOTE} size={42} weight={500} seed={7} /></>) },
  { t: "The garage, shouted", n: "Ref 19: the garage door halftone full bleed, 'a piece of trash' in yellow Söhne, the paper candle standing in front.", C: () => (
    <><Ground kind="zwart" ghost={false} />
      <Print src="garage-halftone.png" x={-200} y={240} w={1480} h={1200} rotate={0} seed={8} tape={false} />
      <Shout text="“…a piece of trash.”" x={70} y={330} w={940} size={120} />
      <MiniCandle x={500} y={1010} s={1.3} /></>) },
  { t: "One candle, three rooms", n: "Ref 18 row: the same candle on a gallery plinth, a shop shelf and a garage floor, labelled art, product, trash.", C: () => (
    <><Ground kind="graph" />
      <PaperPiece color={brand.wit} seed={9} lift={0.3} style={{ left: 60, top: 520, width: 290, height: 480 }}><div style={{ position: "absolute", left: 70, right: 70, bottom: 0, height: 140, background: brand.mauve50, borderTop: `3px solid ${brand.zand}` }} /></PaperPiece>
      <PaperPiece color={brand.mauve50} seed={10} lift={0.3} style={{ left: 395, top: 520, width: 290, height: 480 }}><SpinesPrint seed={12} rows={2} /></PaperPiece>
      <Print src="garage-lines.png" x={730} y={520} w={290} h={480} seed={11} tape={false} rotate={0} />
      <MiniCandle x={170} y={690} s={0.8} /><MiniCandle x={510} y={840} s={0.8} /><MiniCandle x={845} y={810} s={0.8} />
      {[["art", 60], ["product", 395], ["trash", 730]].map(([t, x]) => <RowLabel key={t} x={x as number} y={1030} w={290} text={t as string} size={52} />)}
      <div style={{ position: "absolute", left: 60, top: 330, fontFamily: fonts.sans, fontWeight: 600, fontSize: 64, color: INK }}>Same candle</div></>) },
];

/* 10. The point: "Most stores try to sell you the candle. Morioka designs the room." */
export const POINT: Opt[] = [
  { t: "Candle versus room", n: "Ref 18 row: the candle with a price tag on the left, the pen floorplan with one book on the right. Two labels, no more.", C: () => (
    <><Ground kind="graph" />
      <MiniCandle x={190} y={760} s={1.2} />
      <PaperPiece color={brand.geel} seed={1} lift={0.3} radius="50%" rotate={-12} style={{ left: 260, top: 900, width: 130, height: 130 }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 32, lineHeight: "130px", textAlign: "center", color: INK }}>¥3,000</div></PaperPiece>
      <InkPath d={polyline([[630, 1020], [560, 1020], [560, 640], [980, 640], [980, 1020], [740, 1020]], 2)} color={pen} width={6} tool="pen" at={0} dur={3} seed={1} />
      <Book x={725} y={760} w={80} h={116} color={brand.geel} />
      <RowLabel x={80} y={1080} w={420} text="most stores: the candle" size={42} /><RowLabel x={540} y={1080} w={460} text="Morioka: the room" size={42} /></>) },
  { t: "THE ROOM on yellow", n: "Ref 15: 'Room' in newsprint-cut letters on the yellow ground, the candle small and to the side, orange label 'not the candle'.", C: () => (
    <><Ground kind="geel" />
      <NewsLetters text="Room" x={80} y={600} size={280} seed={3} />
      <PaperPiece color={brand.oranje} seed={4} lift={0.3} rotate={-1} style={{ left: 120, top: 940, width: 600, height: 90 }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 58, lineHeight: "90px", paddingLeft: 20, color: INK }}>not the candle</div></PaperPiece>
      <MiniCandle x={840} y={1100} s={0.9} />
      <Slip x={100} y={380} w={560} text="Morioka designs the" size={52} weight={500} seed={5} edge="cut" /></>) },
  { t: "Candle in a lit room", n: "Pen floorplan on graph paper, the candle in the middle, a yellow wash spreading light to the walls.", C: () => (
    <><Ground kind="graph" />
      <Floorplan at={0} labels={false} />
      <Wash color={brand.geel} seed={6} style={{ left: FLOOR.x + 120, top: FLOOR.y + 160, width: FLOOR.w - 240, height: FLOOR.h - 320 }} />
      <MiniCandle x={505} y={760} s={1.1} />
      <Hand text="the room sells it" at={0} style={{ left: 330, top: 1310, fontSize: 64 }} /></>) },
  { t: "Blue board: room big, candle small", n: "Ref 13: a large tile for the room and a small tile for the candle; every yellow wire runs into the room.", C: () => (
    <><Ground kind="hemel" />
      <W pts={[[160, 300], [160, 700], [300, 700]]} seed={1} /><W pts={[[920, 300], [920, 700], [780, 700]]} seed={2} />
      <W pts={[[160, 1350], [160, 1100], [300, 1100]]} seed={3} /><W pts={[[540, 1300], [540, 1180]]} seed={4} />
      <Tile x={280} y={560} s={520} seed={5} color={brand.antraciet}><InkPath d="M 80 440 H 40 V 60 H 480 V 440 H 290" color={brand.creme} width={6} tool="paint" at={0} dur={2} seed={3} /><Book x={220} y={180} w={80} h={116} color={brand.geel} /></Tile>
      <Tile x={820} y={1220} s={180} seed={6} color={brand.mauve800}><MiniCandle x={65} y={60} s={0.4} /></Tile>
      <Slip x={300} y={1240} w={480} text="the room" size={60} seed={7} edge="cut" /></>) },
  { t: "Candle crossed, room circled", n: "Ransom 'candle' struck through in red marker, ransom 'room' with a red loop. The whole argument in two words.", C: () => (
    <><Ground kind="mauve" />
      <PaperLetters text="candle" seed={11} size={150} swatches={light.swatches} style={{ left: 0, right: 0, top: 480 }} />
      <InkPath d="M 120 600 L 960 560" color={brand.rood} width={20} at={0} dur={3} seed={1} />
      <PaperLetters text="room" seed={12} size={200} swatches={light.swatches} style={{ left: 0, right: 0, top: 880 }} />
      <InkPath d={loopPath(540, 990, 330, 160, 4)} color={brand.rood} width={12} at={0} dur={4} seed={2} /></>) },
];

/* 11. The turn: "You can't design a room around 10,000 books. You can only do it for one." */
export const TURN: Opt[] = [
  { t: "10,000 dots, one book", n: "Ref 22: a dense field of tiny dots (10,000 books) on newsprint ground, one big yellow book on top of it.", C: () => (
    <><Ground kind="wit" />
      <DotRow x={40} y={220} cols={100} rows={100} on={0} cell={10} color={brand.zand} off="rgba(110,85,78,.5)" r={0.3} />
      <Book x={430} y={660} w={220} h={320} color={brand.geel} />
      <Slip x={120} y={1270} w={840} text="10,000 books: no room. One book: a room." size={50} weight={500} seed={1} edge="cut" /></>) },
  { t: "The wall, one tile designed", n: "Current animatic: a 4×4 wall of shelf tiles; only one tile is a designed floorplan with a single yellow book.", C: () => (
    <><Ground /><ShelfWall n={4} at={0} seed={11} tileHole={9} holeContent={
      <div style={{ position: "absolute", inset: 0, background: brand.wit }}><div style={{ position: "absolute", left: "14%", right: "14%", top: "20%", bottom: "20%", border: `3px solid ${pen}` }} /><div style={{ position: "absolute", left: "44%", top: "42%", width: "12%", height: "16%", background: brand.geel }} /></div>} />
      <InkPath d={loopPath(405, 1200, 170, 260, 3)} color={brand.rood} width={12} at={0} dur={4} seed={3} /></>) },
  { t: "10,000 crossed, 1 in a disc", n: "Ransom '10,000' struck through, a red disc with a ransom '1' in it, taped below.", C: () => (
    <><Ground kind="mauve" />
      <PaperLetters text="10,000" seed={21} size={150} swatches={light.swatches} style={{ left: 0, right: 0, top: 360 }} />
      <InkPath d="M 90 470 L 990 430" color={brand.rood} width={20} at={0} dur={3} seed={1} />
      <Disc x={540} y={940} d={440} color={brand.rood} seed={2} />
      <PaperLetters text="1" seed={22} size={300} swatches={[brand.creme]} style={{ left: 440, top: 780 }} />
      <Tape x={360} y={760} rotate={-30} seed={3} /></>) },
  { t: "Two floorplans in a row", n: "Ref 18 row: a floorplan hatched solid with shelves for 10,000 books, and the empty one-book room next to it.", C: () => (
    <><Ground kind="graph" />
      <InkPath d={polyline([[80, 600], [500, 600], [500, 1040], [80, 1040], [80, 600]], 2)} color={pen} width={5} tool="pen" at={0} dur={3} seed={1} />
      {Array.from({ length: 13 }).map((_, i) => <InkPath key={i} d={`M ${100 + i * 30} 620 V 1020`} color={pen} width={3} tool="pen" at={0} dur={2} seed={i + 2} />)}
      <InkPath d={room(580, 600, 440)} color={pen} width={5} tool="pen" at={0} dur={3} seed={20} />
      <Book x={760} y={760} w={80} h={116} color={brand.geel} />
      <RowLabel x={80} y={1070} w={420} text="10,000 books" size={48} /><RowLabel x={580} y={1070} w={440} text="1 book" size={48} />
      <div style={{ position: "absolute", left: 80, top: 330, fontFamily: fonts.sans, fontWeight: 600, fontSize: 62, color: INK, width: 900 }}>Which one can you design?</div></>) },
  { t: "One book under the light", n: "Dark riso ground, a single yellow book in a pool of light, the shelves faint in the dark behind it.", C: () => (
    <><Ground kind="zwart" ghost={false} />
      <div style={{ position: "absolute", left: 80, top: 260, width: 920, height: 1100, opacity: 0.18 }}><SpinesPrint seed={30} rows={6} /></div>
      <div style={{ position: "absolute", left: 140, top: 460, width: 800, height: 900, background: "radial-gradient(ellipse 50% 50% at 50% 55%, rgba(255,250,235,.55), transparent 70%)", mixBlendMode: "screen" }} />
      <Book x={470} y={760} w={150} h={220} color={brand.geel} />
      <Shout text="Only for one." x={80} y={1200} w={920} size={120} color={brand.creme} /></>) },
];
const room = (x: number, y: number, s: number) => polyline([[x + s * 0.38, y + s], [x, y + s], [x, y], [x + s, y], [x + s, y + s], [x + s * 0.58, y + s]], 2);

/* 12. The landing: "You don't become a destination by carrying everything. You become one by choosing." */
export const LANDING: Opt[] = [
  { t: "Old map, one destination", n: "Ref 21 callback: the old map with nothing on it but one red disc on Ginza, the book inside, a pen route leading in.", C: () => (
    <><Ground />
      <OldMap />
      <InkPath d="M 120 1360 C 300 1200, 260 1000, 420 960 S 560 880, 600 820" color={pen} width={5} tool="pen" at={0} dur={4} seed={1} />
      <Disc x={600} y={800} d={240} color={brand.rood} seed={2}><Book x={75} y={55} w={90} h={130} color={brand.creme} /></Disc>
      <Hand text="destination" at={0} style={{ left: 640, top: 950, fontSize: 64 }} /></>) },
  { t: "Shopfront callback, by choosing", n: "The cold open's shopfront and book again, pen loop around the book, 'by choosing.' printed big in Söhne.", C: () => (
    <><Ground />
      <Shopfront at={0} from={{ x: 0, y: 0, r: 0 }} /><ShopBook at={0} />
      <InkPath d={loopPath(600, 1112, 70, 82, 3)} color={pen} width={5} tool="pen" at={0} dur={4} seed={1} />
      <div style={{ position: "absolute", left: 90, top: 320, fontFamily: fonts.sans, fontWeight: 600, fontSize: 130, lineHeight: 1, letterSpacing: "-0.03em", color: INK, mixBlendMode: "multiply" }}>By choosing.</div></>) },
  { t: "Choosing, cut from newsprint", n: "Ref 15 end frame: 'Choose' in newsprint letters on yellow, an orange strip 'one book', a cyan wash, torn slips.", C: () => (
    <><Ground kind="geel" />
      <Wash color={brand.hemel} seed={3} style={{ left: 70, top: 640, width: 220, height: 280 }} />
      <NewsLetters text="Choose" x={60} y={620} size={210} seed={5} />
      <PaperPiece color={brand.oranje} seed={6} lift={0.3} rotate={-1} style={{ left: 110, top: 900, width: 560, height: 90 }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 58, lineHeight: "90px", paddingLeft: 20, color: INK }}>one book</div></PaperPiece>
      <Slip x={520} y={360} w={460} text="You don't become a destination by carrying everything." size={38} weight={500} seed={7} rotate={3} />
      <Book x={740} y={1020} w={160} h={230} rotate={6} /></>) },
  { t: "The emptied wall", n: "The 4×4 shelf wall with every tile lifted off, dashed glue marks where they were, one book left in the middle.", C: () => (
    <><Ground />
      {Array.from({ length: 16 }).map((_, i) => <div key={i} style={{ position: "absolute", left: (i % 4) * 270 + 14, top: Math.floor(i / 4) * 480 + 14, width: 242, height: 452, border: "3px dashed rgba(110,85,78,.35)" }} />)}
      <Book x={480} y={870} w={120} h={175} />
      <Hand text="by choosing" at={0} style={{ left: 380, top: 1080, fontSize: 64 }} /></>) },
  { t: "End card", n: "A torn white slip 'A single room, a single book.' with the red book taped to it, the name in Underbush. Quiet ending.", C: () => (
    <><Ground kind="mauve" />
      <Slip x={140} y={560} w={800} h={420} text="A single room, a single book." size={92} seed={8} />
      <Book x={700} y={880} w={170} h={250} rotate={8} />
      <Tape x={790} y={890} rotate={-10} seed={9} />
      <Hand text="Morioka Shoten, Ginza" at={0} style={{ left: 170, top: 1040, fontSize: 60 }} /></>) },
];

void Candle; void Floorplan; void Label;
