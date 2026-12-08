// "The Question", the second version of the one-book reel (D-248). Same collage kit, same palettes, same sound, a different structure:
//   Hook      0:00  one question the viewer cannot answer                    (hook)
//   Setup     0:03  the oddness in one line, then the promise: "I went digging" (setup)
//   Proof     0:11  three findings, least to most surprising, one picture each
//               1 the market (markets, usual-fix)   2 choice has a ceiling (choice, study, debate)   3 the surprise (surprise, room)
//   Mechanic  0:50  the answer in one sentence, and why it works             (answer, object, turn)
//   Landing   0:62  what it means for the viewer, quiet                      (landing, and frame 0 again so the reel loops)
// The voice is Tobias's memo Damasstraat_65_10 (scripts/own-voice-q.py), the scenes are cued on his words (timeline.ts).
import React from "react";
import { AbsoluteFill, Audio, Composition, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FPS, W, H, fonts } from "../../../style/theme";
import { PaperDefs } from "../../../style/paper";
import { SystemsDefs } from "../../../style/systems";
import { MarksDefs } from "../../../style/marks";
import { RGBSplit, Grain } from "../../../style/surface";
import { stepped } from "../../../style/time";
import { Beat } from "../timing";
import { TL, TOTAL, wf, chunks } from "./timeline";
import { PAL, KRAFTIG, Ground, Push, useKeys, Show, Cut, Duo, Dot, T, Tag, Line, Book, Person, CollageSubtitle } from "../collage/kit";
import { SX, NO_SLIDE, Label, Hero, UsualFix, Turn, Room, Jar, Crowd, SHELF, SUB_PAL } from "../collage/Collage";

export const QUESTION_TOTAL = TOTAL;
export const QUESTION_MIX = "one-book/question/mix-q.mp3";

/** A finding's number: a round slip of paper in the top corner (inside the safe box). */
const Mark: React.FC<{ n: number; at: number; paper: string; ink: string; x?: number }> = ({ n, at, paper, ink, x = 820 }) => (
  <Cut x={x} y={226} w={116} h={116} color={paper} shape="ellipse" at={at} seed={90 + n} rotate={-6} from={{ x: 0, y: -50, r: 0 }}>
    <Label size={78} color={ink}>{n}</Label>
  </Cut>
);

