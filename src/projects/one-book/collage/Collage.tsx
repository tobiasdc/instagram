// "Why does this bookstore only sell one book?", the Collage cut.
// Flat collage: cut paper, printed grain, real halftone photographs, marbled ink. No light, no vignette, no shadows, no filmed props.
// Each setting has its own colour combination, taken from four collage references (see kit.tsx, PAL).
// Round 2 (D-228 to D-233): safe zones (IG UI), a hook on frame 0, a clearer flex scene, 100-shopper panels for the jam study,
// a 9:16 Virgil on a grid, clause-sized subtitles, Söhne Kräftig only, and sound (one mastered mix, see scripts/collage-audio.py).
import React from "react";
import { AbsoluteFill, Audio, Composition, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FPS, W, H, fonts } from "../../../style/theme";
import { PaperDefs } from "../../../style/paper";
import { SystemsDefs } from "../../../style/systems";
import { MarksDefs, loopPath } from "../../../style/marks";
import { RGBSplit, Grain } from "../../../style/surface";
import { rand, stepped } from "../../../style/time";
import { Beat } from "../timing";
import { TL, TOTAL, wf, tl, chunks, VIRGIL_SRC, V_FROM, V_INTRO, V_CLIP, OBeat } from "./timeline";
import { PAL, BOOK, BOOK_SPINE, KRAFTIG, Ground, Push, useKeys, Show, Cut, Duo, Photo, Dot, T, Tag, Line, Book, Person, CollageSubtitle, SubPal } from "./kit";

export const COLLAGE_TOTAL = TOTAL;
export const MIX_SRC = "one-book/collage/mix.mp3";

/** Safe box for Instagram's UI (style/04): nothing that matters above y 215, below 1290, right of 950. Captions live at 1330. */
export const SX = 70;

/** Put a group of absolutely placed pieces into the safe box without redrawing them. */
const Fit: React.FC<{ tx?: number; ty?: number; s?: number; children: React.ReactNode }> = ({ tx = 0, ty = 0, s = 1, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${s})` }}>{children}</div>
);

/** A centred line of type inside a piece of paper. */
export const Label: React.FC<{ size: number; color: string; align?: "center" | "left"; pad?: number; children: React.ReactNode }> = ({ size, color, align = "center", pad = 0, children }) => (
  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: align === "center" ? "center" : "flex-start", paddingLeft: pad, fontFamily: fonts.sans, fontWeight: KRAFTIG,
    fontSize: size, letterSpacing: "-0.02em", color, whiteSpace: "nowrap" }}>{children}</div>
);

export const NO_SLIDE = { x: 0, y: 0, r: 0 };

/* ---------------- 1. The hook (frame 0) and the loop: olive, red, cream (reference 1) ---------------- */

/** The first frame and the last frame are the same picture, so the reel loops. `t` is the frame the picture is set down. */
export const Hero: React.FC<{ t?: number; tokyo?: number }> = ({ t = 0, tokyo }) => {
  const P = PAL.A, k = 780 / 900, SRC = "store/storefront-halftone.png";
  // the storefront photograph, cut into strips and set slightly out of register
  const strips: [number, number, number, number, number, string, number][] = [
    [90, 0, 150, 300, 560, P.cream, 0], [315, 150, 170, 330, 520, P.red, 60], [480, 320, 210, 270, 600, P.cream, 0], [660, 530, 160, 320, 500, P.pink, 40], [815, 690, 210, 290, 560, P.red, 30],
  ];
  return (
    <>
      <Ground color={P.ground} />
      <Fit tx={-7} ty={225} s={0.86}>
        <Cut x={236} y={250} w={62} h={610} color={P.cream} rotate={3} at={t} seed={22} from={NO_SLIDE} />
        {strips.map(([x, sx, sw, top, h, paper, sy], i) => (
          <Duo key={i} src={SRC} x={x} y={top} w={Math.round(sw * k)} h={h} paper={paper} ink={P.ink} view={{ x: sx, y: sy, w: sw }} at={t} seed={30 + i} from={NO_SLIDE} />
        ))}
        <Cut x={640} y={250} w={74} h={520} color={P.ink} alpha={0.55} multiply rotate={-4} at={t} seed={23} from={NO_SLIDE} />
        <Cut x={120} y={900} w={600} h={34} color={P.ink} rotate={2} at={t} seed={24} from={NO_SLIDE} />
      </Fit>
      <Dot x={801} y={392} r={30} color={P.red} at={t} seed={26} />
      <Book x={650} y={640} w={290} h={400} rotate={-4} at={t} seed={5} from={NO_SLIDE} />
      <Tag x={SX} y={235} bg={P.cream} ink={P.ink} size={52} at={t} seed={20} from={NO_SLIDE}>Why does this bookstore<br />only sell one book?</Tag>
      <T x={SX} y={1058} size={205} color={P.cream} at={t} seed={21} from={NO_SLIDE}>One book.</T>
      <Tag x={80} y={925} bg={P.cream} ink={P.ink} size={42} at={tokyo ?? t} seed={29} from={tokyo === undefined ? NO_SLIDE : undefined}>Ginza, Tokyo</Tag>
    </>
  );
};

/** Tobias on camera (D-237): his own shot of that take, full frame, sitting in a cream paper border with a scissor edge so it is part of the collage. */
const Cam: React.FC<{ b: Beat; paper: string; seed?: number }> = ({ b, paper, seed = 2 }) => {
  const cam = (b as OBeat).cam!;
  return (
    <AbsoluteFill style={{ background: paper }}>
      <div style={{ position: "absolute", inset: 20, overflow: "hidden", filter: `url(#cut-${seed % 6})` }}>
        <OffthreadVideo src={staticFile(cam.file)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.05) saturate(1.04)" }} />
      </div>
    </AbsoluteFill>
  );
};

/** He says the line on camera; on "one book" the collage lands. */
const ColdOpen: React.FC<{ b: Beat }> = ({ b }) => {
  const cut = Math.max(12, wf(b, "one") - 2);
  return (
    <>
      <Sequence from={0} durationInFrames={cut}><Cam b={b} paper={PAL.A.cream} seed={1} /></Sequence>
      <Sequence from={cut}><Push dur={b.dur - cut} amt={0.03}><Hero t={0} tokyo={6} /></Push></Sequence>
    </>
  );
};

