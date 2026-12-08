# Decisions

One log for every choice that shapes the reels: style, production, tools, and per-project calls.
Newest entries go at the bottom of their section. Nothing is deleted: a reversed decision gets
`Status: superseded by D-xxx` and the new entry says what changed.

Each entry:

- **Decided by**: Tobias, or Claude (proposed, Tobias approved), or Claude (default, not yet confirmed)
- **Why**: the reason, in a sentence
- **Status**: active, superseded, or open (needs Tobias)

Style detail lives in `style/` (the "how"). This file is the "what and why", with links into it.

---

## Look

### D-001 · Paper mode is the direction
- **Date**: 2026-12-08
- **Decided by**: Tobias
- **Decision**: Everything is real cut paper filmed from an overhead camera, in the light palette from the Figma set "Kleuren in gebruik" (`src/style/theme.ts`, `brand`).
- **Why**: Tactile and editorial, close to the Vox explainer references, instead of rendered graphics.
- **Status**: active. Supersedes the earlier dark studio look (`StyleProof`).
- **See**: `style/15-paper-kit.md`, `style/14-reference-study.md`

### D-002 · Söhne is the typeface
- **Date**: 2026-12-08
- **Decided by**: Tobias
- **Decision**: Söhne Buch 400, Kräftig 500 and Halbfett 600 for all type, tests and proofs included. It is licensed, so it is never committed or redistributed (`public/fonts/soehne/` is gitignored).
- **Why**: It's Tobias's typeface.
- **Status**: active. See open item O-001 for the stand-in fonts still in use.

### D-003 · No tracked-caps tags or kickers
- **Date**: 2026-12-08
- **Decided by**: Tobias
- **Decision**: No letter-spaced uppercase labels, tags or kickers. Sentence case everywhere, subtitles included.
- **Why**: They read as an AI-generated-design signal.
- **Status**: active
- **See**: `style/03-typography.md`, `style/08-captions.md`

### D-004 · Paper gets placed, never animated
- **Date**: 2026-12-08
- **Decided by**: Claude (proposed, Tobias approved)
- **Decision**: Pieces arrive on 2s from an offset (where the hand came from) and stay. No scaling, no fades. Drawn lines also progress on 2s.
- **Why**: Stop motion is what makes it read as real paper.
- **Status**: active
- **See**: `usePlace` in `src/style/paper.tsx`

### D-005 · Numbers and underlines are cut paper
- **Date**: 2026-12-08
- **Decided by**: Tobias
- **Decision**: Numbers are cut-out letters or black label blocks, and highlights are paper strips or marker. No vector strokes or plain rendered digits.
- **Why**: Vector shapes broke the illusion in the first proofs.
- **Status**: active

### D-006 · Tactility pass
- **Date**: 2026-12-08
- **Decided by**: Tobias (brief), Claude (measured values)
- **Decision**: Every frame gets the following:
  - a ~1 px lens RGB split (red right-down, blue left-up), with a 2.5 px kick on cuts;
  - a digitiser halo;
  - paper relief and dust on every sheet;
  - lines drawn with textured marker, paint or pen;
  - ghost 1915 newspapers on the background at 3 to 4%;
  - tape on prints.
- **Why**: Without these small imperfections it still felt computer generated.
- **Status**: active
- **See**: `style/15-paper-kit.md` (tactility pass), `src/style/marks.tsx`, `src/style/surface.tsx`

### D-007 · Format
- **Date**: 2026-12-08
- **Decided by**: Claude (default)
- **Decision**: 1080x1920, 24 fps, Remotion 4.
- **Why**: Instagram Reels; 24 fps suits the motion on 2s.
- **Status**: active

### D-008 · Söhne for all type, the serif type-on included
- **Date**: 2026-12-08
- **Decided by**: Tobias
- **Decision**: Every typeset word is Söhne. `fonts.serif` now points to Söhne, and Newsreader is no longer used.
- **Status**: active. Resolves part of O-001.

### D-009 · Underbush for handwriting
- **Date**: 2026-12-08
- **Decided by**: Tobias
- **Decision**: All handwritten marks use Underbush, Tobias's own handwriting face, drawn with Claude in 2026. Regular and Light are for notes, Underbush Title for large handwritten words. It replaces Caveat. The fonts live in `public/fonts/underbush/` and are committed, because they are Tobias's own work in a private repo (see O-007).
- **Status**: active. Resolves O-001.

