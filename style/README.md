# Explainer Reel Style System

A code-first instruction system for 9:16 editorial explainer reels in Remotion: layered archival collage, tactile paper and screen textures, numbers and diagrams built in front of you, fast voice, continuous documentary music.

Read the files in order the first time. After that, `10-remotion-recipes.md` and `13-qa-checklist.md` are the working files.

| File | Covers |
|---|---|
| `01-principles.md` | The rules everything else follows. Read first. |
| `02-color.md` | Two palettes, measured hex values, tint and level rules |
| `03-typography.md` | Five type roles, stand-in fonts, sizes at 1080x1920 |
| `04-layout-9x16.md` | Grid, safe zones, layer depth, composition patterns |
| `05-textures-and-surface.md` | Paper, grain, halftone, tint, screen-recording look, RGB split |
| `06-motion-and-camera.md` | Timing in frames, stepped animation, pops, draw-ons, camera |
| `07-transitions.md` | Cut grammar and the handful of allowed transitions |
| `08-captions.md` | Burned-in caption system |
| `09-audio-and-sync.md` | Voice pace, music bed, SFX, loudness, sync rules |
| `10-remotion-recipes.md` | Component specs and code |
| `11-asset-pipeline.md` | Finding, cutting out and treating imagery |
| `12-scene-library.md` | Reusable scene archetypes taken from the references |
| `13-qa-checklist.md` | Pass/fail checks before a render ships |
| `14-reference-study.md` | Every moodboard still read as a physical object: paper, cut, light. Banned list |
| `15-paper-kit.md` | The overhead paper build: components, placement motion, halftone pipeline, camera layer |

**Current direction (2026-12-08):** paper mode. Everything is cut paper filmed from above; read `14` and `15` before `10`. No tracked caps anywhere.

## Sources and how sure we are

Every rule carries a tag:

- **[measured]**: pulled from pixels, frame counts, transcripts or loudness meters on the reference files.
- **[observed]**: seen frame by frame, not numerically measured.
- **[stated]**: said out loud in a reference video (quoted from its transcript).
- **[brief]**: Tobias asked for it, even where the references do not do it.
- **[inferred]**: Claude's design judgement to fill a gap. Overrule freely.

Reference material lives in the project:

- `reference/videos/vox-editorial.mp4`: 42.5s creator breakdown, "The SECRET behind Vox's Editorial Style" (layered backgrounds, tint, texture).
- `reference/videos/vox-music.mp4`: 48.3s creator breakdown of documentary music (marimba, sources, search terms).
- `reference/audio/*.transcript.md` and `*.words.json`: word-timed transcripts.
- `reference/frames/`: contact sheets (2 fps), frame strips around cuts (native 23.976 fps), full-res stills, zoomed crops.
- `reference/pixel-measurements.json`: palettes and black/white levels per key frame.
- `public/inspiration/` + `MOODBOARD.md`: Tobias's 10 still references (paper collage, halftone, spot colour, visual puns).
- `public/inspiration/11-ransom-years-archive-photo.webp`, `12-ransom-1984-closeup.png`: light documentary frame with ransom-note years, archival photo, black subtitle box. **This is now the lead reference** (Tobias, 2026-12-08: "dont make it dark like this but lighter").
- Colour: Figma file "The Beige Test · results", section "Kleuren · The Beige Test", set "Kleuren in gebruik" (exact hex values, see `02`).
- Type: Söhne (Klim), Tobias's typeface (see `03`).
- Proofs: `out/style-proof.mp4` (dark, first pass), `out/light-proof.mp4` (light, digital), `out/paper-proof.mp4` (paper, current direction).

Both videos are 480x854 at 23.976 fps, so fine detail (grain size, sub-pixel effects) is read at low resolution. Treat anything finer than 2px in those files as uncertain.

## Brand boundary

This system borrows a *grammar* (layering, tint, texture, pacing), not a brand. Never use the Vox wordmark, its yellow tag, its exact typefaces, or its sonic identity in a published piece. Stand-ins are specified in each file.