/** A big printed glyph that slides in from the side (the footnote asterisk of the first version, here a question mark). */
const Glyph: React.FC<{ at: number; ch: string; x: number; top: number; dir: number; color: string; size?: number }> = ({ at, ch, x, top, dir, color, size = 620 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = Math.max(0, 1 - stepped(f - at, 2) / 6);
  return <div style={{ position: "absolute", left: x, top, fontFamily: fonts.sans, fontWeight: KRAFTIG, fontSize: size, lineHeight: 1, color, transform: `translate(${dir * 260 * k}px, 0)`, filter: "url(#cut-3)" }}>{ch}</div>;
};

/* ---------------- HOOK: the first frame is the last frame (olive, red, cream) ---------------- */

const Hook: React.FC<{ b: Beat }> = ({ b }) => (
  <Push dur={b.dur} amt={0.03}><Hero t={0} tokyo={wf(b, "Tokyo")} /></Push>
);

/* ---------------- SETUP: half the shops gone, designers fly to one room, "I went digging" (red, cream, tan) ---------------- */

const VANISH = new Set([1, 3, 4, 6, 9]);   // five of the ten shops
const Setup: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.C;
  const half = wf(b, "Half"), gone = wf(b, "vanished"), des = wf(b, "designers"), fly = wf(b, "fly"), single = wf(b, "single"), ginza = wf(b, "Ginza"), went = wf(b, "went"), dig = wf(b, "digging");
  const shop = (i: number, ghost: boolean) => {
    const x = SX + (i % 5) * 180, y = 430 + Math.floor(i / 5) * 230;
    if (ghost) return <Cut key={`g${i}`} x={x} y={y} w={160} h={190} color={P.dark} alpha={0.45} at={gone + (i % 3) * 2} seed={30 + i} rough={false} from={NO_SLIDE} />;
    return (
      <Cut key={i} x={x} y={y} w={160} h={190} color={P.cream} at={half + Math.floor(i / 2) * 2} seed={30 + i} rotate={((i * 7) % 5 - 2) * 0.7}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 54, background: `repeating-linear-gradient(90deg, ${P.tan} 0 22px, ${P.cream} 22px 44px)` }} />
        <div style={{ position: "absolute", left: 14, top: 76, width: 34, height: 34, background: P.tan }} />
        <div style={{ position: "absolute", left: 64, top: 100, width: 50, height: 90, background: P.ink }} />
      </Cut>
    );
  };
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      {/* half of Japan's bookstores have vanished */}
      <Show to={des}>
        <T x={SX} y={250} size={66} color={P.cream} at={half} seed={41}>Japan's bookstores</T>
        {Array.from({ length: 10 }).map((_, i) => (VANISH.has(i)
          ? <React.Fragment key={i}><Show to={gone + (i % 3) * 2}>{shop(i, false)}</Show><Show from={gone + (i % 3) * 2}>{shop(i, true)}</Show></React.Fragment>
          : shop(i, false)))}
        <Tag x={SX} y={930} bg={P.ink} ink={P.cream} size={60} at={gone} seed={42} rotate={-2}>Half of them, gone</Tag>
      </Show>
      {/* yet designers fly across the world for this single room in Ginza */}
      <Show from={des} to={went - 2}>
        <Tag x={SX} y={250} bg={P.cream} ink={P.ink} size={54} at={des} seed={43}>Designers</Tag>
        <Person x={150} y={640} s={1.3} head={P.cream} body={P.tan} at={des + 2} seed={44} />
        <Person x={250} y={900} s={1.3} head={P.cream} body={P.cream} at={des + 5} seed={45} />
        <Person x={140} y={1120} s={1.3} head={P.cream} body={P.gold} at={des + 8} seed={46} />
        <Line d="M 215 640 C 330 520, 420 560, 520 700" color={P.cream} width={8} at={fly} dur={12} seed={47} dots={[[215, 640], [520, 700]]} dotR={12} />
        <Line d="M 315 900 C 400 880, 450 880, 520 860" color={P.cream} width={8} at={fly + 3} dur={10} seed={48} dots={[[315, 900], [520, 860]]} dotR={12} />
        <Line d="M 205 1120 C 330 1130, 440 1040, 520 960" color={P.cream} width={8} at={fly + 6} dur={12} seed={49} dots={[[205, 1120], [520, 960]]} dotR={12} />
        <Duo src="store/room-halftone.png" x={520} y={330} w={430} h={760} paper={P.cream} ink={P.ink} rotate={1.2} at={single} seed={50} />
        <Tag x={540} y={1010} bg={P.ink} ink={P.cream} size={52} at={ginza} seed={51}>Ginza</Tag>
      </Show>
      {/* I went digging */}
      <Show from={went - 2}>
        <T x={SX} y={290} size={200} color={P.cream} at={went} seed={52}>I went</T>
        <T x={SX} y={500} size={200} color={P.cream} at={dig} seed={53}>digging.</T>
        <Cut x={70} y={1236} w={880} h={50} color={P.tan} at={dig} seed={54} from={{ x: -300, y: 0, r: 0 }} />
        {/* a paper shovel: one group, turned a little, its pivot where the blade meets the handle */}
        <div style={{ position: "absolute", left: 790, top: 1030, width: 0, height: 0, transform: "rotate(16deg)", transformOrigin: "0 0" }}>
          <Cut x={-14} y={-330} w={28} h={330} color={P.ink} at={dig + 2} seed={55} />
          <Cut x={-62} y={-350} w={124} h={30} color={P.ink} at={dig + 2} seed={56} />
          <Cut x={-80} y={0} w={160} h={176} color={P.cream} shape="semi" rotate={180} at={dig + 4} seed={60} />
        </div>
        <Dot x={600} y={1190} r={24} color={P.dark} at={dig + 8} seed={57} />
        <Dot x={880} y={1176} r={16} color={P.tan} at={dig + 10} seed={58} />
        <Dot x={520} y={1130} r={12} color={P.cream} at={dig + 12} seed={59} />
      </Show>
    </Push>
  );
};

/* ---------------- PROOF 1, the market: 21,000 shops, half gone, the survivors add more (green, orange, mustard) ---------------- */

