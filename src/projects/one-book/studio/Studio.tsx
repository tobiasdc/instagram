// "Why does this bookstore only sell one book?", the Studio cut.
// The same voice-over and the same Vox build (layered grounds, stop-motion on 2s, tiny lens fringe, documentary subtitles),
// told on one craftsman's bench under one lamp. The pool of light is the story: it narrows onto the one book.
// Every entrance is keyed to a word in the voice-over (../timing.ts). The Virgil beat plays his own clip and sound.
import React from "react";
import { AbsoluteFill, Audio, Composition, Freeze, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FPS, W, H, brand, fonts } from "../../../style/theme";
import { PaperDefs, PaperPiece, LightCtx, OverheadCamera, usePlace } from "../../../style/paper";
import { SystemsDefs } from "../../../style/systems";
import { MarksDefs, InkPath, loopPath } from "../../../style/marks";
import { RGBSplit, Grain, Camera } from "../../../style/surface";
import { rand } from "../../../style/time";
import { BEATS, Beat } from "../timing";
import { Hand } from "../OneBook";
import { lum, SPINE } from "../options/kit2";
import { Sheet, GridSheet, PaperCase } from "../options/r3";
import { S, Ground, Pool, useKeys, Card, Print, Photo, Book, Pencil, Ruler, StudioSubtitle, Lamp } from "./kit";

/* ---------------- timing ---------------- */

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9%]/g, "");
/** Local frame of the nth word in a beat that starts with `key`. */
export const wf = (b: Beat, key: string, n = 0) => {
  const k = norm(key);
  const hits = b.words.filter((w) => norm(w.w).startsWith(k));
  return (hits[n] ?? hits[hits.length - 1] ?? { f: 0 }).f;
};

/** Virgil: Kokoro says the intro, then Tobias's clip plays with his own voice. The beat grows, everything after it moves. */
export const VIRGIL_SRC = "one-book/assets/virgil-clip.mp4";
export const V_FROM = 179;        // frames into the source (7.46 s), a breath before "if I put this candle"
export const V_INTRO = 62;        // Kokoro: "The designer Virgil Abloh once put it like this."
export const V_CLIP = 222;        // his line, 7.7 s to 16.3 s of the source, plus a breath
export const orig = BEATS.find((b) => b.id === "virgil")!;
const DELTA = V_INTRO + V_CLIP - orig.dur;
export const TL: Beat[] = BEATS.map((b) => b.id === "virgil" ? { ...b, dur: V_INTRO + V_CLIP } : b.from > orig.from ? { ...b, from: b.from + DELTA } : b);
export const STUDIO_TOTAL = TL[TL.length - 1].from + TL[TL.length - 1].dur;
export const tl = (id: string) => TL.find((b) => b.id === id)!;

/* ---------------- shared bits ---------------- */

const Push: React.FC<{ b: Beat; amt?: number; x?: number; y?: number; children: React.ReactNode }> = ({ b, amt = 0.05, x = 0, y = 0, children }) => (
  <Camera keys={[{ f: 0, scale: 1 }, { f: b.dur, scale: 1 + amt, x, y }]}>{children}</Camera>
);
const Note: React.FC<{ text: string; x: number; y: number; size?: number; at: number; rotate?: number; color?: string }> = ({ text, x, y, size = 64, at, rotate = 0, color = S.graphite }) => (
  <Hand text={text} at={at} color={color} style={{ left: x, top: y, fontSize: size, transform: `rotate(${rotate}deg)` }} />
);
const Show: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  return f >= from && f < to ? <>{children}</> : null;
};
/** Cut paper block (a bar, a plank, a strip) with optional type printed on it. */
const Block: React.FC<{ x: number; y: number; w: number; h: number; color: string; at?: number; seed?: number; rotate?: number; lift?: number; radius?: string; from?: { x?: number; y?: number; r?: number }; children?: React.ReactNode }> = ({
  x, y, w, h, color, at = 0, seed = 1, rotate = 0, lift = 0.5, radius, from, children,
}) => <PaperPiece color={color} seed={seed} rotate={rotate} at={at} lift={lift} radius={radius} from={from} print="normal" style={{ left: x, top: y, width: w, height: h }}>{children}</PaperPiece>;

/* ---------------- 1. Cold open ---------------- */

const ColdOpen: React.FC<{ b: Beat }> = ({ b }) => {
  const r = useKeys([[0, 1100], [wf(b, "exactly"), 1000], [b.dur, 640]]);
  return (
    <Push b={b} amt={0.06}>
      <Ground color={S.walnut} kind="walnut" seed={1} />
      <Sheet x={100} y={230} w={880} h={1150} color={S.olive} kind="linen" rotate={-1.4} seed={2} lift={0.9} deck={false} />
      <Photo src="store/storefront.jpg" x={150} y={300} w={500} h={430} rotate={-3} at={wf(b, "bookstore")} seed={3} />
      <Card x={680} y={340} w={270} title="Ginza, Tokyo" sub="Morioka Shoten" at={wf(b, "Tokyo")} rotate={2.2} seed={4} />
      <Book x={430} y={790} at={wf(b, "exactly")} rotate={-4} seed={5} />
      <Pencil x={110} y={1250} len={430} rotate={-8} at={wf(b, "sells")} />
      <Pool cx={560} cy={880} r={r} dark={0.6} />
    </Push>
  );
};

