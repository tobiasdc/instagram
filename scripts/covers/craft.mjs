// Reel cover options, round 2 (D-267): the craft language of his Figma inspiration.
// Black cut-paper icons that carry the idea, one spot colour (sage, copper, gold, blue), warm paper, fine grain,
// his one-ink stipple portrait, Söhne Kräftig, nothing shouting. Hook: "Why does this bookstore only sell one book?"
// Usage: node scripts/covers/craft.mjs <outdir> [only-id]   then   python3 scripts/covers/grain.py <outdir>
// Needs public/fonts/soehne/Soehne-Kraftig.otf (licensed, never committed), public/one-book/covers/ink-*.png,
//       public/one-book/assets/store/*.jpg
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require("/opt/node-tools/node_modules/playwright")); }

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const PUB = path.join(ROOT, "public");
const out = path.resolve(process.argv[2] || "out/craft");
const only = process.argv[3];
fs.mkdirSync(out, { recursive: true });
const U = (p) => "file://" + path.join(PUB, p);

// colours read off his icon sheets and the Aesop set
const K = {
  paper: "#EEEDE9", ink: "#141412", sage: "#A4A870", sageLt: "#CBCFA6", copper: "#BE7440", gold: "#CDA03F",
  blue: "#8EA5BE", terra: "#A9502B", dark: "#1B1712", khaki: "#77723F", cream: "#EFE6D2",
};

// ---- deterministic randomness (filings, stipple) --------------------------------------------
let seed = 7;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const rr = (a, b) => a + (b - a) * rnd();

// ---- shared SVG defs: cut-paper edge, fibre for coloured paper, foil for gold -------------------
const defs = `
<svg width="0" height="0" style="position:absolute"><defs>
  <filter id="cut" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="4" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="6" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="fibre" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="4" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.7 0.05" numOctaves="3" seed="11" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0.42 0 0 0 0.58  0.42 0 0 0 0.58  0.42 0 0 0 0.58  0 0 0 0 1" result="g"/>
    <feComposite in="d" in2="g" operator="arithmetic" k1="1" k2="0" k3="0" k4="0"/>
  </filter>
  <filter id="foil" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="4" result="w"/>
    <feDisplacementMap in="SourceGraphic" in2="w" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.05 0.09" numOctaves="4" seed="5" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0.9 0 0 0 0.3  0.9 0 0 0 0.3  0.9 0 0 0 0.3  0 0 0 0 1" result="g"/>
    <feComposite in="d" in2="g" operator="arithmetic" k1="1.15" k2="0" k3="0" k4="0"/>
  </filter>
  <filter id="soft"><feGaussianBlur stdDeviation="1.4"/></filter>
</defs></svg>`;

// ---- page css -----------------------------------------------------------------------------------
const css = `
@font-face{font-family:Soehne;font-weight:500;src:url('${U("fonts/soehne/Soehne-Kraftig.otf")}')}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;background:#000;overflow:hidden}
.cv{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Soehne,sans-serif;font-weight:500}
.sv{position:absolute;left:0;top:0;width:1080px;height:1920px}
.hook{position:absolute;line-height:1.03;letter-spacing:-.026em;z-index:5}
.hook i{font-style:normal}
.cap{position:absolute;font-size:40px;color:${K.ink};opacity:.62;letter-spacing:-.01em;z-index:5}
.bleed{position:absolute;inset:0}
.ink{position:absolute;display:block;max-width:none;image-rendering:pixelated}
`;

// ---- parts --------------------------------------------------------------------------------------
const hook = (lines, { x = 88, y = 270, F = 112, color = K.ink, align = "left", w = 904, accent, accentColor } = {}) =>
  `<div class="hook" style="left:${x}px;top:${y}px;width:${w}px;font-size:${F}px;color:${color};text-align:${align}">${lines
    .map((l) => (accent ? l.replace(accent, `<i style="color:${accentColor}">${accent}</i>`) : l))
    .join("<br>")}</div>`;
const HOOK = ["Why does this", "bookstore only", "sell one book?"];