const Markets: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.B, base = 1180, top = 540;
  const first = wf(b, "First"), jp = wf(b, "Japan"), n21 = wf(b, "21"), cent = wf(b, "century"), today = wf(b, "Today"), half = wf(b, "half"), surv = wf(b, "survivors");
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Mark n={1} at={first} paper={P.cream} ink={P.ink} />
      <T x={110} y={238} size={64} color={P.cream} at={jp} seed={4}>Bookstores in Japan</T>
      <Cut x={190} y={top} w={300} h={base - top} tex="orange-lite" at={jp + 4} seed={5} from={{ x: 0, y: 90, r: 0 }} />
      <T x={160} y={382} size={150} color={P.cream} at={n21} seed={6}>21,000</T>
      <Cut x={590} y={860} w={300} h={base - 860} tex="mustard-lite" at={today} seed={7} from={{ x: 0, y: 90, r: 0 }} />
      <Cut x={110} y={base} w={860} h={10} color={P.cream} at={first + 4} seed={8} from={{ x: -300, y: 0, r: 0 }} />
      <T x={236} y={base + 34} size={52} color={P.cream} at={cent} seed={9}>2000</T>
      <T x={630} y={base + 34} size={52} color={P.cream} at={today} seed={10}>Today</T>
      <Line d="M 500 552 L 930 552 L 930 850" color={P.cream} width={8} at={half - 6} dur={10} seed={11} dots={[[500, 552], [930, 850]]} dotR={14} />
      <T x={540} y={690} size={74} color={P.cream} at={half} seed={12}>half gone</T>
      <Tag x={600} y={910} bg={P.cream} ink={P.ink} size={42} at={surv} seed={13} rotate={-2}>the survivors</Tag>
      <Dot x={50} y={1000} r={24} color={P.orange} at={n21 + 4} seed={14} />
    </Push>
  );
};

/* ---------------- PROOF 2, choice has a ceiling: a stack of jars under a lid (olive, red, cream) ---------------- */

const Choice: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.A, second = wf(b, "Second"), choice = wf(b, "Choice"), ceil = wf(b, "ceiling");
  const jam = [P.red, P.red, P.dark, P.pink, P.red, P.ink];
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Mark n={2} at={second} paper={P.cream} ink={P.ink} />
      <T x={SX} y={290} size={130} color={P.cream} at={choice} seed={50}>Choice has</T>
      <T x={SX} y={430} size={130} color={P.cream} at={ceil - 4} seed={51}>a ceiling.</T>
      {Array.from({ length: 4 }).flatMap((_, r) => Array.from({ length: 5 }).map((__, c) => (
        <Jar key={`${r}-${c}`} x={100 + c * 170} y={1250 - (r + 1) * 125} w={110} h={118} c={jam[(r * 5 + c * 2) % 6]} lid={P.ink} label={(r + c) % 2 ? P.cream : P.pink} at={choice + 4 + r * 5 + c} seed={60 + r * 5 + c} />
      )))}
      <Cut x={70} y={700} w={880} h={34} color={P.cream} at={ceil} seed={52} from={{ x: 0, y: -200, r: 0 }} />
    </Push>
  );
};

/* ---------------- PROOF 2, the study: 100 shoppers per panel (olive, red, cream) ---------------- */

const Study: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.A, f = useCurrentFrame();
  const jam = [P.red, P.red, P.dark, P.pink, P.red, P.ink];
  const sup = wf(b, "supermarket"), yr = wf(b, "2000"), a24 = wf(b, "24"), tTable = a24 - 8, a6 = wf(b, "six"), p3 = wf(b, "3"), p30 = wf(b, "30");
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
      <Show to={tTable}>
        <T x={SX} y={250} size={64} color={P.pink} at={sup} seed={3}>A supermarket</T>
        <T x={SX} y={400} size={124} color={P.cream} at={wf(b, "study")} seed={4}>study</T>
        <Tag x={SX} y={760} bg={P.cream} ink={P.ink} size={44} at={yr} seed={7} rotate={-1}>Published 2000</Tag>
        <Jar x={690} y={730} w={150} h={200} c={P.red} lid={P.ink} label={P.cream} at={sup} seed={8} />
        <Jar x={600} y={800} w={110} h={150} c={P.pink} lid={P.ink} label={P.cream} at={sup + 3} seed={9} />
        <Jar x={850} y={790} w={104} h={140} c={P.dark} lid={P.ink} label={P.pink} at={sup + 6} seed={10} />
      </Show>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transform: `translateX(${shift}px)` }}>
        <Show from={tTable}>
          {Array.from({ length: 24 }).map((_, i) => <Jar key={i} x={78 + (i % 6) * 62} y={YA + 128 + Math.floor(i / 6) * 74} w={54} h={66} c={jam[(i * 5) % 6]} lid={P.ink} label={i % 2 ? P.cream : P.pink} at={tTable + Math.round(i * 0.9)} seed={i + 50} />)}
          <Cut x={70} y={YA + 422} w={380} h={14} color={P.cream} at={tTable} seed={60} rough={false} from={{ x: -200, y: 0, r: 0 }} />
        </Show>
      </div>
      {f >= a24 - 4 && panel(YA, "24 flavors", 24, a24 - 2, "3%", 3, p3, 100, P.dark)}
      {Array.from({ length: 6 }).map((_, i) => <Jar key={i} x={78 + (i % 3) * 126} y={YB + 128 + Math.floor(i / 3) * 146} w={114} h={134} c={jam[(i * 2 + 1) % 6]} lid={P.ink} label={P.cream} at={a6 + i * 2} seed={i + 90} />)}
      <Cut x={70} y={YB + 416} w={380} h={14} color={P.cream} at={a6} seed={61} rough={false} from={{ x: -200, y: 0, r: 0 }} />
      {f >= a6 - 4 && panel(YB, "6 flavors", 6, a6 - 2, "30%", 30, p30, 200, P.red)}
    </Push>
  );
};