/* ---------------- 2. The flex: one itinerary, three planners ---------------- */

type Ev = [number, number, number, string, string]; // day, from hour, to hour, label, colour
const DAYS = ["Mon 8", "Tue 9", "Wed 10", "Thu 11", "Fri 12", "Sat 13", "Sun 14"];
const Planner: React.FC<{ x: number; y: number; w: number; h: number; rotate?: number; seed: number; at: number; events: Ev[]; stripAt?: number; hours?: number; title?: string }> = ({
  x, y, w, h, rotate = 0, seed, at, events, stripAt, hours = 8, title = "Tokyo, 8 to 14 June",
}) => {
  const gut = 70, colW = (w - gut - 36) / 7, top = 168, rowH = (h - top - 30) / hours;
  return (
    <>
      <Block x={x} y={y} w={w} h={h} color={S.linen} at={at} seed={seed} rotate={rotate} lift={0.9}>
        <div style={{ position: "absolute", inset: 0, color: S.ink, fontFamily: fonts.sans }}>
          <div style={{ position: "absolute", left: 34, top: 30, fontSize: 40, fontWeight: 500, letterSpacing: "-0.01em" }}>{title}</div>
          {DAYS.map((d, i) => <div key={d} style={{ position: "absolute", left: gut + i * colW, top: 112, width: colW, textAlign: "center", fontSize: 21, opacity: 0.7 }}>{d}</div>)}
          {Array.from({ length: hours + 1 }).map((_, i) => <div key={i} style={{ position: "absolute", left: 24, right: 24, top: top + i * rowH, height: 1, background: S.ink, opacity: 0.16 }} />)}
          {Array.from({ length: 8 }).map((_, i) => <div key={i} style={{ position: "absolute", top: 100, bottom: 26, left: gut + i * colW - 1, width: 1, background: S.ink, opacity: 0.12 }} />)}
          {Array.from({ length: hours }).map((_, i) => <div key={i} style={{ position: "absolute", left: 26, top: top + i * rowH + 6, fontSize: 17, opacity: 0.5 }}>{9 + i}:00</div>)}
        </div>
      </Block>
      {events.map(([d, h0, h1, label, c], i) => (
        <Block key={i} x={x + gut + d * colW + 3} y={y + top + (h0 - 9) * rowH + 3} w={colW - 6} h={(h1 - h0) * rowH - 6} color={c} at={at + 4 + i * 3} seed={seed * 9 + i} lift={0.3} rotate={rotate}>
          <div style={{ padding: "7px 8px", fontFamily: fonts.sans, fontWeight: 500, fontSize: 18, lineHeight: 1.08, color: lum(c) < 0.55 ? S.paper : S.ink }}>{label}</div>
        </Block>
      ))}
      {stripAt !== undefined && (
        <Block x={x + gut - 4} y={y + 126} w={w - gut - 20} h={46} color={S.terra} at={stripAt} seed={seed + 3} lift={0.9} rotate={rotate * 0.6} from={{ x: -420, y: 0, r: -1 }}>
          <div style={{ padding: "9px 16px", fontFamily: fonts.sans, fontWeight: 500, fontSize: 24, color: S.paper, whiteSpace: "nowrap" }}>Morioka Shoten · one book, all week</div>
        </Block>
      )}
    </>
  );
};
const EV_A: Ev[] = [[0, 10, 12, "Arrive", S.olive], [1, 13, 15, "Itoya", S.brass], [2, 9, 10.5, "Tsukiji", S.oat], [3, 14, 16, "21_21", S.olive], [4, 10, 12, "Nezu", S.brass], [5, 12, 15, "Daikanyama", S.olive], [6, 9, 11, "Fly home", S.oat]];
const EV_B: Ev[] = [[0, 9, 11, "Hotel", S.brass], [2, 11, 13, "Ginza", S.olive], [3, 9, 10, "Café", S.oat], [5, 10, 12, "Omotesando", S.olive], [6, 12, 13.5, "Gallery", S.brass]];
const EV_C: Ev[] = [[1, 9, 11, "Archive", S.olive], [2, 12, 14, "Studio", S.brass], [4, 9, 10.5, "Print shop", S.oat], [5, 11, 13, "Ceramics", S.olive]];
const Flex: React.FC<{ b: Beat }> = ({ b }) => (
  <Push b={b} amt={0.05} x={0} y={30}>
    <Ground color={S.burg} kind="felt" seed={2} />
    <Planner x={70} y={70} w={780} h={640} rotate={-3.2} seed={11} at={wf(b, "half")} events={EV_B} stripAt={wf(b, "half") + 6} hours={5} />
    <Planner x={250} y={260} w={780} h={640} rotate={2.6} seed={12} at={wf(b, "Design")} events={EV_C} stripAt={wf(b, "Design") + 6} hours={5} />
    <Planner x={100} y={520} w={880} h={940} rotate={-0.6} seed={13} at={0} events={EV_A} stripAt={wf(b, "one", 1)} hours={8} />
    <Pool cx={540} cy={820} r={1250} dark={0.5} />
  </Push>
);

