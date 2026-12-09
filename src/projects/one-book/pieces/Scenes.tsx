// Loose motion-design pieces for Tobias's own Premiere cut (D-261..): the third version's scenes, redone as separate clips.
// Rules: everything centered on the screen, no subtitles, no sound, timed to HIS cut (timing-cut.ts), and where the first
// version wrote out what he says, a picture does it now (things leave and leave a dashed ghost, a counter drains, a plane turns back).
import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { W, H } from "../../../style/theme";
import { PaperDefs } from "../../../style/paper";
import { SystemsDefs } from "../../../style/systems";
import { MarksDefs, InkPath } from "../../../style/marks";
import { RGBSplit, Grain } from "../../../style/surface";
import { PAL, BOOK, Ground, Push, Show, Cut, Duo, Dot, Book, Person } from "../collage/kit";
import { CUT_BEATS, CUT_FPS, PBeat } from "./timing-cut";
import { CX, CY, Move, Dashed, Poly, Starburst, CT, Barcode, Flight, Ghost, prog } from "./kit2";

const NO: { x: number; y: number; r: number } = { x: 0, y: 0, r: 0 };
const nz = (s: string) => s.toLowerCase().replace(/[^a-z0-9,']/g, "");
/** Frame (inside the piece) where the n-th word starting with `key` begins. */
export const wf = (b: PBeat, key: string, n = 0): number => {
  const k = nz(key); let c = 0;
  for (const w of b.words) if (nz(w.w).startsWith(k)) { if (c === n) return w.f; c++; }
  return 0;
};
const comma = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/* ---------------- ABSENCE: the three things a bookstore has leave the room and leave a dashed ghost behind (olive, red, cream) ---------------- */

const Absence: React.FC<{ b: PBeat }> = ({ b }) => {
  const P = PAL.A;
  const poetry = wf(b, "poetry"), sect = wf(b, "section"), rel = wf(b, "releases"), nb = wf(b, "notebooks"), reg = wf(b, "register");
  const sp = [P.cream, P.red, P.pink, P.dark, P.cream, P.red, P.pink, P.cream, P.dark, P.red, P.cream];
  const hs = [210, 170, 230, 190, 220, 160, 240, 200, 180, 230, 190];
  const cv = [P.red, P.cream, P.pink, P.dark, P.red, P.cream, P.pink, P.red, P.dark, P.cream];
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      {/* a shelf of poetry */}
      <Move from={sect + 4} to={sect + 16} dx={-1300}>
        <Cut x={160} y={640} w={760} h={26} color={P.cream} at={poetry - 2} seed={110} from={{ x: -80, y: 0, r: 0 }} />
        {sp.map((c, i) => <Cut key={i} x={190 + i * 62} y={640 - hs[i]} w={48} h={hs[i]} color={c} at={poetry + i} seed={111 + i} from={{ x: 0, y: -40, r: 0 }} rotate={((i * 5) % 7 - 3) * 0.5} />)}
      </Move>
      <Dashed x={150} y={390} w={780} h={290} color={P.cream} at={sect + 10} seed={140} rx={16} />
      {/* a wall of new releases */}
      <Move from={rel + 5} to={rel + 17} dx={1300}>
        {cv.map((c, i) => <Cut key={i} x={180 + (i % 5) * 148} y={770 + Math.floor(i / 5) * 200} w={128} h={180} color={c} at={38 + i} seed={121 + i} from={{ x: 0, y: -40, r: 0 }} rotate={((i * 3) % 5 - 2) * 0.6} />)}
      </Move>
      <Dashed x={165} y={755} w={750} h={410} color={P.cream} at={rel + 11} seed={141} rx={16} />
      {/* notebooks by the register */}
      <Move from={reg - 1} to={reg + 9} dy={900}>
        {[0, 1, 2, 3].map((i) => (
          <Cut key={i} x={150 + (i % 2) * 14} y={1400 - i * 62} w={340} h={54} color={[P.cream, P.red, P.pink, P.dark][i]} at={nb + i * 2} seed={131 + i} from={{ x: -60, y: 0, r: 0 }}>
            {Array.from({ length: 9 }).map((_, k) => <div key={k} style={{ position: "absolute", left: 14 + k * 36, top: 20, width: 14, height: 14, borderRadius: 7, background: P.ground }} />)}
          </Cut>
        ))}
        <Cut x={590} y={1250} w={340} h={230} color={P.dark} at={reg - 4} seed={136} from={{ x: 80, y: 0, r: 0 }} />
        <Cut x={620} y={1280} w={200} h={64} color={P.cream} at={reg - 2} seed={137} rough={false} from={NO} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Dot key={i} x={640 + (i % 3) * 70} y={1385 + Math.floor(i / 3) * 52} r={19} color={P.cream} at={reg + i} seed={138 + i} />)}
        <Cut x={590} y={1430} w={340} h={50} color={P.red} at={reg} seed={139} from={NO} />
      </Move>
      <Dashed x={130} y={1210} w={820} h={300} color={P.cream} at={reg + 6} seed={142} rx={16} />
    </Push>
  );
};

/* ---------------- MORIOKA: the shop, one small room measured out, a pin in Tokyo, one book a week, many copies (blue, yellow, cream) ---------------- */

