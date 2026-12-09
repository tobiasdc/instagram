// The third version: Tobias's own recording of the shorter script (D-253), cut with his phone video.
//   Hook 0:00 on camera, the question          (hook)
//   Nothing a bookstore has                    (absence)
//   Morioka Shoten, one room, one book a week  (morioka)
//   The room rebuilds itself every week        (room)
//   "Think about it": on camera, then the shop (think)
//   Real positioning: for everyone, for no one (positioning)
//   Chose one thing, became a destination      (chose)
//   Virgil, in his own words                   (virgil)
//   Positioning is not marketing               (marketing)
//   The real question, on camera               (question)
//   10,000 things: nobody remembers, nobody flies (tenk)
//   "You do for one."                          (one)
// Same collage kit, same palettes, same sound as the two earlier versions. The voice is his memo, enhanced (scripts/own-voice-3.py).
import React from "react";
import { AbsoluteFill, Audio, Composition, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FPS, W, H, fonts } from "../../../style/theme";
import { PaperDefs } from "../../../style/paper";
import { SystemsDefs } from "../../../style/systems";
import { MarksDefs } from "../../../style/marks";
import { RGBSplit, Grain } from "../../../style/surface";
import { stepped } from "../../../style/time";
import { TL, TOTAL, wf, chunks, V_SRC, V_FROM, T3Beat } from "./timeline";
import { PAL, KRAFTIG, Ground, Push, useKeys, Show, Cut, Duo, Dot, T, Tag, Line, Book, Person, CollageSubtitle } from "../collage/kit";
import { SX, NO_SLIDE, Room, SUB_PAL } from "../collage/Collage";

export const THIRD_TOTAL = TOTAL;
export const THIRD_MIX = "one-book/third/mix-3.mp3";

/* ---------------- on camera: his own shot, full frame, in a cream paper border with a scissor edge ---------------- */

