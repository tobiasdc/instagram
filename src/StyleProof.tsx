import React from "react";
import { AbsoluteFill, Composition, Img, staticFile } from "remotion";
import { FPS, W, H, dark, fonts, bands } from "./style/theme";
import { Pop, Slam, DrawOn, wobblyRect, Boil, TypeOn } from "./style/motion";
import { Tint, FadeImage, Grain, HalftoneMesh, Grid, Vignette, RGBSplit, Camera, Captions } from "./style/surface";

const CUT = 48;

const SceneA: React.FC = () => (
  <AbsoluteFill style={{ background: dark.ink1 }}>
    <Tint id="tintA" black="#1C1C1C" white={dark.bone} opacity={0.55}>
      <FadeImage src={staticFile("inspiration/05-pasteur-collage.webp")} style={{ width: W * 1.6, left: -W * 0.3, top: 40, height: 900 }} />
    </Tint>
    <Grid />
    <Camera keys={[{ f: 0, scale: 1 }, { f: CUT, scale: 1.08 }]}>
      <div style={{ position: "absolute", top: bands.headerTop * H + 40, left: 0, right: 0, textAlign: "center", color: dark.bone }}>
        <TypeOn chunks={[{ text: "Look ", at: 2 }, { text: "at ", at: 6 }, { text: "this", at: 9 }]}
          style={{ fontFamily: fonts.serif, fontSize: 92 }} />
      </div>
      <Slam at={12} style={{ position: "absolute", left: 140, top: 560, width: 800, transform: "rotate(-4deg)" }}>
        <Img src={staticFile("inspiration/10-capitol-lamp.webp")} style={{ width: 800, boxShadow: "0 30px 60px rgba(0,0,0,.6)" }} />
      </Slam>
      <DrawOn viewBox={`0 0 ${W} ${H}`} d={wobblyRect(120, 540, 840, 840, 3, 8)} at={22} duration={24} color={dark.yellow} width={14} />
    </Camera>
    <Captions chunks={[{ text: "LOOK AT THIS", at: 2 }, { text: "SEE IT?", at: 26 }]} />
  </AbsoluteFill>
);

const SceneB: React.FC = () => (
  <AbsoluteFill style={{ background: dark.ink0 }}>
    <Tint id="tintB" opacity={0.45}>
      <FadeImage src={staticFile("inspiration/01-bars-4pct-parliament.webp")} style={{ width: W * 2, left: -W * 0.5, top: 980, height: 940 }} fade="top" fadeStart={30} fadeEnd={100} />
    </Tint>
    <div style={{ position: "absolute", top: bands.headerTop * H + 30, left: 0, right: 0, display: "flex", justifyContent: "center", color: dark.bone }}>
      <Boil text="THE FOUR PERCENT" style={{ fontFamily: fonts.numeral, fontSize: 70, letterSpacing: "0.08em" }} />
    </div>
    <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center" }}>
      <span style={{ fontFamily: fonts.caption, fontWeight: 600, fontSize: 52, color: dark.cyan, letterSpacing: "0.02em" }}>WHY THIS </span>
      <span style={{ fontFamily: fonts.punch, fontStyle: "italic", fontWeight: 900, fontSize: 170, color: dark.paperWhite }}>works</span>
    </div>
    <Pop at={CUT + 10} style={{ position: "absolute", left: 330, top: 860 }}>
      <div style={{ background: "#111", color: "#fff", fontFamily: fonts.numeral, fontSize: 210, padding: "6px 40px", lineHeight: 1 }}>4%</div>
    </Pop>
    <Captions chunks={[{ text: "AND THERE'S", at: CUT }, { text: "THREE REASONS", at: CUT + 14 }]} />
  </AbsoluteFill>
);

const Proof: React.FC = () => (
  <AbsoluteFill style={{ background: dark.ink0 }}>
    <RGBSplit kickAt={[CUT, 12]}>
      <AbsoluteFill>
        {/* Scene switch is a hard cut */}
        <SceneSwitch />
      </AbsoluteFill>
    </RGBSplit>
    <HalftoneMesh />
    <Grain />
    <Vignette />
  </AbsoluteFill>
);

const SceneSwitch: React.FC = () => {
  return (
    <>
      <SequenceLike from={0} to={CUT}><SceneA /></SequenceLike>
      <SequenceLike from={CUT} to={CUT * 2}><SceneB /></SequenceLike>
    </>
  );
};

import { useCurrentFrame } from "remotion";
const SequenceLike: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  return f >= from && f < to ? <>{children}</> : null;
};

export const StyleProofComp: React.FC = () => (
  <Composition id="StyleProof" component={Proof} durationInFrames={CUT * 2} fps={FPS} width={W} height={H} />
);