/* ---------------- 2. The flex: one book, one week, half the itineraries. Red, cream, tan, grid (reference 3) ---------------- */

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const Itinerary: React.FC<{ x: number; y: number; lit: boolean; at: number; litAt: number; seed: number }> = ({ x, y, lit, at, litAt, seed }) => {
  const P = PAL.C;
  return (
    <>
      <Cut x={x} y={y} w={160} h={190} color={P.cream} at={at} seed={seed} rotate={(rand(seed) - 0.5) * 3}>
        {[0, 1, 2].map((i) => (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: 20, top: 108 + i * 26, width: 12, height: 12, borderRadius: 6, background: P.ink }} />
            <div style={{ position: "absolute", left: 44, top: 109 + i * 26, width: 98 - i * 20, height: 10, background: P.tan }} />
          </React.Fragment>
        ))}
        {!lit && <div style={{ position: "absolute", left: 20, top: 18, width: 58, height: 76, background: P.tan, opacity: 0.45 }} />}
      </Cut>
      {lit && <Book x={x + 20} y={y + 18} w={58} h={76} label="" at={litAt} seed={seed + 40} rotate={-3} />}
    </>
  );
};
const Flex: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.C, one = wf(b, "one", 1), some = wf(b, "somehow"), half = wf(b, "half"), design = wf(b, "Design"), tokyo = wf(b, "Tokyo");
  const litSet = new Set([0, 2, 4, 6, 8]);   // five of ten
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      {/* one week: seven days */}
      {DAYS.map((d, i) => (
        <Cut key={i} x={82 + i * 124} y={250} w={112} h={150} color={P.cream} at={i * 2} seed={10 + i} rotate={(rand(i + 3) - 0.5) * 3}><Label size={68} color={P.ink}>{d}</Label></Cut>
      ))}
      {/* one book, the whole week */}
      <Cut x={82} y={430} w={856} h={130} color={BOOK} at={one} seed={30} from={{ x: -700, y: 0, r: 0 }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 26, background: BOOK_SPINE }} />
        <Label size={72} color={P.ink} align="left" pad={62}>One book, all week</Label>
      </Cut>
      {/* half the design world's itineraries */}
      <T x={SX} y={622} size={62} color={P.cream} at={some} seed={31}>Half the design world's<br />Tokyo itineraries</T>
      {Array.from({ length: 10 }).map((_, i) => (
        <Itinerary key={i} x={SX + (i % 5) * 180} y={800 + Math.floor(i / 5) * 205} lit={litSet.has(i)} at={wf(b, "half") - 6 + i * 2} litAt={design + Math.floor(i / 2) * 3} seed={50 + i} />
      ))}
      <Tag x={SX} y={1218} bg={P.ink} ink={P.cream} size={40} at={tokyo} seed={32}>Morioka Shoten is on half of them</Tag>
      <Dot x={1010} y={300} r={30} color={P.dark} at={half} seed={33} />
    </Push>
  );
};

/* ---------------- 3. The problem: deep green, marbled orange and mustard (reference 2) ---------------- */

const Problem: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.B, base = 1180, top = 540;
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <T x={110} y={238} size={64} color={P.cream} at={wf(b, "bookstores")} seed={4}>Bookstores in Japan</T>
      <Cut x={190} y={top} w={300} h={base - top} tex="orange-lite" at={wf(b, "Japan")} seed={5} from={{ x: 0, y: 90, r: 0 }} />
      <T x={160} y={382} size={150} color={P.cream} at={wf(b, "21")} seed={6}>21,000</T>
      <Cut x={590} y={860} w={300} h={base - 860} tex="mustard-lite" at={wf(b, "Today")} seed={7} from={{ x: 0, y: 90, r: 0 }} />
      <Cut x={110} y={base} w={860} h={10} color={P.cream} at={0} seed={8} from={{ x: -300, y: 0, r: 0 }} />
      <T x={236} y={base + 34} size={52} color={P.cream} at={wf(b, "century")} seed={9}>2000</T>
      <T x={630} y={base + 34} size={52} color={P.cream} at={wf(b, "Today")} seed={10}>Today</T>
      <Line d={`M 500 552 L 930 552 L 930 850`} color={P.cream} width={8} at={wf(b, "about")} dur={10} seed={11} dots={[[500, 552], [930, 850]]} dotR={14} />
      <T x={520} y={690} size={74} color={P.cream} at={wf(b, "half")} seed={12}>about half</T>
      <Dot x={1000} y={330} r={30} color={P.cream} at={wf(b, "Japan") + 6} seed={13} />
      <Dot x={50} y={1000} r={24} color={P.orange} at={wf(b, "21") + 4} seed={14} />
    </Push>
  );
};

/* ---------------- 4. The usual fix: more titles, more shelves, more stuff at the till. Blue, orange, teal (reference 4) ---------------- */

