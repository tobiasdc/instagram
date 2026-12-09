// Reel cover options for "One Book" (D-266). Ten 1080x1920 covers in the language of Tobias's own feed
// (Figma board "Frame 39687": word-by-word label blocks, thin crosshair lines, Aesop palette).
// Usage: node scripts/covers/build.mjs <outdir> [only-id]
// Needs: public/fonts/soehne/Soehne-Kraftig.otf (licensed, never committed), public/one-book/covers/*.png (his cut-outs),
//        public/one-book/assets/store/*.jpg (shop photos).
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require("/opt/node-tools/node_modules/playwright")); }

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const PUB = path.join(ROOT, "public");
const out = path.resolve(process.argv[2] || "out/covers");
const only = process.argv[3];
fs.mkdirSync(out, { recursive: true });
const U = (p) => "file://" + path.join(PUB, p);
const T = JSON.parse(fs.readFileSync(path.join(PUB, "one-book/covers/tobias.json"), "utf8"));

const C = {
  olive: "#435926", oliveDeep: "#33441C", terra: "#A94E2A", rust: "#7F3C21", mustard: "#D4A24C",
  blue: "#A9BCBF", cream: "#F6ECDB", rose: "#C9A693", lilac: "#9C93B0", ink: "#181816", paper: "#F8F5F0",
};

// ---- building blocks -------------------------------------------------------------------------
// One word block: cream with an ink outline, or solid ink. First block of a text gets a rounded
// top-left corner, the last one a rounded bottom-right corner (as in the feed tiles).
const blk = (t, { k = "cream", tl, br } = {}) =>
  `<span class="b ${k}${tl ? " tl" : ""}${br ? " br" : ""}">${t}</span>`;

// rows: [[ ["word","kind"], ... ], ...]; F = font size in px; align = center | flex-start | flex-end
function words(rows, { F = 100, align = "center", x = 0, y = 0, w = 1080, gap = 0.11 } = {}) {
  const last = rows.length - 1;
  const html = rows
    .map((r, i) => {
      const cells = r
        .map((c, j) => {
          const [t, k] = Array.isArray(c) ? c : [c, "cream"];
          return blk(t, { k, tl: i === 0 && j === 0, br: i === last && j === r.length - 1 });
        })
        .join("");
      return `<div class="row">${cells}</div>`;
    })
    .join("");
  return `<div class="words" style="--F:${F}px;left:${x}px;top:${y}px;width:${w}px;align-items:${align};gap:calc(var(--F)*${gap})">${html}</div>`;
}

const vline = (x, c = C.ink, y0 = 0, y1 = 1920, wd = 3) => `<i class="ln" style="left:${x}px;top:${y0}px;width:${wd}px;height:${y1 - y0}px;background:${c}"></i>`;
const hline = (y, c = C.ink, x0 = 0, x1 = 1080, ht = 3) => `<i class="ln" style="top:${y}px;left:${x0}px;height:${ht}px;width:${x1 - x0}px;background:${c}"></i>`;

// his cut-out: place the hair top at hairY, the head centre at cx, scaled by s
function person(v, { s = 1.5, cx = 540, hairY = 1000, rim = true, filter = "", clipBottom, z = 5, flip = false } = {}) {
  const m = T[v];
  const left = cx - m.headCx * s;
  const top = hairY - m.hairTop * s;
  const clip = clipBottom != null ? `clip-path:inset(0 0 ${Math.max(0, top + m.h * s - clipBottom)}px 0);` : "";
  return `<img class="ps" src="${U(`one-book/covers/tobias-${v}-${rim ? "rim" : "plain"}.png`)}" style="left:${left}px;top:${top}px;width:${m.w * s}px;z-index:${z};${clip}${filter ? `filter:${filter};` : ""}">`;
}

// a round avatar with his face
function avatar(v, { d = 240, x, y, bg = C.mustard, rot = 0, bw = 12, z = 6 } = {}) {
  const m = T[v];
  const s = (d * 0.9) / (m.headW * 1.5);
  const img = `<img src="${U(`one-book/covers/tobias-${v}-plain.png`)}" style="position:absolute;width:${m.w * s}px;left:${d / 2 - m.headCx * s - bw}px;top:${d * 0.1 - m.hairTop * s - bw}px">`;
  return `<div class="av" style="left:${x}px;top:${y}px;width:${d}px;height:${d}px;background:${bg};border:${bw}px solid ${C.ink};transform:rotate(${rot}deg);z-index:${z}">${img}</div>`;
}

