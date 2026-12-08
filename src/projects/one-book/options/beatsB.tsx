// Scene options, beats 5 to 8: five per beat, each built on a reference template.
import React from "react";
import { brand, fonts, light } from "../../../style/theme";
import { PaperPiece, PaperLetters, PaperBar } from "../../../style/paper";
import { InkPath, loopPath, polyline, Tape } from "../../../style/marks";
import { Marker, Wash } from "../../../style/systems";
import { rand } from "../../../style/time";
import { Label, Hand, Stamp, ToCome, Jar, ShelfWall, Floorplan, FLOOR } from "../OneBook";
import { Ground, Slip, Print, Book, Disc, Shout, NewsLetters, OldMap, DotRow, RowLabel, INK, BALLPOINT } from "./kit";
import { Opt, W, Tile } from "./beatsA";

const pen = BALLPOINT;

/* 5. The jam study: "In a study published in 2000... With 24 flavors, 3% bought a jar. With 6 flavors, 30% did." */
export const JAM: Opt[] = [
  { t: "24 jars vs 6 jars, in a row", n: "Ref 18: two groups of jars on graph paper, a label under each like the passports: '24 flavours, 3%' and '6 flavours, 30%'.", C: () => (
    <><Ground kind="graph" />
      {Array.from({ length: 24 }).map((_, i) => <Jar key={i} x={70 + (i % 6) * 78} y={520 + Math.floor(i / 6) * 96} w={64} h={78} at={0} seed={i} />)}
      {Array.from({ length: 6 }).map((_, i) => <Jar key={i} x={640 + (i % 2) * 180} y={420 + Math.floor(i / 2) * 200} w={150} h={176} at={0} seed={i + 3} />)}
      <RowLabel x={60} y={940} w={480} text="24 flavours" size={50} /><RowLabel x={600} y={1040} w={420} text="6 flavours" size={50} />
      <Label text="3%" at={0} seed={1} size={80} style={{ left: 200, top: 1020, width: 220, height: 130 }} />
      <Label text="30%" at={0} seed={2} size={80} style={{ left: 680, top: 1120, width: 260, height: 130 }} />
      <div style={{ position: "absolute", left: 70, top: 300, fontFamily: fonts.sans, fontWeight: 600, fontSize: 60, color: INK }}>Shoppers who bought a jar</div></>) },
  { t: "Dot chart of shoppers", n: "Ref 22: 100 shopper dots twice on newsprint ground. Three coloured on the left, thirty on the right, a red and a blue rule.", C: () => (
    <><Ground kind="wit" />
      <InkPath d="M 520 330 L 520 1260" color={brand.rood} width={5} tool="pen" at={0} dur={3} seed={1} />
      <DotRow x={60} y={420} cols={10} rows={10} on={3} cell={44} color={brand.rood} />
      <DotRow x={580} y={420} cols={10} rows={10} on={30} cell={44} color={brand.hemel} />
      <div style={{ position: "absolute", left: 60, top: 340, fontFamily: fonts.sans, fontWeight: 500, fontSize: 42, color: INK }}>24 flavours</div>
      <div style={{ position: "absolute", left: 580, top: 340, fontFamily: fonts.sans, fontWeight: 500, fontSize: 42, color: INK }}>6 flavours</div>
      <Shout text="3%" x={60} y={900} w={400} size={180} color={brand.rood} rotate={0} />
      <Shout text="30%" x={580} y={900} w={460} size={180} color={brand.hemel} rotate={0} />
      <div style={{ position: "absolute", left: 60, top: 1200, fontFamily: fonts.sans, fontSize: 36, color: INK }}>● = a shopper who bought a jar</div></>) },
  { t: "Watercolour bars with lids", n: "Ref 01: two watercolour bars, 3% and 30%, a jar lid sitting on each bar, the old jam label print behind.", C: () => (
    <><Ground kind="mauve" />
      <Print src="jars-halftone.png" x={630} y={170} w={380} h={600} rotate={4} seed={10} />
      <PaperBar x={190} bottom={1320} width={260} height={90} color={brand.rood} at={0} seed={1} />
      <PaperBar x={560} bottom={1320} width={260} height={900} color={brand.rood} wash="#F2B3A8" at={0} seed={2} />
      <PaperPiece color={INK} seed={11} lift={0.3} style={{ left: 200, top: 1192, width: 240, height: 34 }} />
      <PaperPiece color={INK} seed={12} lift={0.3} style={{ left: 570, top: 382, width: 240, height: 34 }} />
      <Label text="3%" at={0} seed={13} size={80} style={{ left: 210, top: 1040, width: 220, height: 120 }} />
      <Label text="30%" at={0} seed={14} size={80} style={{ left: 560, top: 440, width: 260, height: 120 }} />
      <InkPath d={loopPath(690, 500, 190, 100, 3)} color={brand.rood} width={10} at={0} dur={4} seed={3} />
      <RowLabel x={160} y={1340} w={320} text="24 flavours" /><RowLabel x={530} y={1340} w={320} text="6 flavours" /></>) },
  { t: "Study card on the blue board", n: "Ref 13 card: newsprint 'A study published in 2000' with ransom 2000, wired to the jam-label print and two jars.", C: () => (
    <><Ground kind="hemel" />
      <W pts={[[300, 900], [300, 1200], [540, 1200]]} seed={1} /><W pts={[[800, 700], [800, 1200], [620, 1200]]} seed={2} />
      <Slip x={90} y={300} w={560} h={640} text="A study published in 2000" size={58} seed={20} body="Researchers set up a tasting table in a supermarket. On some days it held twenty-four jams, on others six. More people stopped at the big table. Far fewer bought anything. " />
      <PaperLetters text="2000" seed={21} size={90} swatches={light.swatches} style={{ left: 640, top: 210 }} />
      <Print src="jars-halftone.png" x={660} y={380} w={300} h={460} seed={22} tape={false} rotate={2} />
      <Jar x={470} y={1110} w={130} h={150} at={0} seed={2} /><Jar x={610} y={1140} w={110} h={130} at={0} seed={4} /></>) },
  { t: "24 → 6 on yellow", n: "Ref 15: big newsprint-cut numbers on the yellow ground, orange label strips under each with the result.", C: () => (
    <><Ground kind="geel" />
      <NewsLetters text="24" x={110} y={320} size={330} seed={30} />
      <PaperPiece color={brand.oranje} seed={31} lift={0.3} rotate={-1} style={{ left: 130, top: 690, width: 480, height: 90 }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 58, lineHeight: "90px", paddingLeft: 20, color: INK }}>3% bought</div></PaperPiece>
      <NewsLetters text="6" x={560} y={840} size={330} seed={32} />
      <PaperPiece color={brand.oranje} seed={33} lift={0.3} rotate={1.5} style={{ left: 470, top: 1210, width: 500, height: 90 }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 58, lineHeight: "90px", paddingLeft: 20, color: INK }}>30% bought</div></PaperPiece>
      <Wash color={brand.hemel} seed={4} style={{ left: 520, top: 880, width: 200, height: 300 }} />
      <Hand text="flavours" at={0} style={{ left: 120, top: 250, fontSize: 60 }} /></>) },
];

