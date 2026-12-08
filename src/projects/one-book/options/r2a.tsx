// Round 2 options, beats 1 to 4. Format per option: { t: title, n: note, C: frame }; the picker reads t and n from this file.
import React from "react";
import { brand, fonts } from "../../../style/theme";
import { PaperPiece, PaperBar } from "../../../style/paper";
import { InkPath, loopPath, polyline, Tape } from "../../../style/marks";
import { Marker } from "../../../style/systems";
import { rand } from "../../../style/time";
import { Hand, Label } from "../OneBook";
import { Img } from "remotion";
import { Ground, Print, INK, BALLPOINT, img } from "./kit";
import { Opt, W, Tile } from "./beatsA";
import { Riso, Snap, Ticket, Tack, YearTag, Sticker, Clip, Shape, Sock, Notebook, CandleJar, GameBox, Tote, Mug, Cover, Shelf, ShopIcon, AESOP } from "./kit2";

const pen = BALLPOINT;
const H = (text: string, x: number, y: number, size = 60, color: string = pen, rotate = 0) => <Hand text={text} at={0} style={{ left: x, top: y, fontSize: size, transform: `rotate(${rotate}deg)` }} color={color} />;

/* 1. Cold open: "This bookstore in Tokyo sells exactly one book." You picked E (blue board). Two more boards, two new structures. */
export const COLD2: Opt[] = [
  { t: "Blue board, the zoom chain", n: "E rebuilt as a chain you read top to bottom: Tokyo, Ginza on the 1946 map, the 1929 building, the room, then the red book. One wire, snaking.", C: () => (
    <><Ground kind="hemel" />
      <W pts={[[390, 350], [560, 350], [560, 470], [690, 470]]} seed={1} />
      <W pts={[[840, 630], [840, 700], [250, 700], [250, 770]]} seed={2} />
      <W pts={[[410, 930], [540, 930], [540, 1040], [670, 1040]]} seed={3} />
      <W pts={[[830, 1200], [830, 1310], [650, 1310]]} seed={4} />
      <Tile x={90} y={200} s={300} src="ginza-night-halftone.png" seed={11} rotate={-1} />
      <Snap src="map-ginza-1946.jpg" x={690} y={330} w={300} h={300} border={10} zoom={2.6} pos="51.5% 32%" seed={12} rotate={1.5} />
      <Sticker x={840} y={480} d={30} />
      <Tile x={90} y={770} s={320} src="store/building-halftone.png" seed={13} pos="50% 30%" />
      <Tile x={670} y={880} s={320} src="store/room-halftone.png" seed={14} pos="50% 45%" />
      <Cover x={440} y={1190} w={200} h={270} rotate={-4} seed={15} />
      {[["Tokyo", 110, 512], ["Ginza", 712, 642], ["1929", 110, 1100], ["one room", 690, 1210]].map(([t, x, y], i) => (
        <Ticket key={i} x={x as number} y={y as number} w={i === 3 ? 230 : 170} h={64} text={t as string} color={brand.antraciet} shape="chamfer" seed={16 + i} rotate={(rand(i) - 0.5) * 4} />))}
      <Ticket x={660} y={1340} w={250} h={78} text="one book" color={brand.geel} seed={21} rotate={3} /></>) },
  { t: "Blue board, the shop in the middle", n: "E with the hierarchy flipped: the real storefront is the big print in the middle, wired out to the lamp, the round window, the counter and a '1 title' tile. The red book is pasted in its door.", C: () => (
    <><Ground kind="hemel" />
      <W pts={[[205, 400], [205, 470], [360, 470], [360, 440]]} seed={1} /><W pts={[[875, 420], [875, 470], [720, 470], [720, 440]]} seed={2} />
      <W pts={[[215, 1130], [215, 1080], [360, 1080], [360, 1040]]} seed={3} /><W pts={[[865, 1130], [865, 1080], [720, 1080], [720, 1040]]} seed={4} />
      <Tile x={80} y={150} s={250} src="store/lamp-halftone.png" seed={11} rotate={-2} />
      <Tile x={750} y={170} s={250} src="store/roundwindow-halftone.png" seed={12} rotate={2} />
      <Snap src="store/storefront.jpg" x={170} y={430} w={740} h={610} border={12} seed={13} rotate={-0.5} />
      <Tile x={80} y={1130} s={270} src="store/desk-halftone.png" seed={14} rotate={1} />
      <Tile x={730} y={1130} s={270} seed={15} color={brand.antraciet}><div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: brand.creme, fontFamily: fonts.sans }}>
        <div style={{ fontWeight: 600, fontSize: 170, lineHeight: 0.9 }}>1</div><div style={{ fontSize: 34 }}>title in stock</div></div></Tile>
      <Cover x={488} y={830} w={86} h={124} rotate={3} seed={16} />
      <Tape x={530} y={826} rotate={-10} seed={17} width={90} height={30} /></>) },
  { t: "New: one book, one swing tag", n: "A new structure: no board, just the object. The red book big on the cream table, a swing tag tied to it with string: 'In stock: 1 title'. Underbush note with an arrow.", C: () => (
    <><Ground kind="creme" />
      <Cover x={250} y={360} w={520} h={740} rotate={-5} seed={1} title="" author="" />
      <svg style={{ position: "absolute", inset: 0, width: 1080, height: 1920, overflow: "visible" }}>
        <path d="M 735 400 C 800 380, 820 420, 812 512" fill="none" stroke="#E4DBC6" strokeWidth={5} style={{ filter: "drop-shadow(0 2px 1px rgba(0,0,0,.3))" }} />
      </svg>
      <Ticket x={770} y={500} w={290} h={140} shape="tag" text="In stock: 1 title" sub="Ginza, Tokyo" color={brand.zand} seed={2} rotate={14} size={38} />
      {H("this is the whole shop", 120, 1180, 70, pen, -3)}
      <InkPath d="M 300 1170 C 260 1120, 280 1080, 330 1060" color={pen} width={5} tool="pen" at={0} dur={3} seed={3} /></>) },
  { t: "New: the type case with one slot used", n: "A new structure: a wooden printer's type case seen from above, dozens of compartments, all empty except one, which holds the red book. Reads as 'a store with room for everything, stocking one'.", C: () => {
    const rows = [[1, 1, 2, 1, 1], [1, 2, 1, 1, 1], [2, 1, 1, 2], [1, 1, 1, 1, 1, 1], [1, 3, 1, 1], [2, 1, 2, 1], [1, 1, 1, 2, 1], [1, 2, 2, 1]];
    const X = 80, Y = 190, Wd = 920, rh = 148, t = 14;
    const cells: { x: number; y: number; w: number; h: number; k: number }[] = [];
    rows.forEach((r, ri) => { const tot = r.reduce((a, b) => a + b, 0); let x = X + t; r.forEach((u, ci) => { const w = (Wd - t) * u / tot; cells.push({ x, y: Y + t + ri * rh, w: w - t, h: rh - t, k: ri * 10 + ci }); x += w; }); });
    const hit = cells.find((c) => c.k === 41)!;
    return (
      <><Ground kind="zand" ghost={false} />
        <PaperPiece color="#8C6440" seed={3} lift={0.9} print="normal" style={{ left: X, top: Y, width: Wd, height: rows.length * rh + t }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,.08) 0 2px, transparent 2px 15px), linear-gradient(135deg, rgba(255,255,255,.18), rgba(0,0,0,.18))" }} />
          {cells.map((c, i) => <div key={i} style={{ position: "absolute", left: c.x - X, top: c.y - Y, width: c.w, height: c.h, background: "linear-gradient(180deg, #4A3322, #5E4330)", boxShadow: "inset 0 8px 10px rgba(0,0,0,.55), inset 4px 0 6px rgba(0,0,0,.3)" }} />)}
        </PaperPiece>
        <Cover x={hit.x + hit.w / 2 - 55} y={hit.y + 6} w={110} h={hit.h - 12} rotate={0} seed={4} />
        <InkPath d={loopPath(hit.x + hit.w / 2, hit.y + hit.h / 2, hit.w * 0.42, hit.h * 0.62, 4)} color={brand.rood} width={9} at={0} dur={4} seed={4} />
        <Ticket x={560} y={110} w={420} h={80} text="Tokyo: 1 book" color={brand.creme} shape="chamfer" seed={6} rotate={-2} /></>);
  } },
];