export type Spine = { x: number; y: number; w: number; h: number; c: string; band: string; lean: number; label: boolean; row: number };
const makeShelf = (): Spine[] => {
  const D = PAL.D, cols = [D.orange, D.teal, D.navy, D.cream, D.sky, "#4A90D9", D.deep, "#8BBBE8"], bands = [D.cream, D.navy, D.yellow, D.orange];
  const out: Spine[] = [];
  for (let r = 0; r < 4; r++) {
    let x = 78, i = 0;
    const base = 250 + r * 190 + 175;
    while (x < 925) {
      if (r === 0 && x > 470 && x < 600) { x = 600; continue; }   // the room the one book is standing in
      const w = 26 + rand(r * 50 + i) * 28, h = 100 + rand(r * 50 + i + 9) * 66;
      out.push({ x, y: base - h, w, h, c: cols[Math.floor(rand(r * 50 + i + 3) * cols.length)], band: bands[Math.floor(rand(r * 50 + i + 5) * bands.length)], lean: i % 9 === 8 ? 6 : 0, label: rand(r * 50 + i + 7) > 0.55, row: r });
      x += w + 4; i++;
    }
  }
  return out;
};
export const SHELF = makeShelf();
export const UsualFix: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.D;
  const t1 = wf(b, "More"), t2 = wf(b, "more", 1), t3 = wf(b, "more", 2);
  const n0 = SHELF.filter((q) => q.row === 0).length;
  const sp = (s: Spine, i: number) => {
    const at = s.row === 0 ? t1 + i : t2 + Math.floor((i - n0) / 3);   // row one fills a spine a frame, the other three three a frame
    return (
      <Cut key={i} x={s.x} y={s.y} w={s.w} h={s.h} color={s.c} rotate={s.lean} at={at} seed={i + 300} rough={false} from={{ x: 0, y: -40, r: 0 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: s.h * 0.14, height: 9, background: s.band }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: s.h * 0.78, height: 9, background: s.band }} />
        {s.label && <div style={{ position: "absolute", left: s.w * 0.2, right: s.w * 0.2, top: s.h * 0.4, height: s.h * 0.2, background: P.cream, opacity: 0.9 }} />}
      </Cut>
    );
  };
  const items: { x: number; w: number; h: number; bg: string; rot?: number; flame?: boolean }[] = [
    { x: 88, w: 112, h: 98, bg: P.teal }, { x: 222, w: 66, h: 80, bg: P.cream }, { x: 312, w: 56, h: 112, bg: P.orange, flame: true },
    { x: 392, w: 100, h: 72, bg: P.sky, rot: -7 }, { x: 512, w: 70, h: 102, bg: stripesBg(P.cream, P.navy) }, { x: 604, w: 102, h: 84, bg: dotsBg(P.teal, P.cream), rot: 5 },
  ];
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      {/* the shelf: planks, then spines */}
      {[0, 1, 2, 3].map((r) => <Cut key={r} x={70} y={250 + r * 190 + 175} w={880} h={16} color={P.deep} at={r * 2} seed={r + 280} rough={false} from={{ x: -200, y: 0, r: 0 }} />)}
      <Book x={487} y={250 + 175 - 172} w={112} h={172} at={0} seed={6} rotate={-2} label="" from={NO_SLIDE} />
      {SHELF.map(sp)}
      {/* the till: more stuff at the checkout */}
      <Cut x={60} y={1148} w={900} h={20} color={P.navy} at={t3} seed={290} rough={false} from={{ x: 0, y: 90, r: 0 }} />
      <Cut x={70} y={1166} w={880} h={124} color={P.deep} at={t3} seed={291} rough={false} from={{ x: 0, y: 90, r: 0 }} />
      {items.map((it, i) => (
        <React.Fragment key={i}>
          <Cut x={it.x} y={1148 - it.h} w={it.w} h={it.h} bg={it.bg} rotate={it.rot ?? 0} at={t3 + 3 + i * 3} seed={310 + i} />
          {it.flame && <Cut x={it.x + it.w / 2 - 12} y={1148 - it.h - 38} w={24} h={40} color={P.cream} shape="drop" at={t3 + 6 + i * 3} seed={330} rough={false} />}
        </React.Fragment>
      ))}
      <Cut x={752} y={1016} w={170} h={132} color={P.ink} at={t3 + 21} seed={340}>
        <div style={{ position: "absolute", left: 16, top: 16, right: 16, height: 46, background: P.cream }} />
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 16 + i * 52, top: 78 + (i % 2) * 6, width: 40, height: 34, background: P.orange }} />)}
      </Cut>
    </Push>
  );
};
function stripesBg(a: string, c: string) { return `repeating-linear-gradient(90deg, ${a} 0 12px, ${c} 12px 24px)`; }
function dotsBg(a: string, c: string) { return `radial-gradient(${c} 30%, transparent 32%) 0 0 / 22px 22px, ${a}`; }

/* ---------------- 5. The jam study: 100 shoppers per panel. Olive, red, cream (reference 1) ---------------- */

export const Jar: React.FC<{ x: number; y: number; w: number; h: number; c: string; at: number; seed: number; lid: string; label: string }> = ({ x, y, w, h, c, at, seed, lid, label }) => (
  <Cut x={x} y={y} w={w} h={h} color={c} at={at} seed={seed} rough={false} round={`${w * 0.14}px ${w * 0.14}px ${w * 0.2}px ${w * 0.2}px`} from={{ x: 0, y: -50, r: 0 }}>
    <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: 0, height: h * 0.2, background: lid }} />
    <div style={{ position: "absolute", left: w * 0.2, right: w * 0.2, top: h * 0.45, height: h * 0.3, background: label }} />
  </Cut>
);

/** 100 shoppers, ten by ten. `lit` of them bought a jar. Same size grid in both panels, so a tenfold jump looks like a tenfold jump. */
export const Crowd: React.FC<{ x: number; y: number; lit: number; at: number; litAt: number; seed: number; on: string; off: string }> = ({ x, y, lit, at, litAt, seed, on, off }) => {
  const f = useCurrentFrame();
  const order = React.useMemo(() => Array.from({ length: 100 }, (_, i) => i).sort((a, b) => rand(seed + a) - rand(seed + b)), [seed]);
  const rank = (i: number) => order.indexOf(i);
  return (
    <>
      {Array.from({ length: 100 }).map((_, i) => {
        if (f < at + Math.floor(i / 3)) return null;
        const r = rank(i), isLit = r < lit, t = litAt + Math.floor(r * (lit > 10 ? 0.85 : 4));
        const on_ = isLit && f >= t, pop = on_ ? (stepped(f - t, 2) < 2 ? 1.5 : 1.25) : 1;
        const c = on_ ? on : off;
        return (
          <div key={i} style={{ position: "absolute", left: x + (i % 10) * 36, top: y + Math.floor(i / 10) * 36, width: 28, height: 32, transform: `scale(${pop})` }}>
            <div style={{ position: "absolute", left: 7, top: 0, width: 14, height: 14, borderRadius: 7, background: c }} />
            <div style={{ position: "absolute", left: 1, top: 15, width: 26, height: 17, borderRadius: "13px 13px 3px 3px", background: c }} />
          </div>
        );
      })}
    </>
  );
};

