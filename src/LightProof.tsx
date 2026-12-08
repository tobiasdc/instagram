import React from "react";
import { AbsoluteFill, Composition, Sequence, staticFile } from "remotion";
import { FPS, W, H, brand, fonts, light } from "./style/theme";
import { RansomText, LightStudio, ArchivalPhoto, Subtitle } from "./style/ransom";
import { Slam, DrawOn } from "./style/motion";
import { RGBSplit, Grain, HalftoneMesh } from "./style/surface";

const CUT = 60;

const Years: React.FC = () => (
  <AbsoluteFill>
    <LightStudio />
    <RansomText text="1984" at={2} seed={7} size={170} style={{ position: "absolute", top: 190, left: 0, right: 0 }} />
    <Slam at={10} style={{ position: "absolute", top: 470, left: (W - 680) / 2 }}>
      <ArchivalPhoto src={staticFile("assets/test/archive-photo.jpg")} width={680} height={950} />
    </Slam>
    <RansomText text="2005" at={20} seed={12} size={170} style={{ position: "absolute", top: 1500, left: 0, right: 0 }} />
    <Subtitle text="a graphic design magazine published sixty-nine issues" at={26} top={1290} />
  </AbsoluteFill>
);

const Issues: React.FC = () => (
  <AbsoluteFill>
    <LightStudio warm />
    <RansomText text="69" at={4} seed={21} size={300} style={{ position: "absolute", top: 440, left: 0, right: 0 }} />
    <div style={{ position: "absolute", top: 900, left: 80, right: 80, textAlign: "center" }}>
      <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 132, lineHeight: 0.95, letterSpacing: "-0.03em", color: brand.zwart }}>
        issues.
      </div>
      <div style={{ fontFamily: fonts.sans, fontWeight: 400, fontSize: 60, marginTop: 24, color: light.inkSoft }}>
        Twenty-one years, one stack.
      </div>
    </div>
    <DrawOn viewBox={`0 0 ${W} ${H}`} d="M 330 1040 C 450 1030, 620 1052, 760 1036" at={14} duration={14} color={brand.geel} width={16} />
    <Subtitle text="and every issue measured by hand" at={16} top={1290} />
  </AbsoluteFill>
);

const Proof: React.FC = () => (
  <AbsoluteFill style={{ background: light.centre }}>
    <RGBSplit variant="blueLift" px={2.5} kickAt={[CUT, 10]} kickPx={5}>
      <AbsoluteFill>
        <Sequence durationInFrames={CUT}><Years /></Sequence>
        <Sequence from={CUT} durationInFrames={48}><Issues /></Sequence>
      </AbsoluteFill>
    </RGBSplit>
    <HalftoneMesh light opacity={0.035} />
    <Grain opacity={0.05} />
  </AbsoluteFill>
);

export const LightProofComp: React.FC = () => (
  <Composition id="LightProof" component={Proof} durationInFrames={CUT + 48} fps={FPS} width={W} height={H} />
);