/* 6. The honest asterisk: "That study has been hard to replicate. But anyone who has walked out of a bookstore empty-handed knows the feeling." */
export const ASTERISK: Opt[] = [
  { t: "Contested stamp on the chart", n: "Ref 22 dot chart from the jam beat, with a red rubber stamp across it. Honest without a lecture.", C: () => (
    <><Ground kind="wit" />
      <DotRow x={60} y={420} cols={10} rows={10} on={3} cell={44} color={brand.rood} />
      <DotRow x={580} y={420} cols={10} rows={10} on={30} cell={44} color={brand.hemel} />
      <Shout text="3%" x={60} y={900} w={400} size={180} color={brand.rood} rotate={0} />
      <Shout text="30%" x={580} y={900} w={460} size={180} color={brand.hemel} rotate={0} />
      <Stamp text="Hard to replicate" at={0} style={{ left: 80, top: 640 }} /></>) },
  { t: "The asterisk, cut in red", n: "Ref 15 cut letters: a huge red paper asterisk beside the 30% label, a newsprint footnote slip below it.", C: () => (
    <><Ground kind="mauve" />
      <Label text="30%" at={0} seed={1} size={170} style={{ left: 90, top: 520, width: 560, height: 280 }} />
      <div style={{ position: "absolute", left: 640, top: 300, fontFamily: fonts.sans, fontWeight: 600, fontSize: 560, lineHeight: 1, color: brand.rood, filter: "url(#cut-3) drop-shadow(0 3px 3px rgba(13,12,11,.3))" }}>*</div>
      <Slip x={130} y={960} w={820} h={210} text="* Later studies found the effect much smaller, or not at all." size={48} weight={500} seed={2} /></>) },
  { t: "Empty-handed, shouted", n: "Ref 19: the book stall halftone, a figure walking away out of frame, 'empty-handed' in yellow Söhne.", C: () => (
    <><Ground kind="zwart" ghost={false} />
      <Print src="bookshop-halftone.png" x={-80} y={160} w={1240} h={1300} seed={3} tape={false} pos="20% 50%" />
      <Shout text="empty-handed" x={80} y={1090} w={920} size={150} />
      <InkPath d="M 300 900 C 260 1000, 200 1020, 120 1040" color={brand.geel} width={10} tool="paint" at={0} dur={3} seed={2} /></>) },
  { t: "A deflated tote", n: "Ref 18 object-on-graph-paper: one empty tote lying flat, labelled like a specimen. Underbush note: 'you know the feeling'.", C: () => (
    <><Ground kind="graph" />
      <PaperPiece color={brand.creme} seed={4} lift={0.25} rotate={-6} style={{ left: 260, top: 760, width: 560, height: 420, clipPath: "polygon(4% 18%, 96% 10%, 100% 92%, 2% 100%)" }}>
        <div style={{ position: "absolute", left: "30%", top: -60, width: "40%", height: 140, border: `14px solid ${brand.zand}`, borderBottom: "none", borderRadius: "50% 50% 0 0" }} />
      </PaperPiece>
      <RowLabel x={240} y={1220} w={600} text="Tote, empty, 1 visit" />
      <Hand text="you know the feeling" at={0} style={{ left: 300, top: 520, fontSize: 70 }} />
      <InkPath d="M 620 610 C 720 650, 700 720, 640 760" color={pen} width={5} tool="pen" at={0} dur={3} seed={1} /></>) },
  { t: "A question mark over the result", n: "Ransom '?' taped over the 30% label on the blue board. The data stays in frame; doubt is pasted on top.", C: () => (
    <><Ground kind="hemel" />
      <Label text="3%" at={0} seed={5} size={110} style={{ left: 120, top: 640, width: 330, height: 180 }} />
      <Label text="30%" at={0} seed={6} size={110} style={{ left: 560, top: 640, width: 380, height: 180 }} />
      <PaperLetters text="?" seed={44} size={420} swatches={[brand.geel]} style={{ left: 600, top: 420 }} />
      <Tape x={720} y={470} rotate={-20} seed={7} /><Tape x={860} y={980} rotate={24} seed={8} />
      <Slip x={140} y={1060} w={640} text="Hard to replicate" size={60} seed={9} edge="cut" /></>) },
];

