// "Why does this bookstore only sell one book?", the Collage cut.
// Same voice-over, timing and subtitles as the Studio cut, but owned as flat collage: cut paper, printed grain, real halftone
// photographs, marbled ink. No light, no vignette, no shadows, no props that imply a camera filmed a desk.
// Each setting has its own colour combination, taken from four collage references (see kit.tsx, PAL).
import React from "react";
import { AbsoluteFill, Audio, Composition, Freeze, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FPS, W, H, fonts } from "../../../style/theme";
import { PaperDefs, usePlace } from "../../../style/paper";
import { SystemsDefs } from "../../../style/systems";
import { MarksDefs, loopPath } from "../../../style/marks";
import { RGBSplit, Grain } from "../../../style/surface";
import { rand } from "../../../style/time";
import { Beat } from "../timing";
import { Hand } from "../OneBook";
import { TL, STUDIO_TOTAL, wf, tl, chunks, VIRGIL_SRC, V_FROM, V_INTRO, V_CLIP, orig } from "../studio/Studio";
import { StudioSubtitle } from "../studio/kit";
import { PAL, BOOK, Ground, Push, useKeys, Cut, Duo, Photo, Dot, T, Tag, Line, Book, Person } from "./kit";

export const COLLAGE_TOTAL = STUDIO_TOTAL;

/* ---------------- 1. Cold open: olive, red, cream (reference 1) ---------------- */

const ColdOpen: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.A, s0 = wf(b, "bookstore"), tk = wf(b, "Tokyo"), ex = wf(b, "exactly");
  const k = 780 / 900, SRC = "store/storefront-halftone.png";
  // the storefront photograph, cut into strips and set slightly out of register
  const strips: [number, number, number, number, number, string, number][] = [
    // x on sheet, source x, source w, top, height, paper, source y
    [90, 0, 150, 300, 560, P.cream, 0], [315, 150, 170, 330, 520, P.red, 60], [480, 320, 210, 270, 600, P.cream, 0], [660, 530, 160, 320, 500, P.pink, 40], [815, 690, 210, 290, 560, P.red, 30],
  ];
  return (
    <Push dur={b.dur} amt={0.05}>
      <Ground color={P.ground} />
      <Cut x={60} y={70} w={40} h={190} color={P.cream} rotate={8} at={s0} seed={21} />
      <Cut x={236} y={250} w={62} h={610} color={P.cream} rotate={3} at={s0 + 2} seed={22} />
      {strips.map(([x, sx, sw, top, h, paper, sy], i) => (
        <Duo key={i} src={SRC} x={x} y={top} w={Math.round(sw * k)} h={h} paper={paper} ink={P.ink} view={{ x: sx, y: sy, w: sw }} at={s0 + 2 + i * 2} seed={30 + i} />
      ))}
      <Cut x={640} y={250} w={74} h={520} color={P.ink} alpha={0.55} multiply rotate={-4} at={s0 + 8} seed={23} />
      <Cut x={120} y={900} w={600} h={34} color={P.ink} rotate={2} at={s0 + 10} seed={24} />
      <Dot x={190} y={230} r={40} color={P.ink} at={s0 + 4} seed={25} />
      <Dot x={940} y={190} r={38} color={P.red} at={s0 + 6} seed={26} />
      <Dot x={900} y={980} r={46} color={P.cream} at={s0 + 12} seed={27} />
      <Cut x={60} y={1010} w={90} h={300} color={P.red} rotate={6} at={s0 + 12} seed={28} />
      <Tag x={190} y={1030} bg={P.cream} ink={P.ink} size={42} at={tk} seed={29}>Ginza, Tokyo</Tag>
      <Book x={560} y={880} w={290} h={410} rotate={-4} at={ex} seed={5} />
    </Push>
  );
};