const Morioka: React.FC<{ b: PBeat }> = ({ b }) => {
  const P = PAL.D;
  const man = wf(b, "morioka"), just = wf(b, "just"), small = wf(b, "small"), room = wf(b, "room"), tokyo = wf(b, "tokyo"), book = wf(b, "book"), week = wf(b, "week"), copies = wf(b, "in", 1) || wf(b, "many");
  const days = [0, 1, 2, 3, 4, 5, 6];
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Show to={just}>
        <Duo src="store/storefront-halftone.png" x={110} y={440} w={860} h={640} paper={P.cream} ink={P.deep} view={{ x: 0, y: 0, w: 900 }} rotate={-0.8} at={man} seed={22} />
      </Show>
      <Show from={just}>
        <Duo src="store/room-halftone.png" x={290} y={380} w={500} h={720} paper={P.sky} ink={P.deep} rotate={-0.8} at={just} seed={23} />
        <Dashed x={250} y={340} w={580} h={800} color={P.yellow} at={small} seed={24} rx={14} />
        {/* the room measured: one line across, one line up */}
        <Cut x={250} y={1186} w={580} h={7} color={P.yellow} at={small + 2} seed={25} rough={false} from={{ x: -40, y: 0, r: 0 }} />
        <Cut x={248} y={1166} w={7} h={46} color={P.yellow} at={small + 4} seed={26} rough={false} from={NO} />
        <Cut x={825} y={1166} w={7} h={46} color={P.yellow} at={small + 4} seed={27} rough={false} from={NO} />
        <Cut x={874} y={340} w={7} h={800} color={P.yellow} at={room + 2} seed={28} rough={false} from={{ x: 0, y: -40, r: 0 }} />
        <Cut x={854} y={338} w={46} h={7} color={P.yellow} at={room + 4} seed={29} rough={false} from={NO} />
        <Cut x={854} y={1135} w={46} h={7} color={P.yellow} at={room + 4} seed={30} rough={false} from={NO} />
      </Show>
      {/* a pin dropped on Tokyo */}
      <Cut x={150} y={330} w={92} h={92} color={P.orange} shape="ellipse" at={tokyo} seed={31} from={{ x: 0, y: -160, r: 0 }} />
      <Poly pts={[[162, 392], [230, 392], [196, 470]]} color={P.orange} at={tokyo} seed={32} from={{ x: 0, y: -160, r: 0 }} />
      <Dot x={196} y={376} r={17} color={P.cream} at={tokyo + 2} seed={33} />
      <Dashed x={118} y={298} w={156} h={156} color={P.orange} ellipse at={tokyo + 4} seed={34} />
      {/* the one book, then a week of days with one filled */}
      <Book x={600} y={960} w={210} h={296} rotate={4} at={book} seed={35} />
      <Move from={copies - 4} to={copies + 6} dy={760}>
        {days.map((i) => <Cut key={i} x={119 + i * 122} y={1330} w={110} h={110} color={P.cream} at={week - 6 + i} seed={40 + i} from={{ x: 0, y: 30, r: 0 }} />)}
        <Cut x={150} y={1346} w={48} h={78} color={BOOK} at={week + 6} seed={48} rotate={-4} from={{ x: 0, y: -30, r: 0 }} />
      </Move>
      {/* ...and then the same book, many times */}
      {Array.from({ length: 14 }).map((_, i) => (
        <Book key={i} x={136 + (i % 7) * 118} y={1290 + Math.floor(i / 7) * 190} w={96} h={136} rotate={((i * 7) % 5 - 2) * 1.2} at={copies + 2 + i} seed={60 + i} label="" from={{ x: 0, y: 60, r: 0 }} />
      ))}
    </Push>
  );
};

/* ---------------- ROOM: one room in elevation. Every week the wall, the floor behind it and the book change, then it settles into three weeks ---------------- */