/* ---------------- 3. The problem: two bars on a ruler ---------------- */

const Problem: React.FC<{ b: Beat }> = ({ b }) => {
  const base = 1176;
  return (
    <Push b={b} amt={0.05}>
      <Ground color={S.oliveD} kind="felt" seed={3} />
      <Sheet x={70} y={110} w={940} h={1290} color={S.paper} kind="cotton" rotate={-0.8} seed={4} lift={1} deck />
      <Print x={150} y={170} size={50} weight={500} color={S.ink} at={wf(b, "bookstores")}>Bookstores in Japan</Print>
      <Block x={230} y={base - 780} w={260} h={780} color={S.terra} at={wf(b, "Japan")} seed={5} lift={0.7} from={{ x: 0, y: 90, r: 0 }} />
      <Print x={200} y={base - 780 - 150} size={118} color={S.ink} at={wf(b, "21")} seed={6}>21,000</Print>
      <Print x={238} y={base + 112} size={40} weight={500} color={S.ink} at={wf(b, "century")}>2000</Print>
      <Block x={590} y={base - 390} w={260} h={390} color={S.burg} at={wf(b, "Today")} seed={7} lift={0.7} from={{ x: 0, y: 90, r: 0 }} />
      <Print x={606} y={base + 112} size={40} weight={500} color={S.ink} at={wf(b, "Today")}>Today</Print>
      <InkPath d={`M 500 ${base - 390} L 580 ${base - 390}`} color={S.graphite} width={5} tool="pen" at={wf(b, "about")} dur={6} seed={8} />
      <Print x={560} y={base - 390 - 120} size={64} weight={500} color={S.burg} at={wf(b, "half")} seed={9}>about half</Print>
      <Ruler x={110} y={base + 8} len={860} at={0} />
      <Pencil x={520} y={1362} len={400} rotate={0} at={wf(b, "look")} />
      <Pool cx={540} cy={760} r={1200} dark={0.45} />
    </Push>
  );
};

/* ---------------- 4. The usual fix: the book is buried ---------------- */

const CLUTTER = (() => {
  const out: { kind: "book" | "plank" | "thing"; x: number; y: number; w: number; h: number; r: number; c: string; wave: number; d: number }[] = [];
  const cols = [S.olive, S.terra, S.burg, S.oat, S.brass, S.tobacco, S.oliveD, S.linen];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + rand(i) * 0.6, d = 330 + rand(i + 9) * 230;
    out.push({ kind: "book", x: 540 + Math.cos(a) * d * 1.05, y: 800 + Math.sin(a) * d * 0.95, w: 170 + rand(i + 3) * 80, h: 70 + rand(i + 4) * 40, r: (rand(i + 5) - 0.5) * 70, c: cols[i % cols.length], wave: 0, d });
  }
  [[330, 0], [820, 1], [1190, -1.5]].forEach(([y, r], i) => out.push({ kind: "plank", x: 70 + rand(i + 20) * 20, y, w: 950, h: 62, r, c: i === 1 ? S.walnutL : S.walnut, wave: 1, d: 100 + i * 40 }));
  for (let i = 0; i < 62; i++) {
    const a = rand(i + 40) * Math.PI * 2, d = rand(i + 41) * 250;
    out.push({ kind: "thing", x: 540 + Math.cos(a) * d * 1.1, y: 800 + Math.sin(a) * d * 0.9, w: 90 + rand(i + 42) * 90, h: 80 + rand(i + 43) * 80, r: (rand(i + 44) - 0.5) * 50, c: cols[(i * 3) % cols.length], wave: 2, d: 600 - d });
  }
  return out.sort((a, b) => a.wave - b.wave || b.d - a.d);
})();
const UsualFix: React.FC<{ b: Beat }> = ({ b }) => {
  const f = useCurrentFrame();
  const t = [wf(b, "More"), wf(b, "more", 1), wf(b, "more", 2)], ends = [t[1], t[2], b.dur - 4];
  const r = useKeys([[0, 700], [t[0], 760], [t[2], 1100], [b.dur, 1300]]);
  return (
    <Push b={b} amt={0.04}>
      <Ground color={S.tobacco} kind="linen" seed={4} />
      <Book x={390} y={590} w={300} h={420} at={0} rotate={-3} seed={6} />
      {CLUTTER.map((c, i) => {
        const w0 = t[c.wave], w1 = ends[c.wave], n = CLUTTER.filter((q) => q.wave === c.wave), k = n.indexOf(c);
        const at = Math.round(w0 + (w1 - w0) * Math.pow(k / n.length, 0.7));
        if (f < at) return null;
        return (
          <Block key={i} x={c.x - c.w / 2} y={c.y - c.h / 2} w={c.w} h={c.h} color={c.c} at={at} seed={i + 30} rotate={c.r} lift={c.kind === "plank" ? 0.8 : 0.55}
            radius={c.kind === "thing" ? (i % 3 === 0 ? "50%" : "14px") : undefined} from={{ x: (rand(i) - 0.5) * 160, y: -120, r: 6 }}>
            {c.kind === "book" && <div style={{ position: "absolute", left: "12%", right: "12%", top: "30%", bottom: "30%", background: S.paper, opacity: 0.85 }} />}
          </Block>);
      })}
      <Pool cx={540} cy={800} r={r} dark={0.55} />
    </Push>
  );
};