const CamPlate: React.FC<{ file: string; dur: number; paper: string; seed: number; zoom: number }> = ({ file, dur, paper, seed, zoom }) => {
  const f = useCurrentFrame();
  const s = 1 + zoom * stepped(f, 2) / Math.max(1, dur);   // a slow stepped push-in, like the scenes
  return (
    <AbsoluteFill style={{ background: paper }}>
      <div style={{ position: "absolute", inset: 20, overflow: "hidden", filter: `url(#cut-${seed % 6})` }}>
        <OffthreadVideo src={staticFile(file)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${s})`, transformOrigin: "50% 38%" }} />
      </div>
    </AbsoluteFill>
  );
};
/** All of a beat's on-camera shots (a shot's own length is cut into its file); `to` limits the beat to the part that is on camera. */
const CamSeq: React.FC<{ b: T3Beat; paper?: string; zoom?: number; seed?: number }> = ({ b, paper = PAL.A.cream, zoom = 0.05, seed = 1 }) => (
  <>
    {b.cam.map((c, i) => (
      <Sequence key={i} from={c.f} durationInFrames={c.dur}><CamPlate file={c.file} dur={c.dur} paper={paper} seed={seed + i} zoom={i % 2 ? -zoom : zoom} /></Sequence>
    ))}
  </>
);

/** Estimated width of a Tag (Söhne Kräftig is about half its size wide per character, plus the padding). */
const tagW = (txt: string, size: number) => Math.round(txt.length * size * 0.5 + size * 1.2);

/* ---------------- HOOK: him, asking the question ---------------- */

const Hook: React.FC<{ b: T3Beat }> = ({ b }) => <CamSeq b={b} zoom={0.06} seed={1} />;

/* ---------------- ABSENCE: no poetry section, no wall of new releases, no notebooks by the register (olive, red, cream) ---------------- */

const Absence: React.FC<{ b: T3Beat }> = ({ b }) => {
  const P = PAL.A;
  const no = wf(b, "No"), poetry = wf(b, "poetry"), sect = wf(b, "section"), wall = wf(b, "wall"), rel = wf(b, "releases"), nb = wf(b, "notebooks"), reg = wf(b, "register");
  const row = (y: number, txt: string, at: number, strikeAt: number, seed: number, rot: number) => (
    <>
      <Tag x={SX} y={y} bg={P.cream} ink={P.ink} size={90} at={at} seed={seed} rotate={rot}>{txt}</Tag>
      <Line d={`M ${SX - 24} ${y + 84} L ${SX + tagW(txt, 90) + 24} ${y + 68}`} color={P.red} width={16} at={strikeAt} dur={6} seed={seed + 10} />
    </>
  );
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <T x={SX} y={236} size={260} color={P.cream} at={no} seed={11}>No.</T>
      {row(580, "poetry section", poetry, sect + 2, 12, -1)}
      {row(830, "new releases wall", wall, rel + 2, 13, 1.2)}
      {row(1080, "notebooks", nb, reg, 14, -0.8)}
      
    </Push>
  );
};

/* ---------------- MORIOKA: the shop, one small room, one book a week (blue, yellow, cream) ---------------- */

const Morioka: React.FC<{ b: T3Beat }> = ({ b }) => {
  const P = PAL.D;
  const man = wf(b, "Morioka"), just = wf(b, "Just"), room = wf(b, "room"), tokyo = wf(b, "Tokyo"), book = wf(b, "book"), week = wf(b, "week");
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Tag x={SX} y={232} bg={P.cream} ink={P.ink} size={62} at={man} seed={21}>Morioka Shoten</Tag>
      <Show to={just - 2}>
        <Duo src="store/storefront-halftone.png" x={SX} y={400} w={880} h={700} paper={P.cream} ink={P.deep} view={{ x: 0, y: 0, w: 900 }} rotate={-0.8} at={man + 2} seed={22} />
      </Show>
      <Show from={just - 2}>
        <Duo src="store/room-halftone.png" x={SX} y={400} w={420} h={760} paper={P.sky} ink={P.deep} rotate={-1} at={just} seed={23} />
        <Tag x={SX + 20} y={1010} bg={P.yellow} ink={P.ink} size={50} at={room} seed={24} rotate={-1.5}>one small room</Tag>
        <Tag x={SX + tagW("Morioka Shoten", 62) + 16} y={232} bg={P.yellow} ink={P.ink} size={62} at={tokyo} seed={25} rotate={1}>Tokyo</Tag>
        <Cut x={540} y={400} w={410} h={760} color={P.deep} at={book - 6} seed={26} from={{ x: 120, y: 0, r: 0 }} />
        <Book x={600} y={560} w={290} h={410} rotate={3} at={book} seed={27} />
        <Tag x={560} y={1030} bg={P.yellow} ink={P.ink} size={50} at={week} seed={28} rotate={1.5}>a week</Tag>
      </Show>
    </Push>
  );
};

/* ---------------- ROOM: the first version's room, on his words ---------------- */

const RoomQ: React.FC<{ b: T3Beat }> = ({ b }) => (
  <Room b={b} cues={{
    rb: wf(b, "rebuilds"), s1: wf(b, "Ceramics") - 4, s2: wf(b, "prints") - 4, s3: wf(b, "sometimes") - 4, bk: 0,
    ceramics: wf(b, "Ceramics") + 4, talking: wf(b, "sitting"), whoever: wf(b, "right"), walks: wf(b, "there"),
  }} />
);

/* ---------------- THINK: on camera, then the shop is where he would go (olive, red, cream) ---------------- */

const Think: React.FC<{ b: T3Beat }> = ({ b }) => {
  const P = PAL.A;
  const camEnd = b.cam[0].dur;
  const go = wf(b, "go", 2) - camEnd, man = wf(b, "Morioka") - camEnd;
  return (
    <>
      <CamSeq b={b} zoom={0.05} seed={2} />
      <Sequence from={camEnd}>
        <Push dur={b.dur - camEnd} amt={0.03}>
          <Ground color={P.ground} />
          <Duo src="map-ginza-1946-ink.png" x={SX} y={300} w={880} h={640} paper={P.cream} ink={P.dark} view={{ x: 160, y: 290, w: 960 }} rotate={-0.8} at={Math.max(0, go - 6)} seed={31} />
          <Line d="M 100 1130 C 250 1000, 380 880, 520 640" color={P.red} width={12} at={go} dur={12} seed={32} dots={[[100, 1130], [520, 640]]} dotR={16} />
          <Tag x={SX} y={1010} bg={P.cream} ink={P.ink} size={70} at={man} seed={33} rotate={-1.5}>Morioka Shoten</Tag>
        </Push>
      </Sequence>
    </>
  );
};

/* ---------------- POSITIONING: for everyone, flattened into inventory, for no one (red, cream, tan) ---------------- */

const Positioning: React.FC<{ b: T3Beat }> = ({ b }) => {
  const P = PAL.C;
  const that = wf(b, "That"), real = wf(b, "real"), brands = wf(b, "brands"), every = wf(b, "everyone"), flat = wf(b, "flattened"), inv = wf(b, "inventory"), you = wf(b, "You", 1), no = wf(b, "no");
  const heads = [P.cream, P.tan, P.gold, P.cream], bodies = [P.tan, P.cream, P.cream, P.gold];
  const grid = Array.from({ length: 12 }).map((_, i) => ({ x: 180 + (i % 4) * 215, y: 560 + Math.floor(i / 4) * 190, i }));
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      <Show to={you - 4}>
        <Show to={brands}><Dot x={540} y={860} r={64} color={P.tan} at={that + 2} seed={48} /></Show>
        <Tag x={SX} y={236} bg={P.cream} ink={P.ink} size={64} at={real} seed={41}>real positioning</Tag>
        {grid.map(({ x, y, i }) => (
          <Person key={i} x={x} y={y} s={1.25} head={heads[i % 4]} body={bodies[(i + 1) % 4]} at={brands + Math.floor(i * (every - brands) / 12)} seed={50 + i * 2} />
        ))}
        <Show to={flat}>
          <Tag x={SX} y={1130} bg={P.ink} ink={P.cream} size={60} at={every} seed={42} rotate={-1.5}>for everyone</Tag>
        </Show>
        <Show from={flat}>
          <Cut x={SX} y={420} w={880} h={700} color={P.dark} alpha={0.92} at={flat} seed={43} from={{ x: 0, y: -420, r: 0 }} />
          <Tag x={SX + 40} y={700} bg={P.cream} ink={P.ink} size={110} at={inv} seed={44} rotate={-2}>inventory</Tag>
        </Show>
      </Show>
      <Show from={you - 4}>
        <T x={SX} y={420} size={210} color={P.cream} at={you} seed={45}>for no</T>
        <T x={SX} y={650} size={210} color={P.cream} at={no} seed={46}>one.</T>
        <Dot x={170} y={1010} r={30} color={P.tan} at={no + 4} seed={47} />
      </Show>
    </Push>
  );
};

/* ---------------- CHOSE: one thing, exceptional, a destination (blue, yellow, cream) ---------------- */

const Chose: React.FC<{ b: T3Beat }> = ({ b }) => {
  const P = PAL.D;
  const mor = wf(b, "Morioka"), chose = wf(b, "chose"), thing = wf(b, "thing"), exc = wf(b, "exceptional"), store = wf(b, "store"), dest = wf(b, "destination");
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Tag x={SX} y={110} bg={P.cream} ink={P.ink} size={64} at={mor} seed={68} rotate={-0.8}>Morioka Shoten</Tag>
      <Book x={SX} y={260} w={330} h={460} rotate={-3} at={chose} seed={61} />
      <T x={450} y={290} size={190} color={P.cream} at={chose + 4} seed={62}>One</T>
      <T x={450} y={480} size={190} color={P.cream} at={thing} seed={63}>thing.</T>
      <Tag x={SX} y={820} bg={P.yellow} ink={P.ink} size={74} at={exc} seed={64} rotate={-1.2}>exceptional</Tag>
      <Tag x={SX} y={980} bg={P.cream} ink={P.ink} size={64} at={store} seed={65} rotate={1}>a store</Tag>
      <Line d={`M ${SX - 20} 1052 L ${SX + tagW("a store", 64) + 20} 1034`} color={P.ink} width={14} at={store + 6} dur={6} seed={66} />
      <Tag x={SX + 30} y={1110} bg={P.orange} ink={P.ink} size={92} at={dest} seed={67} rotate={-1.5}>a destination</Tag>
    </Push>
  );
};

/* ---------------- VIRGIL: his shot says it, then the candle in a gallery and in a garage (red, cream, ink) ---------------- */

const CLIP = { x: 240, y: 222, w: 600, h: 1067 };
const VText: React.FC<{ cx: number; cy: number; size: number; color: string; rot: number; children: React.ReactNode }> = ({ cx, cy, size, color, rot, children }) => (
  <div style={{ position: "absolute", left: cx - 600, top: cy - size / 2, width: 1200, textAlign: "center", fontFamily: fonts.sans, fontWeight: KRAFTIG, fontSize: size, lineHeight: 1, letterSpacing: "-0.03em", color, whiteSpace: "nowrap", transform: `rotate(${rot}deg)` }}>{children}</div>
);
const Virgil: React.FC<{ b: T3Beat }> = ({ b }) => {
  const P = PAL.C, V_INTRO = b.intro;
  const L = (s: number) => V_INTRO + Math.round((s - V_FROM / FPS) * FPS);
  const tGal = L(7.7), tArt = L(11.16), tGar = L(12.78), tTrash = L(14.9);
  const sc = useKeys([[0, 1], [tGal - 2, 1], [tGal + 2, 1.08], [tArt - 4, 1.08], [tArt, 1.2], [tGar - 4, 1.2], [tGar, 1.0], [tTrash - 4, 1.0], [tTrash, 1.22]]);
  const clip = (s: number) => (
    <div style={{ position: "absolute", left: CLIP.x, top: CLIP.y, width: CLIP.w, height: CLIP.h, borderRadius: 26, overflow: "hidden", background: "#000" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${s})`, transformOrigin: "50% 36%" }}>
        <OffthreadVideo src={staticFile(V_SRC)} startFrom={V_FROM} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "53% 50%", filter: "contrast(1.06) saturate(1.05)" }} />
      </div>
    </div>
  );
  return (
    <>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      <Cut x={CLIP.x - 14} y={CLIP.y - 14} w={CLIP.w + 28} h={CLIP.h + 28} color={P.cream} at={0} seed={3} from={NO_SLIDE} rough={false} round="34px" />
      <Sequence from={V_INTRO}>{clip(sc)}</Sequence>
      <Show from={V_INTRO} to={V_INTRO + 40}><Tag x={CLIP.x + 24} y={CLIP.y + CLIP.h - 120} bg={P.ink} ink={P.cream} size={56} at={V_INTRO} seed={4}>Virgil Abloh</Tag></Show>
      <Show from={tGal} to={tGar}><Tag x={CLIP.x + 24} y={CLIP.y + 24} bg={P.cream} ink={P.ink} size={46} at={tGal} seed={5}>White gallery</Tag></Show>
      <Show from={tArt}>
        <Cut x={62} y={420} w={200} h={400} color={P.cream} at={tArt} seed={6} rotate={-1.5} from={{ x: -160, y: 0, r: 0 }} />
        <VText cx={160} cy={620} size={170} color={P.ink} rot={-90}>ART</VText>
      </Show>
      <Show from={tGar}><Tag x={CLIP.x + 24} y={CLIP.y + 24} bg={P.ink} ink={P.cream} size={46} at={tGar} seed={7}>Garage</Tag></Show>
      <Show from={tTrash}>
        <Cut x={818} y={520} w={132} h={590} color={P.ink} at={tTrash} seed={8} rotate={1.5} from={{ x: 160, y: 0, r: 0 }} />
        <VText cx={884} cy={815} size={118} color={P.cream} rot={90}>TRASH</VText>
      </Show>
      {/* the lead-in is Tobias on camera; the clip starts when he is done */}
      <Sequence from={0} durationInFrames={V_INTRO}><CamSeq b={b} paper={P.cream} zoom={0.04} seed={3} /></Sequence>
    </>
  );
};

