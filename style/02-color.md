# 02 · Colour

Hex values marked [measured] come from k-means on reference frames (`reference/pixel-measurements.json`), so they include compression and the tint treatment. They are the *perceived* colour, which is what we want to reproduce. [eyeballed] means sampled by eye from small regions.

## Brand palette (primary) [brief]

Source: Figma "The Beige Test · results", "Kleuren in gebruik". Exact values. In code: `brand` and `light` in `src/style/theme.ts`.

| Light | Hex | Role in reels |
|---|---|---|
| Wit | `#FFFFFF` | subtitle text, outlined ransom glyphs |
| Crème | `#FFFAEB` | warm base centre, light ransom swatch |
| Mauve 50 | `#F3F2F0` | **default base centre** |
| Tint crème | `#F7F7ED` | archival photo border |
| Tint hemel | `#EDF5F7` | cool base variant |
| Tint mauve | `#EDE8E9` | swatch, soft panels |
| Tint roze | `#F7EDF7` | soft panels |
| Roze | `#FCDBFF` | swatch, playful accent |
| Hemel | `#82D5F4` | structure: arrows, diagram lines, swatch |
| Geel | `#FFBF16` | **highlight**: draw-on boxes, underlines, light cones |
| Zand | `#C8C0A8` | **vignette target**, swatch |
| Roze-bruin | `#B99F99` | swatch, muted data |
| Groen | `#06AC3E` | positive data only |
| Oranje | `#EE7200` | data bars and lines |

| Dark | Hex | Role in reels |
|---|---|---|
| Zwart | `#0D0C0B` | ink, subtitle box, dark swatch |
| Antraciet | `#212121` | secondary ink |
| Mauve 800 | `#3B3836` | dark mode base |
| Bos | `#473C2B` | dark mode panels |
| Olijf | `#685017` | dark accent |
| Mauve | `#6E554E` | dark accent |
| Mauve score | `#6E5458` | dark accent |
| Terracotta | `#A74025` | swatch, warm accent |
| Rood | `#A41C25` | alarm: cross-outs, pill caption variant, swatch |
| Donkerrood | `#641602` | depth for red |

Light mode base: radial light, centre Mauve 50 (or Crème for warm pieces), falling to Zand at the corners. [measured on ref 11] the reference vignette drops ~30% in brightness from centre (`#E6E3E7`) to corners (`#A19EA2`); with brand colours keep that drop but warm.

Extended ramps (Licht/Donker uitgebreid: Perkament, Kalk, Salie, Mos, Klei, Roest, Honing, Oker, Amber, Tabak, Lavendel, Pruim, Inkt…) are in the same Figma section. Pull them when a scene needs tints.

The tables below are the measured reference palettes. Use them to understand the references; use the brand palette in production.

## Dark Archive palette (reference)

| Token | Hex | Use | Source |
|---|---|---|---|
| `ink.0` | `#0A0A0A` | deepest base, never pure #000 | [measured] music bases #0a0a0a to #121110 |
| `ink.1` | `#141414` | base plate | [measured] |
| `ink.2` | `#1B1A1A` | textured background mid | [measured] editorial @9.5s, @3.5s |
| `ink.3` | `#2A2C2E` | concrete / mesh highlights | [measured] editorial @41s |
| `ash` | `#4A4A4B` | tinted-down background imagery, mid grey | [measured] editorial @13.5s |
| `bone` | `#E4E3E0` | whites after tint, cut-out paper white | [measured] editorial @41s |
| `paper.white` | `#F2F1EC` | brightest white allowed in dark mode | [measured] editorial @3.5s |
| `signal.yellow` | `#F3EF30` | hand-drawn boxes, highlight | [measured] music @15.5s |
| `signal.yellowSoft` | `#E6E88D` | glowing waveform / glowing line work | [measured] music @1.5s |
| `signal.lime` | `#D4DE2C` | icon discs (bulbs) | [eyeballed] |
| `signal.red` | `#E2141A` | caption pills, alarm accents | [measured] music #e80f10, #d31b1b |
| `signal.redDeep` | `#BB1C1C` | arrows, tint maps | [measured] editorial @34.5s |
| `signal.cyan` | `#35C6E6` | burst lines, small labels ("WHY THIS"), arrows | [eyeballed] |
| `signal.purple` | `#6A1FD0` | chart lines, scribbles, icon discs | [eyeballed] |
| `signal.blue` | `#4A5FD6` | second chart line | [eyeballed] |
| `sky` | `#467FB2` | sky cut-outs (a real photo colour, keep it) | [measured] editorial @16s |

## Paper Daylight palette (reference)

| Token | Hex | Use | Source |
|---|---|---|---|
| `paper.0` | `#F5F6ED` | grid-paper base | [measured] music @36s |
| `paper.1` | `#E0E0D6` | paper shadow tone | [measured] |
| `paper.2` | `#C0BFB4` | grid lines, folds | [measured] |
| `paper.warm` | `#F3ECE4` | warm newsprint base | [eyeballed] moodboard |
| `studio` | `#DFDFDF` to `#F6F7F6` | soft grey radial "studio" base | [measured] music @21s |
| `ink.print` | `#1D1B1A` | halftone black, headline ink | [eyeballed] |
| `spot.redOrange` | `#FF4B2B` | bars, big data shapes | [eyeballed] moodboard 01 |
| `spot.cobalt` | `#1F5FD6` | cuffs, objects, underlines | [eyeballed] moodboard 02 |
| `spot.coral` | `#F2706B` | secondary shape | [eyeballed] moodboard 02 |
| `spot.oxblood` | `#8C2A2A` | depth, shadows of red | [eyeballed] moodboard 02 |
| `spot.olive` | `#B5A94A` | quiet accent | [eyeballed] moodboard 02 |
| `spot.yellow` | `#F2D02B` | light cones, highlighter, tape | [eyeballed] moodboard 08, 10 |
| `ballpoint` | `#2F45D8` | pen annotations | [eyeballed] moodboard 08 |

## Rules

1. **Never pure black, never pure white for large areas.** [stated] "Set the blacks to a dark gray instead of pure black, and push the whites slightly brighter so the contrast stays subtle." Measured black floor in the treated shot is about 19/255 (`#131313`). Pure black is allowed only in tiny shadows and the "boring" before-state.
2. **Accent budget: max 2 accent hues per scene**, and the accent covers at most ~10% of the frame. [measured] Accents cover 3 to 5% of pixels in every sampled frame.
3. **Background imagery is desaturated and pulled toward the base.** Tint it (see `05` for the recipe) so its luminance range sits within roughly 20 to 140 in dark mode. It must never compete with the content plane.
4. **Content cut-outs keep their real colour** (a Capitol with blue sky, a copper bell, a wooden TV). The *background* is tinted. The *subject* is not. [observed] This contrast is the core of the look.
5. **Yellow means "look here", red means "say it out loud" (captions), cyan and purple mean "data or structure".** [inferred from usage]
6. **Hand-tinting archival portraits** (Paper Daylight): multiply a flat pastel (mint, pink, sky) over a B/W photo at 40 to 60%, slightly misregistered (2 to 6px) like old hand-colouring. [moodboard 03]