const RX = 100, RY = 410, RW = 880, RH = 1100, WH = 880;
type St = { t: number; ground: string; wall: string; pl: string; px: number; book: string; spine: string; decor: string };
const Room: React.FC<{ b: PBeat }> = ({ b }) => {
  const B = PAL.B, INK = B.ink;
  const rb = wf(b, "rebuilds"), cer = wf(b, "ceramics"), prints = wf(b, "prints"), some = wf(b, "sometimes"), sitting = wf(b, "sitting");
  const ST: St[] = [
    { t: 0, ground: B.ground, wall: B.cream, pl: INK, px: 330, book: B.orange, spine: "#C8570F", decor: "lamp" },
    { t: rb, ground: B.orange, wall: B.mustard, pl: B.cream, px: 130, book: B.leaf, spine: "#1F5B3B", decor: "window" },
    { t: rb + 9, ground: B.mustard, wall: B.leaf, pl: B.cream, px: 560, book: B.orange, spine: "#C8570F", decor: "frames" },
    { t: rb + 18, ground: B.cream, wall: B.orange, pl: INK, px: 330, book: B.cream, spine: "#CDB48C", decor: "sun" },
    { t: rb + 27, ground: B.leaf, wall: B.cream, pl: INK, px: 130, book: B.mustard, spine: "#A8730C", decor: "shelf" },
    { t: cer - 10, ground: B.orange, wall: B.mustard, pl: B.cream, px: 330, book: B.leaf, spine: "#1F5B3B", decor: "ceramics" },
    { t: prints - 4, ground: B.mustard, wall: B.leaf, pl: B.cream, px: 330, book: INK, spine: "#000", decor: "prints" },
    { t: some - 4, ground: B.leaf, wall: B.orange, pl: INK, px: 330, book: B.cream, spine: "#CDB48C", decor: "author" },
  ];
  const decor = (s: St, a: number) => {
    switch (s.decor) {
      case "lamp": return (<>
        <Cut x={438} y={0} w={4} h={170} color={INK} at={a} seed={160} rough={false} from={{ x: 0, y: -60, r: 0 }} />
        <Cut x={380} y={170} w={120} h={62} color={INK} shape="semi" at={a + 2} seed={161} from={{ x: 0, y: -60, r: 0 }} />
        <Dot x={440} y={252} r={20} color={B.mustard} at={a + 4} seed={162} />
      </>);
      case "window": return <Cut x={560} y={90} w={210} h={400} color={B.cream} round="105px 105px 0 0" at={a} seed={163} from={{ x: 80, y: 0, r: 0 }} />;
      case "frames": return (<>{[0, 1, 2].map((i) => <Cut key={i} x={120 + i * 170} y={110} w={140} h={190} color={B.cream} at={a + i * 2} seed={164 + i} />)}</>);
      case "sun": return (<><Dot x={200} y={190} r={100} color={B.cream} at={a} seed={167} /><Dot x={700} y={150} r={44} color={B.mustard} at={a + 3} seed={168} /></>);
      case "shelf": return (<>
        <Cut x={110} y={330} w={660} h={24} color={INK} at={a} seed={169} from={{ x: -80, y: 0, r: 0 }} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <Cut key={i} x={140 + i * 88} y={330 - [150, 120, 170, 130, 160, 110, 150][i]} w={64} h={[150, 120, 170, 130, 160, 110, 150][i]} color={[B.mustard, B.leaf, B.orange, B.cream, B.mustard, B.leaf, B.orange][i]} at={a + 1 + i} seed={170 + i} from={{ x: 0, y: -30, r: 0 }} />)}
      </>);
      case "ceramics": return (<>
        <Cut x={110} y={210} w={660} h={26} color={B.cream} at={cer - 8} seed={180} from={{ x: -80, y: 0, r: 0 }} />
        <Cut x={110} y={410} w={660} h={26} color={B.cream} at={cer - 6} seed={181} from={{ x: 80, y: 0, r: 0 }} />
        <Cut x={150} y={20} w={100} h={190} color={B.orange} shape="drop" at={cer} seed={182} from={{ x: 0, y: -50, r: 0 }} />
        <Cut x={300} y={140} w={150} h={70} color={INK} shape="semi" rotate={180} at={cer + 2} seed={183} from={{ x: 0, y: -50, r: 0 }} />
        <Cut x={500} y={110} w={84} h={100} color={B.cream} round="0 0 30px 30px" at={cer + 4} seed={184} from={{ x: 0, y: -50, r: 0 }} />
        <Cut x={630} y={70} w={110} h={140} color={INK} shape="drop" at={cer + 6} seed={185} from={{ x: 0, y: -50, r: 0 }} />
        {[0, 1, 2].map((i) => <Cut key={i} x={140} y={374 - i * 36} w={170} h={36} color={[B.cream, INK, B.orange][i]} shape="ellipse" at={cer + 8 + i * 2} seed={186 + i} from={{ x: 0, y: -50, r: 0 }} />)}
        <Cut x={390} y={210} w={92} h={200} color={B.cream} shape="drop" at={cer + 14} seed={189} from={{ x: 0, y: -50, r: 0 }} />
        <Cut x={530} y={300} w={110} h={110} color={B.orange} shape="ellipse" at={cer + 16} seed={190} from={{ x: 0, y: -50, r: 0 }} />
        <Cut x={680} y={340} w={64} h={70} color={INK} round="0 0 24px 24px" at={cer + 18} seed={191} from={{ x: 0, y: -50, r: 0 }} />
      </>);
      case "prints": {
        const pr: [number, number, number, number, string][] = [[300, 60, 280, 360, "store/storefront-halftone.png"], [50, 100, 190, 250, "store/lamp-halftone.png"], [640, 100, 190, 250, "store/roundwindow-halftone.png"], [60, 400, 140, 180, "store/door-night-halftone.png"], [680, 400, 140, 180, "store/facade-small-halftone.png"]];
        return <>{pr.map(([x, y, w, h, src], i) => <Duo key={i} src={src} x={x} y={y} w={w} h={h} paper={B.cream} ink={INK} rotate={(i % 2 ? 1 : -1) * 0.8} at={prints + i * 3} seed={195 + i} from={{ x: 0, y: -40, r: 0 }} />)}</>;
      }
      default: return (<>
        <Person x={500} y={560} s={1.8} head={B.cream} body={INK} at={some} seed={200} />
        <Cut x={230} y={640} w={440} h={36} color={B.cream} at={some + 4} seed={201} />
        <Cut x={256} y={676} w={26} h={204} color={B.cream} at={some + 6} seed={202} rough={false} />
        <Cut x={618} y={676} w={26} h={204} color={B.cream} at={some + 6} seed={203} rough={false} />
        <Book x={300} y={514} w={90} h={126} color={B.leaf} spine="#1F5B3B" label="" at={some + 8} seed={204} rotate={-4} />
        <Person x={130} y={800} s={1.3} head={B.cream} body={B.mustard} at={sitting - 4} seed={205} />
        <Person x={750} y={800} s={1.3} head={B.cream} body={B.leaf} at={sitting + 2} seed={206} />
      </>);
    }
  };
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={ST[0].ground} />
      {ST.slice(1).map((s, i) => <Cut key={i} x={0} y={0} w={1080} h={1920} color={s.ground} at={s.t} seed={150 + i} rough={false} from={{ x: 1080, y: 0, r: 0 }} />)}
      <div style={{ position: "absolute", left: RX, top: RY, width: RW, height: RH, overflow: "hidden" }}>
        <Cut x={0} y={0} w={RW} h={WH} color={ST[0].wall} at={0} seed={158} from={NO} />
        {ST.slice(1).map((s, i) => <Cut key={i} x={0} y={0} w={RW} h={WH} color={s.wall} at={s.t + 2} seed={171 + i} rough={false} from={{ x: RW, y: 0, r: 0 }} />)}
        <Cut x={0} y={WH} w={RW} h={RH - WH} color={INK} alpha={0.55} at={0} seed={159} rough={false} from={NO} />
        {ST.map((s, i) => (
          <Show key={i} from={i ? s.t + 4 : 0} to={i < ST.length - 1 ? ST[i + 1].t + 4 : 1e9}>
            {decor(s, i ? s.t + 4 : 4)}
            <Cut x={s.px} y={700} w={220} h={180} color={s.pl} at={i ? s.t + 5 : 2} seed={210 + i} from={{ x: 0, y: 60, r: 0 }} />
            {s.decor !== "author" && <Book x={s.px + 35} y={490} w={150} h={210} color={s.book} spine={s.spine} label="" at={i ? s.t + 7 : 4} seed={220 + i} from={{ x: 0, y: -80, r: 0 }} />}
          </Show>
        ))}
      </div>
      {/* the frame of the room, the door gap at the bottom */}
      <Cut x={RX - 24} y={RY - 24} w={RW + 48} h={24} color={INK} at={0} seed={230} rough={false} from={{ x: 0, y: -60, r: 0 }} />
      <Cut x={RX - 24} y={RY - 24} w={24} h={RH + 48} color={INK} at={2} seed={231} rough={false} from={{ x: -60, y: 0, r: 0 }} />
      <Cut x={RX + RW} y={RY - 24} w={24} h={RH + 48} color={INK} at={4} seed={232} rough={false} from={{ x: 60, y: 0, r: 0 }} />
      <Cut x={RX - 24} y={RY + RH} w={RW + 48} h={24} color={INK} at={6} seed={233} rough={false} from={{ x: 0, y: 60, r: 0 }} />
    </Push>
  );
};