// a book standing upright, front view: coloured cover, hinge cut, two black bands, small label
function bookUp(x, y, w, h, fill = K.gold, { rot = 0, label = true } = {}) {
  const f = fill === K.gold ? "foil" : "fibre";
  return `<g transform="rotate(${rot} ${x + w / 2} ${y + h})">
    <g filter="url(#${f})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"/></g>
    <g filter="url(#cut)" fill="${K.ink}">
      <rect x="${x}" y="${y + h * 0.1}" width="${w}" height="${h * 0.05}"/>
      <rect x="${x}" y="${y + h * 0.84}" width="${w}" height="${h * 0.05}"/>
      ${label ? `<rect x="${x + w * 0.3}" y="${y + h * 0.33}" width="${w * 0.4}" height="${h * 0.22}"/>` : ""}
    </g>
    <rect x="${x + w * 0.1}" y="${y + 2}" width="3" height="${h - 4}" fill="${K.paper}" opacity=".55"/>
  </g>`;
}

// iron filings: hairs sweeping from two pole tips to one point
function filings(tips, target, n = 74) {
  let s = "";
  tips.forEach(([tx, ty], ti) => {
    const side = ti === 0 ? -1 : 1;
    for (let i = 0; i < n; i++) {
      const sx = tx + rr(-52, 52), sy = ty + rr(0, 26);
      const ex = target[0] + rr(-70, 70) , ey = target[1] + rr(-14, 18);
      const bulge = rr(40, 190) * side;
      const c1x = sx + bulge * 0.9, c1y = sy + rr(60, 150);
      const c2x = ex + bulge * 0.35, c2y = ey - rr(110, 200);
      s += `<path d="M${sx.toFixed(1)} ${sy.toFixed(1)} C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${K.ink}" stroke-width="${rr(1.4, 2.6).toFixed(1)}" stroke-linecap="round" opacity="${rr(0.55, 0.95).toFixed(2)}"/>`;
    }
  });
  for (let i = 0; i < 90; i++) s += `<circle cx="${(target[0] + rr(-300, 300)).toFixed(0)}" cy="${(target[1] + 40 + Math.abs(rr(-50, 90))).toFixed(0)}" r="${rr(1.2, 3).toFixed(1)}" fill="${K.ink}" opacity=".75"/>`;
  return s;
}

const page = (bg, body, extra = "") =>
  `<!doctype html><meta charset="utf-8"><style>${css}</style><div class="cv" style="background:${bg}">${defs}${body}</div>${extra}`;

const covers = [];
const add = (id, name, html) => covers.push({ id, name, html });

// 01 Magnet: one thing pulls everything toward it
{
  seed = 21;
  const y0 = 480; // magnet arc centre
  add("01-magnet", "Magnet pulling toward one book, paper", page(K.paper, `
    <svg class="sv" viewBox="0 0 1080 1920">
      <g filter="url(#cut)">
        <path d="M370 ${y0 + 190} V${y0} A170 170 0 0 1 710 ${y0} V${y0 + 190}" fill="none" stroke="${K.ink}" stroke-width="112"/>
      </g>
      <g filter="url(#fibre)">
        <rect x="318" y="${y0 + 116}" width="104" height="84" fill="${K.sageLt}"/>
        <rect x="658" y="${y0 + 116}" width="104" height="84" fill="${K.sageLt}"/>
      </g>
      <g>${filings([[370, y0 + 204], [710, y0 + 204]], [540, y0 + 568], 70)}</g>
      ${bookUp(462, y0 + 546, 156, 214, K.gold)}
    </svg>
    ${hook(HOOK, { y: 1310, F: 104 })}`));
}

// 02 Pedestal under one lamp: the gallery, dark
add("02-pedestal", "One book on a pedestal, dark", page(K.dark, `
  <div class="bleed" style="background:radial-gradient(ellipse 560px 760px at 50% 700px, rgba(222,168,92,.62) 0%, rgba(168,118,62,.30) 38%, rgba(27,23,18,0) 74%)"></div>
  <svg class="sv" viewBox="0 0 1080 1920">
    <rect x="537" y="0" width="6" height="296" fill="${K.cream}" opacity=".85"/>
    <g filter="url(#fibre)"><path d="M486 296 H594 L690 438 H390 Z" fill="${K.copper}"/></g>
    <g filter="url(#cut)"><rect x="520" y="276" width="40" height="30" fill="${K.cream}"/></g>
    <path d="M410 446 L670 446 L760 970 L320 970 Z" fill="#F1D9A0" opacity=".16"/>
    ${bookUp(462, 766, 156, 214, K.gold)}
    <g filter="url(#fibre)"><rect x="400" y="980" width="280" height="270" fill="#E8D4A4"/></g>
    <g filter="url(#cut)"><rect x="400" y="980" width="280" height="22" fill="#C9B07A"/></g>
  </svg>
  ${hook(HOOK, { y: 1322, F: 96, color: K.cream, x: 88 })}`));