/* ---------------- PROOF 2, still debated: the two numbers and a question mark (red, cream) ---------------- */

const Debate: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.C, psy = wf(b, "Psychologists"), still = wf(b, "still"), deb = wf(b, "debate"), num = wf(b, "numbers");
  return (
    <Push dur={b.dur} amt={0.04}>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      <T x={SX} y={260} size={270} color={P.cream} at={psy} seed={60} rotate={-3}>3%</T>
      <T x={SX + 40} y={560} size={270} color={P.cream} at={still} seed={61} rotate={2}>30%</T>
      <Glyph at={deb} ch="?" x={640} top={300} dir={1} color={P.ink} />
      <Tag x={SX} y={960} bg={P.ink} ink={P.cream} size={66} at={num} seed={62} rotate={-1.5}>still debated</Tag>
      <Dot x={1010} y={1180} r={42} color={P.tan} at={num + 4} seed={63} />
    </Push>
  );
};

/* ---------------- PROOF 3, the surprise: one title on a table, in a 1929 room in Ginza (blue, yellow, cream) ---------------- */

const Surprise: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.D;
  const third = wf(b, "Third"), sur = wf(b, "surprise"), man = wf(b, "Morioka"), put = wf(b, "put"), title = wf(b, "title"), y29 = wf(b, "1929"), gz = wf(b, "Ginza");
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Mark n={3} at={third} paper={P.cream} ink={P.ink} />
      <Tag x={SX} y={232} bg={P.yellow} ink={P.ink} size={50} at={sur} seed={65}>The real surprise</Tag>
      <Tag x={SX} y={330} bg={P.cream} ink={P.ink} size={48} at={man} seed={6}>Yoshiyuki Morioka</Tag>
      <Tag x={SX} y={420} bg={P.yellow} ink={P.ink} size={38} at={man + 8} seed={16}>Bookseller</Tag>
      {/* one title on a table */}
      <Cut x={190} y={790} w={700} h={44} color={P.cream} at={put} seed={70} from={{ x: -400, y: 0, r: 0 }} />
      <Cut x={240} y={834} w={40} h={120} color={P.navy} at={put + 2} seed={71} rough={false} from={{ x: 0, y: -30, r: 0 }} />
      <Cut x={800} y={834} w={40} h={120} color={P.navy} at={put + 3} seed={72} rough={false} from={{ x: 0, y: -30, r: 0 }} />
      <Book x={440} y={500} w={210} h={290} at={title} seed={73} rotate={-3} from={{ x: 0, y: -160, r: 0 }} />
      {/* in his 1929 room in Ginza */}
      <Duo src="store/building-halftone.png" x={SX} y={1000} w={400} h={290} paper={P.cream} ink={P.deep} rotate={-1.5} at={y29 - 4} seed={74} />
      <Tag x={90} y={1170} bg={P.deep} ink={P.yellow} size={84} at={y29} seed={75} rotate={2}>1929</Tag>
      <Duo src="map-ginza-1946-ink.png" x={500} y={1000} w={450} h={290} paper={P.orange} ink={P.deep} view={{ x: 160, y: 290, w: 960 }} rotate={0.8} at={gz - 6} seed={76} />
      <Tag x={520} y={1020} bg={P.cream} ink={P.ink} size={44} at={gz} seed={77}>Ginza</Tag>
    </Push>
  );
};