/* 7. Enter Morioka: "Yoshiyuki Morioka went the other way. In 2015, he opened a shop in Ginza, in one small room of a building from 1929. His idea: a single room, a single book." */
export const MORIOKA: Opt[] = [
  { t: "Old map, Ginza disc, 2015", n: "Ref 21: the old map, a red disc on Ginza, ransom 2015, a 1929 label and an Underbush 'Ginza'.", C: () => (
    <><Ground />
      <OldMap />
      <Disc x={600} y={820} d={240} color={brand.rood} seed={1}><Book x={75} y={55} w={90} h={130} color={brand.creme} /></Disc>
      <PaperLetters text="2015" seed={71} size={110} swatches={light.swatches} style={{ left: 300, top: 360 }} />
      <Label text="1929 building" at={0} seed={2} size={44} style={{ left: 560, top: 980, width: 340, height: 80 }} />
      <Hand text="Ginza" at={0} style={{ left: 740, top: 760, fontSize: 70 }} /></>) },
  { t: "Ginza in line screen, network discs", n: "Ref 14 circuit head: 1900 Ginza in wavy line screen, coloured discs on top joined by dots: 1929, 2015, one room, one book.", C: () => (
    <><Ground kind="mauve" />
      <PaperPiece color="#E8A35C" seed={3} lift={0.35} style={{ left: 120, top: 200, width: 840, height: 560 }}>
        <svg style={{ position: "absolute", inset: 0 }} viewBox="0 0 840 560">{[110, 230, 350, 470].map((y, i) => <path key={i} d={`M 30 ${y} H 300 l 10 -14 l 12 28 l 12 -28 l 12 28 l 10 -14 H 810`} fill="none" stroke={INK} strokeWidth={3} />)}
          {["35 K", "98 K", "84 K"].map((t, i) => <text key={i} x={330 + i * 150} y={90 + i * 120} fontFamily="Soehne" fontSize={24} fill={INK}>{t}</text>)}</svg>
      </PaperPiece>
      <Print src="ginza1900-lines.png" x={120} y={740} w={840} h={640} seed={4} tape={false} rotate={0} pos="50% 60%" />
      {[[320, 600, 260, brand.hemel, "1929"], [660, 540, 240, brand.roze, "2015"], [380, 860, 200, brand.oranje, "1 room"], [700, 830, 220, brand.geel, "1 book"]].map(([x, y, d, c, l], i) => (
        <React.Fragment key={i}><Disc x={x as number} y={y as number} d={d as number} color={c as string} seed={5 + i} /><RowLabel x={(x as number) - 100} y={(y as number) - 26} w={200} text={l as string} size={42} /></React.Fragment>))}
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}><polyline points="320,600 660,540 700,830 380,860 320,600" fill="none" stroke={INK} strokeWidth={3} />{[[320, 600], [660, 540], [700, 830], [380, 860], [500, 700]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill={INK} />)}</svg>
      <div style={{ position: "absolute", left: 150, top: 1300, fontFamily: fonts.serif, fontWeight: 500, fontSize: 60, color: brand.oranje, fontStyle: "normal" }}>2015</div></>) },
  { t: "The other way, as a row", n: "Ref 18: four objects in a row with labels under: a 1929 building, the year 2015, one room, one book.", C: () => (
    <><Ground kind="graph" />
      <ToCome label="1929 facade" color={brand.zand} at={0} seed={9} style={{ left: 50, top: 620, width: 220, height: 380 }} />
      <PaperLetters text="15" seed={72} size={130} swatches={light.swatches} style={{ left: 290, top: 760, width: 230 }} />
      <PaperPiece color={brand.wit} seed={10} lift={0.3} style={{ left: 560, top: 720, width: 220, height: 280 }}><div style={{ position: "absolute", inset: 30, border: `5px solid ${INK}` }} /></PaperPiece>
      <Book x={830} y={760} w={170} h={240} />
      {[["1929", 50, 220], ["2015", 290, 230], ["one room", 560, 220], ["one book", 810, 220]].map(([t, x, w], i) => <RowLabel key={i} x={x as number} y={1030} w={w as number} text={t as string} size={42} />)}
      <div style={{ position: "absolute", left: 60, top: 330, fontFamily: fonts.sans, fontWeight: 600, fontSize: 66, color: INK }}>Morioka went the other way</div>
      <InkPath d="M 980 480 L 120 480" color={brand.rood} width={18} at={0} dur={3} seed={2} /></>) },
  { t: "A single room, shouted", n: "Ref 19: Ginza at night full bleed, 'A single room, a single book.' in yellow Söhne, one window looped in red.", C: () => (
    <><Ground kind="zwart" ghost={false} />
      <Print src="ginza-night-halftone.png" x={-80} y={180} w={1240} h={1260} seed={11} tape={false} pos="60% 50%" />
      <Shout text="A single room, a single book." x={80} y={260} w={900} size={124} />
      <InkPath d={loopPath(700, 1060, 80, 60, 5)} color={brand.rood} width={10} at={0} dur={4} seed={5} /></>) },
  { t: "Blue board: one room, one book", n: "Ref 13: 1900 Ginza print, the 1929 label, '1 room' and '1 book' tiles, all wired in yellow to Morioka's name card.", C: () => (
    <><Ground kind="hemel" />
      <W pts={[[260, 420], [260, 820], [440, 820]]} seed={1} /><W pts={[[820, 420], [820, 820], [640, 820]]} seed={2} />
      <W pts={[[260, 1230], [260, 900], [440, 900]]} seed={3} /><W pts={[[820, 1230], [820, 900], [640, 900]]} seed={4} />
      <Tile x={100} y={250} s={320} src="ginza1900-halftone.png" seed={12} />
      <Tile x={660} y={250} s={320} seed={13}><div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 120, lineHeight: "320px", textAlign: "center", color: brand.creme }}>1929</div></Tile>
      <Tile x={100} y={1080} s={300} seed={14}><div style={{ position: "absolute", inset: 60, border: `5px solid ${brand.creme}` }} /><div style={{ position: "absolute", left: 20, bottom: 12, fontFamily: fonts.sans, fontSize: 34, color: brand.creme }}>1 room</div></Tile>
      <Tile x={680} y={1080} s={300} seed={15} color={brand.mauve800}><Book x={95} y={50} w={110} h={160} /><div style={{ position: "absolute", left: 20, bottom: 12, fontFamily: fonts.sans, fontSize: 34, color: brand.creme }}>1 book</div></Tile>
      <PaperPiece color={brand.wit} seed={16} lift={0.4} rotate={-2} style={{ left: 380, top: 760, width: 320, height: 190 }}>
        <div style={{ padding: 24, fontFamily: fonts.sans, color: INK }}><div style={{ fontWeight: 600, fontSize: 36 }}>Morioka Shoten</div><div style={{ fontSize: 26, marginTop: 8 }}>Yoshiyuki Morioka</div><div style={{ fontSize: 22, marginTop: 4, opacity: 0.7 }}>Ginza, since 2015</div></div></PaperPiece></>) },
];

