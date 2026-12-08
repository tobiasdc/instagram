# 05 · Textures and surface

The difference between "editorial" and "template" lives in this file. Every finish below is a separate, switchable layer so we can dial it per piece.

## 1. Base textures (the layered background)

[stated] Recipe from the editorial reference, step by step:
1. "Pull in a few images that support the subject" (archival photo, newspaper scan, architecture).
2. "Precomp them" (in Remotion: one `<BackgroundStack>` component).
3. "Add a tint effect on top. Set the blacks to a dark gray instead of pure black,"
4. "and push the whites slightly brighter so the contrast stays subtle."
5. "Then I like to add a little bit of texture." (dust, scratches, film grain scan overlaid)

[observed] In the shots, the background images also **fade into the base with a vertical gradient** (a newspaper fading out below its headline, a pediment fading into black). Use a gradient mask, 30 to 60% of the image height.

Base texture types seen:

| Texture | Where | How to make it |
|---|---|---|
| **Concrete / fabric mesh** | dark EQ graph scene | a fine regular dot or weave pattern (period ~4px at 1080w) at 6 to 10% contrast, plus large soft blotches. [observed: the zoomed crop shows a regular woven mesh] |
| **Faint grid** | waveform, TV scenes | 1px lines, `#FFFFFF` at 4 to 7% opacity, cell 64 to 72px, slightly irregular (scanned graph paper, not a CSS grid) |
| **Dusty archival scan** | editorial texture shots | scan of a dark old print: white specks, vertical scratches, light leaks at edges. Blend `screen` at 15 to 35%. |
| **Graph paper** | light list scenes | cream paper, grey-blue grid 48px + every 5th line darker, a halftone dot overlay at ~8% |
| **Newsprint** | moodboard, Paper Daylight | warm off-white with fibre noise, faint show-through of text from the reverse side |
| **Torn paper sheets** | moodboard 05, 06 | solid paper shapes (lilac, sand, terracotta) with torn deckle edges and a 1 to 2px light edge |

## 2. Tint (the "map blacks / map whites" move)

[stated + observed: the AE Tint effect with "Map Black To" and "Map White To" colour pickers]

Dark mode targets:
- map black to `#1A1A1A` to `#232323` (measured floor after treatment ~`#131313` to `#181A1B`)
- map white to `#E4E3E0` (warm bone, *slightly brighter* than the original mids)
- amount 100%, then layer opacity 40 to 70%

In Remotion: SVG `feColorMatrix` to luminance, then `feComponentTransfer` with `table` values mapping 0 to the black target and 1 to the white target. Code in `10`.

## 3. Grain and halftone

- **Film grain** [observed, light]: monochrome noise, 1 to 1.5px, 4 to 7% opacity on dark, 3 to 5% on light. **Re-randomise every 2 frames**, not every frame (it boils with the stepped animation).
- **Halftone on cut-outs** [moodboard 01, 06, 10]: B/W photos rendered as round dots at 45°, 70 to 110 LPI equivalent (dot pitch 6 to 10px at 1080w). Do it on the image, not globally.
- **Halftone mesh over the whole frame** [observed music @15.5s, @36s]: very fine regular dot screen at 5 to 8% opacity. Gives the "printed and photographed" feel.

## 4. The screen-recording look [brief, backed by references]

Tobias asked for "recorded screen" tactility. The references do this in two ways:

**A. Phone filming a monitor** [observed music 31.5 to 35s, 41.5 to 43.5s]: a website or app shown on a real screen, shot at an angle.
- perspective tilt 8 to 20° on X and Y
- depth-of-field falloff: sharp band across the centre, blur 4 to 10px toward the far edge
- moiré: a faint interference pattern (two fine grids at slightly different angles, 3 to 6% opacity)
- slow handheld drift: position ±6px and rotation ±0.4° on smooth noise, 0.3 Hz
- slight overexposure bloom on whites
- a big, real-looking cursor and red pill captions on top

**B. Screen capture of software UI** [observed editorial 31 to 41s]: UI panels (menus, colour pickers, timelines) shown flat and cropped, with a large macOS cursor that clicks (cursor dips 2px and a small green "+" or ripple). Zoomed in so UI text is readable at phone size (2 to 3x).

**C. CRT / old TV** [observed music 10 to 13s]: a real TV cut-out whose screen turns on with a single bright horizontal line (1 frame), then colour bars, then footage. Add scanlines (2px period, 10%) and a slight barrel bulge on the screen content only.

## 5. RGB split [brief]

[measured] The references show **no global channel offset** (cross-correlation of red vs blue edges: 0px in every key frame). Faint coloured fringes appear only on thin bright lines, under 1px at 480p. So this is Tobias's own layer, and it must stay "very tiny".

Spec:
- red channel shifted **+1.0 to 1.5px**, blue **-1.0 to 1.5px** at 1080w, horizontal only
- **radial**: 0 at centre, full amount at the frame edges (like real lens chromatic aberration)
- **kicks**: on a hard cut or a slam, jump to 4 to 6px for 2 frames, then back
- off for small type below 40px (it hurts legibility)
- master switch `rgbSplit: 0..1` in the theme

### Measured fringe in the light reference

[measured] Reference 12 (the 1984 close-up) does show chromatic fringing: the **blue channel sits 2 to 5px above red and green** (local cross-correlation per swatch: -5, -3, -2px vertically). That gives a yellow edge on top of shapes and a violet edge below. It reads like a monitor filmed with a phone.

In code: `<RGBSplit variant="blueLift" px={2.5} />` (default for light mode). The horizontal radial `rb` variant stays available.

## 6. Vignette and light

- vignette: radial, 0% at 55% radius to 25 to 35% black at corners [observed on dark scenes]
- spotlight cone [observed editorial 20.5s, moodboard 10]: a soft trapezoid of light from above onto an object, 15 to 25% white (dark mode) or solid yellow (Paper Daylight)
- glow: soft outer glow on the hero cut-out, white, 30 to 50px blur, 50 to 70% [observed editorial 13.5s]

## 7. Cut-out edge treatment

- **Clean mask** for real-colour photo cut-outs (buildings, objects) [observed]
- **White sticker edge** 6 to 10px around people [moodboard 04]
- **Torn edge** for paper and sky patches [observed: sky patch and cloud above skyline]
- **Hard rectangular crop** for archival photos and polaroids, with a 1px light border and a slight 1 to 3° rotation