/* ---------------- PROOF 3, the room rebuilds every week: the first version's room, cued on the new sentences ---------------- */

const RoomQ: React.FC<{ b: Beat }> = ({ b }) => (
  <Room b={b} cues={{
    rb: wf(b, "rebuilds"), s1: wf(b, "Ceramics") - 4, s2: wf(b, "prints") - 4, s3: wf(b, "sometimes") - 4, bk: 0,
    ceramics: wf(b, "Ceramics") + 4, talking: wf(b, "sitting"), whoever: wf(b, "there"), walks: wf(b, "talking"),
  }} />
);

/* ---------------- MECHANIC, the answer: not stocking a store, designing a room (olive, red, cream) ---------------- */

const Answer: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.A, ans = wf(b, "answer"), stock = wf(b, "stocking"), store = wf(b, "store"), des = wf(b, "designing"), room = wf(b, "room");
  const RX = 250, RY = 960, RW = 580, RH = 330, TH = 18, DOOR = 110;
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Tag x={SX} y={236} bg={P.cream} ink={P.ink} size={54} at={ans} seed={80}>The answer</Tag>
      <Tag x={SX} y={400} bg={P.pink} ink={P.ink} size={80} at={stock} seed={81} rotate={-1}>stocking a store</Tag>
      <Line d="M 50 470 L 850 440" color={P.red} width={16} at={store + 2} dur={8} seed={82} />
      <T x={SX} y={560} size={190} color={P.cream} at={des} seed={83}>designing</T>
      <T x={SX} y={720} size={190} color={P.cream} at={room - 4} seed={84}>a room.</T>
      {/* the room: four walls, a door, the one book inside */}
      <Cut x={RX} y={RY} w={RW} h={TH} color={P.cream} at={room} seed={85} from={{ x: 0, y: -60, r: 0 }} />
      <Cut x={RX} y={RY} w={TH} h={RH} color={P.cream} at={room + 2} seed={86} from={{ x: -60, y: 0, r: 0 }} />
      <Cut x={RX + RW - TH} y={RY} w={TH} h={RH} color={P.cream} at={room + 4} seed={87} from={{ x: 60, y: 0, r: 0 }} />
      <Cut x={RX} y={RY + RH - TH} w={(RW - DOOR) / 2} h={TH} color={P.cream} at={room + 6} seed={88} from={{ x: 0, y: 60, r: 0 }} />
      <Cut x={RX + (RW + DOOR) / 2} y={RY + RH - TH} w={(RW - DOOR) / 2} h={TH} color={P.cream} at={room + 8} seed={89} from={{ x: 0, y: 60, r: 0 }} />
      <Book x={RX + RW / 2 - 45} y={RY + RH - 160} w={90} h={128} at={room + 10} seed={95} label="" rotate={-3} />
    </Push>
  );
};

/* ---------------- MECHANIC, why it matters: the same candle in a white gallery and in a garage (red, cream, ink) ---------------- */

