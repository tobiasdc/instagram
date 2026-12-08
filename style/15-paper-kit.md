# 15 · Paper kit (the overhead-camera build)

The working method since 2026-12-08. Everything in a scene is a piece of paper on a table, filmed from above. Code: `src/style/paper.tsx`. Proof: `src/PaperProof.tsx` → `out/paper-proof.mp4`. What each material is based on: `14-reference-study.md`.

## Scene skeleton

```tsx
<AbsoluteFill style={{ background: brand.mauve50 }}>
  <PaperDefs />                                       {/* once per composition: edge, fibre and bleed filters */}
  <RGBSplit variant="blueLift" px={1.2} kickAt={cuts} kickPx={3}>
    <OverheadCamera>                                  {/* the lens: drift, light falloff, flicker, softness */}
      <Sequence ...>
        <PaperTable color={brand.tintMauve} folds />  {/* the table / base sheet */}
        ...pieces, in glue order: first placed = bottom
      </Sequence>
    </OverheadCamera>
  </RGBSplit>
  <Subtitle ... />                                    {/* burned in after the camera: crisp */}
  <Grain opacity={0.045} />
</AbsoluteFill>
```

Glue order is z-order. In ref 01 the bars go down first and the building is glued over their feet, so `PaperBar`s render before the building.

## Components

| Component | What it is | Key props |
|---|---|---|
| `PaperDefs` | SVG filters: `cut-0..5` (scissor wobble, 3px), `torn-0..5` (ragged, 14px), `fibre`, `bleed` | render once |
| `PaperTable` | base sheet: colour, fibre, optional grid paper, optional fold creases (vertical 51%, horizontal 47%) | `color`, `folds`, `grid` |
| `PaperPiece` | any cut or torn piece of paper with something printed on it | `color`, `edge` cut/torn/none, `seed`, `rotate`, `lift`, `at`, `from`, `print` |
| `PaperLetters` | ransom-number: one swatch per character, mixed faces, stuck down 2 frames apart | `text`, `at`, `stagger`, `size`, `seed` |
| `PaperStrip` | the "underline": a strip of yellow paper slid in from the left | `x`, `y`, `width`, `height` 22, `color` geel, `rotate` -1.5 |
| `PrintedPhoto` | a halftone print on photo paper with a white border | `src`, `width`, `height`, `border` |
| `PaperBar` | watercolour bar: pigment body, granulation, optional pale top wash, grows on 2s | `height`, `color`, `wash`, `bleed` 0 to 0.4 |
| `PaperDashes` | dashed line of cut black paper bits, laid three at a time | `y`, `width`, `dash`, `thick` |
| `OverheadCamera` | noise drift ±1.2px, 1.01 overscan, exposure flicker on 2s ±1.25%, blur 0.45px, light falloff from upper left | `light` |

### How a piece is built (`PaperPiece`)

1. Outer layer: position, placement offset, rotation, contact shadow (double drop-shadow, falling down, never sideways).
2. Paper layer: background colour + fibre, **with the edge filter**. Torn pieces get a creme core layer underneath with a different tear, so the white paper core shows along the tear.
3. Print layer: the children, **without the edge filter** (type stays sharp and undistorted). Blend is chosen by paper luminance: `multiply` on light paper (ink sinks into paper), `normal` on dark paper (light type is the paper showing through). Override with `print`.

## Motion: placement, not animation

`usePlace(at, seed, from)`:

- Piece appears at frame `at`, already full size, offset by `from` (default x ±30px, y 40 to 80px, r ±4°).
- Offset decays on 2s: 100% (f0) → 25% (f2) → 0 (f4). That is a hand nudging it into place.
- After that, a re-shoot jitter every 2 frames: ±0.4px, ±0.12°. Stop-motion boil: the piece was lifted and re-laid between exposures.
- No scale, no opacity. Ever.

Timing guide at 24 fps: letters 2 frames apart; a new piece every 4 to 8 frames on voice beats; bars grow in 4 steps over 8 frames, 2 frames apart per bar.

## Assets

### Halftone prints: `scripts/halftone.py`

```bash
python3 -I scripts/halftone.py in.jpg out.png --cell 8 --width 2000 --contrast 1.15 --paper EFEBE3 --silhouette column --drop-saturated
```

