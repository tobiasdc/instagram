import { MyComposition } from "./Composition";
import { StyleProofComp } from "./StyleProof";
import { LightProofComp } from "./LightProof";
import { PaperProofComp } from "./PaperProof";
import { SystemsProofComp } from "./SystemsProof";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <StyleProofComp />
      <LightProofComp />
      <PaperProofComp />
      <SystemsProofComp />
    </>
  );
};