const photo = (file, { x, y, w, h, rot = 0, pos = "50% 50%", bw = 12, filter = "", z = 3 }) =>
  `<div class="ph" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border:${bw}px solid ${C.ink};transform:rotate(${rot}deg);z-index:${z};background:url('${U(file)}') ${pos}/cover;${filter ? `filter:${filter};` : ""}"></div>`;

// ---- the ten covers -----------------------------------------------------------------------------
const covers = [];
const add = (id, name, bg, body) => covers.push({ id, name, bg, body });

// 01  The feed tile, almost 1:1: olive, label blocks, crosshair lines, he looks up out of the bottom
add("01-scorebord", "Feed tile, olive", C.olive, `
  ${vline(262)}${hline(1604)}${hline(640)}
  ${words([[["why"], ["does", "ink"], ["this"]], [["bookstore", "ink"], ["only"]], [["sell"], ["one", "mustard"], ["book?", "ink"]]], { F: 110, y: 290 })}
  ${person("open", { s: 1.5, cx: 556, hairY: 1000 })}
`);

// 02  Giant "one book?": he peeks over the blocks
add("02-giant-one-book", "Giant words, mustard", C.mustard, `
  ${vline(150)}${vline(930)}${hline(1560)}
  ${words([[["why does", "ink"]], [["this bookstore"]], [["only sell", "ink"]]], { F: 86, y: 282 })}
  ${person("pose", { s: 1.18, cx: 548, hairY: 700, clipBottom: 1330, z: 2 })}
  ${words([[["one", "paper"], ["book?", "ink"]]], { F: 152, y: 1190, align: "center" })}
`);

// 03  The shop on the wall: photo in a frame, his face as a sticker on its corner
add("03-shop-terracotta", "Shop photo, terracotta", C.terra, `
  ${vline(206)}${vline(902)}${hline(1500)}
  ${photo("one-book/assets/store/building.jpg", { x: 78, y: 330, w: 660, h: 960, rot: -2.5, pos: "50% 30%" })}
  ${avatar("open", { d: 290, x: 640, y: 262, rot: 5, bg: C.mustard })}
  ${words([[["why"], ["does", "ink"], ["this"]], [["bookstore", "ink"], ["only"]], [["sell"], ["one", "mustard"], ["book?", "ink"]]], { F: 104, y: 1040, align: "flex-end", x: 0, w: 1010 })}
`);

// 04  The crossword: the hook is the puzzle
{
  const rows = [
    ["why", 0], ["does", 3], ["this", 0], ["bookstore", 0], ["only", 3], ["sell", 0], ["one", 5], ["book?", 4],
  ];
  const N = 9, S = 106, G = 6, X0 = (1080 - (N * S + (N - 1) * G)) / 2, Y0 = 400;
  let cells = "";
  rows.forEach(([w, off], r) => {
    for (let c = 0; c < N; c++) {
      const i = c - off;
      const ch = i >= 0 && i < w.length ? w[i] : null;
      const accent = ch ? (w === "one" ? "mustard" : ch === "?" ? "terra" : "ink") : "";
      cells += `<span class="sq ${accent}" style="left:${X0 + c * (S + G)}px;top:${Y0 + r * (S + G)}px;width:${S}px;height:${S}px">${ch || ""}</span>`;
    }
  });
  add("04-crossword", "Crossword, cream", C.cream, `${vline(120, C.ink)}${hline(1604)}${cells}
    ${avatar("open", { d: 300, x: 120, y: 1290, rot: -5, bg: C.terra })}
    ${words([[["Morioka Shoten", "ink"]]], { F: 62, y: 1410, align: "flex-start", x: 470, w: 560 })}`);
}