- `--cell` dot pitch in output px. 8 to 10 at 2000w for buildings; 9 at 1400w for portraits.
- `--paper` + `--silhouette column`: an opaque cut-out, scissor-cut along the top edge of the subject (rooflines). `all` for a rectangular print. Without `--paper` you get ink-only dots to put on a `PaperPiece`.
- `--drop-saturated`: strips coloured graphics off a source (used to lift the building off ref 01's orange bars).
- `--min-run` 14: how tall a subject run must be before the cut starts, so specks and dashes do not drag the cut line up.
- Render at least 1.3x the on-screen size.

### Fonts on paper
- Numbers and punch words: `PaperLetters` with `ransomFonts`.
- Statements on a slip: Söhne Halbfett 600, -3% tracking, multiplied into a white or creme slip.
- Secondary line on a torn slip: Söhne Buch 400, 56px.

## The camera layer (the only digital part)

- Blue lift 1.2px uniform, 3px on the 2 frames at each cut. Tobias asked for "very tiny"; above 2px at 1080w it starts to look like a filter.
- The RGB copy is clipped at the frame edges, so no coloured line appears where a channel slid off.
- Grain 4 to 5%, re-seeded every 2 frames.
- Subtitles go **after** the camera: they are burned in, not on the table.

## Systems kit (refs 13, 14, 15): `src/style/systems.tsx`

Proof: `src/SystemsProof.tsx` → `out/systems-proof.mp4`. Mount `<SystemsDefs />` next to `<PaperDefs />`.

| Component | What it is |
|---|---|
| `RisoGround` | one screenprint ink with uneven density, scanner streaks, fibre. Board-sized when the camera pulls out |
| `Wire` + `wireEnd` | orthogonal route of paper strips, one segment per 2 frames; `wireEnd` gives the frame its node should land |
| `Pin`, `Thread` | map pins pressed in, then taut thread between them |
| `PolarPrint`, `FanPrint`, `WavePrint`, `LeafPrint`, `SchematicPrint`, `BarPrint` | line-art prints in one ink, to put inside a `PaperPiece` |
| `Newsprint` | headline (Söhne 600, sentence case) + justified serif columns, with the mirrored back page showing through |
| `Speckle`, `Distress` | white spray on a ground; paper-white wear knocked out of heavy type |
| `Marker`, `Wash` | translucent pigment multiplied into paper |
| `PaperPiece radius` | round and half-disc cuts (paper dots, tickets): clips fibre and print to the shape |

**Board recipe** (ref 13): build the board at 1.5x the frame, start the `Camera` tight on the centre node (scale ~1.5), lay wires outward, land each node when its wire arrives (`wireEnd`), pull out to ~0.68 by 75% of the shot. Wires render before nodes. One ink per print, one paper per print, one spot colour in the whole board (the centre node).

**Line screen**: `scripts/halftone.py ... --mode lines --cell 13 --contrast 1.0 --ink 2E261B` (`--wave` sine amplitude, `--relief` how far tone bends the lines).

## Tactility pass (refs 16 to 23): textures, marks, tape, ghosts

### Offline textures: `scripts/textures.py`
```bash
python3 -I scripts/textures.py relief public/assets/textures/paper-relief.png   # 1440x2560 relief map, overlay
python3 -I scripts/textures.py dust public/assets/textures/dust.png             # specks and hairs, multiply
python3 -I scripts/textures.py ink scan.jpg public/assets/textures/news-x.png   # newspaper scan -> ink-only layer
```
- `Relief` and `Dust` (paper.tsx) are rendered 1:1 so the grain has a fixed physical size. Every `PaperPiece` gets relief at 45% with its own offset; `PaperTable` and `RisoGround` get relief 60% + dust 55%.
- Ghost newspapers: two public-domain 1915 pages from the Library of Congress (Chronicling America): The Glasgow Courier, 16 April 1915; The St. Tammany Farmer, 17 April 1915. Listed in `NEWS` (marks.tsx).

### Marks: `src/style/marks.tsx` (mount `<MarksDefs />`)
| Component | Use |
|---|---|
| `InkPath` | any drawn line. `tool`: `marker` (translucent felt tip, multiplied, pooled edges, skips), `paint` (opaque paint marker for coloured grounds: yellow wires on blue), `pen` (ink). Draws on in steps on 2s |
| `polyline`, `loopPath`, `arrowPath` | path helpers: routed wires with hand-turned corners, a loop that overshoots its start, a bowed arrow |
| `Tape` | translucent matte tape with dispenser-torn ends, faint sheen and wrinkle; tape the corners of prints |
| `Ghost` | ink-only page at 3 to 4% multiplied under everything. Legible = too strong |

### Camera finish
- `RGBSplit variant="lens" px={1.1}`: measured diagonal fringe. Kicks to 2.5 on cuts.
- `OverheadCamera` now runs `blur(0.45px) url(#digitise)`: soft lens, then one sharpening pass (unsharp mask, radius 1.8, amount 0.45) for the digitiser halo.

### Rules
- A marker on a coloured ground multiplies into it (yellow on blue turns green). Use `tool="paint"` there.
- Cut-outs get a white rim: `drop-shadow(0 0 0.8px #fff)` before the contact shadow.
- Ghost layers sit directly on the table, under every piece, never over a subject.

## Known gaps

- Hands (ref 09) are not built yet: needs a cut-out engraved hand asset.
- Paperclip and tape (ref 07), sticker edge (ref 04), polaroid border (ref 06) are described in `14` but not yet components.
- Test crops in `public/assets/test/` come from the moodboard. Never publish them; replace with licensed or public-domain images.