/* ---------------- 2. The flex: red, cream, tan, grid (reference 3) ---------------- */

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const Lane: React.FC<{ y0: number; at: number; stripAt: number; offs: number[]; names: (string | null)[]; seed: number }> = ({ y0, at, stripAt, offs, names, seed }) => {
  const P = PAL.C;
  const pts = offs.map((o, k) => [110 + k * 140, y0 + o] as [number, number]);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ");
  return (
    <>
      <Line d={d} color={P.cream} width={13} at={at} dur={16} seed={seed} />
      {pts.map(([x, y], k) => (
        <React.Fragment key={k}>
          <Dot x={x} y={y} r={17} color={P.cream} at={at + k * 2} seed={seed + k} />
          {names[k] && <T x={x - 60} y={offs[k] < 110 ? y + 30 : y - 52} size={20} weight={600} color={P.cream} w={130} align="center" at={at + k * 2 + 2} seed={seed + k + 20}>{names[k]}</T>}
        </React.Fragment>
      ))}
      <Cut x={70} y={y0 + 290} w={940} h={74} color={P.ink} at={stripAt} seed={seed + 40} from={{ x: -520, y: 0, r: 0 }}>
        <div style={{ position: "absolute", left: 28, top: 0, bottom: 0, display: "flex", alignItems: "center", fontFamily: fonts.sans, fontWeight: 600, fontSize: 32, color: P.cream, letterSpacing: "-0.015em", whiteSpace: "nowrap" }}>Morioka Shoten · one book, all week</div>
      </Cut>
    </>
  );
};
const Flex: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.C;
  return (
    <Push dur={b.dur} amt={0.04}>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      <T x={90} y={70} size={46} color={P.cream} at={0} seed={3}>Tokyo, 8 to 14 June</T>
      {DAYS.map((d, k) => <T key={d} x={110 + k * 140 - 36} y={156} size={24} weight={600} color={P.tan} w={72} align="center" at={k} seed={50 + k}>{d}</T>)}
      <Lane y0={250} at={0} stripAt={wf(b, "one", 1)} offs={[120, 40, 190, 70, 210, 30, 150]} names={["Arrive", "Itoya", "Tsukiji", "21_21", "Nezu", "Daikanyama", "Fly home"]} seed={60} />
      <Lane y0={640} at={wf(b, "half")} stripAt={wf(b, "half") + 8} offs={[60, 170, 90, 200, 40, 160, 100]} names={["Hotel", null, "Ginza", "Café", null, "Omotesando", "Gallery"]} seed={80} />
      <Lane y0={1030} at={wf(b, "Design")} stripAt={wf(b, "Design") + 8} offs={[200, 110, 30, 140, 220, 80, 170]} names={[null, "Archive", "Studio", null, "Print shop", "Ceramics", null]} seed={100} />
    </Push>
  );
};

/* ---------------- 3. The problem: deep green, marbled orange and mustard (reference 2) ---------------- */

const Problem: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.B, base = 1180;
  return (
    <Push dur={b.dur} amt={0.04}>
      <Ground color={P.ground} />
      <T x={110} y={96} size={54} color={P.cream} at={wf(b, "bookstores")} seed={4}>Bookstores in Japan</T>
      <Cut x={190} y={380} w={300} h={800} tex="orange" at={wf(b, "Japan")} seed={5} from={{ x: 0, y: 90, r: 0 }} />
      <T x={150} y={196} size={150} color={P.cream} at={wf(b, "21")} seed={6}>21,000</T>
      <Cut x={590} y={780} w={300} h={400} tex="mustard" at={wf(b, "Today")} seed={7} from={{ x: 0, y: 90, r: 0 }} />
      <Cut x={110} y={base} w={860} h={10} color={P.cream} at={0} seed={8} from={{ x: -300, y: 0, r: 0 }} />
      <T x={236} y={base + 36} size={46} color={P.cream} at={wf(b, "century")} seed={9}>2000</T>
      <T x={640} y={base + 36} size={46} color={P.cream} at={wf(b, "Today")} seed={10}>Today</T>
      <Line d={`M 500 392 L 930 392 L 930 770`} color={P.cream} width={8} at={wf(b, "about")} dur={10} seed={11} dots={[[500, 392], [930, 770]]} dotR={14} />
      <T x={556} y={650} size={72} color={P.cream} at={wf(b, "half")} seed={12}>about half</T>
      <Dot x={940} y={290} r={30} color={P.cream} at={wf(b, "Japan") + 6} seed={13} />
      <Dot x={90} y={1360} r={24} color={P.orange} at={wf(b, "21") + 4} seed={14} />
    </Push>
  );
};

/* ---------------- 4. The usual fix: blue, yellow lines, orange, teal (reference 4) ---------------- */