const Jam: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.A, f = useCurrentFrame();
  const jam = [P.red, P.red, P.dark, P.pink, P.red, P.ink];
  const tTable = wf(b, "jam"), a24 = wf(b, "24"), a6 = wf(b, "6"), p3 = wf(b, "3"), p30 = wf(b, "30");
  const shift = useKeys([[0, 270], [a24 - 4, 270], [a24, 0]]);   // the table sits in the middle until the study's numbers arrive
  const YA = 235, YB = 743;
  const panel = (y0: number, tag: string, n: number, at: number, pct: string, litN: number, numAt: number, seed: number, block: string) => (
    <>
      <Tag x={SX} y={y0 + 4} bg={P.cream} ink={P.ink} size={44} at={at} seed={seed}>{tag}</Tag>
      <Cut x={480} y={y0} w={470} h={108} color={block} at={numAt} seed={seed + 1} from={{ x: 80, y: 0, r: 0 }} />
      <T x={500} y={y0 + 6} size={92} color={P.cream} at={numAt + 1} seed={seed + 2}>{pct}</T>
      <T x={n === 24 ? 690 : 728} y={y0 + 12} size={36} color={P.cream} at={numAt + 2} seed={seed + 3} lh={1.12}>100 shoppers<br />bought a jar</T>
      <Crowd x={530} y={y0 + 120} lit={litN} at={at + 4} litAt={numAt} seed={seed + 10} on={P.cream} off={P.dark} />
    </>
  );
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      {/* the question */}
      <Show to={tTable}>
        <T x={SX} y={250} size={64} color={P.pink} at={wf(b, "famous")} seed={3}>A famous experiment</T>
        <T x={SX} y={400} size={124} color={P.cream} at={wf(b, "more")} seed={4}>More choice,</T>
        <T x={SX} y={540} size={124} color={P.cream} at={wf(b, "buy")} seed={5}>buy less?</T>
        <Tag x={SX} y={760} bg={P.cream} ink={P.ink} size={44} at={wf(b, "2000")} seed={7} rotate={-1}>Published 2000</Tag>
        <Jar x={690} y={730} w={150} h={200} c={P.red} lid={P.ink} label={P.cream} at={wf(b, "choice")} seed={8} />
        <Jar x={600} y={800} w={110} h={150} c={P.pink} lid={P.ink} label={P.cream} at={wf(b, "choice") + 3} seed={9} />
        <Jar x={850} y={790} w={104} h={140} c={P.dark} lid={P.ink} label={P.pink} at={wf(b, "choice") + 6} seed={10} />
      </Show>
      {/* the table: 24 flavors, then 6 */}
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transform: `translateX(${shift}px)` }}>
        <Show from={tTable}>
          {Array.from({ length: 24 }).map((_, i) => <Jar key={i} x={78 + (i % 6) * 62} y={YA + 128 + Math.floor(i / 6) * 74} w={54} h={66} c={jam[(i * 5) % 6]} lid={P.ink} label={i % 2 ? P.cream : P.pink} at={tTable + Math.round(i * 0.9)} seed={i + 50} />)}
          <Cut x={70} y={YA + 422} w={380} h={14} color={P.cream} at={tTable} seed={60} rough={false} from={{ x: -200, y: 0, r: 0 }} />
        </Show>
      </div>
      {f >= a24 - 4 && panel(YA, "24 flavors", 24, a24 - 2, "3%", 3, p3, 100, P.dark)}
      {/* 6 flavors: fewer, bigger jars, the same hundred shoppers */}
      {Array.from({ length: 6 }).map((_, i) => <Jar key={i} x={78 + (i % 3) * 126} y={YB + 128 + Math.floor(i / 3) * 146} w={114} h={134} c={jam[(i * 2 + 1) % 6]} lid={P.ink} label={P.cream} at={a6 + i * 2} seed={i + 90} />)}
      <Cut x={70} y={YB + 416} w={380} h={14} color={P.cream} at={a6} seed={61} rough={false} from={{ x: -200, y: 0, r: 0 }} />
      {f >= a6 - 4 && panel(YB, "6 flavors", 6, a6 - 2, "30%", 30, p30, 200, P.red)}
    </Push>
  );
};

/* ---------------- 6. Empty-handed: red, cream (reference 3) ---------------- */

const Asterisk: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.C, e = wf(b, "empty"), study = wf(b, "study"), rep = wf(b, "replicate");
  const glyph = (ch: string, x: number, dir: number) => (
    <Show from={e}>
      <GlyphIn at={e} ch={ch} x={x} dir={dir} />
    </Show>
  );
  return (
    <Push dur={b.dur} amt={0.04}>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      {/* the footnote: "that study has been hard to replicate" */}
      <Show to={e - 2}>
        <GlyphIn at={study} ch="*" x={330} dir={0} top={640} />
        <Tag x={300} y={400} bg={P.cream} ink={P.ink} size={64} at={rep} seed={21} rotate={-2}>hard to replicate</Tag>
      </Show>
      {/* the empty-handed line */}
      <Tag x={330} y={340} bg={P.ink} ink={P.cream} size={78} at={wf(b, "bookstore")} seed={8}>in the bag</Tag>
      {glyph("[", 170, -1)}{glyph("]", 690, 1)}
      <Dot x={130} y={250} r={34} color={P.dark} at={e + 4} seed={9} />
      <Dot x={1010} y={1180} r={42} color={P.tan} at={e + 6} seed={10} />
    </Push>
  );
};
const GlyphIn: React.FC<{ at: number; ch: string; x: number; dir: number; top?: number }> = ({ at, ch, x, dir, top = 470 }) => {
  const f = useCurrentFrame();
  const k = Math.max(0, 1 - stepped(f - at, 2) / 6);
  return <div style={{ position: "absolute", left: x, top, fontFamily: fonts.sans, fontWeight: KRAFTIG, fontSize: 620, lineHeight: 1, color: PAL.C.cream, transform: `translate(${dir * 260 * k}px, 0)`, filter: "url(#cut-3)" }}>{ch}</div>;
};

/* ---------------- 7. Enter Morioka: blue, yellow routed lines (reference 4) ---------------- */

