// Scene options, beats 1 to 4: five per beat, each built on a reference template.
// Format per option: { t: title, n: note, C: frame }. The picker page reads t and n from this file.
import React from "react";
import { brand, fonts, light } from "../../../style/theme";
import { PaperPiece, PaperLetters, PaperDashes, PaperBar } from "../../../style/paper";
import { InkPath, loopPath, arrowPath, polyline, Tape } from "../../../style/marks";
import { Marker, Wash } from "../../../style/systems";
import { rand } from "../../../style/time";
import { Label, Hand, ToCome, SpinesPrint, SPINE_COLORS } from "../OneBook";
import { Ground, Slip, Print, Book, Disc, Shout, NewsLetters, OldMap, DotRow, RowLabel, INK, BALLPOINT } from "./kit";

export type Opt = { t: string; n: string; C: React.FC };
const pen = BALLPOINT;

/** Blue board wire: paint marker, orthogonal route (ref 13). */
export const W: React.FC<{ pts: [number, number][]; seed?: number }> = ({ pts, seed = 1 }) => (
  <InkPath d={polyline(pts, 6)} color={brand.geel} width={9} tool="paint" at={0} dur={4} seed={seed} />
);
/** Dark square print on the blue board (ref 13 tiles). */
export const Tile: React.FC<{ x: number; y: number; s: number; src?: string; color?: string; seed?: number; children?: React.ReactNode; rotate?: number; pos?: string }> = ({ x, y, s, src, color = brand.antraciet, seed = 1, children, rotate = 0, pos }) =>
  src ? <Print src={src} x={x} y={y} w={s} h={s} seed={seed} tape={false} rotate={rotate} pos={pos} /> :
    <PaperPiece color={color} seed={seed} lift={0.35} rotate={rotate} print="normal" style={{ left: x, top: y, width: s, height: s }}>{children}</PaperPiece>;

/* 1. Cold open: "This bookstore in Tokyo sells exactly one book." */
export const COLD: Opt[] = [
  { t: "Ginza at night, shouted", n: "Ref 19: black-and-white Ginza at night, full bleed. Yellow Söhne line printed on it, the red book taped on top.", C: () => (
    <><Ground kind="zwart" ghost={false} />
      <Print src="ginza-night-halftone.png" x={-60} y={180} w={1200} h={1240} rotate={0} seed={1} tape={false} pos="40% 50%" />
      <Shout text="This bookstore sells one book." x={70} y={330} w={900} size={124} />
      <Book x={660} y={1000} w={200} h={290} rotate={7} />
      <Tape x={760} y={1004} rotate={-8} seed={3} /></>) },
  { t: "Ransom 1, taped photo", n: "Ref 11/12 and your 1984 frame: ransom '1 book' over a taped halftone of old Ginza, red marker loop on the shop.", C: () => (
    <><Ground kind="mauve" />
      <PaperLetters text="1 book" seed={7} size={150} swatches={light.swatches} style={{ left: 0, right: 0, top: 200 }} />
      <Print src="ginza1900-halftone.png" x={150} y={460} w={780} h={850} rotate={-1.5} seed={4} />
      <InkPath d={loopPath(420, 860, 120, 90, 2)} color={brand.rood} width={11} at={0} dur={4} seed={2} />
      <Hand text="Tokyo" at={0} style={{ left: 180, top: 1330, fontSize: 70 }} /></>) },
  { t: "Yellow ground, newsprint ONE", n: "Ref 15: yellow riso ground, the word cut letter by letter out of newsprint, an orange label strip and torn slips.", C: () => (
    <><Ground kind="geel" />
      <NewsLetters text="One" x={120} y={520} size={300} seed={3} />
      <Wash color={brand.hemel} seed={2} style={{ left: 90, top: 560, width: 160, height: 260 }} />
      <PaperPiece color={brand.oranje} seed={5} lift={0.3} rotate={-1} style={{ left: 140, top: 880, width: 800, height: 96 }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 64, lineHeight: "96px", paddingLeft: 24, color: INK }}>book, the whole shop</div></PaperPiece>
      <Slip x={560} y={300} w={420} text="A bookstore in Tokyo" size={44} weight={500} seed={6} rotate={4} />
      {[0, 1].map((i) => <PaperPiece key={i} color={[brand.roze, brand.hemel][i]} seed={8 + i} lift={0.3} rotate={-6 + i * 9} style={{ left: 220 + i * 300, top: 1040 + i * 50, width: 240, height: 30 }} />)}</>) },
  { t: "Old map, one disc", n: "Ref 21: an old printed map of Tokyo; a red disc on Ginza with the book in it, like Vox puts a portrait on a city.", C: () => (
    <><Ground />
      <OldMap />
      <Disc x={600} y={800} d={260} color={brand.rood} seed={9} />
      <Book x={555} y={735} w={90} h={130} color={brand.creme} rotate={-4} />
      <InkPath d={polyline([[740, 800], [880, 800], [880, 1060]], 2)} color={brand.rood} width={6} tool="pen" at={0} dur={3} seed={3} />
      <Slip x={720} y={1060} w={330} text="Ginza: 1 book" size={46} weight={500} edge="cut" seed={10} /></>) },
  { t: "Blue board around one book", n: "Ref 13: blue riso board, yellow paint wires from dark prints (Ginza, the shop stall, a 1 label) all into one red book.", C: () => (
    <><Ground kind="hemel" />
      <W pts={[[260, 380], [260, 800], [480, 800]]} seed={1} /><W pts={[[820, 360], [820, 800], [600, 800]]} seed={2} />
      <W pts={[[240, 1250], [240, 900], [480, 900]]} seed={3} /><W pts={[[840, 1240], [840, 900], [600, 900]]} seed={4} />
      <Tile x={100} y={230} s={320} src="ginza1900-lines.png" seed={11} rotate={-1} />
      <Tile x={660} y={210} s={320} src="ginza-night-halftone.png" seed={12} rotate={1} />
      <Tile x={90} y={1110} s={300} seed={13}><div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 240, lineHeight: "300px", textAlign: "center", color: brand.creme }}>1</div></Tile>
      <Tile x={690} y={1100} s={300} src="bookshop-halftone.png" seed={14} />
      <Book x={460} y={720} w={160} h={230} /></>) },
];