### D-010 · Pen ink comes from the palette
- **Date**: 2026-12-08
- **Decided by**: Tobias ("swap it"), Claude (the pick)
- **Decision**: Pen lines and handwriting use `brand.antraciet` (#212121) instead of cobalt #2B3A8C. It reads as a real black ballpoint on cream and white paper.
- **Status**: active. Resolves O-003. The colour itself is Claude's pick, so say if you want another.

## Production

### D-101 · No subagents for the build
- **Date**: 2026-12-08
- **Decided by**: Claude (proposed, Tobias approved)
- **Decision**: Reels are built in one session; a helper only for optional fact-checking.
- **Why**: The work is one tightly coupled codebase; splitting it costs more context than it saves.
- **Status**: active

### D-102 · Voice-over: Kokoro "Michael"
- **Date**: 2026-12-08
- **Decided by**: Tobias
- **Decision**: Kokoro TTS, voice `am_michael`, speed 1.28, rendered per beat with a 0.22 s gap (`scripts/voice.py`). Numbers are spelled out in the script.
- **Why**: Matches the reel bank's voice; spelled numbers avoid misreads.
- **Status**: active

### D-103 · Everything is timed to the voice
- **Date**: 2026-12-08
- **Decided by**: Claude (proposed)
- **Decision**: Word timestamps come from faster-whisper `small.en` (no initial prompt, `condition_on_previous_text=False`). They are stored in a generated `timing.ts`, and each entrance is keyed to a word with `wf(beat, word)`. Changing the VO means re-running `voice.py --retime` and nothing else.
- **Why**: Re-timing by hand breaks every time the script changes. A prompted whisper looped and hallucinated.
- **Status**: active

### D-104 · Missing assets are labelled paper cards
- **Date**: 2026-12-08
- **Decided by**: Claude (default)
- **Decision**: Anything not yet sourced is a paper card that says "to come: ...", in the right size and position, so the animatic plays end to end.
- **Why**: Lets timing and layout be judged before assets exist.
- **Status**: active

### D-105 · Repo
- **Date**: 2026-12-08
- **Decided by**: Tobias
- **Decision**: Private repo `tobiasdc/instagram`. Söhne, `out/` and `node_modules` are gitignored. Studio runs locally with `npm run dev` after adding Söhne by hand.
- **Status**: active

### D-106 · Image rights
- **Date**: 2026-12-08
- **Decided by**: Tobias
- **Decision**: Publish only public domain or openly licensed images, credited in `projects/<project>/credits.md` and in the post caption where the license asks for it. Moodboard crops in `public/assets/test/` are for study only, never published.
- **Status**: active

### D-107 · Decisions are logged here
- **Date**: 2026-12-08
- **Decided by**: Tobias
- **Decision**: Every decision goes into this file, with who made it and why. `CLAUDE.md` tells future sessions to read it first.
- **Status**: active

### D-108 · Scenes are chosen from still options
- **Date**: 2026-12-08
- **Decided by**: Tobias
- **Decision**: Before animating, each beat gets five finished still options, each built on a reference template (refs 01, 11 to 23). Tobias picks one per beat on a picker page, and the picks are stored in the page's database, where Claude reads them. Code is in `src/projects/<proj>/options/`, the composition is `OneBookOptions` (frame n is option n), and `scripts/build-picker.py` builds the page.
- **Why**: Faster control over composition than judging a full animatic.
- **Status**: active

### D-109 · Photo sources for one-book
- **Date**: 2026-12-08
- **Decided by**: Claude (default)
- **Decision**: Use public-domain Library of Congress photos, halftoned with `scripts/halftone.py`. They are listed in `projects/one-book/credits.md`. No photo of a different building or shop is presented as Morioka Shoten: the real shopfront and room stay "to come" until there's a usable image.
- **Status**: active

## Project: one-book ("Why does this bookstore only sell one book?")

### D-201 · Keep the paper direction, ignore the script's style notes
- **Date**: 2026-12-08 · **Decided by**: Tobias · **Status**: active

### D-202 · The jam study names its year
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: "In a study published in two thousand…", shown as cut-out "2000".
- **Status**: active

### D-203 · Facts assumed true
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: The bookstore counts (~21,000 to about half), the 1929 building and the Morioka Shoten facts are used as written, without a fact-check pass.
- **Why**: Speed. The risk is accepted: check these before publishing.
- **Status**: active

### D-204 · Virgil Abloh photo
- **Date**: 2026-12-08 · **Decided by**: Tobias (brief), Claude (choice)
- **Decision**: Wikimedia "Virgil Abloh crop.jpg" by Myles Kalus Anak Jihem, CC BY-SA 4.0, halftoned (cell 7, gamma 0.55). The credit must appear in the caption.
- **Status**: active

### D-205 · Abloh quote is a placeholder
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: Tobias supplies the sourced wording; the current candle/gallery/garage line is a stand-in.
- **Status**: open (waiting on the wording)

---

## Open items (need Tobias)

- ~~O-001 · Stand-in fonts.~~ Resolved by D-008 and D-009.
- **O-002 · Systems proof treatment.** Tobias (2026-12-08): the systems proof doesn't have the same depth and richness as the paper proof, and doesn't feel like one single video. To revisit.
- ~~O-003 · Ballpoint ink colour.~~ Resolved by D-010.
- **O-004 · VO pronunciation.** Whisper heard "Yashiyuki", "Jinza" and "Virgil LeBlot". Tobias will listen and confirm that Kokoro says Yoshiyuki, Ginza and Abloh correctly.
- **O-005 · Price tag.** The ¥3,000 on the candle (beat "point") was invented as a placeholder. Real price or no price?
- **O-006 · Ransom letters.** The cut-out ransom numbers still mix display faces (Alfa Slab, Anton and others), as in the 1984/2005 frame Tobias liked. Should they stay as an exception to D-008, or become Söhne in mixed weights and papers?
- **O-007 · Underbush in the repo.** The Underbush font files are committed to the private repo (D-009). Fine, or gitignore them like Söhne?
- **O-008 · Scene picks.** Waiting on Tobias's picks in the "One book scene picker" page (artifact slug 8c5cf316-87af-4429-baa7-a8a37412c201; picks are in its db collection `picks`).