/* ---------------- THINK: a flight to Tokyo ignores the normal bookstores and lands on one pin; then you look at it (olive, red, cream) ---------------- */

const Think: React.FC<{ b: PBeat }> = ({ b }) => {
  const P = PAL.A;
  const think = wf(b, "think"), tokyo = wf(b, "tokyo"), normal = wf(b, "normal"), would = wf(b, "would"), man = wf(b, "morioka"), look = wf(b, "look");
  const route: [number, number][] = [[160, 1290], [230, 1010], [430, 1000], [700, 760]];
  const house = (x: number, y: number, a: number, s: number) => (<>
    <Cut x={x - 36} y={y - 8} w={72} h={56} color={P.pink} at={a} seed={s} from={{ x: 0, y: -30, r: 0 }} />
    <Poly pts={[[x - 46, y - 6], [x + 46, y - 6], [x, y - 52]]} color={P.dark} at={a} seed={s + 1} from={{ x: 0, y: -30, r: 0 }} />
  </>);
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Duo src="map-ginza-1946-ink.png" x={110} y={560} w={860} h={800} paper={P.cream} ink={P.dark} view={{ x: 160, y: 290, w: 960 }} rotate={-0.8} at={think} seed={31} />
      {/* ordinary bookstores, passed by */}
      {house(420, 700, normal + 2, 330)}{house(330, 1160, normal + 6, 334)}{house(850, 1080, normal + 10, 338)}
      <Flight route={route} a={tokyo - 6} b={would + 14} color={P.red} fold={P.pink} width={9} size={100} seed={36} />
      <Dot x={160} y={1290} r={20} color={P.red} at={tokyo - 6} seed={37} />
      {/* the pin */}
      <Cut x={654} y={640} w={92} h={92} color={P.red} shape="ellipse" at={man} seed={38} from={{ x: 0, y: -200, r: 0 }} />
      <Poly pts={[[666, 704], [734, 704], [700, 784]]} color={P.red} at={man} seed={39} from={{ x: 0, y: -200, r: 0 }} />
      <Dot x={700} y={686} r={18} color={P.cream} at={man + 2} seed={40} />
      <Dashed x={600} y={586} w={200} h={200} color={P.cream} ellipse at={man + 5} seed={41} />
      <Dashed x={540} y={526} w={320} h={320} color={P.cream} ellipse at={man + 9} seed={42} alpha={0.6} />
      {/* look at it: the map gives way to the shop front, with crop marks */}
      <Cut x={0} y={0} w={1080} h={1920} color={P.ground} alpha={0.78} rough={false} at={look - 2} seed={43} from={NO} />
      <Duo src="store/storefront-halftone.png" x={150} y={620} w={780} h={620} paper={P.cream} ink={P.dark} view={{ x: 0, y: 0, w: 900 }} rotate={0.8} at={look} seed={44} />
      {[[130, 600, 1, 1], [950, 600, -1, 1], [130, 1260, 1, -1], [950, 1260, -1, -1]].map(([x, y, sx, sy], i) => (
        <React.Fragment key={i}>
          <Cut x={sx > 0 ? x : x - 90} y={sy > 0 ? y : y - 10} w={90} h={10} color={P.cream} at={look + 6 + i} seed={45 + i * 2} rough={false} from={NO} />
          <Cut x={sx > 0 ? x : x - 10} y={sy > 0 ? y : y - 90} w={10} h={90} color={P.cream} at={look + 6 + i} seed={46 + i * 2} rough={false} from={NO} />
        </React.Fragment>
      ))}
    </Push>
  );
};

