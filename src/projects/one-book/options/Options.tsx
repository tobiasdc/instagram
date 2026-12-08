// Scene options for one-book: frame n of this composition is option n (5 per beat, 12 beats).
// Render all of them in one pass: npx remotion render OneBookOptions out/options --sequence --image-format=jpeg
import React from "react";
import { AbsoluteFill, Composition, Freeze, useCurrentFrame } from "remotion";
import { FPS, W, H, brand } from "../../../style/theme";
import { PaperDefs, OverheadCamera } from "../../../style/paper";
import { SystemsDefs } from "../../../style/systems";
import { MarksDefs } from "../../../style/marks";
import { Subtitle } from "../../../style/ransom";
import { RGBSplit, Grain } from "../../../style/surface";
import { COLD, FLEX, PROBLEM, USUAL, Opt } from "./beatsA";
import { JAM, ASTERISK, MORIOKA, ROOM } from "./beatsB";
import { VIRGIL, POINT, TURN, LANDING } from "./beatsC";

export const OPTION_BEATS: { id: string; line: string; opts: Opt[] }[] = [
  { id: "cold-open", line: "This bookstore in Tokyo sells exactly one book", opts: COLD },
  { id: "flex", line: "one book for a whole week", opts: FLEX },
  { id: "problem", line: "Today, it's about half that", opts: PROBLEM },
  { id: "usual-fix", line: "More titles, more shelves, more stuff at the checkout", opts: USUAL },
  { id: "jam", line: "With 6 flavors, 30% did", opts: JAM },
  { id: "asterisk", line: "That study has been hard to replicate", opts: ASTERISK },
  { id: "morioka", line: "A single room, a single book", opts: MORIOKA },
  { id: "room", line: "Every week, a new book", opts: ROOM },
  { id: "virgil", line: "If I put it in a garage, it looks like a piece of trash", opts: VIRGIL },
  { id: "point", line: "Morioka designs the room", opts: POINT },
  { id: "turn", line: "You can only do it for one", opts: TURN },
  { id: "landing", line: "You become one by choosing", opts: LANDING },
];
const FLAT = OPTION_BEATS.flatMap((b) => b.opts.map((o) => ({ ...o, line: b.line })));

const OptionFrame: React.FC = () => {
  const f = useCurrentFrame();
  const o = FLAT[Math.min(f, FLAT.length - 1)];
  const C = o.C;
  return (
    <AbsoluteFill style={{ background: brand.creme }}>
      <PaperDefs /><SystemsDefs /><MarksDefs />
      <Freeze frame={80}>
        <RGBSplit variant="lens" px={1.1}>
          <OverheadCamera><AbsoluteFill><C /></AbsoluteFill></OverheadCamera>
        </RGBSplit>
      </Freeze>
      <Subtitle text={o.line} at={0} top={1500} />
      <Grain opacity={0.045} />
    </AbsoluteFill>
  );
};

export const OneBookOptionsComp: React.FC = () => (
  <Composition id="OneBookOptions" component={OptionFrame} durationInFrames={FLAT.length} fps={FPS} width={W} height={H} />
);
