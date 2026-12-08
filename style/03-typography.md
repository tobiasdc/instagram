# 03 · Typography

## Söhne is the house sans [brief]

Tobias's typeface, Söhne (Klim), replaces every sans role below: captions, subtitles, labels, list headlines, numbers.

**Licensed weights in the project** (order 26081058, v1.119, 509 glyphs): **Buch 400, Kräftig 500, Halbfett 600.** Files in `public/fonts/soehne/`, excluded from git. The trial cuts were removed on purpose so nothing unlicensed can reach a render.

- Subtitles and secondary lines: Buch 400 (subtitles 44px, secondary lines 56 to 64px)
- Labels: Kräftig 500, **sentence case, no added tracking**, 36 to 44px, printed on a paper slip. No kickers above headlines at all
- Headlines and big statements: Halbfett 600, tracking -3%, 110 to 150px. Size does the shouting; there is no heavier weight
- No italics licensed: emphasis comes from the serif punch word (Playfair 900 italic) or a Geel underline, never fake-oblique Söhne

If Leicht, Fett, Extrafett, Kursiv, Breit, Schmal or Mono are licensed later, add them in `src/style/theme.ts` (one `local(...)` line each) and they take over the extended, condensed and mono roles.

## No tracked caps [brief]

Tobias, 2026-12-08: "dont use those little tags in caps and with lots of letterspacing, its a claude ai signal."

- Never set our own text in caps with added letter-spacing: no kickers, eyebrows, section tags, "FIG. 1", "CHAPTER 02".
- All our type is sentence case at 0 or negative tracking.
- Caps survive only as **found type** on a photographed object (an 1880s newspaper headline, a museum nameplate), and as single ransom letters.
- The reference-role table below documents what the Vox videos do. Where it says ALL CAPS, read it as history, not as instruction: set those roles in sentence case.

## Ransom-note type [brief + ref 11/12]

Years, numbers and single punch words can be set as cut-out letters: each character on its own paper swatch, from a different typeface, at a different size and angle. Component: `RansomText` (`src/style/ransom.tsx`).

- Swatches: brand colours (Crème, Zand, Mauve 50, Hemel, Rood, Roze-bruin, Geel, Zwart, Tint mauve, Oranje, Terracotta, Roze)
- Glyph: dark on light swatches, Crème on dark ones; ~20% of light swatches get a white glyph with a dark edge (the "1" in the reference)
- Faces: Alfa Slab One, Abril Fatface, Anton, Archivo Black, Rubik Mono One, DM Serif Display, Chivo 900, Bungee, Söhne Halbfett, Playfair 900 italic
- Variation: size 0.78 to 1.28x, rotation ±5°, baseline ±6%, scissor-cut uneven corners, a 3px paper shadow
- Use for 2 to 6 characters. Longer than a word becomes a ransom note, which is a different joke.
- Entrance: letters stick on one by one, 2 frames apart. Each one is **placed**, not scaled: it appears full size a few px off its spot and is nudged home on 2s (`PaperLetters`, see `15`). The older scaling `RansomText` is for screen-mode only

## Reference roles (from the Vox breakdowns)


Five roles. Never more than three in one frame. Sizes are for a 1080x1920 canvas, scaled up from the 480x854 references (x2.25) and rounded.

| Role | Look in references | Free stand-in (Google Fonts) | Size @1080w | Case / tracking |
|---|---|---|---|---|
| **Display serif** (the voice of the piece) | high-contrast serif, upright for statements ("Lacking", "Look at this"), fat italic for the punch word ("*works*", "*this*", "*search*") | Upright: `Newsreader` or `Fraunces` (opsz high). Punch italic: `Playfair Display` 900 italic | statement 80 to 110px, punch word 140 to 190px | sentence case, tracking 0 to -1% |
| **Condensed caps** (labels, headlines of lists, captions) | tall condensed bold sans: "RANKED BY BEST OPTIONS", "MARIMBA RANGE", caption pills | `Bebas Neue` (headlines), `Oswald` 600 to 700 (captions, small labels) | headline 72 to 96px, label 36 to 48px | sentence case, tracking 0 (refs: caps +1 to +3%) |
| **Extended heavy sans** (section titles) | wide black sans with letters jittering on the baseline: "THE MARIMBA" | `Archivo` Expanded 900, or `Anybody` wide 900 | 64 to 84px | sentence case, tracking 0 (refs: caps +6 to +10%) |
| **Mono / typewriter** (technical labels on blueprints, data notes) | "INTERNAL COMBUSTION ENGINE" | `IBM Plex Mono` or `Courier Prime` | 26 to 34px | sentence case, tracking 0 (refs: caps +8%) |
| **Hand** (annotations, asides) | handwritten notes, "MAIN CONTENT", circled words | `Caveat`, `Kalam`, or better: hand-written SVGs | 44 to 70px | as written |

Plus the **serif number block** from the moodboard: a heavy grotesk numeral (`Archivo Black` / `Inter` 900) in white or black inside a solid black or white rectangle, e.g. "4%". [moodboard 01]

## Rules

1. **Pair a serif with a condensed sans, almost always.** [observed] "WHY THIS *works*", "Lacking / IDENTITY", "WHAT TO *search*". Small sans setup word, giant serif punch word, on one baseline or stacked.
2. **The punch word is 2 to 3x the size of its setup words** and often in the accent colour or cream, never in the same weight. [measured from frames: "WHY THIS" cap height ~22px vs "works" x-height ~38px at 480w]
3. **Type is an object in the collage, not an overlay.** [observed] The display wordmark sits *behind* the building (the dome overlaps the letters), newspaper headlines become texture, a cut-out paper texture fills big letters. At least one type element per piece must be layered between image planes.
4. **Letters boil in titles.** [observed] Extended-sans titles jitter each letter ±1 to 3px on the baseline (and ±1° rotation) every 2 to 3 frames, like cut-and-pasted ransom type that was never quite glued straight.
5. **Typing on.** [observed] A serif line types on in word or syllable chunks synced to the voice (editorial 0 to 11f: "Lo" at f3, "Look" f5, "Look a" f8, "Look at" f10). No blinking cursor.
6. **Max ~6 words of display type on screen** outside captions and lists. Lists (search terms, rankings) can run to 8 lines but appear line by line.
7. **No outlines, no gradients in type, no drop shadows on type.** Type is printed on paper; the paper casts the shadow.
8. **Licensing.** If Tobias owns licences for a serif with more character (for example GT Super, Canela, Editorial New) and a better condensed (for example Druk Condensed, Knockout), swap them in: the roles stay the same.