/* ---------------- 5. The jam study ---------------- */

const Jar: React.FC<{ x: number; y: number; w: number; h: number; c: string; at: number; seed: number }> = ({ x, y, w, h, c, at, seed }) => (
  <>
    <Block x={x} y={y + h * 0.16} w={w} h={h * 0.84} color={c} at={at} seed={seed} lift={0.5} radius={`${w * 0.12}px ${w * 0.12}px ${w * 0.22}px ${w * 0.22}px`} from={{ x: 0, y: -50, r: 0 }}>
      <div style={{ position: "absolute", left: "10%", top: "8%", width: "14%", bottom: "12%", background: "rgba(255,255,255,.2)", borderRadius: w }} />
      <div style={{ position: "absolute", left: "18%", right: "18%", top: "38%", height: "34%", background: S.paper, opacity: 0.92 }} />
    </Block>
    <Block x={x + w * 0.06} y={y} w={w * 0.88} h={h * 0.2} color={S.brass} at={at} seed={seed + 1} lift={0.3} radius={`${w * 0.08}px`} from={{ x: 0, y: -50, r: 0 }} />
  </>
);
const JAMS = [S.burg, S.terra, "#7A2E2E", S.olive, "#8A5A1E", "#5E1F3A"];
const Jam: React.FC<{ b: Beat }> = ({ b }) => {
  const a24 = wf(b, "24"), a6 = wf(b, "6");
  return (
    <Push b={b} amt={0.05}>
      <Ground color={S.oat} kind="linen" seed={5} />
      <Sheet x={60} y={130} w={960} h={1280} color={S.paper} kind="cotton" rotate={0.7} seed={9} lift={0.6} deck={false} />
      <Note text="more choice = buy less?" x={130} y={165} size={74} at={wf(b, "suggests")} rotate={-2} />
      <Card x={110} y={290} w={430} title="Published 2000" sub="A supermarket jam table" at={wf(b, "2000")} rotate={-1.5} seed={7} />
      {Array.from({ length: 24 }).map((_, i) => <Jar key={i} x={100 + (i % 4) * 98} y={430 + Math.floor(i / 4) * 106} w={76} h={92} c={JAMS[(i * 5) % 6]} at={a24 + Math.round(i * 0.9)} seed={i + 50} />)}
      {Array.from({ length: 6 }).map((_, i) => <Jar key={i} x={600 + (i % 2) * 190} y={430 + Math.floor(i / 2) * 228} w={150} h={196} c={JAMS[(i * 2 + 1) % 6]} at={a6 + i * 2} seed={i + 90} />)}
      <Card x={100} y={1085} w={380} title="24 flavours" at={a24 + 8} seed={20} rotate={-1} />
      <Print x={100} y={1170} size={150} color={S.ink} at={wf(b, "3")} seed={21}>3%</Print>
      <Card x={100} y={1345} w={170} title="bought" size={26} at={wf(b, "bought")} seed={22} rotate={-1.5} />
      <Card x={600} y={1085} w={380} title="6 flavours" at={a6 + 8} seed={23} rotate={1} />
      <Print x={600} y={1170} size={150} color={S.terra} at={wf(b, "30")} seed={24}>30%</Print>
      <Card x={600} y={1345} w={170} title="bought" size={26} at={wf(b, "did")} seed={25} rotate={1.5} />
      <Pool cx={540} cy={760} r={1300} dark={0.4} />
    </Push>
  );
};

/* ---------------- 6. Empty-handed ---------------- */

const Asterisk: React.FC<{ b: Beat }> = ({ b }) => {
  const e = wf(b, "empty");
  const glyph = (ch: string, x: number, dir: number) => {
    const p = usePlace(e, ch === "[" ? 3 : 4, { x: dir * 260, y: 0, r: 0 });
    if (!p.visible) return null;
    return <div style={{ position: "absolute", left: x, top: 470, fontFamily: fonts.sans, fontWeight: 500, fontSize: 600, lineHeight: 1, color: S.oat, transform: `translate(${p.x}px, ${p.y}px)`,
      filter: "url(#cut-3) drop-shadow(8px 12px 8px rgba(10,4,2,.5)) drop-shadow(22px 30px 24px rgba(10,4,2,.3))" }}>{ch}</div>;
  };
  return (
    <Push b={b} amt={0.05}>
      <Ground color={S.burg} kind="felt" seed={6} />
      <Card x={300} y={350} w={480} title="in the bag" size={74} at={wf(b, "bookstore")} rotate={-1} seed={8} align="center" />
      {glyph("[", 170, -1)}{glyph("]", 690, 1)}
      <Pool cx={540} cy={820} r={1100} dark={0.5} />
    </Push>
  );
};

/* ---------------- 7. Enter Morioka ---------------- */