// 05  Two worlds: he above, the shop below, the question across the seam
add("05-split", "Split, blue-grey / terracotta", C.blue, `
  <div style="position:absolute;left:0;right:0;top:1190px;bottom:0;background:${C.terra}"></div>
  ${vline(262)}${hline(1190)}
  ${person("calm", { s: 1.46, cx: 560, hairY: 258, clipBottom: 1190, z: 2 })}
  ${photo("one-book/assets/store/room.jpg", { x: -12, y: 1470, w: 1104, h: 560, rot: 0, pos: "50% 62%", z: 3, bw: 14 })}
  ${words([[["why does"], ["this", "ink"]], [["bookstore", "ink"], ["only"]], [["sell one", "ink"], ["book?"]]], { F: 104, y: 876 })}
`);

// 06  The shop from shapes, like the feed's diagram tiles
add("06-shapes-lilac", "Shapes, lilac", C.lilac, `
  ${vline(168)}${vline(912)}${hline(1604)}
  ${words([[["why"], ["does", "ink"], ["this"]], [["bookstore", "ink"], ["only"]], [["sell one book?", "ink"]]], { F: 104, y: 262 })}
  <svg class="sv" viewBox="0 0 1080 1920">
    <g stroke="${C.ink}" stroke-width="12" stroke-linejoin="round">
      <rect x="190" y="1060" width="700" height="544" fill="${C.cream}"/>
      <path d="M150 1060 L540 800 L930 1060 Z" fill="${C.ink}"/>
      <path d="M398 1604 V1396 a142 142 0 0 1 284 0 V1604 Z" fill="${C.ink}"/>
      <rect x="236" y="1130" width="130" height="270" fill="${C.paper}"/>
      <rect x="714" y="1130" width="130" height="270" fill="${C.paper}"/>
      <rect x="236" y="1430" width="130" height="130" fill="${C.paper}"/>
      <rect x="714" y="1430" width="130" height="130" fill="${C.paper}"/>
    </g>
    <rect x="752" y="1240" width="54" height="160" fill="${C.mustard}" stroke="${C.ink}" stroke-width="8"/>
    <circle cx="540" cy="1000" r="74" fill="${C.mustard}" stroke="${C.ink}" stroke-width="12"/>
  </svg>
  <div class="num" style="left:498px;top:934px;width:84px;height:132px;font-size:110px;padding-bottom:10px">1</div>
  ${avatar("hand", { d: 250, x: 40, y: 1400, rot: -7, bg: C.mustard, z: 6 })}
`);

// 07  The giant 1 rising behind him
add("07-giant-1", "Giant 1, blue-grey", C.blue, `
  ${vline(150)}${hline(1604)}
  ${words([[["why does", "ink"], ["this"]], [["bookstore"], ["only", "ink"]], [["sell"], ["one", "mustard"], ["book?", "ink"]]], { F: 108, y: 286 })}
  <div class="giant" style="left:20px;top:560px;font-size:1900px;color:${C.terra}">1</div>
  ${person("hand", { s: 1.3, cx: 790, hairY: 980 })}
`);

// 08  One book on an empty shelf
{
  const COLS = 3, ROWS = 3, S = 262, G = 12, X0 = (1080 - (COLS * S + (COLS - 1) * G)) / 2, Y0 = 826;
  let sh = "";
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const book = r === 1 && c === 1;
      sh += `<span class="cub${book ? " lit" : ""}" style="left:${X0 + c * (S + G)}px;top:${Y0 + r * (S + G)}px;width:${S}px;height:${S}px">${
        book ? `<b class="bk"></b>` : ""
      }</span>`;
    }
  add("08-shelf", "One book on a shelf, olive", C.olive, `
    ${vline(60)}${vline(1020)}${hline(1736)}
    ${words([[["why does", "ink"], ["this"]], [["bookstore"], ["only", "ink"]], [["sell one"], ["book?", "ink"]]], { F: 100, y: 276 })}
    ${sh}
    ${avatar("calm", { d: 240, x: 790, y: 1450, rot: 6, bg: C.terra, z: 6 })}`);
}

// 09  His face, poster size, behind him a giant question mark
add("09-face-question", "Face poster, terracotta", C.terra, `
  ${vline(190)}${hline(1604)}
  <div class="giant" style="left:420px;top:260px;font-size:1650px;color:${C.mustard}">?</div>
  ${words([[["why does"], ["this", "ink"]], [["bookstore", "ink"], ["only"]], [["sell one"], ["book?", "ink"]]], { F: 98, y: 276, align: "flex-start", x: 60, w: 960 })}
  ${person("open", { s: 1.7, cx: 430, hairY: 880 })}
`);