/* ---------------- POSITIONING: one dot, exactly placed; the same dot for everyone; pressed flat into stock; an empty outline (red, cream, tan) ---------------- */

const Positioning: React.FC<{ b: PBeat }> = ({ b }) => {
  const P = PAL.C;
  const that = wf(b, "that"), real = wf(b, "real"), pos = wf(b, "positioning"), most = wf(b, "most"), brands = wf(b, "brands"), doing = wf(b, "doing"), flat = wf(b, "flattened"), inv = wf(b, "inventory"), you = wf(b, "you", 1);
  const heads = [P.cream, P.tan, P.gold, P.cream], bodies = [P.tan, P.cream, P.cream, P.gold];
  const people = Array.from({ length: 30 }).map((_, i) => ({ x: 150 + (i % 5) * 195, y: 520 + Math.floor(i / 5) * 176, i, d: Math.hypot((i % 5) - 2, Math.floor(i / 5) - 2.5) }));
  const slabFrom = doing + 10, slabTo = flat + 14;
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      {/* a single, exact point */}
      <Show to={most}>
        <Dot x={CX} y={CY} r={64} color={P.tan} at={that + 2} seed={48} />
        <Cut x={CX - 5} y={CY - 380} w={10} h={760} color={P.cream} at={real} seed={49} rough={false} from={{ x: 0, y: -50, r: 0 }} />
        <Cut x={CX - 380} y={CY - 5} w={760} h={10} color={P.cream} at={real + 2} seed={50} rough={false} from={{ x: -50, y: 0, r: 0 }} />
        <Dashed x={CX - 150} y={CY - 150} w={300} h={300} color={P.cream} ellipse at={pos} seed={51} />
        <Dashed x={CX - 250} y={CY - 250} w={500} h={500} color={P.cream} ellipse at={pos + 4} seed={52} alpha={0.65} />
      </Show>
      {/* the same person, everywhere, until a slab presses them flat */}
      <Show from={most} to={flat + 6}>
        {people.map(({ x, y, i, d }) => (
          <Show key={i} to={y > 940 ? slabFrom + (y - 940) / 12 : 1e9}>
            <Person x={x} y={y} s={1.2} head={heads[i % 4]} body={bodies[(i + 1) % 4]} at={brands + Math.round(d * 5)} seed={60 + i * 2} />
          </Show>
        ))}
      </Show>
      <Show to={you - 4}>
        <Move from={slabFrom} to={slabTo} dy={780}>
          <Cut x={90} y={440} w={900} h={54} color={P.dark} at={slabFrom - 6} seed={91} rough={false} from={{ x: 0, y: -400, r: 0 }} />
        </Move>
      </Show>
      <Show from={flat} to={you - 4}>
        {Array.from({ length: 10 }).map((_, i) => <Cut key={i} x={102 + i * 88} y={1260} w={66} h={40} color={i % 3 === 1 ? P.tan : P.cream} at={flat + 2 + i} seed={92 + i} from={{ x: 0, y: -60, r: 0 }} />)}
        <Barcode x={150} y={1340} w={780} h={90} color={P.cream} seed={7} at={inv} />
      </Show>
      {/* for no one: an empty outline */}
      <Show from={you - 4}>
        <Ghost cx={CX} y={CY + 230} s={3.4} color={P.cream} at={you} seed={104} sw={10} />
        
      </Show>
    </Push>
  );
};

/* ---------------- CHOSE: twelve books, he keeps one; it grows and gets a sticker; the shop front becomes a pin everyone routes to (blue, yellow, cream) ---------------- */