const Morioka: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.D;
  const t = { man: wf(b, "Morioka"), y15: wf(b, "2015"), shop: wf(b, "opened"), ginza: wf(b, "Jinza"), bld: wf(b, "building") - 8, b29: wf(b, "1929"), idea: wf(b, "His"), room: wf(b, "single"), book: wf(b, "book") };
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      {/* act 1: where and when */}
      <Show to={t.idea}>
        <Tag x={SX} y={232} bg={P.cream} ink={P.ink} size={48} at={t.man} seed={6}>Yoshiyuki Morioka</Tag>
        <Tag x={SX} y={322} bg={P.yellow} ink={P.ink} size={38} at={t.man + 8} seed={16}>Bookseller</Tag>
        <Duo src="store/storefront-halftone.png" x={540} y={850} w={410} h={420} paper={P.cream} ink={P.deep} view={{ x: 120, y: 0, w: 560 }} rotate={1.5} at={t.shop - 6} seed={11} />
        <Tag x={560} y={1150} bg={P.deep} ink={P.yellow} size={84} at={t.y15} seed={8} rotate={-2}>2015</Tag>
        <Duo src="map-ginza-1946-ink.png" x={SX} y={410} w={880} h={390} paper={P.orange} ink={P.deep} view={{ x: 160, y: 290, w: 960 }} rotate={-0.6} at={t.ginza - 8} seed={7} />
        <Tag x={90} y={430} bg={P.cream} ink={P.ink} size={44} at={t.ginza} seed={17}>Ginza</Tag>
        <Duo src="store/building-halftone.png" x={SX} y={850} w={420} h={420} paper={P.cream} ink={P.deep} rotate={-1.5} at={t.bld} seed={9} />
        <Tag x={90} y={1170} bg={P.deep} ink={P.yellow} size={84} at={t.b29} seed={10} rotate={2}>1929</Tag>
        <Line d="M 740 800 L 740 826 L 280 826 L 280 850" color={P.yellow} width={10} at={t.bld - 4} dur={8} seed={14} dots={[[740, 800], [280, 850]]} dotR={13} />
      </Show>
      {/* act 2: a single room, a single book */}
      <Show from={t.idea}>
        <Tag x={SX} y={236} bg={P.cream} ink={P.ink} size={56} at={t.room} seed={21}>One room</Tag>
        <Duo src="store/room-halftone.png" x={SX} y={336} w={420} h={760} paper={P.sky} ink={P.deep} rotate={-1} at={t.idea + 2} seed={22} />
        <Tag x={540} y={236} bg={P.yellow} ink={P.ink} size={56} at={t.book} seed={23}>One book</Tag>
        <Cut x={540} y={336} w={410} h={760} color={P.deep} at={t.idea + 6} seed={24} from={{ x: 120, y: 0, r: 0 }} />
        <Book x={600} y={500} w={290} h={410} rotate={3} at={t.book} seed={25} />
        <Line d="M 280 1096 L 280 1186 L 745 1186 L 745 1096" color={P.yellow} width={10} at={t.book - 2} dur={12} seed={26} dots={[[280, 1096], [745, 1096]]} dotR={13} />
      </Show>
    </Push>
  );
};

/* ---------------- 8. The room changes: deep green, orange, mustard, cream (reference 2) ---------------- */