const PHOTOS = ["ginza1900-halftone.png", "bookshop-halftone.png", "jars-halftone.png", "ginza-night-halftone.png", "garage-halftone.png", "store/storefront-halftone.png", "store/lamp-halftone.png", "store/desk-halftone.png"];
const stripes = (a: string, c: string) => `repeating-linear-gradient(90deg, ${a} 0 14px, ${c} 14px 28px)`;
const dotsBg = (a: string, c: string) => `radial-gradient(${c} 30%, transparent 32%) 0 0 / 26px 26px, ${a}`;
const checks = (a: string, c: string) => `conic-gradient(${a} 25%, ${c} 0 50%, ${a} 0 75%, ${c} 0) 0 0 / 52px 52px`;
type Item = { wave: 0 | 1 | 2; kind: "duo" | "rect" | "dot" | "pat"; x: number; y: number; w: number; h: number; r: number; c: number; src?: string; d: number };
const COL_D = (() => { const D = PAL.D; return [D.orange, D.teal, D.navy, D.deep, D.cream, D.yellow, D.sky]; })();
const ITEMS: Item[] = (() => {
  const out: Item[] = [], cx = 540, cy = 740;
  for (let i = 0; i < 11; i++) {
    const a = (i / 11) * Math.PI * 2 + 0.3, d = 340 + rand(i) * 170, w = 200 + rand(i + 3) * 110, h = 170 + rand(i + 4) * 110;
    const x = Math.min(Math.max(cx + Math.cos(a) * d, w / 2 - 40), 1080 - w / 2 + 40), y = Math.min(Math.max(cy + Math.sin(a) * d * 0.95, 150 + h / 2), 1380 - h / 2);
    out.push({ wave: 0, kind: i < 8 ? "duo" : "rect", x, y, w, h, r: (rand(i + 5) - 0.5) * 16, c: i, src: PHOTOS[i % PHOTOS.length], d });
  }
  for (let i = 0; i < 9; i++) {
    const a = rand(i + 60) * Math.PI * 2, d = 140 + rand(i + 61) * 240, w = 300 + rand(i + 62) * 230, h = 70 + rand(i + 63) * 90;
    out.push({ wave: 1, kind: "rect", x: Math.min(Math.max(cx + Math.cos(a) * d, w / 2), 1080 - w / 2), y: cy + Math.sin(a) * d, w, h, r: (rand(i + 64) - 0.5) * 12, c: i + 2, d });
  }
  for (let i = 0; i < 30; i++) {
    const a = rand(i + 100) * Math.PI * 2, d = rand(i + 101) * 240, w = 90 + rand(i + 102) * 100;
    const kind = i % 3 === 0 ? "pat" : "dot";
    out.push({ wave: 2, kind, x: cx + 60 + Math.cos(a) * d * 0.85, y: cy + 70 + Math.sin(a) * d * 0.8, w, h: kind === "dot" ? w : w * (0.8 + rand(i + 103) * 0.5), r: (rand(i + 104) - 0.5) * 30, c: i + 1, d });
  }
  return out.sort((a, b) => a.wave - b.wave || b.d - a.d);
})();
const UsualFix: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.D, f = useCurrentFrame();
  const t = [wf(b, "More"), wf(b, "more", 1), wf(b, "more", 2)], ends = [t[1], t[2], b.dur - 6];
  const routes = ["M 60 520 L 500 520 L 500 980 L 1020 980", "M 1020 300 L 700 300 L 700 700 L 100 700", "M 80 1230 L 900 1230 L 900 1000"];
  return (
    <Push dur={b.dur} amt={0.035}>
      <Ground color={P.ground} />
      <Book x={390} y={530} w={300} h={420} at={0} rotate={-3} seed={6} />
      {ITEMS.map((it, i) => {
        const n = ITEMS.filter((q) => q.wave === it.wave), k = n.indexOf(it), at = Math.round(t[it.wave] + (ends[it.wave] - t[it.wave]) * Math.pow(k / n.length, 0.7));
        if (f < at) return null;
        const c = COL_D[it.c % COL_D.length], c2 = COL_D[(it.c + 3) % COL_D.length];
        const common = { x: it.x - it.w / 2, y: it.y - it.h / 2, w: it.w, h: it.h, rotate: it.r, at, seed: i + 30, from: { x: (rand(i) - 0.5) * 120, y: -140, r: 5 } };
        if (it.kind === "duo") return <Duo key={i} {...common} src={it.src!} paper={i % 2 ? P.cream : P.orange} ink={P.deep} />;
        if (it.kind === "dot") return <Cut key={i} {...common} color={c} shape="ellipse" rough={false} />;
        if (it.kind === "pat") return <Cut key={i} {...common} bg={[stripes, dotsBg, checks][i % 3](c, c2)} />;
        return <Cut key={i} {...common} color={c} />;
      })}
      {routes.map((d, i) => <Line key={i} d={d} color={P.yellow} width={9} at={t[1] + 4 + i * 8} dur={10} seed={40 + i} />)}
    </Push>
  );
};

