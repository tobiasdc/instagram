// Round 5 options, from Tobias's round 4 picks and notes (db collection picks4) and his chat note on Virgil.
// Same format as round 4: { t: title, n: note, C: frame }; `f` sets the frame a still is taken at, `anim` marks a clip,
// `own` marks a clip that carries its own sound (the beat's voice-over is left out).
import React from "react";
import { OffthreadVideo, staticFile } from "remotion";
import { brand } from "../../../style/theme";
import { PaperGround } from "../../../style/paper";
import { InkPath, loopPath } from "../../../style/marks";
import { Label } from "../OneBook";
import { Ground } from "./kit";
import { PaperCase, CaseLook } from "./r3";
import { Glyph, Rings, Vignette, lookC, CY } from "./r4";
import { Opt3 } from "./r3";

export type Opt5 = Opt3 & { own?: boolean; frames?: number };

/* ================================================================== */
/* 5. Empty-handed: your F, the slip gone, centred.                    */
/* ================================================================== */
export const ASTERISK5: Opt5[] = [
  { t: "In the bag: [  ], on its own", n: "Your F with the line under it removed: just the black 'in the bag' label over a pair of empty red cut brackets, moved down so the pair sits in the middle of the picture.", C: () => (
    <><Ground kind="mauve" />
      <Label text="in the bag" at={0} seed={12} size={84} style={{ left: 290, top: 390, width: 500, height: 160 }} />
      <Glyph x={150} y={575} size={560}>[</Glyph>
      <Glyph x={700} y={575} size={560}>]</Glyph></>) },
];

/* ================================================================== */
/* 7. Virgil: the clip itself, on white, margins at the sides, rounded. */
/* His line runs from 7.7 s to 16.3 s of the source; the clip starts a  */
/* breath before it.                                                    */
/* ================================================================== */
export const VIRGIL_SRC = "one-book/assets/virgil-clip.mp4";
export const VIRGIL_FROM = 179; // frames at 24 fps = 7.46 s into the source
const OnWhite: React.FC<{ margin: number; radius: number }> = ({ margin, radius }) => {
  const w = 1080 - margin * 2, h = Math.round((w * 9) / 16);
  return (
    <>
      <PaperGround color={brand.wit} kind="card" />
      <div style={{ position: "absolute", left: margin, top: Math.round(750 - h / 2), width: w, height: h, borderRadius: radius, overflow: "hidden", background: "#000" }}>
        <OffthreadVideo src={staticFile(VIRGIL_SRC)} startFrom={VIRGIL_FROM} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </>
  );
};
export const VIRGIL5: Opt5[] = [
  { t: "The clip on white, rounded", n: "Your video of him, 16:9, on plain white with a 70 px margin each side and rounded corners (radius 36). No shadow, nothing else. It plays with his own sound, from just before 'if I put this candle in an all-white gallery space' to 'a piece of trash'.", f: 60, anim: true, own: true, frames: 226, C: () => <OnWhite margin={70} radius={36} /> },
];

/* ================================================================== */
/* 8. The point: a slimmer candle.                                      */
/* ================================================================== */
const RingsBoard: React.FC<{ brown: string; cw: number }> = ({ brown, cw }) => (
  <>
    <PaperGround color={brand.hemel} kind="card" />
    <Rings cx={540} cy={560} hit={0} title="Most stores design the object" c={brown} cw={cw} />
    <Rings cx={540} cy={1180} hit={2} title="Morioka designs the room" c={brand.rood} />
  </>
);
export const POINT5: Opt5[] = [
  { t: "Slimmer candle, chestnut centre", n: "Your note on the candle: it's now 40 px wide instead of 60 (the red book below is still 60), same height, with a smaller flame. Chestnut brown circle.", C: () => <RingsBoard brown="#6B3F1F" cw={40} /> },
  { t: "Slimmer candle, dark wood centre", n: "The same 40 px candle in the darker bos brown, so the top target is quieter.", C: () => <RingsBoard brown={brand.bos} cw={40} /> },
  { t: "Slimmest candle, chestnut centre", n: "A 28 px candle, a taper rather than a pillar. Chestnut brown.", C: () => <RingsBoard brown="#6B3F1F" cw={28} /> },
];

/* ================================================================== */
/* 9. The turn: your C, the ground bordeaux instead of blue.            */
/* The system has no bordeaux (Donkerrood is brown), so two are cut      */
/* from Rood #A41C25 toward wine, and the system's Donkerrood is the     */
/* third.                                                                */
/* ================================================================== */
const Turn: React.FC<{ ground: string; vig: string; a: number; look?: CaseLook }> = ({ ground, vig, a, look = lookC }) => (
  <>
    <PaperGround color={ground} kind="card" />
    <PaperCase x={51} y={CY} cols={3} rows={4} cw={320} ch={290} special={7} seed={9} labels={false} look={look} />
    <Vignette a={a} c={vig} />
  </>
);
export const TURN5: Opt5[] = [
  { t: "Bordeaux ground", n: "Your C with the blue ground swapped for bordeaux (#6E1220), a darker wine vignette at the edges. Case, books and glowing cubby untouched: blues around the yellow book.", C: () => <Turn ground="#6E1220" vig="30,4,10" a={0.6} /> },
  { t: "Deep bordeaux", n: "A darker, drier bordeaux (#4A0C18) with a heavier vignette, so the lit cubby glows hardest.", C: () => <Turn ground="#4A0C18" vig="18,2,6" a={0.7} /> },
  { t: "System Donkerrood", n: "The nearest red in your colour system, Donkerrood (#641602). Browner and warmer than bordeaux, but straight from your swatches.", C: () => <Turn ground={brand.donkerrood} vig="28,6,2" a={0.6} /> },
];

void InkPath; void loopPath;