export type RoomCues = { rb: number; s1: number; s2: number; s3: number; bk: number; ceramics: number; talking: number; whoever: number; walks: number };
export const Room: React.FC<{ b: Beat; cues?: Partial<RoomCues> }> = ({ b, cues }) => {
  const P = PAL.B;
  const q: RoomCues = { rb: wf(b, "rebuilds"), s1: wf(b, "cookbook") - 8, s2: wf(b, "photo") - 8, s3: wf(b, "Sometimes") - 4, bk: wf(b, "book"),
    ceramics: wf(b, "ceramics"), talking: wf(b, "talking"), whoever: wf(b, "whoever"), walks: wf(b, "walks"), ...cues };
  const { rb, s1, s2, s3, bk } = q;
  const X = 90, Y = 250, RW = 840, RH = 960;
  const Plinth: React.FC<{ x: number; y: number; at: number; c: string; spine?: string; rotate?: number }> = ({ x, y, at, c, spine = "#C8570F", rotate = 0 }) => (
    <>
      <Cut x={x} y={y} w={250} h={250} color={P.cream} at={at} seed={at + 3} rotate={rotate} />
      <Book x={x + 52} y={y + 22} w={146} h={206} at={at + 2} seed={at + 1} rotate={rotate} color={c} spine={spine} label="" />
    </>
  );
  const week = (txt: string, at: number, seed: number) => <Tag x={X + 30} y={Y + 34} bg={P.cream} ink={P.ink} size={40} at={at} seed={seed} rotate={-1}>{txt}</Tag>;
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Cut x={X - 12} y={Y - 12} w={RW + 24} h={24} color={P.cream} at={0} seed={31} from={{ x: 0, y: -60, r: 0 }} />
      <Cut x={X - 12} y={Y - 12} w={24} h={RH + 24} color={P.cream} at={2} seed={32} from={{ x: -60, y: 0, r: 0 }} />
      <Cut x={X + RW - 12} y={Y - 12} w={24} h={RH + 24} color={P.cream} at={4} seed={33} from={{ x: 60, y: 0, r: 0 }} />
      <Cut x={X - 12} y={Y + RH - 12} w={(RW - 230) / 2 + 12} h={24} color={P.cream} at={6} seed={34} from={{ x: 0, y: 60, r: 0 }} />
      <Cut x={X + RW / 2 + 115} y={Y + RH - 12} w={(RW - 230) / 2 + 12} h={24} color={P.cream} at={8} seed={35} from={{ x: 0, y: 60, r: 0 }} />
      <T x={X + RW / 2 - 60} y={Y + RH + 30} size={42} color={P.cream} w={120} align="center" at={10} seed={36}>door</T>

      {/* week 10: a novel on its plinth. Then the room rebuilds: shelves, a table and a new book arrive piece by piece */}
      <Show to={rb}>
        <Plinth x={X + 295} y={Y + 330} at={bk} c={P.orange} />
        {week("Week 10 · A novel", bk, 70)}
      </Show>
      <Show from={rb} to={s1}>
        <Plinth x={X + 470} y={Y + 170} at={rb + 2} c={P.mustard} spine="#A8730C" rotate={4} />
        {[0, 1, 2].map((i) => <Cut key={i} x={X + 40} y={Y + 440 + i * 96} w={300} h={44} color={P.cream} at={rb + 4 + i * 6} seed={41 + i} from={{ x: -160, y: 0, r: 0 }} />)}
        <Cut x={X + 430} y={Y + 520} w={250} h={250} color={P.cream} shape="ellipse" at={rb + 14} seed={44} />
        <Book x={X + 510} y={Y + 590} w={90} h={116} at={rb + 20} seed={45} rotate={-8} label="" />
        {week("Week 11 · Essays", rb, 71)}
      </Show>

      {/* week 12: a cookbook brings ceramics */}
      <Show from={s1} to={s2}>
        <Cut x={X + 150} y={Y + 400} w={540} h={160} tex="orange" at={s1 + 2} seed={51} />
        {([[210, 456, 50, P.cream], [300, 486, 38, P.mustard], [390, 452, 48, P.ink], [480, 490, 36, P.cream], [570, 456, 50, P.mustard], [650, 486, 34, P.ink]] as [number, number, number, string][]).map(([x, y, r, c], i) => (
          <Dot key={i} x={X + x} y={Y + y + 20} r={r} color={c} at={q.ceramics - 8 + i * 3} seed={60 + i} />))}
        <Plinth x={X + 295} y={Y + 640} at={s1 + 22} c={P.mustard} spine="#A8730C" />
        {week("Week 12 · Cookbook", s1 + 4, 72)}
      </Show>

      {/* week 13: a photobook brings prints on the walls */}
      <Show from={s2} to={s3}>
        {([[70, 110, 150, 190, "store/storefront-halftone.png"], [270, 110, 190, 150, "store/lamp-halftone.png"], [510, 110, 160, 200, "store/desk-halftone.png"], [690, 110, 110, 150, "store/roundwindow-halftone.png"], [28, 400, 130, 170, "store/door-night-halftone.png"], [680, 400, 130, 170, "store/facade-small-halftone.png"], [28, 620, 130, 170, "store/room-visitor-halftone.png"], [680, 620, 130, 170, "store/building-halftone.png"]] as [number, number, number, number, string][]).map(([x, y, w, h, src], i) => (
          <Duo key={i} src={src} x={X + x} y={Y + y} w={w} h={h} paper={P.cream} ink={P.ink} rotate={(i % 2 ? 1 : -1) * 1.5} at={s2 + 3 + i * 3} seed={80 + i} />))}
        <Plinth x={X + 295} y={Y + 470} at={s2 + 20} c={P.leaf} spine="#1F5B3B" />
        {week("Week 13 · Photobook", s2 + 6, 73)}
      </Show>

      {/* week 14: the author is in the room */}
      <Show from={s3}>
        <Cut x={X + 230} y={Y + 380} w={380} h={130} tex="mustard" at={s3 + 2} seed={91} />
        <Book x={X + 280} y={Y + 394} w={74} h={104} at={s3 + 10} seed={96} rotate={-6} label="" />
        <Dot x={X + 500} y={Y + 450} r={24} color={P.cream} at={s3 + 12} seed={97} />
        <Person x={X + 420} y={Y + 560} s={1.3} head={P.cream} body={P.orange} tex="orange" at={s3 + 6} seed={92} />
        <Person x={X + 150} y={Y + 690} s={1.1} head={P.cream} body={P.mustard} at={q.talking + 2} seed={93} rotate={-12} />
        <Person x={X + 640} y={Y + 720} s={1.1} head={P.cream} body={P.leaf} at={q.whoever + 2} seed={94} rotate={10} />
        <Person x={X + 440} y={Y + 830} s={1} head={P.cream} body={P.cream} at={q.walks + 2} seed={95} />
        {week("Week 14 · The author", s3 + 4, 74)}
      </Show>
    </Push>
  );
};

/* ---------------- 9. Virgil, in his own words: a 9:16 clip on the red grid, the words set big beside it ---------------- */