/* ---------------- 5. The jam study: olive, red, cream (reference 1) ---------------- */

const Jar: React.FC<{ x: number; y: number; w: number; h: number; c: string; at: number; seed: number; lid: string; label: string }> = ({ x, y, w, h, c, at, seed, lid, label }) => (
  <Cut x={x} y={y} w={w} h={h} color={c} at={at} seed={seed} rough={false} round={`${w * 0.14}px ${w * 0.14}px ${w * 0.2}px ${w * 0.2}px`} from={{ x: 0, y: -50, r: 0 }}>
    <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: 0, height: h * 0.2, background: lid }} />
    <div style={{ position: "absolute", left: w * 0.2, right: w * 0.2, top: h * 0.45, height: h * 0.3, background: label }} />
  </Cut>
);
const Jam: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.A, a24 = wf(b, "24"), a6 = wf(b, "6");
  const jam = [P.red, P.red, P.dark, P.pink, P.red, P.ink];
  return (
    <Push dur={b.dur} amt={0.04}>
      <Ground color={P.ground} />
      <Hand text="more choice = buy less?" at={wf(b, "suggests")} color={P.cream} style={{ left: 110, top: 140, fontSize: 76, mixBlendMode: "normal", transform: "rotate(-2deg)" }} />
      <Tag x={110} y={290} bg={P.cream} ink={P.ink} size={34} sub="A supermarket jam table" at={wf(b, "2000")} seed={7} rotate={-1}>Published 2000</Tag>
      {Array.from({ length: 24 }).map((_, i) => <Jar key={i} x={90 + (i % 4) * 104} y={440 + Math.floor(i / 4) * 106} w={84} h={92} c={jam[(i * 5) % 6]} lid={P.ink} label={i % 2 ? P.cream : P.pink} at={a24 + Math.round(i * 0.9)} seed={i + 50} />)}
      {Array.from({ length: 6 }).map((_, i) => <Jar key={i} x={600 + (i % 2) * 200} y={440 + Math.floor(i / 2) * 230} w={160} h={200} c={jam[(i * 2 + 1) % 6]} lid={P.ink} label={P.cream} at={a6 + i * 2} seed={i + 90} />)}
      <Tag x={90} y={1090} bg={P.cream} ink={P.ink} size={32} at={a24 + 8} seed={20}>24 flavours</Tag>
      <Cut x={70} y={1180} w={400} h={200} color={P.dark} at={wf(b, "3")} seed={21} />
      <T x={100} y={1186} size={170} color={P.cream} at={wf(b, "3")} seed={22}>3%</T>
      <Tag x={90} y={1400} bg={P.cream} ink={P.ink} size={30} at={wf(b, "bought")} seed={23} rotate={-1}>bought</Tag>
      <Tag x={600} y={1130} bg={P.cream} ink={P.ink} size={32} at={a6 + 8} seed={24}>6 flavours</Tag>
      <Cut x={580} y={1180} w={420} h={200} color={P.red} at={wf(b, "30")} seed={25} />
      <T x={612} y={1186} size={170} color={P.cream} at={wf(b, "30")} seed={26}>30%</T>
      <Tag x={600} y={1400} bg={P.cream} ink={P.ink} size={30} at={wf(b, "did")} seed={27} rotate={1}>bought</Tag>
    </Push>
  );
};

/* ---------------- 6. Empty-handed: red, cream (reference 3) ---------------- */

