// Round 2 options, beats 5 to 8. Format per option: { t: title, n: note, C: frame }; the picker reads t and n from this file.
import React from "react";
import { brand, fonts, light } from "../../../style/theme";
import { PaperPiece, PaperLetters } from "../../../style/paper";
import { InkPath, loopPath, polyline, arrowPath, Tape } from "../../../style/marks";
import { rand } from "../../../style/time";
import { Img } from "remotion";
import { Hand, Label, Jar } from "../OneBook";
import { Ground, Slip, Print, INK, BALLPOINT, img } from "./kit";
import { Opt } from "./beatsA";
import { Riso, Photo, Snap, OrnateFrame, Ticket, YearTag, Sticker, Starburst, Strip, Clip, Tracing, Shape, Cover, Shelf, Person, NAVY } from "./kit2";

const pen = BALLPOINT;
const H = (text: string, x: number, y: number, size = 60, color: string = pen, rotate = 0) => <Hand text={text} at={0} style={{ left: x, top: y, fontSize: size, transform: `rotate(${rotate}deg)` }} color={color} />;
const gingham = (c: string, cell = 40) => ({
  backgroundImage: `repeating-linear-gradient(0deg, ${c} 0 ${cell}px, transparent ${cell}px ${cell * 2}px), repeating-linear-gradient(90deg, ${c} 0 ${cell}px, transparent ${cell}px ${cell * 2}px)`,
});