const Candle: React.FC<{ x: number; y: number; at: number; seed: number; rotate?: number }> = ({ x, y, at, seed, rotate = 0 }) => (
  <>
    <Cut x={x} y={y} w={72} h={200} color={PAL.C.ground} at={at} seed={seed} rotate={rotate} from={{ x: 0, y: -50, r: 0 }} />
    <Cut x={x + 24} y={y - 48} w={24} h={44} color={PAL.C.tan} shape="drop" at={at + 3} seed={seed + 1} rotate={rotate} rough={false} />
  </>
);
const ObjectS: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.C, virgil = wf(b, "Virgil"), same = wf(b, "same"), obj = wf(b, "object"), diff = wf(b, "different"), where = wf(b, "where");
  const PY = 420, PH = 600;
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      <Show to={same - 2}><Tag x={SX} y={236} bg={P.ink} ink={P.cream} size={58} at={virgil} seed={100}>Virgil Abloh</Tag></Show>
      {/* the white gallery */}
      <Cut x={70} y={PY} w={400} h={PH} color={P.cream} at={same} seed={101} />
      <Candle x={234} y={PY + 300} at={same + 4} seed={102} />
      <Cut x={70} y={PY + PH - 70} w={400} h={70} color={P.tan} alpha={0.5} at={same + 2} seed={103} rough={false} />
      {/* the garage */}
      <Cut x={520} y={PY} w={400} h={PH} color={P.ink} at={diff} seed={104} />
      <Cut x={520} y={PY + PH - 90} w={400} h={90} color={P.dark} at={diff + 2} seed={105} rough={false} />
      <Cut x={545} y={PY + 420} w={130} h={130} color={P.tan} at={diff + 3} seed={106} rotate={-4} />
      <Cut x={790} y={PY + 470} w={100} h={100} color={P.gold} at={diff + 5} seed={107} rotate={6} />
      <Candle x={690} y={PY + 330} at={diff + 6} seed={108} rotate={9} />
      {/* it is the same candle */}
      <Line d="M 270 394 L 270 350 L 720 350 L 720 394" color={P.cream} width={8} at={obj} dur={14} seed={109} dots={[[270, 394], [720, 394]]} dotR={12} />
      <Tag x={380} y={270} bg={P.cream} ink={P.ink} size={46} at={obj + 4} seed={110}>the same candle</Tag>
      <Tag x={SX} y={PY + PH + 40} bg={P.cream} ink={P.ink} size={42} at={where} seed={111} rotate={-1}>white gallery</Tag>
      <Tag x={520} y={PY + PH + 40} bg={P.ink} ink={P.cream} size={42} at={where + 4} seed={112} rotate={1}>garage</Tag>
    </Push>
  );
};

/* ---------------- LANDING: one more shelf, or the quieter move: clear the table, pick one thing, build a room around it (blue) ---------------- */

const Landing: React.FC<{ b: Beat }> = ({ b }) => {
  const P = PAL.D, loopAt = b.dur - 26;
  const stand = wf(b, "stand"), adding = wf(b, "adding"), another = wf(b, "another"), shelf = wf(b, "shelf"), quiet = wf(b, "quieter"), clear = wf(b, "Clear"), table = wf(b, "table"),
    build = wf(b, "build"), room = wf(b, "room"), around = wf(b, "around");
  const rowAt = [stand, adding, another, shelf];
  const rowN = [0, 0, 0, 0];
  const items: { x: number; w: number; h: number; bg: string; rot?: number; flame?: boolean }[] = [
    { x: 190, w: 112, h: 98, bg: P.teal }, { x: 330, w: 66, h: 130, bg: P.cream }, { x: 690, w: 100, h: 90, bg: P.sky, rot: -6 },
    { x: 810, w: 70, h: 130, bg: P.orange, flame: true }, { x: 470, w: 56, h: 60, bg: P.navy },
  ];
  const RX = 100, RY = 400, RW = 840, RH = 700, TH = 22, DOOR = 150;
  return (
    <>
      <Show to={loopAt}>
        <Push dur={b.dur} amt={0.03}>
          <Ground color={P.ground} />
          {/* one more shelf: the first version's shelf, filled again */}
          <Show to={quiet - 3}>
            {[0, 1, 2, 3].map((r) => <Cut key={r} x={70} y={250 + r * 190 + 175} w={880} h={16} color={P.deep} at={rowAt[r]} seed={r + 280} rough={false} from={{ x: -200, y: 0, r: 0 }} />)}
            <Book x={487} y={250 + 175 - 172} w={112} h={172} at={stand} seed={6} rotate={-2} label="" from={NO_SLIDE} />
            {SHELF.map((s, i) => {
              const k = rowN[s.row]++;
              return (
                <Cut key={i} x={s.x} y={s.y} w={s.w} h={s.h} color={s.c} rotate={s.lean} at={rowAt[s.row] + Math.floor(k / 2)} seed={i + 300} rough={false} from={{ x: 0, y: -40, r: 0 }}>
                  <div style={{ position: "absolute", left: 0, right: 0, top: s.h * 0.14, height: 9, background: s.band }} />
                  <div style={{ position: "absolute", left: 0, right: 0, top: s.h * 0.78, height: 9, background: s.band }} />
                  {s.label && <div style={{ position: "absolute", left: s.w * 0.2, right: s.w * 0.2, top: s.h * 0.4, height: s.h * 0.2, background: P.cream, opacity: 0.9 }} />}
                </Cut>
              );
            })}
          </Show>
          {/* the quieter move */}
          <Show from={quiet - 3} to={clear - 3}>
            <T x={SX} y={560} size={200} color={P.cream} at={quiet} seed={120}>Quieter.</T>
          </Show>
          {/* clear the table, pick one thing, build a room around it */}
          <Show from={clear - 3}>
            <Cut x={170} y={860} w={720} h={44} color={P.cream} at={clear} seed={121} from={{ x: -400, y: 0, r: 0 }} />
            <Cut x={220} y={904} w={40} h={110} color={P.navy} at={clear + 2} seed={122} rough={false} from={{ x: 0, y: -30, r: 0 }} />
            <Cut x={800} y={904} w={40} h={110} color={P.navy} at={clear + 3} seed={123} rough={false} from={{ x: 0, y: -30, r: 0 }} />
            {items.map((it, i) => (
              <Show key={i} to={table + 2 + i * 3}>
                <Cut x={it.x} y={860 - it.h} w={it.w} h={it.h} color={it.bg} rotate={it.rot ?? 0} at={clear + 4 + i * 2} seed={130 + i} />
                {it.flame && <Cut x={it.x + it.w / 2 - 12} y={860 - it.h - 38} w={24} h={40} color={P.cream} shape="drop" at={clear + 6 + i * 2} seed={140} rough={false} />}
              </Show>
            ))}
            <Book x={540} y={620} w={150} h={240} at={clear + 6} seed={150} rotate={2} from={NO_SLIDE} />
            <Show from={build}>
              <Cut x={RX} y={RY} w={RW} h={TH} color={P.cream} at={build} seed={152} from={{ x: 0, y: -60, r: 0 }} />
              <Cut x={RX} y={RY} w={TH} h={RH} color={P.cream} at={room} seed={153} from={{ x: -60, y: 0, r: 0 }} />
              <Cut x={RX + RW - TH} y={RY} w={TH} h={RH} color={P.cream} at={room + 2} seed={154} from={{ x: 60, y: 0, r: 0 }} />
              <Cut x={RX} y={RY + RH - TH} w={(RW - DOOR) / 2} h={TH} color={P.cream} at={around} seed={155} from={{ x: 0, y: 60, r: 0 }} />
              <Cut x={RX + (RW + DOOR) / 2} y={RY + RH - TH} w={(RW - DOOR) / 2} h={TH} color={P.cream} at={around + 2} seed={156} from={{ x: 0, y: 60, r: 0 }} />
            </Show>
          </Show>
        </Push>
      </Show>
      {/* the last second is the first frame again, so the reel loops */}
      <Show from={loopAt}><Hero t={loopAt} tokyo={loopAt + 6} /></Show>
    </>
  );
};