const Asterisk: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.C, e = wf(b, "empty");
  const glyph = (ch: string, x: number, dir: number) => {
    const p = usePlace(e, ch === "[" ? 3 : 4, { x: dir * 260, y: 0, r: 0 });
    if (!p.visible) return null;
    return <div style={{ position: "absolute", left: x, top: 470, fontFamily: fonts.sans, fontWeight: 600, fontSize: 620, lineHeight: 1, color: P.cream, transform: `translate(${p.x}px, ${p.y}px)`, filter: "url(#cut-3)" }}>{ch}</div>;
  };
  return (
    <Push dur={b.dur} amt={0.05}>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      <Tag x={330} y={340} bg={P.ink} ink={P.cream} size={78} at={wf(b, "bookstore")} seed={8}>in the bag</Tag>
      {glyph("[", 170, -1)}{glyph("]", 690, 1)}
      <Dot x={130} y={250} r={34} color={P.dark} at={e + 4} seed={9} />
      <Dot x={950} y={1180} r={42} color={P.tan} at={e + 6} seed={10} />
    </Push>
  );
};

/* ---------------- 7. Enter Morioka: blue, yellow routed lines (reference 4) ---------------- */

const Morioka: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.D, t = { man: wf(b, "Morioka"), y15: wf(b, "2015"), ginza: wf(b, "Jinza"), b29: wf(b, "1929"), room: wf(b, "single"), book: wf(b, "single", 1) };
  return (
    <Push dur={b.dur} amt={0.04}>
      <Ground color={P.ground} />
      <Cut x={600} y={1330} w={400} h={70} color={P.deep} at={t.room} seed={4} />
      <Cut x={40} y={1390} w={420} h={60} color={P.navy} alpha={0.9} at={t.room + 2} seed={5} />
      <Tag x={300} y={54} bg={P.cream} ink={P.ink} size={40} at={t.man} seed={6} sub="Bookseller">Yoshiyuki Morioka</Tag>
      <Duo src="map-ginza-1946-ink.png" x={50} y={170} w={440} h={400} paper={P.orange} ink={P.deep} view={{ x: 330, y: 230, w: 760 }} rotate={-2} at={t.ginza - 8} seed={7} />
      <Tag x={40} y={500} bg={P.deep} ink={P.yellow} size={84} at={t.y15} seed={8} rotate={-2}>2015</Tag>
      <Duo src="store/building-halftone.png" x={610} y={170} w={400} h={560} paper={P.cream} ink={P.deep} rotate={2} at={t.b29 - 40} seed={9} />
      <Tag x={690} y={660} bg={P.deep} ink={P.yellow} size={84} at={t.b29} seed={10} rotate={2}>1929</Tag>
      <Duo src="store/room-halftone.png" x={50} y={730} w={500} h={640} paper={P.sky} ink={P.deep} rotate={-1} at={t.room - 8} seed={11} />
      <Book x={650} y={950} w={260} h={370} rotate={3} at={t.book} seed={12} />
      <Line d="M 490 370 L 610 370" color={P.yellow} width={10} at={t.b29 - 44} dur={6} seed={13} dots={[[490, 370], [610, 370]]} dotR={14} />
      <Line d="M 930 730 L 930 850 L 550 850" color={P.yellow} width={10} at={t.room - 14} dur={8} seed={14} dots={[[930, 730], [550, 850]]} dotR={14} />
      <Line d="M 550 1130 L 650 1130" color={P.yellow} width={10} at={t.book - 4} dur={6} seed={15} dots={[[550, 1130], [650, 1130]]} dotR={14} />
    </Push>
  );
};

/* ---------------- 8. The room changes: deep green, orange, mustard, cream (reference 2) ---------------- */