const Chose: React.FC<{ b: PBeat }> = ({ b }) => {
  const P = PAL.D;
  const mor = wf(b, "morioka"), chose = wf(b, "chose"), exc = wf(b, "exceptional"), stopped = wf(b, "stopped"), store = wf(b, "store"), became = wf(b, "became", 1), dest = wf(b, "destination");
  const cols = [P.cream, P.teal, P.orange, P.navy, P.sky, P.deep, P.cream, P.orange, P.teal, P.sky, P.navy, P.cream];
  const keep = 1;                                   // the yellow book sits in the grid at column 1 of row 0
  const bx = (i: number) => 204 + (i % 4) * 174, by = (i: number) => 520 + Math.floor(i / 4) * 240;
  const rays = Array.from({ length: 14 }).map((_, i) => {
    const a = (i / 14) * Math.PI * 2, a2 = a + 0.1;
    return [[CX + Math.cos(a) * 190, CY + Math.sin(a) * 190], [CX + Math.cos(a) * 520, CY + Math.sin(a) * 520], [CX + Math.cos(a2) * 190, CY + Math.sin(a2) * 190]] as [number, number][];
  });
  const routes = [[60, 260], [1020, 300], [40, 900], [1040, 1000], [160, 1620], [900, 1640]];
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Move from={stopped - 6} to={stopped + 6} dy={-1400}>
        {rays.map((pts, i) => <Poly key={i} pts={pts} color={P.yellow} alpha={0.55} at={exc + i} seed={300 + i} from={NO} />)}
        <Move from={chose + 2} to={chose + 16} dx={CX - (bx(keep) + 75)} dy={CY - (by(keep) + 100)} s={2.6} ox={bx(keep) + 75} oy={by(keep) + 100}>
          <Book x={bx(keep)} y={by(keep)} w={150} h={200} at={mor + 4 + keep} seed={310} from={{ x: 0, y: -60, r: 0 }} />
        </Move>
        <Starburst cx={780} cy={580} r={160} n={18} color={P.orange} at={exc} seed={320} rotate={10}><Dot x={160} y={160} r={40} color={P.cream} at={exc + 4} seed={321} /></Starburst>
      </Move>
      {[0, 1, 2].map((row) => (
        <Move key={row} from={chose} to={chose + 12} dx={row === 1 ? 0 : row === 0 ? -1300 : 1300} dy={row === 1 ? 1400 : 0}>
          {[0, 1, 2, 3].map((c) => { const i = row * 4 + c; return i === keep ? null : <Book key={i} x={bx(i)} y={by(i)} w={150} h={200} color={cols[i]} spine="#00000033" label="" at={mor + 4 + i} seed={330 + i} from={{ x: 0, y: -60, r: 0 }} rotate={((i * 3) % 5 - 2) * 0.8} />; })}
        </Move>
      ))}
      {/* the shop front, then its ghost */}
      <Move from={became - 2} to={became + 10} dy={1300}>
        <Cut x={280} y={900} w={520} h={380} color={P.cream} at={stopped - 8} seed={350} from={{ x: 0, y: 80, r: 0 }} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Poly key={i} pts={[[262 + i * 91, 780], [353 + i * 91, 780], [362 + i * 92, 905], [270 + i * 91, 905]]} color={i % 2 ? P.cream : P.orange} at={stopped - 6 + i} seed={351 + i} from={{ x: 0, y: -40, r: 0 }} />)}
        <Cut x={480} y={1010} w={120} h={270} color={P.navy} at={stopped - 2} seed={360} from={NO} />
        <Cut x={330} y={990} w={110} h={110} color={P.sky} at={stopped} seed={361} from={NO} />
        <Cut x={640} y={990} w={110} h={110} color={P.sky} at={stopped + 2} seed={362} from={NO} />
      </Move>
      <Dashed x={250} y={770} w={580} h={530} color={P.yellow} at={store + 2} seed={363} rx={14} />
      {/* a destination: everything routes to one pin */}
      {routes.map(([x, y], i) => <InkPath key={i} d={`M ${x} ${y} Q ${(x + CX) / 2 + (i % 2 ? 60 : -60)} ${(y + 880) / 2} ${CX} 880`} color={P.yellow} width={10} tool="paint" at={dest - 2 + i * 2} dur={14} seed={370 + i} opacity={1} />)}
      {routes.map(([x, y], i) => <Dot key={i} x={x} y={y} r={16} color={P.yellow} at={dest - 2 + i * 2} seed={380 + i} />)}
      <Dashed x={CX - 140} y={880 - 140} w={280} h={280} color={P.cream} ellipse at={dest + 6} seed={390} />
      <Dashed x={CX - 230} y={880 - 230} w={460} h={460} color={P.cream} ellipse at={dest + 10} seed={391} alpha={0.6} />
      <Cut x={CX - 100} y={740} w={200} h={200} color={P.orange} shape="ellipse" at={dest} seed={392} from={{ x: 0, y: -300, r: 0 }} />
      <Poly pts={[[CX - 70, 900], [CX + 70, 900], [CX, 1060]]} color={P.orange} at={dest} seed={393} from={{ x: 0, y: -300, r: 0 }} />
      <Dot x={CX} y={840} r={38} color={P.cream} at={dest + 2} seed={394} />
    </Push>
  );
};