const CLIP = { x: 240, y: 222, w: 600, h: 1067 };
/** Upright type turned on its side: centred on (cx, cy), reading bottom to top (rot -90) or top to bottom (rot 90). */
const VText: React.FC<{ cx: number; cy: number; size: number; color: string; rot: number; children: React.ReactNode }> = ({ cx, cy, size, color, rot, children }) => (
  <div style={{ position: "absolute", left: cx - 600, top: cy - size / 2, width: 1200, textAlign: "center", fontFamily: fonts.sans, fontWeight: KRAFTIG, fontSize: size, lineHeight: 1, letterSpacing: "-0.03em", color, whiteSpace: "nowrap", transform: `rotate(${rot}deg)` }}>{children}</div>
);
const Virgil: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.C;
  const L = (s: number) => V_INTRO + Math.round((s - V_FROM / FPS) * FPS);
  const tGal = L(7.7), tArt = L(11.16), tGar = L(12.78), tTrash = L(14.9);
  // stepped punch-ins on his words: in on "gallery", tighter on "art", back out for "garage", tightest on "trash"
  const sc = useKeys([[0, 1], [tGal - 2, 1], [tGal + 2, 1.08], [tArt - 4, 1.08], [tArt, 1.2], [tGar - 4, 1.2], [tGar, 1.0], [tTrash - 4, 1.0], [tTrash, 1.22]]);
  const clip = (s: number) => (
    <div style={{ position: "absolute", left: CLIP.x, top: CLIP.y, width: CLIP.w, height: CLIP.h, borderRadius: 26, overflow: "hidden", background: "#000" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${s})`, transformOrigin: "50% 36%" }}>
        <OffthreadVideo src={staticFile(VIRGIL_SRC)} startFrom={V_FROM} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "53% 50%", filter: "contrast(1.06) saturate(1.05)" }} />
      </div>
    </div>
  );
  return (
    <>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      <Cut x={CLIP.x - 14} y={CLIP.y - 14} w={CLIP.w + 28} h={CLIP.h + 28} color={P.cream} at={0} seed={3} from={NO_SLIDE} rough={false} round="34px" />
      <Sequence from={V_INTRO}>{clip(sc)}</Sequence>
      <Show from={V_INTRO} to={V_INTRO + 40}><Tag x={CLIP.x + 24} y={CLIP.y + CLIP.h - 120} bg={P.ink} ink={P.cream} size={56} at={V_INTRO} seed={4}>Virgil Abloh</Tag></Show>
      {/* white gallery: art */}
      <Show from={tGal} to={tGar}><Tag x={CLIP.x + 24} y={CLIP.y + 24} bg={P.cream} ink={P.ink} size={46} at={tGal} seed={5}>White gallery</Tag></Show>
      <Show from={tArt}>
        <Cut x={62} y={420} w={200} h={400} color={P.cream} at={tArt} seed={6} rotate={-1.5} from={{ x: -160, y: 0, r: 0 }} />
        <VText cx={160} cy={620} size={170} color={P.ink} rot={-90}>ART</VText>
      </Show>
      {/* garage: trash */}
      <Show from={tGar}><Tag x={CLIP.x + 24} y={CLIP.y + 24} bg={P.ink} ink={P.cream} size={46} at={tGar} seed={7}>Garage</Tag></Show>
      <Show from={tTrash}>
        <Cut x={818} y={520} w={132} h={590} color={P.ink} at={tTrash} seed={8} rotate={1.5} from={{ x: 160, y: 0, r: 0 }} />
        <VText cx={884} cy={815} size={118} color={P.cream} rot={90}>TRASH</VText>
      </Show>
      {/* the lead-in is Tobias on camera; the clip starts when he is done */}
      <Sequence from={0} durationInFrames={V_INTRO}><Cam b={b} paper={P.cream} seed={3} /></Sequence>
    </>
  );
};

/* ---------------- 10. The point: two targets, olive, red, cream (reference 1) ---------------- */

const Target: React.FC<{ cy: number; at: number; title: string; titleY: number; outer: string; mid: string; seed: number; children: React.ReactNode }> = ({ cy, at, title, titleY, outer, mid, seed, children }) => {
  const P = PAL.A;
  return (
    <>
      {([[205, outer], [135, mid], [68, P.ink]] as [number, string][]).map(([r, c], i) => <Cut key={r} x={540 - r} y={cy - r} w={r * 2} h={r * 2} color={c} shape="ellipse" at={at + i * 4} seed={seed + i} from={{ x: 0, y: -40, r: 0 }} />)}
      {children}
      <T x={100} y={titleY} w={880} align="center" size={54} color={P.cream} at={at + 10} seed={seed + 8}>{title}</T>
    </>
  );
};
const Point: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.A, m = wf(b, "Morioka"), c1 = 555, c2 = 1060;
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Target cy={c1} titleY={240} at={0} title="Most stores design the object" outer={P.cream} mid={P.pink} seed={20}>
        {/* a candle big enough to straddle the rings, so the rings read as a target and not as an eye */}
        <Cut x={540 - 44} y={c1 - 112} w={88} h={262} color={P.red} at={12} seed={30} />
        <Cut x={540 - 19} y={c1 - 184} w={38} h={76} color={P.red} shape="drop" at={14} seed={32} rough={false} />
        <Cut x={540 - 3} y={c1 - 126} w={6} h={26} color={P.ink} at={14} seed={33} rough={false} />
      </Target>
      <Target cy={c2} titleY={788} at={m} title="Morioka designs the room" outer={P.red} mid={P.cream} seed={40}>
        <Book x={540 - 72} y={c2 - 105} w={144} h={206} at={m + 14} seed={41} label="" rotate={-3} />
      </Target>
    </Push>
  );
};

/* ---------------- 11. The turn: blue, one yellow book, a paper window closes on it ---------------- */

const CW = 280, CH = 245, GAP = 14, X0 = 76, Y0 = 240;
export const Turn: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.D, one = wf(b, "only"), camTo = wf(b, "10") - 3;
  const cx = X0 + CW + GAP + CW / 2, cy = Y0 + 2 * (CH + GAP) + CH / 2;
  const ww = useKeys([[0, 1700], [one, 1700], [one + 6, 980], [one + 12, 560], [one + 18, 390]]);
  const wh = useKeys([[0, 2000], [one, 2000], [one + 6, 1200], [one + 12, 640], [one + 18, 350]]);
  const left = Math.max(0, cx - ww / 2), right = Math.min(W, cx + ww / 2), top = Math.max(0, cy - wh / 2), bottom = Math.min(H, cy + wh / 2);
  const mask = { position: "absolute" as const, background: P.deep, opacity: 0.92 };
  const BOOKS = [P.teal, P.sky, P.cream, "#4A90D9", P.teal, P.sky, "#8BBBE8", P.cream, "#3E7FB8"];
  const BAND = [P.cream, P.navy, P.yellow, P.deep];
  const cubby = (c: number, r: number) => {
    const x = X0 + c * (CW + GAP), y = Y0 + r * (CH + GAP), special = r === 2 && c === 1, seed = r * 3 + c + 1;
    const out: React.ReactNode[] = [];
    let bx = 12, i = 0;
    while (!special && bx < CW - 40) {
      const w = 22 + rand(seed * 31 + i) * 38, h = (CH - 22) * (0.55 + rand(seed * 31 + i + 9) * 0.42), lean = rand(seed * 31 + i + 4) > 0.8 ? 7 + rand(seed + i) * 6 : 0;
      const col = BOOKS[Math.floor(rand(seed * 31 + i + 2) * BOOKS.length)], band = BAND[Math.floor(rand(seed * 31 + i + 6) * BAND.length)], two = rand(seed * 31 + i + 8) > 0.5;
      if (bx + w > CW - 10) break;
      out.push(
        <Cut key={i} x={x + bx} y={y + CH - h} w={w} h={h} color={col} rotate={lean} at={Math.floor(seed / 2)} seed={seed * 7 + i} rough={false} from={NO_SLIDE}>
          <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.12, height: 8, background: band }} />
          {two && <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.2, height: 4, background: band }} />}
          <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.76, height: 8, background: band }} />
          {w > 36 && <div style={{ position: "absolute", left: w * 0.18, right: w * 0.18, top: h * 0.4, height: h * 0.18, background: P.cream, opacity: 0.85 }} />}
        </Cut>,
      );
      bx += w + 5 + (lean ? 8 : 0); i++;
    }
    return (
      <React.Fragment key={`${c}-${r}`}>
        <Cut x={x} y={y} w={CW} h={CH} color={P.navy} at={Math.floor(seed / 2)} seed={seed + 200} rough={false} from={NO_SLIDE} />
        {special ? <Book x={x + 78} y={y + 38} w={124} h={190} at={0} seed={9} label="One" from={NO_SLIDE} /> : out}
      </React.Fragment>
    );
  };
  return (
    <Push dur={b.dur} amt={0.025}>
      <Ground color={P.ground} />
      <Cut x={X0 - 16} y={Y0 - 16} w={3 * CW + 2 * GAP + 32} h={4 * CH + 3 * GAP + 32} color={P.deep} at={0} seed={5} rough={false} from={NO_SLIDE} />
      {[0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => cubby(c, r)))}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <div style={{ ...mask, left: 0, top: 0, width: W, height: top }} />
        <div style={{ ...mask, left: 0, top: bottom, width: W, height: H - bottom }} />
        <div style={{ ...mask, left: 0, top, width: left, height: bottom - top }} />
        <div style={{ ...mask, left: right, top, width: W - right, height: bottom - top }} />
      </AbsoluteFill>
      <Tag x={560} y={1215} bg={P.cream} ink={P.ink} size={46} at={wf(b, "10")} seed={13} rotate={-1}>10,000 books</Tag>
      <Line d={loopPath(cx, cy, 170, 150, 4)} color={P.orange} width={10} at={one + 20} dur={14} seed={14} />
      {/* "So here's the thing, you can't build a room around" is Tobias on camera; the shelf is already built under him */}
      {(b as OBeat).cam && <Sequence from={0} durationInFrames={camTo}><Cam b={b} paper={P.cream} seed={4} /></Sequence>}
    </Push>
  );
};

/* ---------------- 12. The landing: one photograph, then the line in the biggest type, then the book, then frame 0 again ---------------- */

const Landing: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.B, w = 780, h = Math.round((w * 808) / 1004), loopAt = b.dur - 26;
  const you = wf(b, "You", 1), by = wf(b, "by", 1), ch = wf(b, "choosing");
  return (
    <>
      <Show to={loopAt}>
        <Push dur={b.dur} amt={0.03}>
          <Ground color={P.ground} />
          <Photo src="store/storefront.jpg" x={(W - w) / 2} y={238} w={w} h={h} at={wf(b, "destination") + 6} seed={14} />
          <T x={SX} y={906} size={118} color={P.cream} at={you} seed={15}>You become one</T>
          <T x={SX} y={1032} size={118} color={P.cream} at={by} seed={16}>by choosing.</T>
          <Book x={780} y={1050} w={140} h={196} rotate={6} at={ch} seed={17} label="" />
          <Dot x={1010} y={420} r={30} color={P.orange} at={ch} seed={18} />
        </Push>
      </Show>
      {/* the last second is the first frame again, so the reel loops */}
      <Show from={loopAt}><Hero t={loopAt} tokyo={loopAt + 6} /></Show>
    </>
  );
};

/* ---------------- assembly ---------------- */

const SCENES: Record<string, React.FC<{ b: Beat }>> = {
  "cold-open": ColdOpen, flex: Flex, problem: Problem, "usual-fix": UsualFix, jam: Jam, asterisk: Asterisk,
  morioka: Morioka, room: Room, virgil: Virgil, point: Point, turn: Turn, landing: Landing,
};

/** The paper each scene's subtitle slips are cut from: the scene's own palette (one in four words in its accent). */
export const SUB_PAL: Record<string, SubPal> = {
  A: { paper: PAL.A.cream, ink: PAL.A.ink, alt: PAL.A.red, altInk: PAL.A.cream },
  B: { paper: PAL.B.cream, ink: PAL.B.ink, alt: PAL.B.mustard, altInk: PAL.B.ink },
  C: { paper: PAL.C.cream, ink: PAL.C.ink, alt: PAL.C.ink, altInk: PAL.C.cream },
  D: { paper: PAL.D.cream, ink: PAL.D.ink, alt: PAL.D.yellow, altInk: PAL.D.ink },
};
const SCENE_PAL: Record<string, string> = {
  "cold-open": "A", flex: "C", problem: "B", "usual-fix": "D", jam: "A", asterisk: "C", morioka: "D", room: "B", virgil: "C", point: "A", turn: "D", landing: "B",
};

const Collage: React.FC = () => {
  void tl; void V_CLIP;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <PaperDefs /><SystemsDefs /><MarksDefs />
      {/* one mastered mix: voice (Tobias's own, and Virgil's own on the clip), marimba bed and sound effects. Built by scripts/collage-audio.py */}
      <Audio src={staticFile(MIX_SRC)} />
      <RGBSplit variant="lens" px={1.0} kickAt={TL.map((b) => b.from)} kickPx={2}>
        <AbsoluteFill>
          {TL.map((b) => {
            const Sc = SCENES[b.id];
            return <Sequence key={b.id} from={b.from} durationInFrames={b.dur} name={b.id}><Sc b={b} /></Sequence>;
          })}
        </AbsoluteFill>
        {/* subtitles are cut paper too: they sit inside the same lens split and under the same grain as the scenes */}
        <AbsoluteFill>
          {chunks.map((c, i) => <CollageSubtitle key={i} id={i} words={c.words} at={c.at} until={c.until} pal={SUB_PAL[SCENE_PAL[c.beat]]} />)}
        </AbsoluteFill>
      </RGBSplit>
      <Grain opacity={0.08} />
    </AbsoluteFill>
  );
};

export const OneBookCollageComp: React.FC = () => (
  <Composition id="OneBookCollage" component={Collage} durationInFrames={COLLAGE_TOTAL} fps={FPS} width={W} height={H} />
);

void BOOK; void Photo;
