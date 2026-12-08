// Round 4 options, from Tobias's round 3 notes (db collection picks3) and his chat notes on 1, 5, 6 and 9.
// Same format as round 3: { t: title, n: note, C: frame }.
import React from "react";
import { AbsoluteFill } from "remotion";
import { brand, fonts } from "../../../style/theme";
import { PaperPiece, PaperGround } from "../../../style/paper";
import { InkPath, loopPath } from "../../../style/marks";
import { rand } from "../../../style/time";
import { Label } from "../OneBook";
import { Ground, Slip, INK } from "./kit";
import { Photo, Shape, Cover, lum } from "./kit2";
import { Opt3, DesktopWeek, MoriokaChain, PaperCase, CaseLook, Txt } from "./r3";

/* ================================================================== */
/* 1. Flex: your B, without 'This week'.                                */
/* ================================================================== */
export const FLEX4: Opt3[] = [
  { t: "Your B, heading gone", n: "Locked pick, one change: the 'This week' heading is gone and the calendar sits a little higher, so the orange bar being dragged in is the only thing that talks.", C: () => <DesktopWeek /> },
];

/* ================================================================== */
/* 5. Empty-handed, in the round 1 style: black label, a big red cut    */
/* glyph, a newsprint slip, on the mauve newsprint ground.              */
/* ================================================================== */
export const Glyph: React.FC<{ x: number; y: number; size: number; children: React.ReactNode; color?: string; rotate?: number }> = ({ x, y, size, children, color = brand.rood, rotate = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, fontFamily: fonts.sans, fontWeight: 600, fontSize: size, lineHeight: 1, letterSpacing: "-0.04em", whiteSpace: "nowrap", color, transform: `rotate(${rotate}deg)`,
    filter: "url(#cut-3) drop-shadow(0 3px 3px rgba(13,12,11,.3)) drop-shadow(0 12px 16px rgba(13,12,11,.15))" }}>{children}</div>
);
const LINE = "Anyone who has walked out of a bookstore empty-handed knows the feeling.";
export const ASTERISK4: Opt3[] = [
  { t: "A big red zero, nothing else", n: "The barest one: a huge red cut 0 in the middle, the black 'books bought' label laid across its foot. No slip, the voice-over carries the line.", C: () => (
    <><Ground kind="mauve" />
      <Glyph x={250} y={260} size={820}>0</Glyph>
      <Label text="books bought" at={0} seed={1} size={78} rotate={-2} style={{ left: 200, top: 1020, width: 680, height: 160 }} /></>) },
  { t: "Spent: ¥0", n: "Black 'spent' label, a red cut ¥0 beside it, and the line on a newsprint slip below. Money instead of books, same shrug.", C: () => (
    <><Ground kind="mauve" />
      <Label text="spent" at={0} seed={2} size={90} style={{ left: 70, top: 520, width: 340, height: 170 }} />
      <Glyph x={430} y={330} size={480}>¥0</Glyph>
      <Slip x={110} y={1000} w={860} h={230} text={LINE} size={50} weight={500} seed={3} /></>) },
  { t: "The receipt, in labels", n: "Three black labels stacked like a till slip: 'browsed 47 min', 'books touched 12', 'books bought', and a red cut 0 closing the last line. Reads top to bottom like a punchline.", C: () => (
    <><Ground kind="mauve" />
      <Label text="browsed 47 min" at={0} seed={4} size={64} rotate={-1.5} style={{ left: 80, top: 330, width: 620, height: 130 }} />
      <Label text="books touched 12" at={0} seed={5} size={64} rotate={1} style={{ left: 110, top: 510, width: 680, height: 130 }} />
      <Label text="books bought" at={0} seed={6} size={64} rotate={-1} style={{ left: 80, top: 690, width: 540, height: 130 }} />
      <Glyph x={660} y={620} size={420}>0</Glyph>
      <Slip x={150} y={1100} w={780} h={110} text="You know the feeling." size={58} weight={500} seed={7} /></>) },
  { t: "Empty, cut big", n: "The word does the work: 'empty' in huge red cut letters, '-handed' on a black label tucked under it, the line on a slip. Pure type, round 1 materials.", C: () => (
    <><Ground kind="mauve" />
      <Glyph x={60} y={300} size={330} rotate={-2}>empty</Glyph>
      <Label text="-handed" at={0} seed={8} size={110} rotate={1.5} style={{ left: 420, top: 660, width: 560, height: 190 }} />
      <Slip x={110} y={1020} w={860} h={230} text={LINE} size={50} weight={500} seed={9} /></>) },
  { t: "Out the door", n: "A big red cut arrow pointing out of the frame, a black 'walked out' label riding on it, and the slip: 'with nothing'. Movement without drawing a person.", C: () => (
    <><Ground kind="mauve" />
      <Shape x={140} y={420} w={900} h={460} color={brand.rood} seed={3} lift={0.6} d="M 0 36 L 62 36 L 62 0 L 100 50 L 62 100 L 62 64 L 0 64 Z" />
      <Label text="walked out" at={0} seed={10} size={80} rotate={-2} style={{ left: 90, top: 560, width: 520, height: 160 }} />
      <Slip x={320} y={1010} w={560} h={130} text="with nothing." size={70} weight={600} seed={11} rotate={1.5} /></>) },
  { t: "In the bag: [  ]", n: "Black 'in the bag' label, then a pair of red cut brackets with nothing between them. The emptiest picture of a full shop trip.", C: () => (
    <><Ground kind="mauve" />
      <Label text="in the bag" at={0} seed={12} size={84} style={{ left: 290, top: 300, width: 500, height: 160 }} />
      <Glyph x={150} y={480} size={560}>[</Glyph>
      <Glyph x={700} y={480} size={560}>]</Glyph>
      <Slip x={110} y={1110} w={860} h={230} text={LINE} size={50} weight={500} seed={13} /></>) },
];