const Morioka: React.FC<{ b: Beat }> = ({ b }) => {
  const t = { man: wf(b, "Morioka"), y15: wf(b, "2015"), ginza: wf(b, "Jinza"), b29: wf(b, "1929"), idea: wf(b, "His"), room: wf(b, "single"), book: wf(b, "single", 1) };
  const pl = S.graphite;
  return (
    <Push b={b} amt={0.045}>
      <Ground color={S.olive} kind="linen" seed={7} />
      <GridSheet x={50} y={90} w={980} h={1390} rotate={0.6} color={S.paper} line="rgba(90,80,60,.10)" cell={46} seed={3} lift={0.9} />
      <Card x={640} y={130} w={340} title="Yoshiyuki Morioka" sub="Bookseller" at={t.man} rotate={2} seed={4} />
      <Note text="2015" x={660} y={290} size={70} at={t.y15} rotate={-3} />
      <Photo src="map-ginza-1946.jpg" x={80} y={150} w={520} h={470} rotate={-2.5} at={t.ginza - 6} seed={5} zoom={2.2} pos="51.5% 32%" />
      <Pencil x={350} y={690} len={250} rotate={-3} at={t.ginza} seed={9} />
      <Note text="Ginza" x={100} y={630} size={72} at={t.ginza + 8} rotate={-3} />
      <Photo src="store/building.jpg" x={610} y={420} w={390} h={560} rotate={3} at={t.b29 - 40} seed={6} pos="50% 40%" />
      <Note text="1929" x={780} y={990} size={72} at={t.b29} rotate={2} />
      <InkPath d="M 380 400 C 480 420, 560 420, 640 520" color={pl} width={6} tool="pen" at={t.b29 - 30} dur={10} seed={10} />
      <Photo src="store/room.jpg" x={90} y={760} w={470} h={600} rotate={-2} at={t.room} seed={7} />
      <InkPath d="M 780 1040 C 700 1100, 640 1130, 570 1090" color={pl} width={6} tool="pen" at={t.room - 8} dur={10} seed={11} />
      <Note text="one room" x={120} y={1372} size={64} at={t.room + 6} rotate={-2} />
      <Book x={720} y={1090} w={190} h={270} at={t.book} rotate={4} seed={8} />
      <InkPath d={loopPath(815, 1225, 130, 165, 3)} color={S.terra} width={8} tool="pen" at={t.book + 6} dur={14} seed={12} />
      <Note text="one book" x={640} y={1388} size={64} at={t.book + 12} rotate={-2} />
      <Pool cx={540} cy={760} r={1300} dark={0.45} />
    </Push>
  );
};

/* ---------------- 8. The room changes ---------------- */

