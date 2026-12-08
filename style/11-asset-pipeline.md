# 11 · Asset pipeline

Code makes the motion. The imagery is the bottleneck, so it gets its own pipeline.

## 1. Collect (per script)

For each scene, list three image needs: **subject** (real colour cut-out), **support** (background archival layer), **texture** (scan, paper, dust).

Sources, in order:
1. **Public domain archives**: Library of Congress (loc.gov, free to use), Wikimedia Commons (check licence per file), Rijksmuseum (public domain, high-res via API), NYPL Digital Collections, Internet Archive newspaper scans, the Smithsonian Open Access.
2. **Tobias's own photography and scans** (best for texture: real paper, real dust).
3. **Generated images** only for visual puns that cannot exist (the dome-lamp). Generate, then halftone or tint them: the treatment hides the AI sheen. Never generate archival "documents" that look like real records.
4. **Stock** (Epidemic/Artlist do not cover images; use Unsplash or paid stock for modern photos).

Store under `public/assets/<piece>/` with a `credits.md` listing source and licence per file.

## 2. Cut out

- Background removal: `rembg` (open-source, runs in this container) or Photoshop. Export PNG with alpha at **at least 2x the size it appears on screen** (zooms and punch-ins).
- Clean edges at 1 to 2px feather. No halos.
- For the sticker look, add the white edge in code (`CutOut`), not in the PNG, so it can be toggled.

## 3. Treat

- **Support images** get `Tint` + `FadeImage` in code. Leave them untreated on disk.
- **Hero cut-outs** stay in real colour; at most a slight contrast lift.
- **Halftone versions** (Paper Daylight) are made in code from the same PNG.
- **Textures** (dust scans, paper, concrete) are full-frame 1080x1920 or larger JPGs, blended in code.

## 4. Sound

- Music: one bed per piece from the sources in `09`. Keep the licence receipt in `credits.md`.
- SFX: a small kit in `public/sfx/` (pop, slam, whoosh, scribble loop, type, CRT, click, tick). Reused across pieces.

## 5. Voice

- Draft: Kokoro `am_michael` speed 1.1, rendered per beat (existing pipeline from the Reel Bank).
- Final: Tobias reads it, or a cloned or licensed voice. Same Whisper step either way.