/* ================================================================== */
/* 6. Morioka: the chain on one plain sheet, one faint grid.            */
/* ================================================================== */
const Faint: React.FC<{ color: string; line: string; cell?: number }> = ({ color, line, cell = 44 }) => (
  <>
    <PaperGround color={color} kind="card" />
    <AbsoluteFill style={{ mixBlendMode: "multiply", backgroundImage: `linear-gradient(${line} 1.5px, transparent 1.5px), linear-gradient(90deg, ${line} 1.5px, transparent 1.5px)`, backgroundSize: `${cell}px ${cell}px`, backgroundPosition: "18px 26px" }} />
  </>
);
export const MORIOKA4: Opt3[] = [
  { t: "One grid, barely there", n: "Everything under the chain is gone except one white sheet with a blue block grid at about 5% strength: you feel the squares more than see them. The chain itself unchanged.", C: () => (
    <><Faint color={brand.wit} line="rgba(70,127,178,.08)" /><MoriokaChain /></>) },
  { t: "Cream, a ghost of a grid", n: "The same, on cream, with a warm grey grid at about 5%. Softer and a touch warmer than the white one.", C: () => (
    <><Faint color={brand.creme} line="rgba(90,80,70,.07)" cell={48} /><MoriokaChain /></>) },
  { t: "Pale grey, black marker", n: "Light grey sheet, faint grid, and the marker in black instead of blue, so the red loop is the only colour in the drawing.", C: () => (
    <><Faint color={brand.mauve50} line="rgba(40,40,40,.06)" /><MoriokaChain mk={brand.zwart} /></>) },
];

/* ================================================================== */
/* 7. Virgil: the clip itself, on dark. No clip yet: a placeholder.     */
/* ================================================================== */
const Slot: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", background: "#111", boxShadow: "0 10px 40px rgba(0,0,0,.5)" }}>
    <div style={{ position: "absolute", inset: 0, opacity: 0.45, filter: "blur(2px)" }}><Photo src="abloh-source.jpg" pos="50% 25%" mono /></div>
    <div style={{ position: "absolute", left: w / 2 - 60, top: h / 2 - 60, width: 120, height: 120, borderRadius: 60, border: `4px solid ${brand.creme}`, opacity: 0.9 }} />
    <div style={{ position: "absolute", left: w / 2 - 16, top: h / 2 - 30, width: 0, height: 0, borderTop: "30px solid transparent", borderBottom: "30px solid transparent", borderLeft: `50px solid ${brand.creme}`, opacity: 0.9 }} />
    <Txt x={0} y={h - 70} w={w} size={28} weight={500} align="center" color={brand.creme} style={{ opacity: 0.75, letterSpacing: "0.08em", textTransform: "uppercase" }}>Placeholder · Abloh clip to come</Txt>
  </div>
);
export const VIRGIL4: Opt3[] = [
  { t: "16:9, centred on antraciet", n: "Just the video of him talking, landscape, edge to edge across the width on antraciet, nothing else on the board. Placeholder still until we have the clip.", C: () => (
    <><PaperGround color={brand.antraciet} kind="card" /><Slot x={0} y={446} w={1080} h={608} /></>) },
  { t: "16:9 with a margin, on black", n: "The same clip with a margin all round on near-black, so it reads as a screen laid on the table.", C: () => (
    <><PaperGround color={brand.zwart} kind="card" /><Slot x={60} y={480} w={960} h={540} /></>) },
  { t: "4:5 crop, tighter on him", n: "Cropped tall around him, so he fills the phone; works if the source is framed close. On antraciet.", C: () => (
    <><PaperGround color={brand.antraciet} kind="card" /><Slot x={90} y={180} w={900} h={1125} /></>) },
];

