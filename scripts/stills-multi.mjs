// Many stills of many compositions from one bundle: node scripts/stills-multi.mjs '{"Comp":[frames]}' <outdir> <scale>
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
const [spec, out, scale] = process.argv.slice(2);
const plan = JSON.parse(spec);
mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
for (const [comp, frames] of Object.entries(plan)) {
  const composition = await selectComposition({ serveUrl, id: comp });
  for (const n of frames) {
    await renderStill({ composition, serveUrl, frame: n, scale: Number(scale), imageFormat: "jpeg", jpegQuality: 85, output: path.join(out, `${comp}_${String(n).padStart(4, "0")}.jpg`) });
    console.log(comp, n);
  }
}
writeFileSync(path.join(out, "DONE"), "done");