/* ---------------- assembly ---------------- */

const SCENES: Record<string, React.FC<{ b: Beat }>> = {
  hook: Hook, setup: Setup, markets: Markets, "usual-fix": UsualFix, choice: Choice, study: Study, debate: Debate, surprise: Surprise, room: RoomQ,
  answer: Answer, object: ObjectS, turn: Turn, landing: Landing,
};
const SCENE_PAL: Record<string, string> = {
  hook: "A", setup: "C", markets: "B", "usual-fix": "D", choice: "A", study: "A", debate: "C", surprise: "D", room: "B", answer: "A", object: "C", turn: "D", landing: "D",
};

const Question: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <PaperDefs /><SystemsDefs /><MarksDefs />
    {/* one mastered mix: his voice, the bed and the paper sounds. Built by scripts/collage-audio.py from cues-q.ts */}
    <Audio src={staticFile(QUESTION_MIX)} />
    <RGBSplit variant="lens" px={1.0} kickAt={TL.map((b) => b.from)} kickPx={2}>
      <AbsoluteFill>
        {TL.map((b) => {
          const Sc = SCENES[b.id];
          return <Sequence key={b.id} from={b.from} durationInFrames={b.dur} name={b.id}><Sc b={b} /></Sequence>;
        })}
      </AbsoluteFill>
      <AbsoluteFill>
        {chunks.map((c, i) => <CollageSubtitle key={i} id={i} words={c.words} at={c.at} until={c.until} pal={SUB_PAL[SCENE_PAL[c.beat]]} />)}
      </AbsoluteFill>
    </RGBSplit>
    <Grain opacity={0.08} />
  </AbsoluteFill>
);

export const OneBookQuestionComp: React.FC = () => (
  <Composition id="OneBookQuestion" component={Question} durationInFrames={QUESTION_TOTAL} fps={FPS} width={W} height={H} />
);