/* 5. The jam study: "With 24 flavors, 3% bought a jar. With 6 flavors, 30% did." You picked C (bars with lids). Four other ways. */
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
const Pie: React.FC<{ x: number; y: number; d: number; pct: number; seed: number }> = ({ x, y, d, pct, seed }) => (
  <>
    <PaperPiece color={brand.creme} edge="torn" seed={seed} lift={0.5} radius="50%" innerStyle={gingham("rgba(167,64,37,.45)", 26)} style={{ left: x - d * 0.62, top: y - d * 0.62, width: d * 1.24, height: d * 1.24 }} />
    <svg style={{ position: "absolute", left: x - d * 0.56, top: y - d * 0.56, width: d * 1.12, height: d * 1.12 }}><circle cx={d * 0.56} cy={d * 0.56} r={d * 0.53} fill="none" stroke="#C9B48A" strokeWidth={9} strokeDasharray="14 6" /></svg>
    <PaperPiece color={brand.wit} seed={seed + 1} lift={0.4} radius="50%" print="normal" style={{ left: x - d / 2, top: y - d / 2, width: d, height: d }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `conic-gradient(${brand.rood} 0 ${pct * 360}deg, transparent 0)` }} />
    </PaperPiece>
  </>
);
const Lid: React.FC<{ x: number; y: number; d: number; text: string }> = ({ x, y, d, text }) => (
  <div style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d, borderRadius: "50%", filter: "drop-shadow(0 4px 4px rgba(0,0,0,.4)) drop-shadow(0 16px 20px rgba(0,0,0,.25))",
    background: "repeating-radial-gradient(circle, rgba(255,255,255,.1) 0 3px, rgba(0,0,0,.08) 3px 7px), radial-gradient(circle at 34% 28%, #F4DE9E, #C29A4C 52%, #6E5321)" }}>
    <div style={{ position: "absolute", inset: "7%", borderRadius: "50%", boxShadow: "inset 0 0 0 4px rgba(94,69,25,.6), inset 0 3px 6px rgba(0,0,0,.25)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: d * 0.3, color: "#5E4519", textShadow: "0 2px 0 rgba(255,240,200,.6), 0 -1px 0 rgba(0,0,0,.3)" }}>{text}</div>
  </div>
);
export const JAM2: Opt[] = [
  { t: "Jars filled to the result", n: "Two glass jars as the bars: the 24-flavour jar holds a thin 3% layer of jam, the 6-flavour jar is filled to 30%. Labels on the jars, big cut numbers above.", C: () => (
    <><Riso color={brand.zand} />
      <Label text="3%" at={0} seed={1} size={110} style={{ left: 150, top: 250, width: 300, height: 170 }} />
      <Label text="30%" at={0} seed={2} size={110} style={{ left: 600, top: 250, width: 340, height: 170 }} />
      <GlassJar x={110} y={500} w={390} h={860} pct={0.03} label="24 flavours" seed={10} />
      <GlassJar x={580} y={500} w={390} h={860} pct={0.3} label="6 flavours" seed={20} />
      {H("bought a jar", 380, 440, 52, INK, -3)}</>) },
  { t: "Pie charts as jam lids", n: "Two jam lids seen from above on a gingham cloth, each cover a pie chart: a sliver of red for 3%, almost a third for 30%. Swing tags say which table.", C: () => (
    <><Ground kind="creme" />
      <PaperPiece color={brand.creme} seed={1} lift={0.2} innerStyle={gingham("rgba(164,28,37,.16)", 60)} style={{ left: -40, top: 120, width: 1160, height: 1400 }} />
      <Pie x={330} y={520} d={420} pct={0.03} seed={10} />
      <Pie x={720} y={1060} d={420} pct={0.3} seed={20} />
      <Ticket x={610} y={340} w={380} h={130} shape="tag" text="24 flavours" sub="3% bought" color={brand.zand} seed={30} rotate={-6} size={40} />
      <Ticket x={90} y={1060} w={380} h={130} shape="tag" text="6 flavours" sub="30% bought" color={brand.zand} seed={31} rotate={5} size={40} /></>) },
  { t: "The notebook chart", n: "Hand-drawn on graph paper, like someone worked it out on the train: flavours on the table across, share who bought down. Two jars as the data points, a red pen line falling between them.", C: () => {
    const X = (f: number) => 180 + (f / 28) * 760, Y = (p: number) => 1200 - (p / 35) * 780;
    return (
      <><Ground kind="graph" />
        <InkPath d={`M 180 380 L 180 1200 L 960 1200`} color={pen} width={5} tool="pen" at={0} dur={3} seed={1} />
        {[0, 10, 20, 30].map((p) => <React.Fragment key={p}><InkPath d={`M 165 ${Y(p)} L 195 ${Y(p)}`} color={pen} width={4} tool="pen" at={0} dur={2} seed={p + 2} />{H(`${p}%`, 70, Y(p) - 30, 40)}</React.Fragment>)}
        {[6, 24].map((f) => <React.Fragment key={f}><InkPath d={`M ${X(f)} 1185 L ${X(f)} 1215`} color={pen} width={4} tool="pen" at={0} dur={2} seed={f} />{H(String(f), X(f) - 18, 1220, 44)}</React.Fragment>)}
        {H("flavours on the table", 520, 1290, 44)}
        {H("bought a jar", 200, 330, 44)}
        <InkPath d={arrowPath(X(6) + 30, Y(30) + 30, X(24) - 40, Y(3) - 50, 0.08, 30)} color={brand.rood} width={7} tool="pen" at={0} dur={3} seed={9} />
        <Jar x={X(6) - 45} y={Y(30) - 60} w={90} h={110} at={0} seed={2} />
        <Jar x={X(24) - 45} y={Y(3) - 80} w={90} h={110} at={0} seed={5} />
        {H("6 flavours: 30%", X(6) + 70, Y(30) - 70, 50, brand.rood, -3)}
        {H("24 flavours: 3%", X(24) - 470, Y(3) - 40, 50, brand.rood, -3)}</>);
  } },
  { t: "Lids, sized by sales", n: "Area-honest bubbles: two gold jar lids on a dark green ground, the 30% lid has ten times the area of the 3% lid. The numbers are pressed into the metal.", C: () => (
    <><Riso color={brand.bos} />
      <Lid x={600} y={720} d={620} text="30%" />
      <Lid x={230} y={1220} d={196} text="3%" />
      <Ticket x={430} y={1080} w={330} h={86} text="6 flavours" color={brand.creme} seed={1} rotate={-2} tacks />
      <Ticket x={360} y={1270} w={330} h={86} text="24 flavours" color={brand.creme} seed={2} rotate={2} tacks />
      <div style={{ position: "absolute", left: 90, top: 230, width: 600, fontFamily: fonts.sans, fontWeight: 600, fontSize: 54, lineHeight: 1.08, color: brand.creme }}>Shoppers who bought a jar</div></>) },
];

/* 6. Empty-handed: "Anyone who has walked out of a bookstore empty-handed knows the feeling." No asterisk: the study is taken as given. */
export const ASTERISK2: Opt[] = [
  { t: "Your B, now a red zero", n: "Your pick with the asterisk gone: the same big red cut glyph, now a 0 next to a 'books bought' label, and the line itself on a newsprint slip below.", C: () => (
    <><Ground kind="mauve" />
      <Label text="books bought" at={0} seed={1} size={74} style={{ left: 70, top: 560, width: 560, height: 150 }} />
      <div style={{ position: "absolute", left: 650, top: 250, fontFamily: fonts.sans, fontWeight: 600, fontSize: 600, lineHeight: 1, color: brand.rood, filter: "url(#cut-3) drop-shadow(0 3px 3px rgba(13,12,11,.3)) drop-shadow(0 12px 16px rgba(13,12,11,.15))" }}>0</div>
      <Slip x={110} y={1010} w={860} h={230} text="Anyone who has walked out of a bookstore empty-handed knows the feeling." size={50} weight={500} seed={2} /></>) },
  { t: "A receipt for nothing", n: "A long till receipt from a generic bookshop: browsed 47 minutes, titles touched 12, items 0, total ¥0, thank you, come again. Red pen loop on the zero.", C: () => (
    <><Ground kind="creme" />
      <PaperPiece color={brand.wit} edge="torn" seed={1} rotate={-2} lift={0.45} style={{ left: 250, top: 170, width: 580, height: 1260 }}>
        <div style={{ position: "absolute", left: 50, right: 50, top: 70, fontFamily: fonts.sans, color: INK, fontSize: 32, lineHeight: 1.5, letterSpacing: "0.04em", filter: "blur(.4px)" }}>
          <div style={{ textAlign: "center", fontWeight: 600, fontSize: 44 }}>BOOKSHOP</div>
          <div style={{ textAlign: "center", opacity: 0.7 }}>SAT 14:02 · TILL 2</div>
          <div style={{ borderTop: "3px dashed rgba(29,27,26,.5)", margin: "28px 0" }} />
          {[["BROWSED", "47 MIN"], ["SHELVES WALKED", "9"], ["TITLES TOUCHED", "12"], ["BACKS READ", "5"], ["ITEMS", "0"]].map(([a, b]) => (
            <div key={a} style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontWeight: a === "ITEMS" ? 600 : 400, fontSize: a === "ITEMS" ? 44 : 32 }}><span>{a}</span><span>{b}</span></div>))}
          <div style={{ borderTop: "3px dashed rgba(29,27,26,.5)", margin: "28px 0" }} />
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 600, fontSize: 56 }}><span>TOTAL</span><span>¥0</span></div>
          <div style={{ borderTop: "3px dashed rgba(29,27,26,.5)", margin: "28px 0" }} />
          <div style={{ textAlign: "center", opacity: 0.75 }}>THANK YOU<br />COME AGAIN</div>
          <div style={{ margin: "40px auto 0", width: 340, height: 70, backgroundImage: "repeating-linear-gradient(90deg, #1d1b1a 0 3px, transparent 3px 6px, #1d1b1a 6px 11px, transparent 11px 14px)" }} />
        </div>
      </PaperPiece>
      <InkPath d={loopPath(745, 690, 64, 46, 3)} color={brand.rood} width={9} at={0} dur={3} seed={2} />
      {H("you know the feeling", 520, 1330, 56, pen, -4)}</>) },
  { t: "Footprints in, footprints out", n: "A generic shop floor from above: shelves as dark blocks, a trail of paper footprints that comes in the door, wanders every aisle and leaves the same way it came. Underbush: 'out, empty-handed'.", C: () => {
    const route: [number, number][] = [[470, 1440], [470, 1200], [250, 1080], [250, 640], [540, 430], [830, 640], [830, 1060], [610, 1200], [610, 1440]];
    const steps: React.ReactNode[] = [];
    let k = 0;
    for (let i = 0; i < route.length - 1; i++) {
      const [x1, y1] = route[i], [x2, y2] = route[i + 1], L = Math.hypot(x2 - x1, y2 - y1), n = Math.floor(L / 56), a = Math.atan2(y2 - y1, x2 - x1);
      for (let j = 0; j < n; j++) {
        const t = j / n, side = k++ % 2 ? 1 : -1, px = x1 + (x2 - x1) * t - Math.sin(a) * side * 14, py = y1 + (y2 - y1) * t + Math.cos(a) * side * 14;
        steps.push(<div key={`${i}-${j}`} style={{ position: "absolute", left: px - 11, top: py - 18, width: 22, height: 36, borderRadius: "50% 50% 45% 45%", background: brand.antraciet, opacity: 0.8, transform: `rotate(${(a * 180) / Math.PI + 90}deg)` }} />);
      }
    }
    return (
      <><Ground kind="creme" />
        {[[110, 300, 70, 760], [380, 600, 300, 70], [380, 800, 300, 70], [380, 1000, 300, 70], [900, 300, 70, 760], [380, 250, 300, 70]].map(([x, y, w, h], i) => (
          <PaperPiece key={i} color={brand.bos} seed={i + 1} lift={0.5} print="normal" style={{ left: x, top: y, width: w, height: h }}>
            <div style={{ position: "absolute", inset: 6, backgroundImage: `repeating-linear-gradient(${w > h ? 90 : 0}deg, rgba(255,250,235,.35) 0 4px, transparent 4px 11px)` }} />
          </PaperPiece>))}
        <InkPath d="M 110 1440 L 400 1440 M 680 1440 L 970 1440" color={INK} width={8} tool="pen" at={0} dur={2} seed={9} />
        {steps}
        {H("in", 380, 1330, 56)}{H("out, empty-handed", 650, 1320, 52, brand.rood, -3)}</>);
  } },
  { t: "Small figure, big wall", n: "A wall of real-looking shelves fills the frame, thousands of spines. A tiny black paper figure walks out along the floor, hands empty, a yellow paint arrow to the exit.", C: () => (
    <><Riso color={brand.mauve800} />
      {Array.from({ length: 5 }).map((_, i) => <Shelf key={i} x={0} y={140 + i * 226} w={1080} h={226} seed={60 + i} gaps={0.03} lean={0.3} />)}
      <PaperPiece color={brand.zand} seed={1} lift={0.3} style={{ left: -20, top: 1270, width: 1120, height: 260 }} />
      <Person x={600} y={1110} h={190} />
      <InkPath d={arrowPath(720, 1240, 1010, 1240, 0.05, 30)} color={brand.geel} width={12} tool="paint" at={0} dur={3} seed={2} />
      <Ticket x={90} y={1300} w={420} h={90} text="47 minutes, 0 books" color={brand.creme} seed={3} rotate={-2} tacks /></>) },
  { t: "Ransom 'empty-handed', empty bag", n: "The new ransom letters (every letter a different paper, weight, width and cut) over a flat, empty kraft paper bag. Nothing in it, folded once.", C: () => (
    <><Ground kind="creme" />
      <PaperLetters text="empty" seed={81} size={150} swatches={light.swatches} style={{ left: 0, right: 0, top: 230 }} />
      <PaperLetters text="handed" seed={82} size={150} swatches={light.swatches} style={{ left: 0, right: 0, top: 430 }} />
      <PaperPiece color="#B89B74" seed={3} lift={0.4} rotate={-4} style={{ left: 260, top: 700, width: 560, height: 700, clipPath: "polygon(0 4%, 5% 0, 10% 4%, 15% 0, 20% 4%, 25% 0, 30% 4%, 35% 0, 40% 4%, 45% 0, 50% 4%, 55% 0, 60% 4%, 65% 0, 70% 4%, 75% 0, 80% 4%, 85% 0, 90% 4%, 95% 0, 100% 4%, 100% 100%, 0 100%)" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,.12) 0 12%, transparent 12% 88%, rgba(0,0,0,.12) 88%), linear-gradient(180deg, transparent 70%, rgba(0,0,0,.1) 70% 71%, transparent 71%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: "36%", textAlign: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 40, letterSpacing: "0.1em", color: INK, opacity: 0.6 }}>BOOKS</div>
      </PaperPiece></>) },
];