/* 2. The flex: "Not one book at a time. One book for a whole week... on half the design world's Tokyo itinerary." */
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const FLEX: Opt[] = [
  { t: "Seven covers in a row", n: "Ref 18 passports: the same book seven times in a neat row on graph paper, day names underneath.", C: () => (
    <><Ground kind="graph" />
      {days.map((d, i) => {
        const x = 30 + (i % 4) * 260 + (i >= 4 ? 130 : 0), y = i < 4 ? 420 : 900;
        return <React.Fragment key={d}><Book x={x + 30} y={y} w={190} h={280} color={brand.rood} seed={20 + i} title="Book of the week" /><RowLabel x={x} y={y + 300} w={250} text={d} /></React.Fragment>;
      })}
      <InkPath d="M 80 300 L 1000 300" color={brand.geel} width={22} at={0} dur={3} seed={2} />
      <div style={{ position: "absolute", left: 90, top: 262, fontFamily: fonts.sans, fontWeight: 600, fontSize: 62, color: INK }}>One book, all week</div></>) },
  { t: "Itinerary card, highlighted", n: "Ref 15 card: newsprint itinerary on the yellow ground, highlighter on the shop, two postcards tucked behind.", C: () => (
    <><Ground kind="geel" />
      <Print src="ginza1900-halftone.png" x={520} y={210} w={460} h={500} rotate={7} seed={21} tape={false} />
      <Slip x={110} y={420} w={760} h={900} text="Tokyo, four days" size={76} seed={22} body="Day one: Meiji shrine, Omoide Yokocho, ramen. Day two: Morioka Shoten in Ginza, then the department stores. Day three: 21_21 Design Sight, Roppongi. Day four: the Nezu museum garden and the long walk back. Book the flight, pack light, bring nothing home except the one book. " />
      <Marker color={brand.oranje} seed={3} style={{ left: 126, top: 600, width: 400, height: 34 }} />
      <PaperPiece color={brand.hemel} seed={23} rotate={-8} lift={0.3} style={{ left: 640, top: 1240, width: 300, height: 36 }} /></>) },
  { t: "The map of must-sees", n: "Ref 21: old map with small discs on the sights, and one larger red disc for the shop, labelled in Underbush.", C: () => (
    <><Ground />
      <OldMap />
      {[[230, 330, brand.groen], [420, 560, brand.hemel], [300, 1080, brand.geel], [800, 400, brand.groen]].map(([x, y, c], i) => <Disc key={i} x={x as number} y={y as number} d={110} color={c as string} seed={30 + i} />)}
      <Disc x={610} y={800} d={220} color={brand.rood} seed={35}><Book x={60} y={50} w={90} h={120} color={brand.creme} /></Disc>
      <Hand text="the one everyone goes to" at={0} style={{ left: 380, top: 940, fontSize: 52, color: brand.rood }} /></>) },
  { t: "Half the design world, in dots", n: "Ref 22: a field of dots for design-minded visitors on newsprint ground; half of them are coloured, a key underneath.", C: () => (
    <><Ground kind="wit" />
      <DotRow x={100} y={380} cols={12} rows={14} on={84} cell={73} color={brand.groen} />
      <div style={{ position: "absolute", left: 100, top: 300, fontFamily: fonts.sans, fontWeight: 500, fontSize: 48, color: INK }}>Design-world Tokyo itineraries</div>
      <svg style={{ position: "absolute", left: 120, top: 1428, width: 40, height: 40 }}><circle cx={20} cy={20} r={18} fill={brand.groen} /></svg>
      <div style={{ position: "absolute", left: 176, top: 1424, fontFamily: fonts.sans, fontSize: 38, color: INK }}>= includes Morioka Shoten</div></>) },
  { t: "Blue board of design hotspots", n: "Ref 13: museum, gallery, hotel and studio prints wired in yellow to the shop in the middle.", C: () => (
    <><Ground kind="hemel" />
      <W pts={[[250, 400], [250, 820], [440, 820]]} seed={1} /><W pts={[[830, 400], [830, 820], [640, 820]]} seed={2} />
      <W pts={[[250, 1220], [250, 940], [440, 940]]} seed={3} /><W pts={[[830, 1220], [830, 940], [640, 940]]} seed={4} />
      {[["Museum", 100, 240], ["Gallery", 680, 240], ["Studio", 100, 1110], ["Hotel", 680, 1110]].map(([l, x, y], i) => (
        <Tile key={i} x={x as number} y={y as number} s={300} seed={40 + i} color={i % 2 ? brand.antraciet : brand.mauve800}>
          <svg style={{ position: "absolute", inset: 40 }} viewBox="0 0 100 100">{Array.from({ length: 9 }).map((_, k) => <circle key={k} cx={50} cy={50} r={6 + k * 5} fill="none" stroke={brand.creme} strokeWidth={0.8} />)}</svg>
          <div style={{ position: "absolute", left: 20, bottom: 14, fontFamily: fonts.sans, fontWeight: 500, fontSize: 36, color: brand.creme }}>{l}</div></Tile>))}
      <Print src="bookshop-halftone.png" x={400} y={690} w={280} h={380} seed={44} tape={false} />
      <Book x={610} y={950} w={100} h={140} rotate={9} /></>) },
];

