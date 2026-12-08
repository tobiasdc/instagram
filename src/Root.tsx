import { MyComposition } from "./Composition";
import { StyleProofComp } from "./StyleProof";
import { LightProofComp } from "./LightProof";
import { PaperProofComp } from "./PaperProof";
import { SystemsProofComp } from "./SystemsProof";
import { OneBookComp } from "./projects/one-book/OneBook";
import { OneBookOptionsComp } from "./projects/one-book/options/Options";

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
    </>
  );
};