/* ================================================================== */
/* 10. The point: rings, labels gone, a plain white candle.             */
/* ================================================================== */
export const Candle: React.FC<{ cx: number; cy: number; w?: number }> = ({ cx, cy, w = 60 }) => (
  <>
    <PaperPiece color={brand.wit} seed={cx + 9} lift={0.5} print="normal" style={{ left: cx - w / 2, top: cy - 44, width: w, height: 88 }} />
    <div style={{ position: "absolute", left: cx - 1.5, top: cy - 56, width: 3, height: 13, background: INK, borderRadius: 2 }} />
    <Shape x={cx - w * 0.22} y={cy - 92} w={w * 0.43} h={40} color={brand.geel} seed={4} lift={0.3} d="M 50 0 C 66 30, 100 52, 100 74 C 100 90, 78 100, 50 100 C 22 100, 0 90, 0 74 C 0 52, 34 30, 50 0 Z" />
  </>
);
export const Rings: React.FC<{ cx: number; cy: number; hit: 0 | 2; title: string; c: string; cw?: number }> = ({ cx, cy, hit, title, c, cw }) => (
  <>
    {[230, 150, 72].map((r, i) => (
      <PaperPiece key={r} color={(2 - i) === hit ? c : i === 2 ? brand.wit : brand.creme} seed={cx + i} radius="50%" lift={0.4} print="normal" style={{ left: cx - r, top: cy - r, width: r * 2, height: r * 2 }} />))}
    {hit === 0 ? <Candle cx={cx} cy={cy + 10} w={cw} /> : <Cover x={cx - 30} y={cy - 44} w={60} h={88} seed={cx} />}
    <Txt x={cx - 400} y={cy - 310} w={800} size={46} weight={600} align="center" color={INK}>{title}</Txt>
  </>
);
const RingsBoard: React.FC<{ brown: string }> = ({ brown }) => (
  <>{/* sky ground as in round 3 */}
    <PaperGround color={brand.hemel} kind="card" />
    <Rings cx={540} cy={560} hit={0} title="Most stores design the object" c={brown} />
    <Rings cx={540} cy={1180} hit={2} title="Morioka designs the room" c={brand.rood} />
  </>
);
export const POINT4: Opt3[] = [
  { t: "Rings, chestnut centre", n: "Your B with the 'shelf' and 'room' labels gone. The candle is now a plain white bar with a small yellow flame, the same size and place as the red book below, sitting in a chestnut brown centre.", C: () => <RingsBoard brown="#6B3F1F" /> },
  { t: "Rings, dark wood centre", n: "The same, the candle's circle in the darker bos brown, so the top target is quieter and the red one below wins harder.", C: () => <RingsBoard brown={brand.bos} /> },
];

/* ================================================================== */
/* 11. The turn: the 3×4 paper case, centred, no 'this one', in blues.  */
/* Palette from Tobias's reference: the product (the one book) yellow,  */
/* everything else in shades of Hemel, with a soft dark teal vignette.  */
/* ================================================================== */
const BLUES = ["#24343A", "#304851", "#3C5C68", "#487180", "#538597", "#5F99AE", "#6BADC5", "#76C1DD", "#82D5F4", "#9BDDF6", "#B4E6F8", "#CDEEFB", "#E6F7FD"];
/** Each paper spine keeps its lightness but turns blue: dark books land on deep teal, light books on pale sky. */
const toBlue = (bias = 0) => (c: string, k: number) => {
  const i = Math.round(lum(c) * (BLUES.length - 1) + (rand(k * 3 + 1) - 0.5) * 3 + bias);
  return BLUES[Math.max(0, Math.min(BLUES.length - 1, i))];
};
export const Vignette: React.FC<{ a?: number; c?: string }> = ({ a = 0.55, c = "36,52,58" }) => (
  <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "multiply", background: `radial-gradient(ellipse 78% 58% at 50% 44%, rgba(${c},0) 45%, rgba(${c},${a * 0.6}) 80%, rgba(${c},${a}) 100%)` }} />
);
const TEAL_SHADE = "inset 0 10px 16px rgba(20,40,48,.5), inset 6px 0 10px rgba(20,40,48,.25)";
const lookA: CaseLook = { back: "#24343A", frame: "#5F99AE", pal: toBlue(), shade: TEAL_SHADE,
  lit: { glow: ["#F3FBFE", "#CDEEFB", "#82D5F4"], stand: "#3C5C68", book: brand.geel, shade: "#E6F7FD" } };