/* 3. The problem: "Japan had around 21,000 at the start of the century. Today, it's about half that." */
export const PROBLEM: Opt[] = [
  { t: "Watercolour bars over the stall", n: "Ref 01, your 4% frame: two watercolour bars, dashed line at half, the bookshop halftone cut along the bottom, red loop on 'half'.", C: () => (
    <><Ground kind="mauve" />
      <PaperBar x={220} bottom={1330} width={240} height={960} color={brand.oranje} at={0} seed={1} />
      <PaperBar x={620} bottom={1330} width={240} height={480} color={brand.oranje} at={0} seed={2} />
      <PaperDashes x={100} y={850} width={880} seed={4} thick={7} />
      <Print src="bookshop-halftone.png" x={-30} y={1110} w={1140} h={440} rotate={0} seed={50} tape={false} pos="50% 75%" />
      <Label text="≈21,000" at={0} seed={51} size={66} style={{ left: 180, top: 250, width: 320, height: 110 }} />
      <Label text="half" at={0} seed={52} size={66} style={{ left: 610, top: 700, width: 260, height: 110 }} />
      <InkPath d={loopPath(740, 755, 180, 92, 8)} color={brand.rood} width={10} at={0} dur={4} seed={8} /></>) },
  { t: "Shrinking shelves in a row", n: "Ref 18 passports: four shelf prints in a row, each smaller, years under them. Reads like a museum label.", C: () => (
    <><Ground kind="graph" />
      {[["2000", 1], ["2008", 0.82], ["2016", 0.66], ["2024", 0.5]].map(([y, k], i) => {
        const h = 560 * (k as number), x = 40 + i * 255;
        return <React.Fragment key={i}><PaperPiece color={brand.mauve50} seed={60 + i} lift={0.3} style={{ left: x, top: 1060 - h, width: 230, height: h }}><SpinesPrint seed={60 + i} rows={Math.max(2, Math.round(5 * (k as number)))} /></PaperPiece>
          <RowLabel x={x} y={1080} w={230} text={y as string} size={52} /></React.Fragment>;
      })}
      <div style={{ position: "absolute", left: 60, top: 300, fontFamily: fonts.sans, fontWeight: 600, fontSize: 66, color: INK, width: 900 }}>Bookstores in Japan</div>
      <Hand text="21,000 → about half" at={0} style={{ left: 300, top: 1210, fontSize: 64 }} /></>) },
  { t: "The stall, shouted", n: "Ref 19: the book stall halftone full bleed, the numbers in big yellow Söhne printed over it.", C: () => (
    <><Ground kind="zwart" ghost={false} />
      <Print src="bookshop-halftone.png" x={-40} y={120} w={1160} h={1340} rotate={0} seed={53} tape={false} />
      <Shout text="21,000" x={80} y={300} w={900} size={220} />
      <Shout text="→ half that" x={80} y={540} w={900} size={110} color={brand.creme} /></>) },
  { t: "Ransom years, taped photo", n: "Your 1984/2005 frame: ransom '2000' above a taped halftone, ransom 'today' below with a black label.", C: () => (
    <><Ground kind="mauve" />
      <PaperLetters text="2000" seed={31} size={130} swatches={light.swatches} style={{ left: 0, right: 0, top: 170 }} />
      <Print src="bookshop-halftone.png" x={170} y={400} w={740} h={780} rotate={-1} seed={54} />
      <Label text="21,000 shops" at={0} seed={55} size={50} style={{ left: 330, top: 1110, width: 420, height: 90 }} />
      <PaperLetters text="today" seed={33} size={130} swatches={light.swatches} style={{ left: 0, right: 0, top: 1260 }} /></>) },
  { t: "Dots that disappear", n: "Ref 22: 21 big dots on newsprint ground, ten of them printed only as pale outlines. Liberal amounts of white space.", C: () => (
    <><Ground kind="wit" />
      <svg style={{ position: "absolute", left: 120, top: 420, width: 840, height: 700 }}>
        {Array.from({ length: 21 }).map((_, i) => <circle key={i} cx={60 + (i % 7) * 120} cy={70 + Math.floor(i / 7) * 220} r={46} fill={i < 11 ? brand.oranje : "none"} stroke={i < 11 ? "none" : "rgba(110,85,78,.45)"} strokeWidth={3} strokeDasharray="8 8" />)}
      </svg>
      <div style={{ position: "absolute", left: 120, top: 300, fontFamily: fonts.sans, fontWeight: 500, fontSize: 48, color: INK }}>Bookstores in Japan, thousands</div>
      <InkPath d="M 120 1180 L 960 1180" color={brand.rood} width={5} tool="pen" at={0} dur={3} seed={2} />
      <div style={{ position: "absolute", left: 120, top: 1200, fontFamily: fonts.sans, fontSize: 38, color: INK }}>● today   ○ gone since 2000</div></>) },
];