/* ---------------- MARKETING: not a slogan, not new website text (olive, red, cream) ---------------- */

const Marketing: React.FC<{ b: T3Beat }> = ({ b }) => {
  const P = PAL.A;
  const most = wf(b, "Most"), pos = wf(b, "positioning"), mark = wf(b, "marketing"), snd = wf(b, "sound"), slo = wf(b, "slogan"), nw = wf(b, "new"), web = wf(b, "website");
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <T x={SX} y={240} size={118} color={P.cream} at={most} seed={71}>Most founders</T>
      <Tag x={SX} y={410} bg={P.cream} ink={P.ink} size={74} at={pos} seed={72} rotate={-1}>positioning</Tag>
      <Tag x={SX + 40} y={540} bg={P.red} ink={P.cream} size={90} at={mark} seed={73} rotate={1.5}>marketing</Tag>
      <Tag x={SX} y={780} bg={P.pink} ink={P.ink} size={56} at={snd} seed={74} rotate={-1.2}>sound different</Tag>
      <Tag x={SX + 60} y={910} bg={P.cream} ink={P.ink} size={56} at={slo} seed={75} rotate={1}>a different slogan</Tag>
      <Cut x={SX} y={1040} w={880} h={210} color={P.cream} at={nw} seed={76} rotate={-0.6} from={{ x: -200, y: 0, r: 0 }} />
      <Cut x={SX} y={1040} w={880} h={44} color={P.dark} at={nw + 2} seed={77} rotate={-0.6} rough={false} from={{ x: 0, y: -30, r: 0 }} />
      {[0, 1, 2].map((i) => <Cut key={i} x={SX + 36} y={1110 + i * 40} w={[560, 700, 420][i]} h={16} color={P.ground} at={web - 8 + i * 3} seed={78 + i} rotate={-0.6} rough={false} from={{ x: -120, y: 0, r: 0 }} />)}
    </Push>
  );
};