const Person: React.FC<{ x: number; y: number; s?: number; c: string; at: number; seed: number; rotate?: number }> = ({ x, y, s = 1, c, at, seed, rotate = 0 }) => (
  <>
    <Block x={x - 60 * s} y={y} w={120 * s} h={74 * s} color={c} at={at} seed={seed} rotate={rotate} lift={0.5} radius="50%" from={{ x: 0, y: -40, r: 0 }} />
    <Block x={x - 24 * s} y={y + 8 * s} w={48 * s} h={48 * s} color="#C9A27C" at={at} seed={seed + 1} rotate={rotate} lift={0.4} radius="50%" from={{ x: 0, y: -40, r: 0 }} />
    <Block x={x - 26 * s} y={y + 4 * s} w={52 * s} h={28 * s} color={S.walnut} at={at} seed={seed + 2} rotate={rotate} lift={0.3} radius="50% 50% 40% 40% / 90% 90% 30% 30%" from={{ x: 0, y: -40, r: 0 }} />
  </>
);
const Room: React.FC<{ b: Beat }> = ({ b }) => {
  const s1 = wf(b, "cookbook") - 8, s2 = wf(b, "photo") - 8, s3 = wf(b, "Sometimes") - 4, clear = wf(b, "A") - 10, move = wf(b, "rebuilds");
  const X = 110, Y = 190, RW = 860, RH = 1060;
  const Plinth: React.FC<{ x: number; y: number; at: number; c: string; label: string; rotate?: number }> = ({ x, y, at, c, label, rotate = 0 }) => (
    <><Block x={x} y={y} w={250} h={250} color={S.paper} at={at} seed={at} rotate={rotate} lift={0.9} /><Book x={x + 52} y={y + 22} w={146} h={206} at={at + 2} seed={at + 1} rotate={rotate} color={c} label={label} /></>
  );
  return (
    <Push b={b} amt={0.04}>
      <Ground color={S.oat} kind="linen" seed={8} />
      <Sheet x={X} y={Y} w={RW} h={RH} color="#EFE4CC" kind="cotton" rotate={0} seed={5} lift={0.8} deck={false} />
      <Block x={X - 14} y={Y - 14} w={RW + 28} h={26} color={S.walnut} seed={31} lift={0.9} />
      <Block x={X - 14} y={Y - 14} w={26} h={RH + 28} color={S.walnut} seed={32} lift={0.9} />
      <Block x={X + RW - 12} y={Y - 14} w={26} h={RH + 28} color={S.walnut} seed={33} lift={0.9} />
      <Block x={X - 14} y={Y + RH - 12} w={(RW - 230) / 2 + 14} h={26} color={S.walnut} seed={34} lift={0.9} />
      <Block x={X + RW / 2 + 115} y={Y + RH - 12} w={(RW - 230) / 2 + 14} h={26} color={S.walnut} seed={35} lift={0.9} />
      <Note text="door" x={X + RW / 2 - 40} y={Y + RH + 30} size={54} at={4} />
      {/* the first room: one plinth, one book */}
      <Show from={0} to={move}><Plinth x={X + 300} y={Y + 360} at={wf(b, "book")} c={S.olive} label="A novel" /></Show>
      <Show from={move} to={clear}>
        <Plinth x={X + 480} y={Y + 200} at={move} c={S.terra} label="Essays" rotate={4} />
        <Block x={X + 40} y={Y + 560} w={300} h={56} color={S.walnutL} at={move + 4} seed={41} />
        <Block x={X + 40} y={Y + 700} w={300} h={56} color={S.walnutL} at={move + 8} seed={42} />
      </Show>
      {/* a cookbook brings ceramics */}
      <Show from={s1} to={s2}>
        <Block x={X + 150} y={Y + 520} w={560} h={170} color={S.walnutL} at={s1 + 2} seed={51} lift={1} />
        {[[210, 560, 54, S.terra], [300, 600, 40, S.oat], [390, 556, 50, S.olive], [480, 604, 38, S.brass], [575, 562, 52, S.terra], [650, 600, 36, S.oat]].map(([x, y, r, c], i) => (
          <Block key={i} x={X + (x as number) - (r as number)} y={Y + (y as number) - (r as number) + 30} w={(r as number) * 2} h={(r as number) * 2} color={c as string} at={s1 + 6 + i * 3} seed={60 + i} radius="50%" lift={0.7} from={{ x: 0, y: -60, r: 0 }}>
            <div style={{ position: "absolute", inset: "22%", borderRadius: "50%", background: "rgba(0,0,0,.14)" }} />
          </Block>))}
        <Plinth x={X + 305} y={Y + 760} at={s1 + 22} c={S.terra} label="Cookbook" />
        <Card x={X + 40} y={Y + 80} w={400} title="Week 12" sub="A cookbook" at={s1 + 4} seed={71} rotate={-1.5} />
      </Show>
      {/* a photobook brings prints on the walls */}
      <Show from={s2} to={s3}>
        {[[70, 30, 150, 190], [270, 30, 190, 150], [520, 30, 160, 200], [700, 30, 120, 160], [28, 330, 130, 170], [28, 580, 130, 170]].map(([x, y, w, h], i) => (
          <Block key={i} x={X + (x as number)} y={Y + (y as number) + 24} w={w as number} h={h as number} color="#F3ECDC" at={s2 + 3 + i * 3} seed={80 + i} lift={0.6} rotate={(i % 2 ? 1 : -1) * 1.2}>
            <div style={{ position: "absolute", left: "10%", top: "10%", right: "10%", bottom: "10%", background: `linear-gradient(${150 + i * 20}deg, #5d5a52, #cfc6b2)` }} />
          </Block>))}
        <Plinth x={X + 305} y={Y + 420} at={s2 + 20} c={S.oliveD} label="Photobook" />
        <Card x={X + 380} y={Y + 800} w={420} title="Week 13" sub="A photobook" at={s2 + 6} seed={72} rotate={1.5} />
      </Show>
      {/* the author is just sitting there */}
      <Show from={s3} to={9999}>
        <Block x={X + 250} y={Y + 440} w={360} h={130} color={S.walnutL} at={s3 + 2} seed={91} lift={1} />
        <Book x={X + 300} y={Y + 456} w={74} h={104} at={s3 + 10} seed={96} rotate={-6} label="" />
        <Block x={X + 470} y={Y + 466} w={46} h={46} color={S.paper} at={s3 + 12} seed={97} radius="50%" lift={0.5}><div style={{ position: "absolute", inset: "24%", borderRadius: "50%", background: "#4A301E" }} /></Block>
        <Person x={X + 430} y={Y + 590} s={1.25} c={S.burg} at={s3 + 6} seed={92} />
        <Person x={X + 150} y={Y + 720} s={1} c={S.olive} at={wf(b, "talking") + 2} seed={93} rotate={-12} />
        <Person x={X + 640} y={Y + 760} s={1} c={S.tobacco} at={wf(b, "whoever") + 2} seed={94} rotate={10} />
        <Person x={X + 470} y={Y + 880} s={0.9} c={S.brass} at={wf(b, "walks") + 2} seed={95} />
        <Card x={X + 40} y={Y + 80} w={470} title="Week 14" sub="The author, in the room" at={s3 + 4} seed={73} rotate={-1} />
      </Show>
      <Pool cx={540} cy={760} r={1300} dark={0.4} />
    </Push>
  );
};

/* ---------------- 9. Virgil, in his own words ---------------- */

