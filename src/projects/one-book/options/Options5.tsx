// Round 5 scene options for one-book. Stills: frame n of OneBookOptions5 is option n (each frozen at its `f`, default 80).
// Clips: OneBookClip5-<k> plays an animated option over its beat's voice-over.
//   npx remotion render OneBookOptions5 out/options5 --sequence --frames=0-7 --image-format=jpeg --scale=0.6667 (frames past the last option are spare, so frozen clips can reach their end)
import React from "react";
import { AbsoluteFill, Audio, Composition, Freeze, staticFile, useCurrentFrame } from "remotion";
import { FPS, W, H, brand } from "../../../style/theme";
import { PaperDefs, OverheadCamera } from "../../../style/paper";
import { SystemsDefs } from "../../../style/systems";
import { MarksDefs } from "../../../style/marks";
import { Subtitle } from "../../../style/ransom";
import { RGBSplit, Grain } from "../../../style/surface";
import { BEATS } from "../timing";
import { Opt5, ASTERISK5, VIRGIL5, POINT5, TURN5 } from "./r5";

/** Locked: cold open B, room C, problem A, usual fix B, jam B, flex A, Morioka A, landing A. */
export const OPTION_BEATS5: { id: string; line: string; opts: Opt5[] }[] = [
  { id: "asterisk", line: "Anyone who has walked out of a bookstore empty-handed", opts: ASTERISK5 },
  { id: "virgil", line: "If I put it in a garage, it looks like a piece of trash", opts: VIRGIL5 },
  { id: "point", line: "Morioka designs the room", opts: POINT5 },
  { id: "turn", line: "You can only do it for one", opts: TURN5 },
];
const FLAT = OPTION_BEATS5.flatMap((b) => b.opts.map((o) => ({ ...o, line: b.line, beat: b.id })));
export const CLIPS5 = FLAT.map((o, i) => ({ ...o, i })).filter((o) => o.anim);

const Stage: React.FC<{ o: (typeof FLAT)[number]; still: boolean }> = ({ o, still }) => {
  const C = o.C;
  const inner = <RGBSplit variant="lens" px={1.1}><OverheadCamera><AbsoluteFill><C /></AbsoluteFill></OverheadCamera></RGBSplit>;
  return (
    <AbsoluteFill style={{ background: brand.creme }}>
      <PaperDefs /><SystemsDefs /><MarksDefs />
      {still ? <Freeze frame={o.f ?? 80}>{inner}</Freeze> : inner}
      {!o.own && <Subtitle text={o.line} at={0} top={1500} />}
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
  return <><Stage o={o} still={false} />{!o.own && <Audio src={staticFile(`one-book/vo/beat-${String(k).padStart(2, "0")}.wav`)} />}</>;
};

export const OneBookOptions5Comp: React.FC = () => (
  <>
    <Composition id="OneBookOptions5" component={OptionFrame} durationInFrames={Math.max(FLAT.length, 200)} fps={FPS} width={W} height={H} />
    {CLIPS5.map((c) => (
      <Composition key={c.i} id={`OneBookClip5-${c.i}`} component={Clip} defaultProps={{ i: c.i }} fps={FPS} width={W} height={H}
        durationInFrames={c.frames ?? BEATS.find((b) => b.id === c.beat)!.dur} />))}
  </>
);