/* ---------------- QUESTION: on camera ---------------- */

const Question: React.FC<{ b: T3Beat }> = ({ b }) => <CamSeq b={b} zoom={0.04} seed={4} />;

/* ---------------- TEN THOUSAND: nobody remembers 10,000 things, nobody flies across the world for them (green, orange, mustard) ---------------- */

const TenK: React.FC<{ b: T3Beat }> = ({ b }) => {
  const P = PAL.B;
  const you = wf(b, "you"), nobody = wf(b, "nobody", 1), ten = wf(b, "10,000"), things = wf(b, "things"), rem = wf(b, "remember"), fly = wf(b, "fly"), world = wf(b, "world"), diff = wf(b, "different"), and = wf(b, "And");
  const cols = [P.mustard, P.orange, P.cream, P.leaf];
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Show to={and - 2}>
        <Show to={ten}><Tag x={SX} y={236} bg={P.cream} ink={P.ink} size={96} at={you} seed={89} rotate={-1}>you</Tag></Show>
        <T x={SX} y={236} size={230} color={P.cream} at={ten} seed={81}>10,000</T>
        {Array.from({ length: 60 }).map((_, i) => (
          <Cut key={i} x={SX + (i % 10) * 88} y={560 + Math.floor(i / 10) * 92} w={70} h={70} color={cols[(i * 7) % 4]} at={things + Math.floor(i / 10) * 2 + (i % 10) / 3} seed={90 + i} rotate={((i * 5) % 7 - 3) * 0.6} />
        ))}
        <Show from={rem}>
          <Cut x={SX - 10} y={540} w={900} h={580} color={P.ground} alpha={0.72} at={rem} seed={82} rough={false} from={NO_SLIDE} />
          <Tag x={SX} y={1150} bg={P.cream} ink={P.ink} size={64} at={rem} seed={83} rotate={-1}>forgotten</Tag>
        </Show>
      </Show>
      <Show from={and - 2}>
        <Show to={diff - 20}><Tag x={SX} y={236} bg={P.cream} ink={P.ink} size={80} at={nobody} seed={79} rotate={-1}>nobody</Tag></Show>
        <T x={SX} y={236} size={150} color={P.cream} at={diff - 20} seed={84}>10,000</T>
        <Line d="M 120 1150 C 260 980, 420 860, 560 700 S 800 480, 880 420" color={P.mustard} width={12} at={fly} dur={16} seed={85} dots={[[120, 1150], [880, 420]]} dotR={18} />
        <Tag x={430} y={1010} bg={P.cream} ink={P.ink} size={54} at={world} seed={86} rotate={1.5}>across the world</Tag>
        <Line d="M 560 520 L 800 760" color={P.orange} width={30} at={diff} dur={6} seed={87} />
        <Line d="M 800 520 L 560 760" color={P.orange} width={30} at={diff + 3} dur={6} seed={88} />
      </Show>
    </Push>
  );
};