const Virgil: React.FC<{ b: Beat }> = ({ b }) => {
  const w = 940, h = Math.round((w * 9) / 16);
  const frame = (
    <div style={{ position: "absolute", left: (W - w) / 2, top: Math.round(750 - h / 2), width: w, height: h, borderRadius: 36, overflow: "hidden", background: "#000" }}>
      <OffthreadVideo src={staticFile(VIRGIL_SRC)} startFrom={V_FROM} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
  return (
    <>
      <Ground color={S.white} kind="card" seed={9} />
      <Sequence from={0} durationInFrames={V_INTRO}><Freeze frame={0}>{frame}</Freeze></Sequence>
      <Sequence from={V_INTRO}>{frame}</Sequence>
    </>
  );
};

/* ---------------- 10. The point: two targets ---------------- */

const Target: React.FC<{ cx: number; cy: number; at: number; hit: 0 | 2; title: string; c: string; seed: number; children: React.ReactNode }> = ({ cx, cy, at, hit, title, c, seed, children }) => (
  <>
    {[230, 150, 72].map((r, i) => (
      <Block key={r} x={cx - r} y={cy - r} w={r * 2} h={r * 2} radius="50%" at={at + i * 4} seed={seed + i} lift={0.7} color={(2 - i) === hit ? c : i === 2 ? S.paper : S.oat} from={{ x: 0, y: -40, r: 0 }} />))}
    {children}
    <Print x={cx - 400} y={cy - 322} w={800} size={46} weight={500} color={S.paper} align="center" at={at + 10} seed={seed + 8}>{title}</Print>
  </>
);
const Point: React.FC<{ b: Beat }> = ({ b }) => {
  const m = wf(b, "Morioka");
  return (
    <Push b={b} amt={0.03}>
      <Ground color={S.oliveD} kind="linen" seed={10} />
      <Target cx={540} cy={560} at={0} hit={0} title="Most stores design the object" c={S.tobacco} seed={20}>
        <Block x={520} y={534} w={40} h={88} color={S.white} at={12} seed={30} lift={0.5} />
        <Block x={538} y={520} w={4} h={14} color={S.ink} at={12} seed={31} lift={0.1} />
        <Block x={527} y={486} w={26} h={40} color="#E7AD15" at={14} seed={32} lift={0.2} radius="50% 50% 50% 50% / 62% 62% 38% 38%" />
      </Target>
      <Target cx={540} cy={1180} at={m} hit={2} title="Morioka designs the room" c={S.terra} seed={40}>
        <Book x={510} y={1136} w={60} h={88} at={m + 14} seed={41} rotate={0} label="" />
      </Target>
      <Pool cx={540} cy={800} r={1200} dark={0.45} />
    </Push>
  );
};

/* ---------------- 11. The turn: the light narrows onto one book ---------------- */

const WARM_DARK = ["#34101A", "#2B1D14", "#3F4727", "#5A3A22"], WARM_MID = ["#6A7040", "#A74025", "#6E4524", "#7A2E2E", "#8A6E4B"], WARM_LIGHT = ["#D9CDB4", "#E6DAC0", "#C9B58A", "#B8924A"];
const warmPal = (c: string, k: number) => { const l = lum(c), a = l < 0.3 ? WARM_DARK : l < 0.62 ? WARM_MID : WARM_LIGHT; return a[Math.floor(rand(k * 5 + 3) * a.length)]; };
const Turn: React.FC<{ b: Beat }> = ({ b }) => {
  const one = wf(b, "only");
  const r = useKeys([[0, 1500], [wf(b, "books"), 1500], [one + 6, 210]]);
  const glow = useKeys([[0, 0], [one, 0], [one + 8, 1]]);
  return (
    <Push b={b} amt={0.045} x={0} y={-10}>
      <Ground color={S.burg} kind="felt" seed={11} />
      <PaperCase x={51} y={160} cols={3} rows={4} cw={320} ch={290} special={7} seed={9} labels={false}
        look={{ back: "#1E1410", frame: "#5A3A22", pal: warmPal, shade: "inset 0 10px 16px rgba(10,4,2,.6), inset 6px 0 10px rgba(10,4,2,.3)",
          lit: { glow: ["#FFF1CF", "#E8C98C", "#9C6B33"], stand: S.brass, book: S.book, shade: S.paper } }} />
      <Card x={680} y={1290} w={330} title="10,000 books" at={wf(b, "10")} rotate={-1.5} seed={13} />
      <AbsoluteFill style={{ opacity: glow, mixBlendMode: "screen", background: "radial-gradient(circle 230px at 540px 894px, rgba(255,214,140,.38), rgba(255,214,140,0) 100%)" }} />
      <Pool cx={540} cy={894} r={r} dark={0.78} />
      <InkPath d={loopPath(540, 894, 190, 170, 4)} color={S.terra} width={9} tool="pen" at={one + 14} dur={14} seed={14} />
    </Push>
  );
};

/* ---------------- 12. The landing: one photograph ---------------- */

const Landing: React.FC<{ b: Beat }> = ({ b }) => {
  const choose = wf(b, "choosing");
  const r = useKeys([[0, 520], [wf(b, "destination") + 10, 620], [choose, 760], [b.dur, 1250]]);
  const w = 820, h = Math.round((w * 808) / 1004);
  return (
    <Push b={b} amt={0.07}>
      <Ground color={S.linen} kind="linen" seed={12} />
      <Photo src="store/storefront.jpg" x={(W - w) / 2} y={Math.round(750 - h / 2)} w={w} h={h} bare at={wf(b, "destination") + 6} seed={14} />
      <Pool cx={540} cy={750} r={r} dark={0.5} />
    </Push>
  );
};

/* ---------------- assembly ---------------- */

const SCENES: Record<string, React.FC<{ b: Beat }>> = {
  "cold-open": ColdOpen, flex: Flex, problem: Problem, "usual-fix": UsualFix, jam: Jam, asterisk: Asterisk,
  morioka: Morioka, room: Room, virgil: Virgil, point: Point, turn: Turn, landing: Landing,
};

const fixWords = (t: string) =>
  t.replace(/ ,(\d)/g, ",$1").replace(/ %/g, "%").replace(/\s+-/g, "-").replace(/[.,;:]$/, "")
    .replace(/Yashiyuki/g, "Yoshiyuki").replace(/Jinza/g, "Ginza").replace(/LeBlot/g, "Abloh");

/** Subtitles: clause-sized chunks from the word timings. Virgil's beat is his own words, timed from the clip. */
export const chunks = (() => {
  const out: { text: string; at: number }[] = [];
  const glue = (w?: string) => !!w && /^[,%\-]/.test(w);
  TL.forEach((b) => {
    if (b.id === "virgil") {
      const c = b.from + V_INTRO, k = (s: number) => c + Math.round((s - V_FROM / FPS) * FPS);
      out.push({ text: "The designer Virgil Abloh once put it like this.", at: b.from });
      out.push({ text: "If I put this candle in an all-white gallery space,", at: k(7.7) });
      out.push({ text: "it looks like a piece of art.", at: k(11.16) });
      out.push({ text: "If I put it in a garage,", at: k(12.78) });
      out.push({ text: "it looks like a piece of trash.", at: k(14.9) });
      return;
    }
    let cur: string[] = [], start = 0;
    b.words.forEach((w, i) => {
      if (!cur.length) start = b.from + w.f;
      cur.push(w.w);
      const next = b.words[i + 1]?.w;
      let left = 0;
      for (let k2 = i + 1; k2 < b.words.length; k2++) { left++; if (/[.,?!:;]$/.test(b.words[k2].w)) break; }
      const punct = /[.,?!:;]$/.test(w.w) && !glue(next);
      const long = cur.length >= 6 && left > 2 && !glue(next);
      if (punct || long || i === b.words.length - 1) { out.push({ text: fixWords(cur.join(" ")), at: start }); cur = []; }
    });
  });
  return out;
})();

/** The lamp's vignette stays off while Virgil plays: he asked for plain white. */
const LampGate: React.FC = () => {
  const f = useCurrentFrame(), v = tl("virgil");
  const o = interpolate(f, [v.from - 4, v.from + 2, v.from + v.dur - 2, v.from + v.dur + 4], [1, 0, 0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: o }}><Lamp /></AbsoluteFill>;
};

const Studio: React.FC = () => {
  const v = tl("virgil");
  const gf = useCurrentFrame();
  const camLight = interpolate(gf, [v.from - 4, v.from + 2, v.from + v.dur - 2, v.from + v.dur + 4], [0.8, 0.15, 0.15, 0.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: S.walnut }}>
      <PaperDefs /><SystemsDefs /><MarksDefs />
      {/* voice-over: Kokoro everywhere except the clip, where it is Virgil's own voice */}
      <Sequence from={0} durationInFrames={v.from + V_INTRO}><Audio src={staticFile("one-book/vo/vo.wav")} /></Sequence>
      <Sequence from={v.from + V_INTRO} durationInFrames={V_CLIP}><Audio src={staticFile(VIRGIL_SRC)} startFrom={V_FROM} volume={3} /></Sequence>
      <Sequence from={v.from + V_INTRO + V_CLIP}><Audio src={staticFile("one-book/vo/vo.wav")} startFrom={orig.from + orig.dur} /></Sequence>
      <LightCtx.Provider value="studio">
        <RGBSplit variant="lens" px={1.0} kickAt={TL.map((b) => b.from)} kickPx={2}>
          <OverheadCamera light={camLight}>
            {TL.map((b) => {
              const Sc = SCENES[b.id];
              return <Sequence key={b.id} from={b.from} durationInFrames={b.dur} name={b.id}><Sc b={b} /></Sequence>;
            })}
          </OverheadCamera>
        </RGBSplit>
      </LightCtx.Provider>
      <LampGate />
      {chunks.map((c, i) => <StudioSubtitle key={i} text={c.text} at={c.at} until={chunks[i + 1]?.at ?? STUDIO_TOTAL} />)}
      <Grain opacity={0.05} />
    </AbsoluteFill>
  );
};

export const OneBookStudioComp: React.FC = () => (
  <Composition id="OneBookStudio" component={Studio} durationInFrames={STUDIO_TOTAL} fps={FPS} width={W} height={H} />
);

void SPINE; void brand; void PaperPiece;