/* ---------------- MARKETING: founders try to treat the dot as a megaphone: sound waves, a banner, a web page (olive, red, cream) ---------------- */

const Marketing: React.FC<{ b: PBeat }> = ({ b }) => {
  const P = PAL.A;
  const most = wf(b, "most"), pos = wf(b, "positioning"), mark = wf(b, "marketing"), snd = wf(b, "sound"), slo = wf(b, "slogan"), web = wf(b, "website"), txt = wf(b, "text"), had = wf(b, "have");
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      {[0, 1, 2, 3, 4].map((i) => <Person key={i} x={190 + i * 175} y={450} s={1.1} head={P.cream} body={i % 2 ? P.pink : P.cream} at={most + i * 3} seed={400 + i * 2} />)}
      {/* positioning: the dot. marketing: the megaphone. They are not the same thing. */}
      <Dot x={250} y={800} r={110} color={P.cream} at={pos} seed={410} />
      <Dot x={250} y={800} r={46} color={P.dark} at={pos + 4} seed={411} />
      <Cut x={470} y={768} w={130} h={22} color={P.cream} at={mark - 6} seed={412} from={NO} />
      <Cut x={470} y={822} w={130} h={22} color={P.cream} at={mark - 4} seed={413} from={NO} />
      <Cut x={620} y={730} w={90} h={140} color={P.dark} at={mark} seed={414} from={{ x: 0, y: -40, r: 0 }} />
      <Poly pts={[[700, 748], [860, 650], [860, 950], [700, 852]]} color={P.red} at={mark} seed={415} from={{ x: 0, y: -40, r: 0 }} />
      <Cut x={846} y={640} w={28} h={320} color={P.pink} at={mark + 2} seed={416} from={NO} />
      {[0, 1, 2].map((i) => <InkPath key={i} d={`M ${900 + i * 46} ${745 - i * 28} Q ${950 + i * 46} 800 ${900 + i * 46} ${855 + i * 28}`} color={P.cream} width={14} tool="paint" at={snd + 4 + i * 5} dur={8} seed={420 + i} opacity={1} />)}
      {/* a different slogan: a banner that unrolls */}
      <Cut x={140} y={1010} w={800} h={110} color={P.cream} at={had} seed={430} from={{ x: -700, y: 0, r: 0 }} />
      <Poly pts={[[940, 1010], [1000, 1010], [970, 1065], [1000, 1120], [940, 1120]]} color={P.cream} at={had + 2} seed={431} from={{ x: 100, y: 0, r: 0 }} />
      {[0, 1, 2].map((i) => <Cut key={i} x={180 + i * 130} y={1040} w={90} h={50} color={i === 1 ? P.red : P.dark} at={slo + i * 2} seed={432 + i} rough={false} from={NO} />)}
      {/* new text on the website */}
      <Cut x={140} y={1190} w={800} h={340} color={P.cream} at={web - 12} seed={440} from={{ x: 0, y: 100, r: 0 }} />
      <Cut x={140} y={1190} w={800} h={52} color={P.dark} at={web - 10} seed={441} rough={false} from={NO} />
      {[0, 1, 2].map((i) => <Dot key={i} x={176 + i * 38} y={1216} r={10} color={P.cream} at={web - 8 + i} seed={442 + i} />)}
      <Cut x={180} y={1270} w={320} h={40} color={P.red} at={txt} seed={445} rough={false} from={{ x: -60, y: 0, r: 0 }} />
      {[620, 520, 660, 420].map((w, i) => <Cut key={i} x={180} y={1340 + i * 40} w={w} h={16} color={P.ground} at={txt + 4 + i * 3} seed={446 + i} rough={false} from={{ x: -80, y: 0, r: 0 }} />)}
    </Push>
  );
};

/* ---------------- QUESTION: a question mark whose dot turns into you (olive, red, cream) ---------------- */

const Question: React.FC<{ b: PBeat }> = ({ b }) => {
  const P = PAL.A;
  const real = wf(b, "real"), ans = wf(b, "answer"), who = wf(b, "who"), you = wf(b, "you");
  return (
    <Push dur={b.dur} amt={0.04}>
      <Ground color={P.ground} />
      <InkPath d="M 380 650 C 380 440, 700 440, 700 660 C 700 820, 540 830, 540 990" color={P.cream} width={78} tool="paint" at={real - 4} dur={26} seed={450} opacity={1} />
      <Show to={you}><Dot x={CX} y={1160} r={48} color={P.cream} at={ans} seed={451} /></Show>
      <Dashed x={CX - 110} y={1050} w={220} h={220} color={P.pink} ellipse at={who} seed={452} />
      <Dashed x={CX - 190} y={970} w={380} h={380} color={P.pink} ellipse at={who + 5} seed={453} alpha={0.7} />
      <Dashed x={CX - 280} y={880} w={560} h={560} color={P.pink} ellipse at={who + 10} seed={454} alpha={0.45} />
      <Person x={CX} y={1178} s={1.8} head={P.red} body={P.red} at={you} seed={455} />
    </Push>
  );
};