/* ---------------- ONE: on camera, then the one book ---------------- */

const One: React.FC<{ b: T3Beat }> = ({ b }) => {
  const P = PAL.C, one = wf(b, "one");
  return (
    <>
      <Sequence from={0} durationInFrames={one - 1}><CamSeq b={b} zoom={0.05} seed={5} /></Sequence>
      <Sequence from={one - 1}>
        <Push dur={b.dur - one + 1} amt={0.03}>
          <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
          <Book x={330} y={290} w={420} h={600} rotate={-3} at={0} seed={101} from={NO_SLIDE} />
          <T x={SX} y={960} size={270} color={P.cream} at={1} seed={102} from={NO_SLIDE}>One.</T>
        </Push>
      </Sequence>
    </>
  );
};

/* ---------------- assembly ---------------- */

const SCENES: Record<string, React.FC<{ b: T3Beat }>> = {
  hook: Hook, absence: Absence, morioka: Morioka, room: RoomQ, think: Think, positioning: Positioning, chose: Chose, virgil: Virgil, marketing: Marketing,
  question: Question, tenk: TenK, one: One,
};
const SCENE_PAL: Record<string, string> = {
  hook: "A", absence: "A", morioka: "D", room: "B", think: "A", positioning: "C", chose: "D", virgil: "C", marketing: "A", question: "A", tenk: "B", one: "C",
};

const Third: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <PaperDefs /><SystemsDefs /><MarksDefs />
    {/* one mastered mix: his voice (the memo), the pad, the paper sounds, and Virgil's own voice on the clip. Built by scripts/collage-audio.py from cues-3.ts */}
    <Audio src={staticFile(THIRD_MIX)} />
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

export const OneBookThirdComp: React.FC = () => (
  <Composition id="OneBookThird" component={Third} durationInFrames={THIRD_TOTAL} fps={FPS} width={W} height={H} />
);

void W; void H; void Dot; void Person;