/* 2. The flex: "Not one book at a time. One book, for a whole week... on half the design world's Tokyo itinerary." You picked B (itinerary card). */
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const lined = { backgroundImage: "repeating-linear-gradient(180deg, transparent 0 52px, rgba(70,127,178,.35) 52px 54px)", backgroundPosition: "0 40px" };
export const FLEX2: Opt[] = [
  { t: "Week planner, the same book every day", n: "B's yellow ground and torn paper, now a week planner: seven day rows, the same small red book on each, one orange highlighter stroke down the whole week. Storefront polaroid tucked behind.", C: () => (
    <><Ground kind="geel" />
      <Snap src="store/storefront.jpg" x={600} y={170} w={400} h={330} polaroid seed={1} rotate={8} />
      <PaperPiece color={brand.wit} edge="torn" seed={2} rotate={-2} lift={0.4} style={{ left: 90, top: 330, width: 820, height: 1080 }}>
        <div style={{ position: "absolute", left: 50, top: 40, fontFamily: fonts.sans, fontWeight: 600, fontSize: 64, color: INK }}>This week</div>
        {DAYS.map((d, i) => (
          <div key={d} style={{ position: "absolute", left: 50, right: 50, top: 150 + i * 128, height: 128, borderTop: `2px solid rgba(29,27,26,.25)`, display: "flex", alignItems: "center", fontFamily: fonts.sans, fontSize: 40, color: INK }}>
            <span style={{ width: 120, fontWeight: 500 }}>{d}</span><span style={{ opacity: 0.6, fontSize: 30 }}>{["Ginza, 11:00", "same book", "same book", "same book", "same book", "same book", "last day"][i]}</span>
          </div>))}
      </PaperPiece>
      <Marker color={brand.oranje} seed={3} style={{ left: 640, top: 470, width: 120, height: 900 }} />
      {DAYS.map((_, i) => <Cover key={i} x={665 + (rand(i) - 0.5) * 10} y={498 + i * 126} w={64} h={92} rotate={(rand(i + 4) - 0.5) * 10} seed={10 + i} />)}
      {H("one book, all week", 500, 392, 48, pen, -4)}</>) },
  { t: "Guidebook page, number 3 highlighted", n: "B as a torn guidebook page: 'Ginza, where to go', a numbered list, Morioka Shoten highlighted in orange with an Underbush star. The round window photo paperclipped to the corner.", C: () => (
    <><Ground kind="geel" />
      <PaperPiece color="#F4EFE2" edge="torn" seed={1} rotate={2} lift={0.4} style={{ left: 110, top: 280, width: 840, height: 1080 }}>
        <div style={{ position: "absolute", left: 56, top: 50, right: 56, fontFamily: fonts.sans, color: INK }}>
          <div style={{ fontSize: 26, letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.7 }}>Tokyo · Chuo</div>
          <div style={{ fontWeight: 600, fontSize: 92, lineHeight: 1, marginTop: 6 }}>Ginza</div>
          <div style={{ fontSize: 36, marginTop: 10, opacity: 0.75 }}>Where to go</div>
          {[["1", "Kabuki-za", "Theatre, since 1889."], ["2", "Itoya", "Twelve floors of stationery."], ["3", "Morioka Shoten", "One room, one book a week."], ["4", "Ginza Six", "Department store, rooftop garden."], ["5", "Tsukiji outer market", "Breakfast, early."]].map(([n, a, b], i) => (
            <div key={n} style={{ display: "flex", gap: 22, marginTop: i ? 34 : 48, alignItems: "baseline" }}>
              <div style={{ fontWeight: 600, fontSize: 46, width: 40 }}>{n}</div>
              <div><div style={{ fontWeight: 600, fontSize: 46 }}>{a}</div><div style={{ fontSize: 30, opacity: 0.7, marginTop: 4 }}>{b}</div></div>
            </div>))}
        </div>
      </PaperPiece>
      <Marker color={brand.oranje} seed={2} style={{ left: 196, top: 934, width: 400, height: 56 }} />
      {H("★ go here", 640, 900, 64, brand.rood, -6)}
      <Snap src="store/roundwindow.jpg" x={700} y={150} w={300} h={330} seed={3} rotate={7} />
      <Clip x={760} y={120} s={1.1} rotate={6} /></>) },
  { t: "Boarding pass and the list", n: "B as travel paper: a boarding pass to Tokyo, a lined notebook list in Underbush with 'Morioka Shoten' highlighted on line one, the storefront print tucked under the pass.", C: () => (
    <><Ground kind="geel" />
      <PaperPiece color={brand.wit} edge="torn" seed={1} rotate={-3} lift={0.35} style={{ left: 90, top: 560, width: 700, height: 820 }} innerStyle={lined}>
        <div style={{ position: "absolute", left: 70, top: 0, bottom: 0, width: 2, background: "rgba(164,28,37,.45)" }} />
        <div style={{ position: "absolute", left: 100, top: 34, fontFamily: fonts.hand, fontSize: 58, color: pen }}>Tokyo</div>
        {["1. Morioka Shoten", "2. ramen, Shinjuku", "3. 21_21 Design Sight", "4. Nezu garden", "5. pens, Itoya"].map((l, i) => (
          <div key={l} style={{ position: "absolute", left: 100, top: 150 + i * 108, fontFamily: fonts.hand, fontSize: 52, color: pen }}>{l}</div>))}
      </PaperPiece>
      <Marker color={brand.oranje} seed={2} style={{ left: 170, top: 740, width: 470, height: 50 }} />
      <Snap src="store/storefront.jpg" x={520} y={240} w={470} h={380} seed={3} rotate={6} />
      <PaperPiece color={brand.creme} seed={4} rotate={-8} lift={0.5} style={{ left: 120, top: 200, width: 640, height: 300 }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", fontFamily: fonts.sans, color: INK }}>
          <div style={{ flex: 1, padding: "26px 30px", borderRight: "3px dashed rgba(29,27,26,.35)" }}>
            <div style={{ fontSize: 22, letterSpacing: "0.14em", opacity: 0.7 }}>BOARDING PASS</div>
            <div style={{ fontWeight: 600, fontSize: 96, lineHeight: 1, marginTop: 14 }}>AMS → HND</div>
            <div style={{ fontSize: 26, marginTop: 18, opacity: 0.75 }}>SEAT 34K · GATE E7 · 10:55</div>
          </div>
          <div style={{ width: 150, padding: "26px 18px", fontSize: 22, opacity: 0.8 }}>TOKYO<br /><br /><span style={{ fontWeight: 600, fontSize: 40 }}>34K</span></div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 22, background: brand.hemel, opacity: 0.9 }} />
      </PaperPiece></>) },
  { t: "Four itineraries, two have it", n: "B as evidence of 'half the design world': four different itineraries (notebook, hotel memo, newsprint, phone note) on the yellow ground. Two of them have Morioka Shoten highlighted.", C: () => {
    const notes: { x: number; y: number; w: number; h: number; r: number; c: string; title: string; items: string[]; hit: number; hand?: boolean }[] = [
      { x: 70, y: 220, w: 460, h: 520, r: -4, c: brand.wit, title: "Tokyo, 4 days", items: ["Meiji shrine", "Morioka Shoten", "Golden Gai", "teamLab"], hit: 1, hand: true },
      { x: 560, y: 250, w: 440, h: 480, r: 3, c: "#F3EEDF", title: "HOTEL OKURA", items: ["sushi, 8pm", "Shibuya crossing", "Daikanyama T-Site", "karaoke"], hit: -1 },
      { x: 90, y: 790, w: 450, h: 520, r: 2, c: "#EFEAE0", title: "Design trip", items: ["21_21 Design Sight", "Itoya", "Nezu museum", "Mori art museum"], hit: -1 },
      { x: 570, y: 760, w: 430, h: 560, r: -3, c: brand.wit, title: "notes", items: ["Morioka Shoten!!", "coffee, Kiyosumi", "Tsutaya Ginza", "Muji hotel"], hit: 0, hand: true },
    ];
    return (
      <><Ground kind="geel" />
        {notes.map((n, i) => (
          <React.Fragment key={i}>
            <PaperPiece color={n.c} edge={i % 2 ? "cut" : "torn"} seed={i + 1} rotate={n.r} lift={0.4} style={{ left: n.x, top: n.y, width: n.w, height: n.h }} innerStyle={n.hand ? lined : undefined}>
              <div style={{ position: "absolute", left: 40, top: 36, right: 30, fontFamily: n.hand ? fonts.hand : fonts.sans, color: n.hand ? pen : INK }}>
                <div style={{ fontWeight: n.hand ? 400 : 600, fontSize: n.hand ? 48 : 34, letterSpacing: n.hand ? 0 : "0.06em" }}>{n.title}</div>
                {n.items.map((it, k) => <div key={k} style={{ fontSize: n.hand ? 44 : 32, marginTop: n.hand ? 30 : 34, fontWeight: n.hand ? 400 : 400 }}>{it}</div>)}
              </div>
            </PaperPiece>
            {n.hit >= 0 && <Marker color={brand.oranje} seed={10 + i} style={{ left: n.x + 34, top: n.y + (n.hand ? 120 : 116) + n.hit * 74 + (n.hand ? 20 : 0), width: 330, height: 46, transform: `rotate(${n.r}deg)` }} />}
          </React.Fragment>))}
        <Ticket x={300} y={1340} w={480} h={90} text="2 out of 4" color={brand.antraciet} seed={20} rotate={-2} tacks /></>);
  } },
];

