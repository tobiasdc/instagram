import React from "react";
import { AbsoluteFill, Composition, Img, Sequence, staticFile } from "remotion";
import { FPS, W, H, brand, fonts, light } from "./style/theme";
import { PaperDefs, PaperTable, PaperLetters, PrintedPhoto, PaperPiece, PaperStrip, PaperBar, PaperDashes, OverheadCamera, usePlace } from "./style/paper";
import { Subtitle } from "./style/ransom";
import { RGBSplit, Grain } from "./style/surface";
import { MarksDefs, InkPath, loopPath, Tape, Ghost, NEWS } from "./style/marks";

const A = 60, B = 54, C = 66; // scene lengths in frames

const Years: React.FC = () => (
  <AbsoluteFill>
    <PaperTable color={brand.mauve50} folds={false} />
    <Ghost src={NEWS.tammany} x={-160} y={-60} width={1400} rotate={-3} opacity={0.035} />
    <PaperLetters text="1984" at={2} seed={7} size={165} swatches={light.swatches} style={{ top: 200, left: 0, right: 0 }} />
    <PrintedPhoto src={staticFile("assets/test/archive-photo-halftone.png")} width={680} height={950} at={10} seed={3} style={{ left: 200, top: 470 }} />
    <Tape x={235} y={490} rotate={-38} at={16} seed={1} />
    <Tape x={850} y={500} rotate={34} at={18} seed={2} width={150} />
    <PaperLetters text="2005" at={20} seed={12} size={165} swatches={light.swatches} style={{ top: 1500, left: 0, right: 0 }} />
  </AbsoluteFill>
);

const Issues: React.FC = () => (
  <AbsoluteFill>
    <PaperTable color={brand.wit} folds={false} grid="graph" cell={40} />
    <Ghost src={NEWS.glasgow} x={-120} y={180} width={1320} rotate={2} opacity={0.035} />
    <PaperLetters text="69" at={2} seed={21} size={300} swatches={light.swatches} style={{ top: 420, left: 0, right: 0 }} />
    <PaperPiece color={brand.wit} edge="cut" seed={31} rotate={-1.2} lift={0.3} at={12} style={{ left: 250, top: 900, width: 580, height: 170 }}>
      <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 132, lineHeight: "170px", letterSpacing: "-0.03em", textAlign: "center", color: "#1D1B1A" }}>issues.</div>
    </PaperPiece>
    <PaperStrip x={300} y={1062} width={470} height={24} at={18} seed={5} rotate={-2} />
    <PaperPiece color={brand.tintCreme} edge="torn" seed={44} rotate={1.4} lift={0.25} at={24} style={{ left: 150, top: 1150, width: 780, height: 110 }}>
      <div style={{ fontFamily: fonts.sans, fontWeight: 400, fontSize: 56, lineHeight: "110px", textAlign: "center", color: "#1D1B1A" }}>Twenty-one years, one stack.</div>
    </PaperPiece>
  </AbsoluteFill>
);

const Parliament: React.FC<{ at: number }> = ({ at }) => {
  const p = usePlace(at, 77, { y: 120, x: 0, r: 0 });
  if (!p.visible) return null;
  return (
    <Img src={staticFile("assets/test/parliament-halftone.png")} style={{
      position: "absolute", left: -60, top: 1050, width: 1200,
      transform: `translate(${p.x}px, ${p.y}px)`, filter: "drop-shadow(0 0 0.8px rgba(255,255,255,.95)) drop-shadow(0 0 0.6px rgba(255,255,255,.8)) drop-shadow(0 2px 2px rgba(13,12,11,.25))",
    }} />
  );
};

const FourPercent: React.FC = () => {
  // ref 01: eight bars, the building cut-out stands in front of their feet
  const heights = [900, 835, 665, 450, 395, 270, 200, 180];
  const bw = 84, gap = 26, x0 = (W - (heights.length * bw + (heights.length - 1) * gap)) / 2;
  return (
    <AbsoluteFill>
      <PaperTable color={brand.tintMauve} folds />
      <Ghost src={NEWS.glasgow} x={-200} y={-300} width={1500} rotate={-1} opacity={0.03} />
      {heights.map((h, i) => (
        <PaperBar key={i} x={x0 + i * (bw + gap)} bottom={1250} width={bw} height={h} color={brand.oranje} at={4 + i * 2} seed={i + 1} bleed={i < 3 ? 0.3 : 0} />
      ))}
      <PaperDashes x={40} y={700} width={1000} at={20} seed={9} thick={7} />
      <PaperPiece color={brand.zwart} edge="cut" seed={61} rotate={0.8} lift={0.3} at={28} print="normal" from={{ x: 60, y: -30, r: 4 }} style={{ left: 640, top: 400, width: 360, height: 150 }}>
        <div style={{ fontFamily: fonts.sans, fontWeight: 600, fontSize: 132, lineHeight: "150px", textAlign: "center", color: brand.creme }}>4%</div>
      </PaperPiece>
      {/* the hand comes back with a marker and circles the number */}
      <InkPath d={loopPath(820, 475, 240, 125, 4)} color={brand.rood} width={14} at={40} dur={14} seed={2} />
      <Parliament at={12} />
    </AbsoluteFill>
  );
};

const Proof: React.FC = () => (
  <AbsoluteFill style={{ background: brand.mauve50 }}>
    <PaperDefs />
    <MarksDefs />
    <RGBSplit variant="lens" px={1.1} kickAt={[A, A + B]} kickPx={2.5}>
      <OverheadCamera>
        <Sequence durationInFrames={A}><Years /></Sequence>
        <Sequence from={A} durationInFrames={B}><Issues /></Sequence>
        <Sequence from={A + B} durationInFrames={C}><FourPercent /></Sequence>
      </OverheadCamera>
    </RGBSplit>
    {/* burned-in subtitles sit on top of the footage, crisp */}
    <Subtitle text="a graphic design magazine published sixty-nine issues" at={26} until={A} top={1290} />
    <Subtitle text="and every issue was measured by hand" at={A + 26} until={A + B} top={1330} />
    <Subtitle text="only four percent made it past the first year" at={A + B + 30} top={1560} />
    <Grain opacity={0.045} />
  </AbsoluteFill>
);

export const PaperProofComp: React.FC = () => (
  <Composition id="PaperProof" component={Proof} durationInFrames={A + B + C} fps={FPS} width={W} height={H} />
);