/* 4. The usual fix: "More titles, more shelves, more stuff at the checkout." */
export const USUAL: Opt[] = [
  { t: "Wired to everything", n: "Ref 13: the stall print in the middle, yellow wires out to eight product tiles. The board itself looks overloaded.", C: () => {
    const pts: [number, number, string][] = [[180, 280, "titles"], [540, 250, "shelves"], [900, 290, "tote"], [150, 800, "candle"], [930, 800, "mugs"], [180, 1290, "pens"], [540, 1330, "cards"], [900, 1280, "tea"]];
    return (
      <><Ground kind="hemel" />
        {pts.map(([x, y], i) => <W key={i} pts={[[540, 800], [x, 800], [x, y]]} seed={i} />)}
        {pts.map(([x, y, l], i) => <Tile key={i} x={x - 95} y={y - 95} s={190} seed={70 + i} color={i % 3 ? brand.antraciet : brand.mauve800} rotate={(rand(i) - 0.5) * 3}>
          <div style={{ position: "absolute", left: 14, bottom: 10, fontFamily: fonts.sans, fontWeight: 500, fontSize: 32, color: brand.creme }}>{l}</div></Tile>)}
        <Print src="bookshop-halftone.png" x={390} y={640} w={300} h={320} rotate={-2} seed={79} tape={false} /></>
    );
  } },
  { t: "Titles, shelves, stuff in a row", n: "Ref 18: three objects lined up on graph paper with labels under them, each one bigger than the last.", C: () => (
    <><Ground kind="graph" />
      <Book x={90} y={760} w={170} h={250} color={brand.hemel} seed={80} />
      <PaperPiece color={brand.mauve50} seed={81} lift={0.3} style={{ left: 320, top: 610, width: 330, height: 400 }}><SpinesPrint seed={81} rows={3} /></PaperPiece>
      <ToCome label="tote, candle, mug" color={brand.creme} at={0} seed={82} style={{ left: 720, top: 540, width: 300, height: 470 }} />
      <RowLabel x={60} y={1040} w={230} text="+ titles" size={52} /><RowLabel x={330} y={1040} w={310} text="+ shelves" size={52} /><RowLabel x={720} y={1040} w={300} text="+ stuff" size={52} />
      <div style={{ position: "absolute", left: 90, top: 330, fontFamily: fonts.sans, fontWeight: 600, fontSize: 66, color: INK }}>How shops survive</div></>) },
  { t: "Orange duotone, merch spilling", n: "Ref 13 orange print: the stall in orange duotone, product slips spilling out of the door, taped.", C: () => (
    <><Ground kind="creme" />
      <Print src="bookshop-orange.png" x={110} y={220} w={860} h={900} rotate={1} seed={83} />
      {["tote", "candle", "mug", "notebook", "socks"].map((t, i) => <Slip key={t} x={150 + i * 160} y={1080 + (i % 2) * 130} w={210} h={92} text={t} size={42} weight={500} edge="cut" seed={84 + i} rotate={(rand(i + 2) - 0.5) * 22} color={i % 2 ? brand.creme : brand.wit} />)}
      <Hand text="more, at the checkout" at={0} style={{ left: 270, top: 1360, fontSize: 60 }} /></>) },
  { t: "Yellow ground, MORE", n: "Ref 15: 'More' cut out of newsprint three times down the yellow ground, an orange label strip under each.", C: () => (
    <><Ground kind="geel" />
      {["titles", "shelves", "stuff"].map((l, i) => (
        <React.Fragment key={l}><NewsLetters text="More" x={100 + i * 40} y={230 + i * 400} size={190} seed={20 + i} />
          <PaperPiece color={brand.oranje} seed={90 + i} lift={0.3} rotate={-1 + i} style={{ left: 140 + i * 40, top: 450 + i * 400, width: 520, height: 80 }}>
            <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 54, lineHeight: "80px", paddingLeft: 20, color: INK }}>{l}</div></PaperPiece></React.Fragment>))}</>) },
  { t: "Schematic of the store", n: "Ref 14: orange schematic paper, coloured discs (titles, shelves, stuff) joined by dots, the stall in wavy line screen below.", C: () => (
    <><Ground kind="mauve" />
      <PaperPiece color="#E8A35C" seed={95} lift={0.35} style={{ left: 110, top: 220, width: 860, height: 640 }}>
        <svg style={{ position: "absolute", inset: 0 }} viewBox="0 0 860 640">{[120, 260, 400, 540].map((y, i) => <path key={i} d={`M 40 ${y} H 260 l 10 -14 l 12 28 l 12 -28 l 12 28 l 10 -14 H 820`} fill="none" stroke={INK} strokeWidth={3} />)}</svg>
      </PaperPiece>
      <Print src="bookshop-lines.png" x={110} y={840} w={860} h={520} seed={96} tape={false} rotate={0} pos="50% 40%" />
      {[[330, 560, 300, brand.hemel, "titles"], [640, 520, 260, brand.roze, "shelves"], [500, 800, 220, brand.geel, "stuff"]].map(([x, y, d, c, l], i) => (
        <React.Fragment key={i}><Disc x={x as number} y={y as number} d={d as number} color={c as string} seed={97 + i} /><RowLabel x={(x as number) - 100} y={(y as number) - 24} w={200} text={l as string} size={40} /></React.Fragment>))}
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}><polyline points="330,560 640,520 500,800 330,560" fill="none" stroke={INK} strokeWidth={3} />{[[330, 560], [640, 520], [500, 800], [470, 540], [420, 690]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill={INK} />)}</svg></>) },
];

void arrowPath; void SPINE_COLORS; void pen;