const Room: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.B, f = useCurrentFrame();
  const s1 = wf(b, "cookbook") - 8, s2 = wf(b, "photo") - 8, s3 = wf(b, "Sometimes") - 4, clear = wf(b, "A") - 10, move = wf(b, "rebuilds");
  const X = 110, Y = 190, RW = 860, RH = 1060;
  const within = (a: number, z: number) => f >= a && f < z;
  const Plinth: React.FC<{ x: number; y: number; at: number; c: string; label: string; ink?: string; spine?: string; rotate?: number }> = ({ x, y, at, c, label, ink = P.ink, spine = "#C8570F", rotate = 0 }) => (
    <><Cut x={x} y={y} w={250} h={250} color={P.cream} at={at} seed={at + 3} rotate={rotate} />
      <Book x={x + 52} y={y + 22} w={146} h={206} at={at + 2} seed={at + 1} rotate={rotate} color={c} spine={spine} label={label} labelBg={P.cream} ink={ink} /></>
  );
  return (
    <Push dur={b.dur} amt={0.035}>
      <Ground color={P.ground} />
      <Cut x={X - 12} y={Y - 12} w={RW + 24} h={24} color={P.cream} at={0} seed={31} from={{ x: 0, y: -60, r: 0 }} />
      <Cut x={X - 12} y={Y - 12} w={24} h={RH + 24} color={P.cream} at={2} seed={32} from={{ x: -60, y: 0, r: 0 }} />
      <Cut x={X + RW - 12} y={Y - 12} w={24} h={RH + 24} color={P.cream} at={4} seed={33} from={{ x: 60, y: 0, r: 0 }} />
      <Cut x={X - 12} y={Y + RH - 12} w={(RW - 230) / 2 + 12} h={24} color={P.cream} at={6} seed={34} from={{ x: 0, y: 60, r: 0 }} />
      <Cut x={X + RW / 2 + 115} y={Y + RH - 12} w={(RW - 230) / 2 + 12} h={24} color={P.cream} at={8} seed={35} from={{ x: 0, y: 60, r: 0 }} />
      <T x={X + RW / 2 - 60} y={Y + RH + 34} size={44} weight={400} color={P.cream} w={120} align="center" at={10} seed={36}>door</T>
      {within(0, move) && <Plinth x={X + 300} y={Y + 360} at={wf(b, "book")} c={P.orange} label="A novel" />}
      {within(move, clear) && (
        <>
          <Plinth x={X + 480} y={Y + 200} at={move} c={P.mustard} label="Essays" spine="#A8730C" rotate={4} />
          <Cut x={X + 40} y={Y + 560} w={300} h={44} color={P.cream} at={move + 4} seed={41} />
          <Cut x={X + 40} y={Y + 700} w={300} h={44} color={P.cream} at={move + 8} seed={42} />
        </>
      )}
      {within(s1, s2) && (
        <>
          <Cut x={X + 150} y={Y + 520} w={560} h={170} tex="orange" at={s1 + 2} seed={51} />
          {([[210, 560, 54, P.cream], [300, 600, 40, P.mustard], [390, 556, 50, P.ink], [480, 604, 38, P.cream], [575, 562, 52, P.mustard], [650, 600, 36, P.ink]] as [number, number, number, string][]).map(([x, y, r, c], i) => (
            <Dot key={i} x={X + x} y={Y + y + 30} r={r} color={c} at={s1 + 6 + i * 3} seed={60 + i} />))}
          <Plinth x={X + 305} y={Y + 760} at={s1 + 22} c={P.mustard} label="Cookbook" spine="#A8730C" />
          <Tag x={X + 40} y={Y + 80} bg={P.cream} ink={P.ink} size={38} sub="A cookbook" at={s1 + 4} seed={71} rotate={-1.5}>Week 12</Tag>
        </>
      )}
      {within(s2, s3) && (
        <>
          {([[70, 30, 150, 190, "store/storefront-halftone.png"], [270, 30, 190, 150, "store/lamp-halftone.png"], [520, 30, 160, 200, "store/desk-halftone.png"], [700, 30, 120, 160, "store/roundwindow-halftone.png"], [28, 330, 130, 170, "store/door-night-halftone.png"], [28, 580, 130, 170, "store/facade-small-halftone.png"]] as [number, number, number, number, string][]).map(([x, y, w, h, src], i) => (
            <Duo key={i} src={src} x={X + x} y={Y + y + 30} w={w} h={h} paper={P.cream} ink={P.ink} rotate={(i % 2 ? 1 : -1) * 1.5} at={s2 + 3 + i * 3} seed={80 + i} />))}
          <Plinth x={X + 305} y={Y + 420} at={s2 + 20} c={P.ink} label="Photobook" ink={P.ink} spine="#000" />
          <Tag x={X + 380} y={Y + 800} bg={P.cream} ink={P.ink} size={38} sub="A photobook" at={s2 + 6} seed={72} rotate={1.5}>Week 13</Tag>
        </>
      )}
      {f >= s3 && (
        <>
          <Cut x={X + 250} y={Y + 440} w={360} h={130} tex="mustard" at={s3 + 2} seed={91} />
          <Book x={X + 300} y={Y + 456} w={74} h={104} at={s3 + 10} seed={96} rotate={-6} label="" />
          <Dot x={X + 500} y={Y + 500} r={24} color={P.cream} at={s3 + 12} seed={97} />
          <Person x={X + 430} y={Y + 610} s={1.25} head={P.cream} body={P.orange} tex="orange" at={s3 + 6} seed={92} />
          <Person x={X + 150} y={Y + 740} head={P.cream} body={P.mustard} at={wf(b, "talking") + 2} seed={93} rotate={-12} />
          <Person x={X + 640} y={Y + 780} head={P.cream} body={P.leaf} at={wf(b, "whoever") + 2} seed={94} rotate={10} />
          <Person x={X + 470} y={Y + 900} s={0.9} head={P.cream} body={P.cream} at={wf(b, "walks") + 2} seed={95} />
          <Tag x={X + 40} y={Y + 80} bg={P.cream} ink={P.ink} size={38} sub="The author, in the room" at={s3 + 4} seed={73} rotate={-1}>Week 14</Tag>
        </>
      )}
    </Push>
  );
};

