# 08 · Captions

Burned-in captions are part of the design, not accessibility afterthoughts. Two variants seen; pick one per piece.

## C. Subtitle box (default in light mode) [ref 11]

- Black box (Zwart `#0D0C0B`), square corners, padding 6px 16px
- Söhne Buch, white, 44px, line-height 1.22, **sentence case, no full stop**
- Up to 2 lines, max width ~640px, lines balanced (no single-word orphan)
- Sits over the lower edge of the hero photo, ~0.67 to 0.72 H
- Holds a full clause (5 to 10 words), not 1 to 3 words: this is the documentary-subtitle register, calmer than the pills
- Hard on, hard off. No pop.

Component: `Subtitle` (`src/style/ransom.tsx`).

## A. Red pill [observed music reference]

Alternative for punchier pieces; use brand Rood `#A41C25`.

- Container: rounded pill, radius = full height / 2, fill `signal.red` `#E2141A`, no border, soft shadow `0 4px 12px rgba(0,0,0,.35)`
- Text: Söhne Kräftig 500, sentence case, white, 40 to 46px at 1080w, no added tracking (the refs use condensed caps; we do not)
- Padding: 14px vertical, 26px horizontal
- Position: centred, baseline at **0.72 H** (refs sit at 0.72 to 0.78 H; we stay above the IG UI)

## B. Dark tag [observed editorial reference]

- Container: rounded rectangle radius 8px, fill `#2A2A2A` at 85%, or no box with a soft dark glow on very dark scenes
- Text: same font, white, 36 to 40px, sentence case
- Position: centred at 0.74 H

## Chunking [measured from both refs]

- **1 to 3 words per chunk**, max ~18 characters. Examples from the refs: "that's a marimba", "cemented", "into documentary", "culture over", "decades of TV".
- A chunk appears on its first word's start time and holds until the next chunk. No word-by-word highlight, no karaoke colour change.
- Keep punctuation that ends a sentence ("TO SOLID BLACK.", "PERSONAL TAKE.") for rhythm.
- Emphasis words in the script can be wrapped in asterisks; render them as `"*search terms* to"` style (literal asterisks, as in the reference). Max one per 10 seconds.
- Captions swap with a hard cut between chunks. In paper mode no pop; in screen mode a 3f pop (0.9 → 1.04 → 1) is allowed.

## Avoid

- More than one line of caption
- Captions over a key-word title that says the same thing (drop the caption chunk when the display type repeats it, or move the caption)
- Caption pills over faces