/* 3. The problem: "Japan had around 21,000 at the start of the century. Today, it's about half that." You picked A; these are other ways to chart it. */
export const PROBLEM2: Opt[] = [
  { t: "Pictogram shops, half peeled off", n: "Unit chart: 21 cut-paper shopfronts, one per 1,000 bookstores. Ten are peeled away, leaving dashed outlines and a scrap of tape. Key on a ticket.", C: () => (
    <><Ground kind="mauve" />
      <div style={{ position: "absolute", left: 80, top: 230, fontFamily: fonts.sans, fontWeight: 600, fontSize: 64, color: INK }}>Bookstores in Japan</div>
      <div style={{ position: "absolute", left: 80, top: 316, fontFamily: fonts.sans, fontSize: 38, color: INK, opacity: 0.7 }}>2000 → today</div>
      {Array.from({ length: 21 }).map((_, i) => {
        const x = 80 + (i % 7) * 132, y = 470 + Math.floor(i / 7) * 220, gone = [2, 5, 6, 9, 11, 12, 15, 17, 19, 20].includes(i);
        return gone ? (
          <React.Fragment key={i}>
            <svg style={{ position: "absolute", left: x, top: y, width: 110, height: 110, overflow: "visible" }}><path d="M 0 37 L 55 4 L 110 37 L 110 110 L 0 110 Z" fill="none" stroke="rgba(110,85,78,.55)" strokeWidth={3} strokeDasharray="9 8" /></svg>
            {i % 3 === 0 && <Tape x={x + 20} y={y + 20} rotate={-30} seed={i} width={60} height={22} />}
          </React.Fragment>
        ) : <ShopIcon key={i} x={x} y={y} w={110} color={AESOP[i % 3 === 0 ? 5 : i % 3 === 1 ? 2 : 1]} seed={i + 3} rotate={(rand(i) - 0.5) * 4} />;
      })}
      <ShopIcon x={120} y={1200} w={70} color={brand.terracotta} seed={40} />
      <div style={{ position: "absolute", left: 210, top: 1222, fontFamily: fonts.sans, fontSize: 38, color: INK }}>= 1,000 bookstores</div>
      <Ticket x={600} y={1190} w={380} h={96} text="11 of 21 left" color={brand.antraciet} seed={41} rotate={2} tacks /></>) },
  { t: "Area chart cut from paper", n: "A line chart made of torn terracotta paper on graph paper: the edge falls from about 21,000 in 2000 to about half today. The book stall prints through the paper, year tags along the bottom.", C: () => (
    <><Ground kind="graph" />
      <InkPath d="M 120 420 L 120 1260 L 980 1260" color={pen} width={5} tool="pen" at={0} dur={3} seed={1} />
      <Shape x={122} y={470} w={856} h={790} d="M 0 0 L 12 2 L 25 8 L 38 15 L 50 22 L 62 30 L 75 37 L 88 44 L 100 50 L 100 100 L 0 100 Z" color={brand.terracotta} seed={2} lift={0.35}>
        <Img src={img("bookshop-halftone.png")} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.5 }} />
      </Shape>
      <PaperDashLine />
      {["2000", "2008", "2016", "today"].map((y, i) => <YearTag key={y} x={90 + i * 250} y={1290} text={y} size={38} rotate={(rand(i) - 0.5) * 6} seed={10 + i} />)}
      <Ticket x={150} y={300} w={330} h={96} text="≈21,000" color={brand.creme} seed={20} rotate={-2} tacks />
      <Ticket x={650} y={720} w={330} h={96} text="≈11,000" color={brand.antraciet} seed={21} rotate={2} tacks />
      <Sticker x={978} y={865} d={36} /></>) },
  { t: "Half a disc", n: "Pie as a cut object: the book stall printed on an orange paper disc, cut in half. The missing half lies off to the side, face down in sand-coloured paper; a dashed pen line shows where it was.", C: () => (
    <><Ground kind="creme" />
      <Ticket x={110} y={230} w={420} h={100} text="2000: ≈21,000" color={brand.creme} seed={1} rotate={-3} shape="chamfer" />
      <svg style={{ position: "absolute", left: 140, top: 420, width: 800, height: 800, overflow: "visible" }}><path d="M 400 0 A 400 400 0 0 1 400 800" fill="none" stroke={pen} strokeWidth={4} strokeDasharray="14 12" /></svg>
      <Shape x={140} y={420} w={800} h={800} d="M 50 0 C 22 0, 0 22, 0 50 C 0 78, 22 100, 50 100 Z" color={brand.oranje} seed={2}>
        <Img src={img("bookshop-halftone.png")} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      </Shape>
      <Shape x={660} y={1060} w={520} h={520} d="M 50 0 C 78 0, 100 22, 100 50 C 100 78, 78 100, 50 100 Z" color={brand.zand} seed={3} rotate={28} />
      <Ticket x={240} y={1250} w={380} h={100} text="today: about half" color={brand.antraciet} seed={4} rotate={2} />
      {H("gone", 840, 1200, 64, pen, -8)}</>) },
  { t: "Two squares, half the area", n: "Area-honest comparison on graph paper: a big square print of the book stall for 2000, and a square with exactly half its area for today, nested in its corner in orange. Pen dimension marks.", C: () => {
    const S = 760, s = Math.round(S / Math.SQRT2), X = 160, Y = 330;
    return (
      <><Ground kind="graph" />
        <Print src="bookshop-halftone.png" x={X} y={Y} w={S} h={S} seed={1} rotate={0} tape={false} paper={brand.zand} />
        <Print src="bookshop-orange.png" x={X} y={Y + S - s} w={s} h={s} seed={2} rotate={0} tape={false} paper={brand.oranje} />
        <Ticket x={X + S - 360} y={Y + 30} w={330} h={86} text="2000 · ≈21,000" color={brand.creme} seed={3} size={36} />
        <Ticket x={X + 30} y={Y + S - s + 30} w={330} h={86} text="today · ≈11,000" color={brand.antraciet} seed={4} size={36} />
        <InkPath d={`M ${X} ${Y + S + 40} L ${X + S} ${Y + S + 40} M ${X} ${Y + S + 25} L ${X} ${Y + S + 55} M ${X + S} ${Y + S + 25} L ${X + S} ${Y + S + 55}`} color={pen} width={4} tool="pen" at={0} dur={3} seed={5} />
        {H("half the area, half the shops", X - 40, Y + S + 70, 50)}
        <Tape x={X + 20} y={Y - 6} rotate={-30} seed={6} /><Tape x={X + S - 30} y={Y - 6} rotate={30} seed={7} /></>);
  } },
];
const PaperDashLine: React.FC = () => <InkPath d="M 122 865 L 978 865" color={brand.rood} width={4} tool="pen" at={0} dur={3} seed={9} />;

