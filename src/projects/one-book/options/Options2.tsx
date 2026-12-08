// Round 2 scene options for one-book: frame n of this composition is option n.
// Render all of them in one pass: npx remotion render OneBookOptions2 out/options2 --sequence --image-format=jpeg
import React from "react";
import { AbsoluteFill, Composition, Freeze, useCurrentFrame } from "remotion";
import { FPS, W, H, brand } from "../../../style/theme";
import { PaperDefs, OverheadCamera } from "../../../style/paper";
import { SystemsDefs } from "../../../style/systems";
import { MarksDefs } from "../../../style/marks";
import { Subtitle } from "../../../style/ransom";
import { RGBSplit, Grain } from "../../../style/surface";
import { Opt } from "./beatsA";
import { COLD2, FLEX2, PROBLEM2, USUAL2 } from "./r2a";
import { JAM2, ASTERISK2, MORIOKA2, ROOM2 } from "./r2b";
import { VIRGIL2, POINT2, TURN2, LANDING2 } from "./r2c";

export const OPTION_BEATS2: { id: string; line: string; opts: Opt[] }[] = [
  { id: "cold-open", line: "This bookstore in Tokyo sells exactly one book", opts: COLD2 },
  { id: "flex", line: "on half the design world's Tokyo itinerary", opts: FLEX2 },
  { id: "problem", line: "Today, it's about half that", opts: PROBLEM2 },
  { id: "usual-fix", line: "More titles, more shelves, more stuff at the checkout", opts: USUAL2 },
  { id: "jam", line: "With 6 flavors, 30% did", opts: JAM2 },
  { id: "asterisk", line: "Anyone who has walked out of a bookstore empty-handed", opts: ASTERISK2 },
  { id: "morioka", line: "A single room, a single book", opts: MORIOKA2 },
  { id: "room", line: "Every week, a new book", opts: ROOM2 },
  { id: "virgil", line: "If I put it in a garage, it looks like a piece of trash", opts: VIRGIL2 },
  { id: "point", line: "Morioka designs the room", opts: POINT2 },
  { id: "turn", line: "You can only do it for one", opts: TURN2 },
  { id: "landing", line: "You become one by choosing", opts: LANDING2 },
];
const FLAT = OPTION_BEATS2.flatMap((b) => b.opts.map((o) => ({ ...o, line: b.line })));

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

export const OneBookOptions2Comp: React.FC = () => (
  <Composition id="OneBookOptions2" component={OptionFrame} durationInFrames={FLAT.length} fps={FPS} width={W} height={H} />
);