// 10  The shop full bleed, label blocks on top, his face as the stamp
add("10-photo-bleed", "Full-bleed shop, label blocks", C.ink, `
  <div class="bleed" style="background:url('${U("one-book/assets/store/building.jpg")}') 50% 18%/cover;filter:saturate(.92) contrast(1.04) sepia(.12)"></div>
  <div class="bleed" style="background:linear-gradient(180deg,rgba(24,24,22,.0) 0%,rgba(24,24,22,.0) 46%,rgba(24,24,22,.62) 100%)"></div>
  ${vline(262, C.cream)}${hline(1604, C.cream)}
  ${words([[["Morioka Shoten", "ink"]]], { F: 52, y: 276, align: "flex-start", x: 60, w: 960 })}
  ${words([[["why does"], ["this", "ink"]], [["bookstore", "ink"], ["only"]], [["sell one"], ["book?", "ink"]]], { F: 106, y: 1000, align: "flex-start", x: 60, w: 960 })}
  ${avatar("pose", { d: 250, x: 770, y: 262, rot: 6, bg: C.terra, z: 6 })}
`);

// ---- page ---------------------------------------------------------------------------------------
const css = `
@font-face{font-family:Soehne;font-weight:500;src:url('${U("fonts/soehne/Soehne-Kraftig.otf")}')}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;background:#000;overflow:hidden}
.cv{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Soehne,sans-serif;font-weight:500;color:${C.ink}}
.ln{position:absolute;display:block;z-index:1}
.words{position:absolute;display:flex;flex-direction:column;z-index:4}
.row{display:flex;gap:calc(var(--F)*.11)}
.b{display:inline-flex;align-items:center;justify-content:center;height:calc(var(--F)*1.72);padding:0 calc(var(--F)*.4) calc(var(--F)*.07);
   border:calc(var(--F)*.105) solid ${C.ink};background:${C.paper};color:${C.ink};font-size:var(--F);line-height:1;letter-spacing:-.018em;white-space:nowrap}
.b.cream{background:${C.paper}}
.b.paper{background:${C.paper}}
.b.ink{background:${C.ink};color:${C.paper}}
.b.mustard{background:${C.mustard}}
.b.terra{background:${C.terra};color:${C.paper}}
.b.tl{border-top-left-radius:calc(var(--F)*.46)}
.b.br{border-bottom-right-radius:calc(var(--F)*.46)}
.ps{position:absolute;display:block;max-width:none}
.av{position:absolute;border-radius:50%;overflow:hidden}
.ph{position:absolute}
.giant{position:absolute;font-size:1500px;line-height:1;z-index:2;letter-spacing:-.04em}
.sq{position:absolute;display:flex;align-items:center;justify-content:center;border:7px solid ${C.ink};background:${C.paper};font-size:72px;padding-bottom:7px;line-height:1;color:${C.paper}}
.sq.ink{background:${C.ink}}
.sq.mustard{background:${C.mustard};color:${C.ink}}
.sq.terra{background:${C.terra}}
.cub{position:absolute;background:${C.oliveDeep};border:8px solid ${C.ink};display:block;overflow:hidden}
.cub.lit{background:${C.cream}}
.bk{position:absolute;left:84px;bottom:0;width:86px;height:196px;background:${C.mustard};border:8px solid ${C.ink};border-bottom:0;display:block}
.sv{position:absolute;left:0;top:0;width:1080px;height:1920px;z-index:2}
.num{position:absolute;display:flex;align-items:center;justify-content:center;z-index:3;color:${C.ink}}
.bleed{position:absolute;inset:0}
`;

const html = (c) => `<!doctype html><meta charset="utf-8"><style>${css}</style><div class="cv" style="background:${c.bg}">${c.body}</div>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const made = [];
for (const c of covers) {
  if (only && !c.id.startsWith(only)) continue;
  const f = path.join(out, `${c.id}.html`);
  fs.writeFileSync(f, html(c));
  await page.goto("file://" + f);
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(out, `${c.id}.png`), type: "png" });
  made.push(c.id);
  console.log("ok", c.id);
}
await browser.close();
fs.writeFileSync(path.join(out, "names.json"), JSON.stringify(covers.map((c) => ({ id: c.id, name: c.name })), null, 1));