export const lookB: CaseLook = { back: "#304851", frame: "#CDEEFB", pal: toBlue(1), shade: TEAL_SHADE,
  lit: { glow: ["#FFFFFF", "#DAF2FC", "#9BDDF6"], stand: "#487180", book: brand.geel, shade: "#F3FBFE" } };
export const lookC: CaseLook = { back: "#24343A", frame: "#304851", pal: toBlue(2), shade: TEAL_SHADE,
  lit: { glow: ["#E6F7FD", "#9BDDF6", "#538597"], stand: "#24343A", book: brand.geel, shade: "#CDEEFB" } };
export const CY = 160; // case top: centred in the 0 to 1500 band above the subtitle (case is 1178 tall)
export const TURN4: Opt3[] = [
  { t: "Blues, pale aqua ground", n: "Your B, 'this one' gone, the case centred. Every spine re-cut in a shade of Hemel blue (dark books deep teal, light ones pale sky), a mid-blue frame on a deep teal back, pale aqua ground with a soft dark teal vignette. The one book is the only yellow. Red loop kept.", C: () => (
    <><PaperGround color="#B4E6F8" kind="card" />
      <PaperCase x={51} y={CY} cols={3} rows={4} cw={320} ch={290} special={7} seed={9} labels={false} look={lookA} />
      <InkPath d={loopPath(540, 894, 190, 170, 4)} color={brand.rood} width={13} at={0} dur={4} seed={4} />
      <Vignette /></>) },
  { t: "Blues, pale frame, no loop", n: "The same case with a pale sky frame on deep teal ground, closer to your reference's tissue-and-teal. No red loop: the yellow book is already the only warm thing on screen.", C: () => (
    <><PaperGround color="#5F99AE" kind="card" />
      <PaperCase x={51} y={CY} cols={3} rows={4} cw={320} ch={290} special={7} seed={9} labels={false} look={lookB} />
      <Vignette a={0.6} /></>) },
  { t: "Deep blues, glowing cubby", n: "Darker all round: navy-teal frame, spines mostly mid to deep blue, the lit cubby a pale blue glow with the yellow book. Mid-aqua ground, stronger vignette. Moodiest of the three.", C: () => (
    <><PaperGround color="#9BDDF6" kind="card" />
      <PaperCase x={51} y={CY} cols={3} rows={4} cw={320} ch={290} special={7} seed={9} labels={false} look={lookC} />
      <Vignette a={0.7} /></>) },
];

/* ================================================================== */
/* 12. Landing: the photo through the open door, nothing else.          */
/* ================================================================== */
const Bare: React.FC<{ w: number; shadow?: boolean }> = ({ w, shadow }) => {
  const h = Math.round((w * 808) / 1004);
  return (
    <div style={{ position: "absolute", left: (1080 - w) / 2, top: Math.round(750 - h / 2), width: w, height: h, overflow: "hidden", boxShadow: shadow ? "0 6px 24px rgba(13,12,11,.18)" : undefined }}>
      <Photo src="store/storefront.jpg" ht={0} />
    </div>
  );
};
export const LANDING4: Opt3[] = [
  { t: "Just the photo", n: "Through the open door, the photo alone, centred on plain cream. No border, no paper under it, no shadow.", C: () => (<><PaperGround color={brand.creme} kind="cotton" /><Bare w={820} /></>) },
  { t: "Just the photo, full width", n: "The same photo, edge to edge across the width, cream above and below.", C: () => (<><PaperGround color={brand.creme} kind="cotton" /><Bare w={1080} /></>) },
  { t: "Just the photo, a breath of shadow", n: "820 wide on cream with the faintest shadow, so it sits on the ground instead of being printed into it.", C: () => (<><PaperGround color={brand.creme} kind="cotton" /><Bare w={820} shadow /></>) },
];
