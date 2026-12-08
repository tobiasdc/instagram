// Round 4 scene options for one-book. Stills: frame n of OneBookOptions4 is option n (each frozen at its `f`, default 80).
// Clips: OneBookClip4-<k> plays an animated option over its beat's voice-over.
//   npx remotion render OneBookOptions4 out/options4 --sequence --frames=0-20 --image-format=jpeg --scale=0.6667 (frames past the last option are spare, so frozen clips can reach their end)
import React from "react";
import { AbsoluteFill, Audio, Composition, Freeze, staticFile, useCurrentFrame } from "remotion";
import { FPS, W, H, brand } from "../../../style/theme";
import { PaperDefs, OverheadCamera } from "../../../style/paper";
import { SystemsDefs } from "../../../style/systems";
import { MarksDefs } from "../../../style/marks";
import { Subtitle } from "../../../style/ransom";
import { RGBSplit, Grain } from "../../../style/surface";
import { BEATS } from "../timing";
import { Opt3 } from "./r3";
import { FLEX4, ASTERISK4, MORIOKA4, VIRGIL4, POINT4, TURN4, LANDING4 } from "./r4";

/** Locked: cold open B and room C (round 2); problem A, usual fix B, jam B (round 3). Flex B is locked too, shown once more without its heading. */
export const OPTION_BEATS4: { id: string; line: string; opts: Opt3[] }[] = [
  { id: "flex", line: "on half the design world's Tokyo itinerary", opts: FLEX4 },
  { id: "asterisk", line: "Anyone who has walked out of a bookstore empty-handed", opts: ASTERISK4 },
  { id: "morioka", line: "A single room, a single book", opts: MORIOKA4 },
  { id: "virgil", line: "If I put it in a garage, it looks like a piece of trash", opts: VIRGIL4 },
  { id: "point", line: "Morioka designs the room", opts: POINT4 },
  { id: "turn", line: "You can only do it for one", opts: TURN4 },
  { id: "landing", line: "You become one by choosing", opts: LANDING4 },
];
const FLAT = OPTION_BEATS4.flatMap((b) => b.opts.map((o) => ({ ...o, line: b.line, beat: b.id })));
export const CLIPS4 = FLAT.map((o, i) => ({ ...o, i })).filter((o) => o.anim);

const Stage: React.FC<{ o: (typeof FLAT)[number]; still: boolean }> = ({ o, still }) => {
  const C = o.C;
  const inner = <RGBSplit variant="lens" px={1.1}><OverheadCamera><AbsoluteFill><C /></AbsoluteFill></OverheadCamera></RGBSplit>;
  return (
    <AbsoluteFill style={{ background: brand.creme }}>
      <PaperDefs /><SystemsDefs /><MarksDefs />
      {still ? <Freeze frame={o.f ?? 80}>{inner}</Freeze> : inner}
      <Subtitle text={o.line} at={0} top={1500} />
      <Grain opacity={0.045} />
    </AbsoluteFill>
  );
};
const OptionFrame: React.FC = () => {
  const f = useCurrentFrame();
  return <Stage o={FLAT[Math.min(f, FLAT.length - 1)]} still />;
};
const Clip: React.FC<{ i: number }> = ({ i }) => {
  const o = FLAT[i];
  const k = BEATS.findIndex((b) => b.id === o.beat);
  return <><Stage o={o} still={false} /><Audio src={staticFile(`one-book/vo/beat-${String(k).padStart(2, "0")}.wav`)} /></>;
};

export const OneBookOptions4Comp: React.FC = () => (
  <>
    <Composition id="OneBookOptions4" component={OptionFrame} durationInFrames={Math.max(FLAT.length, 200)} fps={FPS} width={W} height={H} />
    {CLIPS4.map((c) => (
      <Composition key={c.i} id={`OneBookClip4-${c.i}`} component={Clip} defaultProps={{ i: c.i }} fps={FPS} width={W} height={H}
        durationInFrames={BEATS.find((b) => b.id === c.beat)!.dur} />))}
  </>
);
