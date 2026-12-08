// Many stills from one bundle (much faster than `remotion still` per frame).
//   node scripts/stills.mjs <composition> <outdir> <scale> frame frame ...
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const [comp, out, scale, ...frames] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const composition = await selectComposition({ serveUrl, id: comp });
for (const f of frames) {
  const n = Number(f);
  await renderStill({ composition, serveUrl, frame: n, scale: Number(scale), imageFormat: "jpeg", jpegQuality: 88, output: path.join(out, `f${String(n).padStart(4, "0")}.jpg`) });
  console.log("frame", n);
}
writeFileSync(path.join(out, "DONE"), "done");