/* 4. The usual fix: "More titles. More shelves. More stuff at the checkout." None picked: five new ones. Books first, then notebooks, socks, candles, games, totes. */
const STUFF = (k: number, x: number, y: number, s = 1, r = 0, c?: string): React.ReactNode => {
  const col = c ?? AESOP[k % AESOP.length];
  switch (k % 6) {
    case 0: return <Notebook key={`n${x}${y}`} x={x} y={y} w={150 * s} h={210 * s} color={col} rotate={r} seed={k + 3} />;
    case 1: return <Sock key={`s${x}${y}`} x={x} y={y} s={s} color={col} rotate={r} seed={k + 3} />;
    case 2: return <CandleJar key={`c${x}${y}`} x={x} y={y} s={s} color={col} rotate={r} seed={k + 3} />;
    case 3: return <GameBox key={`g${x}${y}`} x={x} y={y} w={220 * s} h={160 * s} color={col} rotate={r} seed={k + 3} />;
    case 4: return <Tote key={`t${x}${y}`} x={x} y={y} w={210 * s} h={230 * s} color={col} rotate={r} seed={k + 3} />;
    default: return <Mug key={`m${x}${y}`} x={x} y={y} s={s} color={col} rotate={r} seed={k + 3} />;
  }
};
export { STUFF };
export const USUAL2: Opt[] = [
  { t: "Four shelves, four years", n: "A timeline you read downward, in the restrained palette: 2000 is a shelf of books. 2008 adds notebooks. 2015 adds socks and candles. Today: games and totes too, and only a few books left.", C: () => {
    const rows: [string, number, React.ReactNode[]][] = [
      ["2000", 1, []],
      ["2008", 0.62, [STUFF(0, 650, 0, 0.62, -3, brand.olijf), STUFF(0, 760, 0, 0.62, 4, brand.rozeBruin)]],
      ["2015", 0.38, [STUFF(0, 440, 0, 0.6, -2, brand.olijf), STUFF(1, 545, -6, 0.75, 6, brand.terracotta), STUFF(2, 690, 34, 0.75, 0, brand.zand), STUFF(1, 800, -4, 0.75, -8, brand.mauve)]],
      ["today", 0.16, [STUFF(0, 240, 0, 0.58, 3, brand.olijf), STUFF(1, 330, -6, 0.7, -6, brand.terracotta), STUFF(2, 450, 40, 0.7, 0, brand.zand), STUFF(3, 560, 84, 0.68, 0, brand.donkerrood), STUFF(4, 730, 46, 0.62, -2, brand.zand), STUFF(2, 880, 40, 0.62, 0, brand.rozeBruin)]],
    ];
    return (
      <><Riso color={brand.tintCreme} />
        {rows.map(([yr, frac, items], i) => {
          const y = 190 + i * 315;
          return (
            <React.Fragment key={yr}>
              <Shelf x={150} y={y} w={880} h={260} seed={40 + i} fill={frac} gaps={0.02} lean={0.2} back="#E9E2D2" plank="#8A6340" />
              <div style={{ position: "absolute", left: 150, top: y }}>{items.map((it, k) => <div key={k} style={{ position: "absolute", left: 0, top: 70 }}>{it}</div>)}</div>
              <YearTag x={20} y={y + 90} text={yr} size={yr === "today" ? 30 : 36} rotate={-90} seed={50 + i} />
            </React.Fragment>);
        })}
        {H("+ notebooks", 640, 470, 46)}{H("+ socks, candles", 560, 790, 46)}{H("+ games, totes", 600, 1105, 46)}</>);
  } },
  { t: "The book loses the stage", n: "The one you asked for: a single red book in the middle of the table, then notebooks, socks, candles, games, totes and mugs pile on until only one corner of the book still shows. Underbush: 'the book is in here somewhere'.", C: () => {
    const items: React.ReactNode[] = [];
    for (let i = 0; i < 46; i++) {
      const a = rand(i * 7 + 1) * Math.PI * 2, d = 40 + rand(i * 7 + 2) * 520 * (i < 22 ? 0.5 : 1);
      const x = 440 + Math.cos(a) * d * 1.05 - 90, y = 780 + Math.sin(a) * d * 1.25 - 90;
      const c = i % 5 === 0 ? [brand.oranje, brand.roze, brand.hemel, brand.geel][i % 4] : AESOP[Math.floor(rand(i * 7 + 3) * AESOP.length)];
      items.push(<React.Fragment key={i}>{STUFF(Math.floor(rand(i * 7 + 4) * 6), x, y, 0.7 + rand(i * 7 + 5) * 0.5, (rand(i * 7 + 6) - 0.5) * 50, c)}</React.Fragment>);
    }
    return (
      <><Ground kind="creme" />
        <Cover x={380} y={640} w={300} h={420} rotate={-6} seed={1} />
        {items.slice(0, 44)}
        <div style={{ position: "absolute", inset: 0, clipPath: "polygon(360px 610px, 480px 600px, 372px 740px)" }}><Cover x={380} y={640} w={300} h={420} rotate={-6} seed={1} /></div>
        <PaperPiece color={brand.creme} seed={99} lift={0.4} rotate={-6} style={{ left: 120, top: 150, width: 600, height: 110 }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", paddingLeft: 26, fontFamily: fonts.hand, fontSize: 58, color: pen }}>the book is in here somewhere</div>
        </PaperPiece>
        <InkPath d="M 560 270 C 520 400, 420 470, 400 620" color={pen} width={5} tool="pen" at={0} dur={3} seed={2} />
        <InkPath d={loopPath(402, 660, 60, 46, 3)} color={brand.rood} width={8} at={0} dur={3} seed={3} /></>);
  } },
  { t: "Floor plan, filling up", n: "Two plans on tracing-blue paper: a small one for 2000, all books. A big one for today, carved into coloured zones for notebooks, socks, candles, games and totes, with books squeezed into one corner.", C: () => {
    const zones: [number, number, number, number, string, string][] = [
      [0, 0, 0.42, 0.34, brand.mauve, "books"], [0.42, 0, 0.58, 0.22, brand.olijf, "notebooks"], [0.42, 0.22, 0.3, 0.3, brand.terracotta, "socks"],
      [0.72, 0.22, 0.28, 0.3, brand.zand, "candles"], [0, 0.34, 0.42, 0.36, brand.donkerrood, "games"], [0.42, 0.52, 0.58, 0.48, brand.rozeBruin, "totes"], [0, 0.7, 0.42, 0.3, brand.bos, "mugs, cards"],
    ];
    const X = 100, Y = 560, Wd = 880, Ht = 860;
    return (
      <><Riso color={brand.tintHemel} />
        <PaperPiece color={brand.mauve} seed={1} lift={0.3} style={{ left: 100, top: 190, width: 300, height: 250 }}><div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(90deg, rgba(255,250,235,.4) 0 3px, transparent 3px 14px)" }} /></PaperPiece>
        <YearTag x={110} y={450} text="2000" size={36} seed={2} />
        <div style={{ position: "absolute", left: 430, top: 250, width: 560, fontFamily: fonts.sans, fontWeight: 600, fontSize: 56, lineHeight: 1.05, color: INK }}>Same floor, more things</div>
        {zones.map(([zx, zy, zw, zh, c, l], i) => (
          <PaperPiece key={l} color={c} seed={10 + i} lift={0.3} rotate={(rand(i) - 0.5) * 1.2} style={{ left: X + zx * Wd + 4, top: Y + zy * Ht + 4, width: zw * Wd - 8, height: zh * Ht - 8 }}>
            {l === "books" && <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(90deg, rgba(255,250,235,.4) 0 3px, transparent 3px 14px)" }} />}
            <div style={{ position: "absolute", left: 16, top: 12, fontFamily: fonts.sans, fontWeight: 500, fontSize: 36, color: ["#C8C0A8", "#B99F99"].includes(c) ? INK : brand.creme }}>{l}</div>
          </PaperPiece>))}
        <InkPath d={polyline([[X, Y], [X + Wd, Y], [X + Wd, Y + Ht], [X + Wd * 0.55, Y + Ht]], 2)} color={INK} width={6} tool="pen" at={0} dur={3} seed={4} />
        <InkPath d={polyline([[X + Wd * 0.4, Y + Ht], [X, Y + Ht], [X, Y]], 2)} color={INK} width={6} tool="pen" at={0} dur={3} seed={5} />
        <YearTag x={X + Wd - 170} y={Y + Ht + 20} text="today" size={36} seed={6} rotate={2} /></>);
  } },
  { t: "Swing tags on a rail", n: "A shop rail with six price tags hanging at different lengths, read left to right as time: books, then notebooks, socks, candles, games, totes. Each tag louder than the last, each with its object under it.", C: () => {
    const tags: [string, string, number][] = [["books", brand.creme, 0], ["+ notebooks", brand.zand, 1], ["+ socks", brand.rozeBruin, 2], ["+ candles", brand.terracotta, 3], ["+ games", brand.olijf, 4], ["+ totes", brand.donkerrood, 5]];
    return (
      <><Riso color={brand.mauve50} />
        <div style={{ position: "absolute", left: 40, right: 40, top: 200, height: 18, borderRadius: 9, background: "linear-gradient(180deg, #8E8A84, #45423E)", filter: "drop-shadow(0 4px 4px rgba(0,0,0,.3))" }} />
        {tags.map(([l, c, i]) => {
          const x = 70 + (i % 3) * 330, row = Math.floor(i / 3), len = 90 + row * 520 + (i % 3) * 40, y = 218 + len;
          return (
            <React.Fragment key={l}>
              <div style={{ position: "absolute", left: x + 140, top: 218, width: 3, height: len, background: "#BFB6A3" }} />
              <Ticket x={x + 16} y={y} w={250} h={92} text={l} shape="chamfer" color={c} seed={10 + i} rotate={(rand(i) - 0.5) * 8} size={36} />
              <Tack x={x + 141} y={y + 14} r={9} />
              <div style={{ position: "absolute", left: x + 40, top: y + 130 }}>{i === 0 ? <Cover x={40} y={0} w={130} h={190} seed={20} /> : STUFF(i - 1, 20, 10, 0.8, 0, AESOP[(i * 2) % AESOP.length])}</div>
            </React.Fragment>);
        })}
        {H("first books, then everything", 150, 1390, 54)}</>);
  } },
  { t: "The shop window, three times", n: "One shopfront at three moments, stacked: in 2000 the window is all book covers; in 2010 books share it with notebooks and a candle; today it's socks, totes, a game and one book at the back.", C: () => {
    const win = (y: number, yr: string, kids: React.ReactNode) => (
      <React.Fragment key={yr}>
        <PaperPiece color={brand.bos} seed={yr.length + 3} lift={0.45} print="normal" style={{ left: 90, top: y, width: 900, height: 380 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 60, backgroundImage: `repeating-linear-gradient(90deg, ${brand.terracotta} 0 60px, ${brand.creme} 60px 120px)`, opacity: 0.9 }} />
          <div style={{ position: "absolute", left: 30, right: 30, top: 84, bottom: 30, background: "linear-gradient(180deg, #E9E2D2, #D8CFBC)" }} />
        </PaperPiece>
        <div style={{ position: "absolute", left: 120, top: y + 84, width: 840, height: 270, overflow: "hidden" }}>{kids}</div>
        <YearTag x={30} y={y + 300} text={yr} size={36} seed={yr.length + 9} rotate={-6} />
      </React.Fragment>);
    const covers = (n: number, x0: number, c0 = 0) => Array.from({ length: n }).map((_, i) => <Cover key={i} x={x0 + i * 112} y={44 + (i % 2) * 14} w={100} h={150} color={AESOP[(i + c0) % AESOP.length]} rotate={(rand(i + c0) - 0.5) * 8} seed={i + c0} />);
    return (
      <><Riso color={brand.tintCreme} />
        {win(170, "2000", <>{covers(7, 30)}</>)}
        {win(600, "2010", <>{covers(4, 30, 3)}{STUFF(0, 500, 40, 0.75, -4, brand.olijf)}{STUFF(0, 610, 50, 0.7, 5, brand.rozeBruin)}{STUFF(2, 720, 60, 0.85, 0, brand.zand)}</>)}
        {win(1030, "today", <><Cover x={380} y={30} w={80} h={120} seed={30} color={brand.mauve} />{STUFF(1, 20, 30, 0.9, -8, brand.terracotta)}{STUFF(4, 150, 60, 0.8, 3, brand.zand)}{STUFF(3, 420, 120, 0.8, -3, brand.donkerrood)}{STUFF(2, 640, 60, 0.85, 0, brand.rozeBruin)}{STUFF(1, 740, 20, 0.85, 12, brand.olijf)}{STUFF(5, 250, 130, 0.8, 0, brand.mauve)}</>)}</>);
  } },
];

void PaperBar; void Label; void Tape; void Marker;