/* ---------------- 9. Virgil, in his own words: plain white ---------------- */

const Virgil: React.FC<{ b: Beat }> = () => {
  const w = W - 140, h = Math.round((w * 9) / 16);
  const frame = (
    <div style={{ position: "absolute", left: 70, top: Math.round(750 - h / 2), width: w, height: h, borderRadius: 36, overflow: "hidden", background: "#000" }}>
      <OffthreadVideo src={staticFile(VIRGIL_SRC)} startFrom={V_FROM} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
  return (
    <>
      <Ground color="#FFFFFF" grain={0.2} />
      <Sequence from={0} durationInFrames={V_INTRO}><Freeze frame={0}>{frame}</Freeze></Sequence>
      <Sequence from={V_INTRO}>{frame}</Sequence>
    </>
  );
};

/* ---------------- 10. The point: two targets, olive, red, cream (reference 1) ---------------- */

const Target: React.FC<{ cy: number; at: number; title: string; outer: string; mid: string; seed: number; children: React.ReactNode }> = ({ cy, at, title, outer, mid, seed, children }) => {
  const P = PAL.A;
  return (
    <>
      {([[230, outer], [150, mid], [72, P.ink]] as [number, string][]).map(([r, c], i) => <Cut key={r} x={540 - r} y={cy - r} w={r * 2} h={r * 2} color={c} shape="ellipse" at={at + i * 4} seed={seed + i} from={{ x: 0, y: -40, r: 0 }} />)}
      {children}
      <T x={90} y={cy - 322} w={900} align="center" size={48} color={P.cream} at={at + 10} seed={seed + 8}>{title}</T>
    </>
  );
};
const Point: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.A, m = wf(b, "Morioka");
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Target cy={560} at={0} title="Most stores design the object" outer={P.cream} mid={P.pink} seed={20}>
        <Cut x={520} y={534} w={40} h={88} color={P.cream} at={12} seed={30} />
        <Cut x={527} y={486} w={26} h={44} color={P.red} shape="drop" at={14} seed={32} rough={false} />
      </Target>
      <Target cy={1180} at={m} title="Morioka designs the room" outer={P.red} mid={P.cream} seed={40}>
        <Book x={510} y={1136} w={60} h={88} at={m + 14} seed={41} label="" />
      </Target>
    </Push>
  );
};

/* ---------------- 11. The turn: blue, one yellow book, a paper window closes on it ---------------- */