/* ---------------- TEN THOUSAND: a counter runs up to 10,000 and drains; one person left; a plane flies across the world and turns back (green, orange, mustard) ---------------- */

const TenK: React.FC<{ b: PBeat }> = ({ b }) => {
  const P = PAL.B;
  const f = useCurrentFrame();
  const ten = wf(b, "10,000"), rem = wf(b, "remember"), you = wf(b, "you", 1), fly = wf(b, "fly"), world = wf(b, "world"), ten2 = wf(b, "10,000", 1), diff = wf(b, "different");
  const cols = [P.mustard, P.orange, P.cream, P.leaf];
  const R = 14, C = 12;
  const vanish = (i: number) => rem - 14 + Math.round(((i * 7919) % 100) / 100 * 40);
  const n = f < rem - 10 ? 10000 * prog(f, ten, ten + 18) : 10000 * (1 - prog(f, rem - 10, you + 8));
  const route: [number, number][] = [[150, 1400], [130, 900], [520, 520], [900, 540]];
  const back: [number, number][] = [[900, 540], [720, 440], [330, 820], [200, 1330]];
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} />
      <Show to={you + 10}>
        <CT y={250} size={210} color={P.cream} at={ten - 2} seed={470}>{comma(n)}</CT>
      </Show>
      <Show to={rem + 30}>
        {Array.from({ length: R * C }).map((_, i) => {
          const r = Math.floor(i / C), c = i % C;
          return (
            <Show key={i} to={vanish(i)}>
              <Cut x={128 + c * 70} y={500 + r * 70} w={54} h={54} color={cols[(r * 5 + c * 3 + r * c) % 4]} at={ten + Math.floor(r * 1.2)} seed={480 + (i % 40)} from={{ x: 0, y: -30, r: 0 }} rotate={((i * 5) % 7 - 3) * 0.5} />
            </Show>
          );
        })}
      </Show>
      <Show from={rem} to={fly - 2}><Person x={CX} y={960} s={1.5} head={P.cream} body={P.orange} at={rem + 4} seed={520} /></Show>
      {/* flying across the world for it */}
      <Flight route={route} a={fly - 6} b={world + 14} color={P.mustard} fold={P.orange} width={9} size={104} seed={530} />
      <Dot x={150} y={1400} r={20} color={P.mustard} at={fly - 6} seed={531} />
      <Show from={ten2}>
        {Array.from({ length: 36 }).map((_, i) => <Cut key={i} x={820 + (i % 6) * 26} y={450 + Math.floor(i / 6) * 26} w={20} h={20} color={cols[(i * 7) % 4]} at={ten2 + Math.floor(i / 6)} seed={540 + i} from={{ x: 0, y: -20, r: 0 }} />)}
      </Show>
      <Show from={diff}>
        <Cut x={800} y={420} w={190} h={26} color={P.orange} at={diff} seed={580} rotate={45} from={NO} />
        <Cut x={800} y={420} w={190} h={26} color={P.orange} at={diff + 3} seed={581} rotate={-45} from={NO} />
      </Show>
      <Show from={diff + 8}><Flight route={back} a={diff + 8} b={diff + 34} color={P.cream} fold={P.leaf} width={8} size={104} seed={590} /></Show>
    </Push>
  );
};

/* ---------------- ONE: you, one book, a giant 1 behind it (red, grid) ---------------- */

const One: React.FC<{ b: PBeat }> = ({ b }) => {
  const P = PAL.C;
  const one = wf(b, "one");
  return (
    <Push dur={b.dur} amt={0.03}>
      <Ground color={P.ground} grid={{ color: P.grid, cell: 90 }} />
      <CT y={CY - 940} size={1560} color={P.dark} at={0} seed={600} lh={1}>1</CT>
      <Book x={CX - 150} y={880} w={300} h={430} rotate={-3} at={one - 6} seed={601} from={{ x: 0, y: -120, r: 0 }} />
      <Person x={CX} y={1500} s={1.9} head={P.cream} body={P.tan} at={2} seed={602} />
      <Dashed x={CX - 205} y={850} w={410} h={500} color={P.cream} at={one} seed={604} rx={14} />
    </Push>
  );
};

/* ---------------- assembly ---------------- */

export const SCENES: Record<string, React.FC<{ b: PBeat }>> = { absence: Absence, morioka: Morioka, room: Room, think: Think, positioning: Positioning, chose: Chose, marketing: Marketing, question: Question, tenk: TenK, one: One };

export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <PaperDefs /><SystemsDefs /><MarksDefs />
    <RGBSplit variant="lens" px={1.0} kickAt={[0]} kickPx={2}><AbsoluteFill>{children}</AbsoluteFill></RGBSplit>
    <Grain opacity={0.08} />
  </AbsoluteFill>
);

export const OneBookPiecesComp: React.FC = () => (
  <>
    {Object.keys(SCENES).map((id) => {
      const b = CUT_BEATS.find((x) => x.id === id)!;
      const Sc = SCENES[id];
      const C: React.FC = () => <Stage><Sc b={b} /></Stage>;
      return <Composition key={id} id={`OBP-${id}`} component={C} durationInFrames={b.dur} fps={CUT_FPS} width={W} height={H} />;
    })}
  </>
);

void BOOK; void H;