/* 8. The room changes: "Every week, a new book. And every week, the room rebuilds itself around it..." */
const room = (x: number, y: number, s: number) => polyline([[x + s * 0.38, y + s], [x, y + s], [x, y], [x + s, y], [x + s, y + s], [x + s * 0.58, y + s]], 2);
export const ROOM: Opt[] = [
  { t: "Four weeks, four rooms", n: "Ref 18: four small floorplans in a row on graph paper, each with a different book and its objects, week labels underneath.", C: () => (
    <><Ground kind="graph" />
      {[[brand.geel, "cookbook", "Week 1"], [brand.hemel, "photo book", "Week 2"], [brand.oranje, "novel", "Week 3"], [brand.groen, "poetry", "Week 4"]].map(([c, l, wk], i) => {
        const x = 60 + (i % 2) * 500, y = 380 + Math.floor(i / 2) * 520;
        return (
          <React.Fragment key={i}>
            <InkPath d={room(x, y, 420)} color={pen} width={5} tool="pen" at={0} dur={3} seed={i} />
            <Book x={x + 170} y={y + 140} w={80} h={116} color={c as string} seed={30 + i} />
            {i === 0 && [0, 1, 2].map((k) => <PaperPiece key={k} color={brand.creme} radius="50%" seed={40 + k} style={{ left: x + 40 + k * 120, top: y + 320, width: 70, height: 70 }} />)}
            {i === 1 && [0, 1, 2].map((k) => <PaperPiece key={k} color={brand.antraciet} seed={44 + k} print="normal" style={{ left: x + 30 + k * 130, top: y - 16, width: 100, height: 32 }} />)}
            <RowLabel x={x} y={y + 430} w={420} text={`${wk}: ${l}`} size={38} />
          </React.Fragment>
        );
      })}</>) },
  { t: "Photo-book week, taped prints", n: "Ref 16/17: the floorplan on graph paper, the walls lined with real taped halftone prints, a blue book in the middle.", C: () => (
    <><Ground kind="graph" />
      <Floorplan at={0} labels={false} />
      {[["ginza1900-halftone.png", 220, 300, 200, 220, -3], ["garage-halftone.png", 520, 320, 260, 170, 2], ["bookshop-halftone.png", 90, 700, 180, 200, 4], ["ginza-night-halftone.png", 830, 820, 200, 170, -4]].map(([s, x, y, w, h, r], i) => (
        <Print key={i} src={s as string} x={x as number} y={y as number} w={w as number} h={h as number} rotate={r as number} seed={50 + i} />))}
      <Book x={FLOOR.x + FLOOR.w / 2 - 70} y={FLOOR.y + FLOOR.h / 2 - 100} w={140} h={200} color={brand.hemel} />
      <Hand text="photo book week" at={0} style={{ left: 380, top: 1060, fontSize: 56 }} /></>) },
  { t: "The book as the hub", n: "Ref 14: the book in a coloured disc, a dot network out to ceramics, prints and the author, on orange schematic paper.", C: () => (
    <><Ground kind="mauve" />
      <PaperPiece color="#E8A35C" seed={6} lift={0.35} style={{ left: 90, top: 220, width: 900, height: 1180 }}>
        <svg style={{ position: "absolute", inset: 0 }} viewBox="0 0 900 1180">{[150, 330, 510, 690, 870, 1050].map((y, i) => <path key={i} d={`M 30 ${y} H 380 l 10 -14 l 12 28 l 12 -28 l 12 28 l 10 -14 H 870`} fill="none" stroke={INK} strokeWidth={3} opacity={0.6} />)}</svg>
      </PaperPiece>
      {[[540, 780, 320, brand.geel, ""], [260, 440, 220, brand.hemel, "ceramics"], [820, 470, 220, brand.roze, "prints"], [300, 1140, 220, brand.creme, "the author"], [800, 1120, 200, brand.oranje, "the walls"]].map(([x, y, d, c, l], i) => (
        <React.Fragment key={i}><Disc x={x as number} y={y as number} d={d as number} color={c as string} seed={7 + i} />{l && <RowLabel x={(x as number) - 110} y={(y as number) - 24} w={220} text={l as string} size={40} />}</React.Fragment>))}
      <Book x={480} y={690} w={120} h={175} />
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>{[[260, 440], [820, 470], [300, 1140], [800, 1120]].map(([x, y], i) => <line key={i} x1={540} y1={780} x2={x} y2={y} stroke={INK} strokeWidth={3} />)}{[[260, 440], [820, 470], [300, 1140], [800, 1120], [540, 780]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} fill={INK} />)}</svg></>) },
  { t: "This week's card, yellow ground", n: "Ref 15: a newsprint card 'This week: a cookbook' on the yellow ground, paper bowls placed around it, an orange label strip.", C: () => (
    <><Ground kind="geel" />
      <Slip x={130} y={380} w={820} h={620} text="This week: a cookbook" size={84} seed={12} body="The book arrives on Tuesday. By Wednesday the room has bowls on every surface, a long table, someone cooking something from page forty-one. Next week all of it leaves with the book. " />
      {[[180, 1120, 130], [400, 1180, 100], [620, 1100, 150], [850, 1200, 110]].map(([x, y, d], i) => <PaperPiece key={i} color={i % 2 ? brand.creme : brand.wit} seed={13 + i} radius="50%" lift={0.4} style={{ left: x - d / 2, top: y - d / 2, width: d, height: d }}><div style={{ position: "absolute", inset: "22%", borderRadius: "50%", border: `4px solid ${brand.rozeBruin}` }} /></PaperPiece>)}
      <PaperPiece color={brand.oranje} seed={18} lift={0.3} rotate={-2} style={{ left: 160, top: 300, width: 520, height: 80 }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 50, lineHeight: "80px", paddingLeft: 20, color: INK }}>the room rebuilds</div></PaperPiece></>) },
  { t: "Blue board: the room's parts", n: "Ref 13: the week's book at the centre, wired in yellow to tiles for ceramics, prints, a chair and a table.", C: () => (
    <><Ground kind="hemel" />
      <W pts={[[260, 420], [260, 820], [440, 820]]} seed={1} /><W pts={[[820, 420], [820, 820], [640, 820]]} seed={2} />
      <W pts={[[260, 1230], [260, 900], [440, 900]]} seed={3} /><W pts={[[820, 1230], [820, 900], [640, 900]]} seed={4} />
      <Tile x={110} y={260} s={300} seed={20}>{[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 40 + k * 80, top: 110, width: 60, height: 60, borderRadius: "50%", border: `5px solid ${brand.creme}` }} />)}</Tile>
      <Tile x={670} y={260} s={300} src="garage-halftone.png" seed={21} />
      <Tile x={110} y={1080} s={300} seed={22} color={brand.mauve800}><InkPath d="M 100 80 v 160 M 100 160 h 100 v 80 M 200 80 v 80" color={brand.creme} width={6} tool="paint" at={0} dur={2} seed={2} /></Tile>
      <Tile x={670} y={1080} s={300} src="ginza1900-lines.png" seed={23} />
      <Book x={470} y={740} w={140} h={200} color={brand.geel} /></>) },
];

void Marker; void Wash; void rand; void ShelfWall; void Tape; void DotRow; void NewsLetters;