const Turn: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.D, one = wf(b, "only");
  const cx = 530, cy = 890;
  const ww = useKeys([[0, 1700], [one, 1700], [one + 6, 980], [one + 12, 560], [one + 18, 380]]);
  const wh = useKeys([[0, 2000], [one, 2000], [one + 6, 1200], [one + 12, 640], [one + 18, 350]]);
  const left = Math.max(0, cx - ww / 2), right = Math.min(W, cx + ww / 2), top = Math.max(0, cy - wh / 2), bottom = Math.min(H, cy + wh / 2);
  const mask = { position: "absolute" as const, background: P.deep, opacity: 0.9 };
  const BOOKS = [P.teal, P.sky, P.cream, "#4A90D9", P.teal, P.sky, "#8BBBE8", P.cream];
  const cubby = (c: number, r: number) => {
    const x = 60 + c * 320, y = 150 + r * 300, special = r === 2 && c === 1, seed = r * 3 + c + 1;
    const n = 5 + Math.floor(rand(seed) * 3);
    let bx = 14;
    return (
      <React.Fragment key={`${c}-${r}`}>
        <Cut x={x} y={y} w={300} h={280} color={P.navy} at={Math.floor(seed / 2)} seed={seed + 200} rough={false} from={{ x: 0, y: 0, r: 0 }} />
        {special ? <Book x={x + 85} y={y + 70} w={130} h={190} at={0} seed={9} label="One" /> : Array.from({ length: n }).map((_, i) => {
          const w = 30 + rand(seed + i) * 30, h = 150 + rand(seed + i + 9) * 90, px = x + bx; bx += w + 8;
          if (bx > 290) return null;
          return <Cut key={i} x={px} y={y + 280 - h} w={w} h={h} color={BOOKS[(seed + i) % BOOKS.length]} rotate={i === n - 1 && seed % 2 ? 8 : 0} at={Math.floor(seed / 2)} seed={seed * 7 + i} rough={false} from={{ x: 0, y: 0, r: 0 }} />;
        })}
      </React.Fragment>
    );
  };
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Cut x={40} y={130} w={1000} h={1220} color={P.deep} at={0} seed={5} rough={false} from={{ x: 0, y: 0, r: 0 }} />
      {[0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => cubby(c, r)))}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <div style={{ ...mask, left: 0, top: 0, width: W, height: top }} />
        <div style={{ ...mask, left: 0, top: bottom, width: W, height: H - bottom }} />
        <div style={{ ...mask, left: 0, top, width: left, height: bottom - top }} />
        <div style={{ ...mask, left: right, top, width: W - right, height: bottom - top }} />
      </AbsoluteFill>
      <Tag x={690} y={1385} bg={P.cream} ink={P.ink} size={42} at={wf(b, "10")} seed={13} rotate={-1}>10,000 books</Tag>
      <Line d={loopPath(cx, cy, 190, 170, 4)} color={P.orange} width={10} at={one + 20} dur={14} seed={14} />
    </Push>
  );
};

/* ---------------- 12. The landing: one photograph, deep green ---------------- */

const Landing: React.FC<{ b: Beat }> = ({ b }) => {
  const w = 820, h = Math.round((w * 808) / 1004);
  return (
    <Push dur={b.dur} amt={0.06}>
      <Ground color={PAL.B.ground} />
      <Photo src="store/storefront.jpg" x={(W - w) / 2} y={Math.round(750 - h / 2)} w={w} h={h} at={wf(b, "destination") + 6} seed={14} />
    </Push>
  );
};

/* ---------------- assembly ---------------- */

const SCENES: Record<string, React.FC<{ b: Beat }>> = {
  "cold-open": ColdOpen, flex: Flex, problem: Problem, "usual-fix": UsualFix, jam: Jam, asterisk: Asterisk,
  morioka: Morioka, room: Room, virgil: Virgil, point: Point, turn: Turn, landing: Landing,
};

const Collage: React.FC = () => {
  const v = tl("virgil");
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <PaperDefs /><SystemsDefs /><MarksDefs />
      {/* voice-over: Kokoro everywhere except the clip, where it is Virgil's own voice */}
      <Sequence from={0} durationInFrames={v.from + V_INTRO}><Audio src={staticFile("one-book/vo/vo.wav")} /></Sequence>
      <Sequence from={v.from + V_INTRO} durationInFrames={V_CLIP}><Audio src={staticFile(VIRGIL_SRC)} startFrom={V_FROM} volume={3} /></Sequence>
      <Sequence from={v.from + V_INTRO + V_CLIP}><Audio src={staticFile("one-book/vo/vo.wav")} startFrom={orig.from + orig.dur} /></Sequence>
      <RGBSplit variant="lens" px={1.0} kickAt={TL.map((b) => b.from)} kickPx={2}>
        <AbsoluteFill>
          {TL.map((b) => {
            const Sc = SCENES[b.id];
            return <Sequence key={b.id} from={b.from} durationInFrames={b.dur} name={b.id}><Sc b={b} /></Sequence>;
          })}
        </AbsoluteFill>
      </RGBSplit>
      {chunks.map((c, i) => <StudioSubtitle key={i} text={c.text} at={c.at} until={chunks[i + 1]?.at ?? COLLAGE_TOTAL} />)}
      <Grain opacity={0.08} />
    </AbsoluteFill>
  );
};

export const OneBookCollageComp: React.FC = () => (
  <Composition id="OneBookCollage" component={Collage} durationInFrames={COLLAGE_TOTAL} fps={FPS} width={W} height={H} />
);

void BOOK; void interpolate;