// 03 The door ajar: warm light on the floor, one book on the threshold
add("03-door", "Door ajar, one book on the threshold", page(K.paper, `
  <svg class="sv" viewBox="0 0 1080 1920">
    <g filter="url(#cut)"><path d="M270 1500 V980 A270 270 0 0 1 810 980 V1500 Z" fill="${K.ink}"/></g>
    <g filter="url(#cut)"><path d="M326 1500 V990 A214 214 0 0 1 754 990 V1500 Z" fill="#F2E7C8"/></g>
    <g filter="url(#fibre)"><path d="M326 1500 L754 1500 L754 1422 L400 1440 Z" fill="${K.copper}"/></g>
    <g filter="url(#cut)"><path d="M326 1500 V968 L486 904 V1580 Z" fill="${K.ink}"/></g>
    ${bookUp(566, 1262, 130, 178, K.gold)}
  </svg>
  ${hook(HOOK, { y: 270, F: 118 })}`));

// 04 Scales: one book outweighs the lot
{
  const cx = 540, py = 800;
  const L = [246, 870], R = [834, 730];
  const pan = (x, y, w, bowlColor) => `
    <path d="M${x - w} ${y + 190} H${x + w} A${w} ${w * 0.62} 0 0 1 ${x - w} ${y + 190} Z" fill="${bowlColor}"/>
    <path d="M${x} ${y} L${x - w + 14} ${y + 190} M${x} ${y} L${x + w - 14} ${y + 190}" stroke="${K.ink}" stroke-width="6" fill="none"/>`;
  add("04-scales", "One book outweighs the stack", page(K.paper, `
    <svg class="sv" viewBox="0 0 1080 1920">
      <g filter="url(#cut)" fill="${K.ink}">
        <path d="M376 1560 H704 L650 1480 H430 Z"/>
        <rect x="518" y="${py + 30}" width="44" height="${1480 - py - 30}"/>
        <path d="M${L[0]} ${L[1]} L${R[0]} ${R[1]} L${R[0]} ${R[1] + 24} L${L[0]} ${L[1] + 24} Z"/>
        <circle cx="${cx}" cy="${py + 52}" r="40"/>
        ${pan(L[0], L[1] + 12, 140, K.ink)}
        ${pan(R[0], R[1] + 12, 140, K.ink)}
      </g>
      <circle cx="${cx}" cy="${py + 52}" r="13" fill="${K.paper}"/>
      ${bookUp(L[0] - 62, L[1] + 12 + 190 - 214, 124, 214, K.gold)}
      <g filter="url(#cut)">
        ${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${R[0] - 104}" y="${R[1] + 12 + 190 - 20 - i * 21}" width="208" height="17" rx="2" fill="${i % 3 === 1 ? K.blue : K.ink}"/>`).join("")}
      </g>
    </svg>
    ${hook(HOOK, { y: 270, F: 118 })}`));
}

// 05 His stipple portrait on terracotta, like his own site
add("05-portrait-terracotta", "His portrait in one ink, terracotta", page(K.terra, `
  <img class="ink" src="${U("one-book/covers/ink-full.png")}" style="left:0;top:790px;width:1080px">
  ${hook(HOOK, { y: 270, F: 118, color: K.cream })}`));

// 06 Spyglass: you fly across the world for a small light
{
  const c = [650, 900], r = 200, d = [-0.819, 0.574], n = [0.574, 0.819];
  const P = (o, a, b) => `${(o[0] + d[0] * a + n[0] * b).toFixed(1)} ${(o[1] + d[1] * a + n[1] * b).toFixed(1)}`;
  const t0 = [c[0] + d[0] * 330, c[1] + d[1] * 330];
  add("06-spyglass", "Spyglass toward a small lit shop", page(K.paper, `
    <svg class="sv" viewBox="0 0 1080 1920">
      <g filter="url(#cut)" fill="${K.ink}">
        <path d="M${t0[0] - 20} ${t0[1]} L${t0[0] - 230} 1560 L${t0[0] - 196} 1568 L${t0[0] + 14} ${t0[1] + 60} Z"/>
        <path d="M${t0[0]} ${t0[1]} L${t0[0] + 20} 1590 L${t0[0] + 52} 1590 L${t0[0] + 34} ${t0[1]} Z"/>
        <path d="M${t0[0] + 12} ${t0[1] + 10} L${t0[0] + 170} 1552 L${t0[0] + 204} 1546 L${t0[0] + 44} ${t0[1]} Z"/>
        <path d="M${P(c, 0, 150)} L${P(c, 0, -150)} L${P(c, 530, -58)} L${P(c, 530, 58)} Z"/>
        <path d="M${P(c, 520, 70)} L${P(c, 520, -70)} L${P(c, 600, -62)} L${P(c, 600, 62)} Z"/>
      </g>
      <g stroke="${K.paper}" stroke-width="8">
        <path d="M${P(c, 190, 138)} L${P(c, 190, -138)}"/><path d="M${P(c, 330, 110)} L${P(c, 330, -110)}"/>
      </g>
      <g filter="url(#cut)"><circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${K.ink}"/></g>
      <clipPath id="lens"><circle cx="${c[0]}" cy="${c[1]}" r="${r - 30}"/></clipPath>
      <g clip-path="url(#lens)">
        <g filter="url(#fibre)"><rect x="${c[0] - r}" y="${c[1] - r}" width="${2 * r}" height="${2 * r}" fill="${K.blue}"/></g>
        <g filter="url(#fibre)"><path d="M${c[0] - r} ${c[1] + 70} Q${c[0] - 30} ${c[1] - 20} ${c[0] + r} ${c[1] + 50} V${c[1] + r} H${c[0] - r} Z" fill="${K.sage}"/></g>
        <g filter="url(#cut)"><rect x="${c[0] + 14}" y="${c[1] + 8}" width="56" height="40" fill="${K.ink}"/><path d="M${c[0] + 6} ${c[1] + 8} L${c[0] + 42} ${c[1] - 22} L${c[0] + 78} ${c[1] + 8} Z" fill="${K.ink}"/></g>
        <rect x="${c[0] + 34}" y="${c[1] + 20}" width="14" height="14" fill="${K.copper}"/>
      </g>
    </svg>
    ${hook(HOOK, { y: 270, F: 118 })}`));
}

// 07 A postcard from Tokyo: the shop on a stamp
add("07-postcard", "Black envelope, stamp with the shop", page(K.paper, `
  <svg class="sv" viewBox="0 0 1080 1920">
    <g transform="rotate(-5 540 1150)">
      <g filter="url(#cut)"><rect x="130" y="880" width="820" height="560" rx="8" fill="${K.ink}"/></g>
      <path d="M140 892 L540 1180 L940 892" fill="none" stroke="${K.paper}" stroke-width="7" opacity=".85"/>
      <g filter="url(#foil)"><circle cx="540" cy="1190" r="66" fill="${K.gold}"/></g>
      <circle cx="540" cy="1190" r="40" fill="none" stroke="${K.ink}" stroke-width="6" opacity=".55"/>
    </g>
    <mask id="perf"><rect x="0" y="0" width="1080" height="1920" fill="#fff"/>
      ${(() => { let s = ""; const x0 = 700, y0 = 800, w = 236, h = 300; for (let i = 0; i <= w; i += 26) { s += `<circle cx="${x0 + i}" cy="${y0}" r="9"/><circle cx="${x0 + i}" cy="${y0 + h}" r="9"/>`; } for (let j = 0; j <= h; j += 26) { s += `<circle cx="${x0}" cy="${y0 + j}" r="9"/><circle cx="${x0 + w}" cy="${y0 + j}" r="9"/>`; } return `<g fill="#000">${s}</g>`; })()}
    </mask>
    <g transform="rotate(7 818 950)" mask="url(#perf)">
      <rect x="700" y="800" width="236" height="300" fill="#F4F2EA"/>
      <image href="${U("one-book/assets/store/building.jpg")}" x="716" y="816" width="204" height="268" preserveAspectRatio="xMidYMid slice" style="filter:grayscale(1) contrast(1.25) brightness(1.02)"/>
      <rect x="716" y="816" width="204" height="268" fill="${K.blue}" style="mix-blend-mode:multiply" opacity=".9"/>
    </g>
    <g fill="none" stroke="${K.ink}" stroke-width="5" opacity=".8"><circle cx="720" cy="1000" r="92"/></g>
    <g fill="none" stroke="${K.copper}" stroke-width="8" stroke-linecap="round">
      ${[0, 1, 2].map((i) => `<path d="M560 ${920 + i * 30} q36 -22 72 0 t72 0 t72 0 t72 0 t72 0"/>`).join("")}
    </g>
  </svg>
  ${hook(HOOK, { y: 270, F: 118 })}`));

// 08 The carton: Aesop packaging, for a book
add("08-carton", "Packaging for one book, dark", page(K.dark, `
  <div class="bleed" style="background:radial-gradient(ellipse 900px 1100px at 38% 52%, rgba(120,98,60,.5) 0%, rgba(60,48,30,.25) 45%, rgba(27,23,18,0) 78%)"></div>
  <svg class="sv" viewBox="0 0 1080 1920">
    <g filter="url(#fibre)">
      <rect x="370" y="640" width="340" height="360" fill="#4B3D2C"/>
      <path d="M710 640 L800 604 V966 L710 1000 Z" fill="#241D14"/>
      <rect x="370" y="996" width="340" height="640" fill="#857F46"/>
      <path d="M710 996 L800 960 V1596 L710 1636 Z" fill="#33321C"/>
    </g>
    <rect x="370" y="996" width="14" height="640" fill="#938C52" opacity=".5"/>
    <g fill="${K.ink}" font-family="Soehne" font-weight="500">
      <text transform="translate(560 1596) rotate(-90)" font-size="124" letter-spacing="-3">One book.</text>
      <rect x="602" y="1040" width="3" height="556" opacity=".7"/>
      <text transform="translate(642 1596) rotate(-90)" font-size="27" opacity=".82">Morioka Shoten. One room in Tokyo.</text>
      <text transform="translate(678 1596) rotate(-90)" font-size="27" opacity=".82">One book a week, in many copies.</text>
    </g>
  </svg>
  ${hook(["Why does this", "bookstore only", "sell one book?"], { y: 268, F: 92, color: K.cream })}`));

// 09 The shelf: one book, one leaf, a lot of air
add("09-shelf", "One book on a long shelf", page(K.paper, `
  <svg class="sv" viewBox="0 0 1080 1920"><g transform="translate(0 150)">
    <g filter="url(#cut)" fill="${K.ink}">
      <rect x="70" y="1180" width="940" height="34"/>
      <path d="M170 1214 H250 V1300 Z"/><path d="M830 1214 H910 L830 1300 Z"/>
      <path d="M770 1180 C750 1120 770 1070 810 1060 C850 1070 870 1120 850 1180 Z"/>
    </g>
    <g filter="url(#fibre)" fill="${K.sage}">
      <path d="M812 1062 C760 1000 770 930 800 880 C840 930 850 1000 812 1062 Z"/>
      <path d="M814 1090 C870 1040 930 1040 970 1010 C950 1070 890 1100 814 1090 Z"/>
    </g>
    <path d="M812 1066 V930" stroke="${K.ink}" stroke-width="5"/>
    ${bookUp(474, 982, 132, 198, K.gold, { rot: -3 })}
  </g></svg>
  ${hook(HOOK, { y: 270, F: 118 })}
  <div class="cap" style="left:88px;top:1500px">Morioka Shoten, Tokyo</div>`));

// 10 The hand mirror: your face, inside the idea
add("10-mirror", "Hand mirror with his portrait", page(K.paper, `
  <svg class="sv" viewBox="0 0 1080 1920">
    <g transform="rotate(-7 540 1090)">
      <g filter="url(#cut)" fill="${K.ink}">
        <circle cx="540" cy="1020" r="348"/>
        <path d="M502 1340 H578 L596 1560 A58 58 0 0 1 484 1560 Z"/>
      </g>
      <circle cx="540" cy="1536" r="26" fill="${K.paper}"/>
      <g filter="url(#fibre)"><circle cx="540" cy="1020" r="296" fill="${K.sage}"/></g>
      <clipPath id="mir"><circle cx="540" cy="1020" r="296"/></clipPath>
      <image href="${U("one-book/covers/ink-mirror.png")}" x="246" y="742" width="600" height="600" clip-path="url(#mir)"/>
    </g>
  </svg>
  ${hook(HOOK, { y: 270, F: 110 })}`));

// ---- render -------------------------------------------------------------------------------------
const browser = await chromium.launch();
const pg = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
for (const c of covers) {
  if (only && !c.id.startsWith(only)) continue;
  const f = path.join(out, `${c.id}.html`);
  fs.writeFileSync(f, c.html);
  await pg.goto("file://" + f);
  await pg.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  await pg.waitForTimeout(250);
  await pg.screenshot({ path: path.join(out, `${c.id}.raw.png`), type: "png" });
  console.log("ok", c.id);
}
await browser.close();
fs.writeFileSync(path.join(out, "names.json"), JSON.stringify(covers.map((c) => ({ id: c.id, name: c.name })), null, 1));
