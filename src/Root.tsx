import { MyComposition } from "./Composition";
import { StyleProofComp } from "./StyleProof";
import { LightProofComp } from "./LightProof";
import { PaperProofComp } from "./PaperProof";
import { SystemsProofComp } from "./SystemsProof";
import { OneBookComp } from "./projects/one-book/OneBook";
import { OneBookOptionsComp } from "./projects/one-book/options/Options";
import { OneBookOptions2Comp } from "./projects/one-book/options/Options2";
import { OneBookOptions3Comp } from "./projects/one-book/options/Options3";
import { OneBookOptions4Comp } from "./projects/one-book/options/Options4";
import { OneBookOptions5Comp } from "./projects/one-book/options/Options5";
import { OneBookStudioComp } from "./projects/one-book/studio/Studio";
import { OneBookCollageComp } from "./projects/one-book/collage/Collage";
import { OneBookQuestionComp } from "./projects/one-book/question/Question";
import { OneBookThirdComp } from "./projects/one-book/third/Third";
import { OneBookPiecesComp } from "./projects/one-book/pieces/Scenes";
import { OneBookExtrasComp } from "./projects/one-book/pieces/Extras";
import { OneBookRedPhotosComp } from "./projects/one-book/pieces/RedPhotos";
import { OneBookCoverRedComp } from "./projects/one-book/pieces/CoverRed";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <StyleProofComp />
      <LightProofComp />
      <PaperProofComp />
      <SystemsProofComp />
      <OneBookComp />
      <OneBookOptionsComp />
      <OneBookOptions2Comp />
      <OneBookOptions3Comp />
      <OneBookOptions4Comp />
      <OneBookOptions5Comp />
      <OneBookStudioComp />
      <OneBookCollageComp />
      <OneBookQuestionComp />
      <OneBookThirdComp />
      <OneBookPiecesComp />
      <OneBookExtrasComp />
      <OneBookRedPhotosComp />
      <OneBookCoverRedComp />
    </>
  );
};