/* 7. Enter Morioka: "...he opened a shop in Ginza, in one small room of a building from 1929. His idea: a single room, a single book." You picked A (old map). */
const MAP_W = 1140, MAP_H = Math.round(1140 * 1750 / 1350), GX = 0.515, GY = 0.322;
export const MORIOKA2: Opt[] = [
  { t: "Your A, on the real 1946 map", n: "A rebuilt on a real map: the US Army 1946 sheet of Nihombashi and Ginza (public domain), a small red sticker on Ginza 1-chome, ransom 2015 and 1929 cut from mixed papers, the building taped on.", C: () => {
    const mx = -30, my = 110, sx = mx + GX * MAP_W, sy = my + GY * MAP_H;
    return (
      <><Ground kind="creme" />
        <PaperPiece color={brand.tintCreme} seed={1} lift={0.3} rotate={-0.6} style={{ left: mx, top: my, width: MAP_W, height: MAP_H }}>
          <Img src={img("map-ginza-1946.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "saturate(.8) sepia(.12)" }} />
        </PaperPiece>
        <Sticker x={sx} y={sy} d={36} />
        <InkPath d={`M ${sx + 14} ${sy + 14} C ${sx + 120} ${sy + 160}, ${sx + 180} ${sy + 230}, ${sx + 230} ${sy + 300}`} color={pen} width={5} tool="pen" at={0} dur={3} seed={2} />
        <Snap src="store/building.jpg" x={650} y={890} w={360} h={520} seed={3} rotate={4} pos="50% 40%" />
        <Tape x={700} y={890} rotate={-30} seed={4} /><Tape x={980} y={900} rotate={34} seed={5} />
        <PaperLetters text="2015" seed={71} size={120} swatches={light.swatches} style={{ left: 60, top: 180 }} />
        <PaperLetters text="1929" seed={72} size={86} swatches={light.swatches} style={{ left: 640, top: 1400 }} />
        <Ticket x={sx - 330} y={sy + 50} w={300} h={76} text="Ginza 1-chome" color={brand.creme} seed={6} rotate={-3} size={32} tacks /></>);
  } },
  { t: "One-ink map, the building on top", n: "The same 1946 map printed in one mauve ink, the real 1929 building in colour laid over it, a red sticker on the street, a pen line to the print. Tickets: 1929 on the building, 2015 on the shop window.", C: () => {
    const mx = -20, my = 120, w = 1120, h = Math.round(1120 * 1750 / 1350), sx = mx + GX * w, sy = my + GY * h;
    return (
      <><Ground kind="creme" />
        <Img src={img("map-ginza-1946-ink.png")} style={{ position: "absolute", left: mx, top: my, width: w, height: h, opacity: 0.85, mixBlendMode: "multiply" }} />
        <Sticker x={sx} y={sy} d={36} />
        <InkPath d={`M ${sx} ${sy + 18} C ${sx - 40} ${sy + 120}, ${sx + 40} ${sy + 200}, 600 700`} color={pen} width={5} tool="pen" at={0} dur={3} seed={2} />
        <Snap src="store/building.jpg" x={420} y={660} w={540} h={786} seed={3} rotate={3} pos="50% 40%" />
        <Ticket x={600} y={610} w={230} h={80} text="1929" color={brand.creme} seed={4} rotate={-4} shape="chamfer" tacks />
        <Ticket x={680} y={1300} w={260} h={86} text="2015: the shop" color={brand.rood} seed={5} rotate={3} size={34} />
        {H("Ginza", sx - 190, sy - 90, 64, brand.rood, -6)}</>);
  } },
  { t: "Navy board: polaroids and a tracing", n: "Your store photos, our way: three prints on the navy board with a paperclip and tacks, a sheet of tracing paper over them with the one-room plan sketched in pen. Underbush: 'One room. One book.'", C: () => (
    <><Riso color={NAVY} />
      <Snap src="store/storefront.jpg" x={70} y={180} w={580} h={470} polaroid caption="Ginza, 2015" seed={1} rotate={-3} />
      <Snap src="store/roundwindow.jpg" x={660} y={300} w={350} h={380} seed={2} rotate={6} />
      <Snap src="store/room.jpg" x={520} y={740} w={480} h={660} seed={3} rotate={2} />
      <Clip x={560} y={710} s={1.2} rotate={-8} />
      <Tracing x={60} y={820} w={520} h={560} rotate={-3}>
        <InkPath d={polyline([[160, 470], [70, 470], [70, 80], [450, 80], [450, 470], [260, 470]], 2)} color={pen} width={5} tool="pen" at={0} dur={3} seed={4} />
        <div style={{ position: "absolute", left: 240, top: 260, width: 46, height: 66, background: brand.rood }} />
        <div style={{ position: "absolute", left: 40, top: 486, fontFamily: fonts.hand, fontSize: 46, color: pen, whiteSpace: "nowrap" }}>One room. One book.</div>
      </Tracing>
      <Ticket x={680} y={200} w={240} h={70} text="1929" color={brand.creme} seed={5} rotate={4} shape="chamfer" tacks /></>) },
  { t: "The facade, 1929", n: "The real building almost full frame, colour print on a dark mauve board. Ransom 1929 over the sky, a red loop round the lit shop on the ground floor, a ticket: '2015: one small room'.", C: () => (
    <><Riso color={brand.mauve800} />
      <Snap src="store/building.jpg" x={100} y={150} w={880} h={1290} seed={1} rotate={-1} pos="50% 40%" />
      <PaperLetters text="1929" seed={73} size={150} swatches={light.swatches} style={{ left: 0, right: 0, top: 210 }} />
      <InkPath d={loopPath(770, 1225, 130, 95, 4)} color={brand.geel} width={12} tool="paint" at={0} dur={4} seed={4} />
      <Ticket x={420} y={1330} w={420} h={96} text="2015: one small room" color={brand.creme} seed={5} rotate={-2} size={36} tacks /></>) },
  { t: "Zoom: map, building, room, book", n: "A chain of real images on cream paper: Ginza on the 1946 map with its sticker, a pen loop out to the building, a loop out to the room, and the single book on its table.", C: () => (
    <><Ground kind="creme" />
      <Snap src="map-ginza-1946.jpg" x={60} y={160} w={520} h={480} zoom={2.4} pos="51.5% 32%" seed={1} rotate={-3} />
      <Sticker x={322} y={398} d={32} />
      <Snap src="store/building.jpg" x={600} y={300} w={410} h={590} seed={2} rotate={3} pos="50% 40%" />
      <Snap src="store/room.jpg" x={90} y={760} w={520} h={680} seed={3} rotate={-2} />
      <InkPath d={`M 350 410 C 480 420, 560 360, 640 380`} color={pen} width={5} tool="pen" at={0} dur={3} seed={4} />
      <InkPath d={loopPath(920, 790, 70, 60, 2)} color={brand.rood} width={7} at={0} dur={3} seed={5} />
      <InkPath d={`M 870 840 C 780 900, 700 900, 600 930`} color={pen} width={5} tool="pen" at={0} dur={3} seed={6} />
      <Cover x={720} y={1080} w={200} h={290} seed={7} rotate={5} />
      <InkPath d={`M 450 1180 C 560 1220, 620 1240, 700 1220`} color={pen} width={5} tool="pen" at={0} dur={3} seed={8} />
      {H("Ginza", 120, 640, 52)}{H("1929", 860, 900, 52)}{H("one room", 120, 1440, 52)}{H("one book", 760, 1380, 52)}</>) },
];

/* 8. The room changes: "Every week, a new book... A cookbook brings ceramics. A photobook brings prints on the walls..." You picked B; now in the Frey style. */
const Bowl: React.FC<{ x: number; y: number; d: number; c: string; seed: number }> = ({ x, y, d, c, seed }) => (
  <PaperPiece color={c} seed={seed} radius="50%" lift={0.5} style={{ left: x - d / 2, top: y - d / 2, width: d, height: d }}>
    <div style={{ position: "absolute", inset: "18%", borderRadius: "50%", boxShadow: "inset 0 4px 8px rgba(0,0,0,.25)", border: `3px solid rgba(255,255,255,.35)` }} />
  </PaperPiece>
);
const CHAIR = "M 10 0 L 26 0 L 26 50 L 88 50 L 88 60 L 82 60 L 82 100 L 74 100 L 74 64 L 20 64 L 20 100 L 10 100 Z";
export const ROOM2: Opt[] = [
  { t: "Your B, as a Frey wall", n: "B in your navy Frey collage: the real room in a gold frame, the visitor in an oval wood frame, the counter in black, the week's blue book leaning in front. Ticket with tacks, typed 'week 12', torn strips, a yellow burst.", C: () => (
    <><Riso color={NAVY} />
      <Strip x={-30} y={1000} w={340} h={46} color={brand.olijf} rotate={9} seed={1} />
      <OrnateFrame x={170} y={300} w={740} h={900} tone="gold" seed={2}><Photo src="store/room.jpg" pos="50% 50%" /></OrnateFrame>
      <OrnateFrame x={40} y={140} w={300} h={390} oval tone="wood" seed={3}><Photo src="store/room-visitor.jpg" pos="30% 50%" /></OrnateFrame>
      <OrnateFrame x={760} y={1060} w={290} h={330} tone="black" seed={4}><Photo src="store/desk.jpg" /></OrnateFrame>
      <Cover x={430} y={1070} w={200} h={290} rotate={-5} color={brand.hemel} seed={5} title="Light, Fifty Prints" ink={INK} />
      <Strip x={560} y={1250} w={420} h={42} color={brand.terracotta} rotate={-11} seed={6} />
      <Ticket x={100} y={1300} w={560} h={110} text="This week: a photo book" color={brand.creme} seed={7} rotate={-2} tacks size={42} />
      <YearTag x={680} y={220} text="week 12" size={40} seed={8} rotate={4} />
      <Starburst x={900} y={430} r={140} text="new every week" size={40} seed={9} /></>) },
  { t: "Four weeks, four frames", n: "The same room four times, each print tinted to its week's book (terracotta cookbook, blue photo book, olive novel, pink poems), in four different frames on a dark green board, tickets underneath.", C: () => {
    const F: [number, number, boolean, "gold" | "black" | "wood" | "silver", string, string][] = [
      [60, 170, false, "gold", brand.terracotta, "Week 1 · cookbook"], [560, 200, true, "black", brand.hemel, "Week 2 · photo book"],
      [60, 800, true, "wood", brand.olijf, "Week 3 · novel"], [560, 830, false, "silver", brand.roze, "Week 4 · poems"],
    ];
    return (
      <><Riso color={brand.bos} />
        {F.map(([x, y, oval, tone, c, l], i) => (
          <React.Fragment key={i}>
            <OrnateFrame x={x} y={y} w={460} h={540} oval={oval} tone={tone} seed={10 + i} rotate={(rand(i) - 0.5) * 3}><Photo src="store/room.jpg" tint={c} pos="50% 55%" /></OrnateFrame>
            <Cover x={x + 300} y={y + 380} w={110} h={160} color={c} seed={20 + i} rotate={(rand(i + 3) - 0.5) * 12} ink={INK} />
            <Ticket x={x + 20} y={y + 500} w={330} h={70} text={l} color={brand.creme} seed={30 + i} rotate={(rand(i + 6) - 0.5) * 5} size={30} tacks />
          </React.Fragment>))}</>);
  } },
  { t: "Cookbook week: ceramics", n: "The counter photo in a big gold oval on dark mauve, cut-paper bowls in sand, cream and dusty pink set out in front, the week's olive cookbook leaning on them. A pink burst: 'ceramics'.", C: () => (
    <><Riso color={brand.mauve800} />
      <OrnateFrame x={140} y={170} w={800} h={900} oval tone="gold" seed={1}><Photo src="store/desk.jpg" pos="50% 55%" /></OrnateFrame>
      {[[200, 1170, 170, brand.zand], [380, 1250, 130, brand.creme], [800, 1180, 190, brand.rozeBruin], [640, 1290, 120, brand.creme], [960, 1290, 110, brand.zand]].map(([x, y, d, c], i) => <Bowl key={i} x={x as number} y={y as number} d={d as number} c={c as string} seed={10 + i} />)}
      <Cover x={460} y={1020} w={230} h={320} rotate={4} color={brand.olijf} seed={2} title="A Year of Bread" />
      <Ticket x={80} y={1340} w={600} h={90} text="A cookbook brings ceramics" color={brand.creme} seed={3} rotate={-2} size={38} shape="chamfer" tacks />
      <Starburst x={900} y={230} r={130} text="ceramics" color={brand.roze} size={38} seed={4} /></>) },
  { t: "Some weeks, the author", n: "The room with a visitor in it, in a big wooden frame on deep red. A sand-coloured paper chair beside the frame, a typed 'Thu, 3 pm' tag, a ticket: 'Sometimes the author is just sitting there.'", C: () => (
    <><Riso color={brand.donkerrood} />
      <Strip x={-20} y={420} w={260} h={40} color={brand.zand} rotate={-8} seed={1} />
      <OrnateFrame x={90} y={160} w={900} h={1000} tone="wood" seed={2}><Photo src="store/room-visitor.jpg" pos="40% 50%" /></OrnateFrame>
      <Shape x={800} y={1010} w={190} h={240} d={CHAIR} color={brand.zand} seed={3} />
      <YearTag x={110} y={1110} text="Thu, 3 pm" size={40} seed={4} rotate={-4} />
      <Ticket x={150} y={1220} w={640} h={180} text="Sometimes the author is just sitting there." color={brand.creme} seed={5} rotate={1.5} size={44} tacks /></>) },
  { t: "The floor plan, framed walls", n: "Closest to your B: the room's plan drawn in cream pen on a dark board, little carved frames hung along its walls with store prints in them, the week's blue book in the middle, tickets for what changed.", C: () => {
    const X = 150, Y = 330, Wd = 780, Ht = 860;
    return (
      <><Riso color={brand.olijf} />
        <PaperPiece color={brand.mauve800} seed={1} lift={0.6} print="normal" style={{ left: 80, top: 200, width: 920, height: 1160 }} />
        <InkPath d={polyline([[X + Wd * 0.38, Y + Ht], [X, Y + Ht], [X, Y], [X + Wd, Y], [X + Wd, Y + Ht], [X + Wd * 0.62, Y + Ht]], 2)} color={brand.creme} width={8} tool="paint" at={0} dur={3} seed={2} />
        {[[X + 70, Y - 70, 150, 170, "store/lamp.jpg", "black"], [X + 320, Y - 80, 150, 170, "store/roundwindow.jpg", "gold"], [X + 570, Y - 70, 150, 170, "store/facade-small.jpg", "black"],
          [X - 75, Y + 260, 150, 180, "store/desk.jpg", "gold"], [X + Wd - 75, Y + 330, 150, 180, "store/door-night.jpg", "wood"]].map(([x, y, w, h, s, t], i) => (
          <OrnateFrame key={i} x={x as number} y={y as number} w={w as number} h={h as number} tone={t as "gold" | "black" | "wood"} seed={10 + i} rotate={(rand(i) - 0.5) * 4}><Photo src={s as string} /></OrnateFrame>))}
        <Cover x={X + Wd / 2 - 75} y={Y + Ht / 2 - 100} w={150} h={210} color={brand.hemel} seed={3} rotate={-3} ink={INK} title="Fifty Prints" />
        <Ticket x={X + 40} y={Y + Ht - 230} w={380} h={80} text="prints on the walls" color={brand.creme} seed={4} rotate={-3} size={32} tacks />
        <YearTag x={X + Wd - 290} y={Y + Ht - 140} text="photo book week" size={30} seed={5} rotate={3} />
        <Starburst x={900} y={1290} r={110} text="new" size={44} seed={6} /></>);
  } },
];

void Print; void Tape; void Shelf;
