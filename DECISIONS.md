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

### D-011 · Ransom letters vary everything
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: Cut-out numbers and ransom words mix font (Bebas Neue, Oswald, Söhne, Newsreader first in the list), weight, width (scaleX 0.84 to 1.2), size (0.68 to 1.38), paper colour and printed scraps, with red ink on about one letter in five. They are the one exception to D-008. Code: `PaperLetters` in `src/style/paper.tsx`, fonts in `ransomFonts` in `src/style/theme.ts`.
- **Why**: "Numbers that feel real": every letter should look cut from a different source.
- **Status**: active (resolves O-006)

### D-012 · Grounds are paper, not paint
- **Date**: 2026-12-08 · **Decided by**: Tobias (feedback), Claude (method)
- **Decision**: Coloured backgrounds use `PaperGround` (`src/style/paper.tsx`): flat colour plus a generated paper map in one of four kinds (card, kraft, laid, sugar; `python3 scripts/textures.py papers public/assets/textures`), relief, dust and a soft light falloff. The riso-ink ground is no longer used for full backgrounds.
- **Why**: Tobias: the old grounds "look like paint, not like different paper textures".
- **Status**: active

### D-013 · Frey collage for room and virgil
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: The room and Virgil beats follow the navy Frey collage reference: ornate frames, tacked tickets, year tags, a red sticker. Colours come from the restrained Aesop set (`AESOP` in `options/kit2.tsx`). Navy (#24304A) is allowed only as the ground for these frame scenes; it is not a palette colour.
- **Status**: active

### D-014 · Fine paper for chart grounds
- **Date**: 2026-12-08 · **Decided by**: Tobias (brief), Claude (method)
- **Decision**: A fifth paper kind, `cotton` (mould-made rag paper: soft formation, felt print, few fibres; `scripts/textures.py papers`), for grounds that should feel high-end. Charts can sit on a deckle-edged sheet (`Sheet` in `options/r3.tsx`) so the paper reads as one heavy sheet.
- **Why**: Tobias: the problem chart's ground still looked like paint, wanted "more high end paper".
- **Status**: active

### D-015 · Flex colours
- **Date**: 2026-12-08 · **Decided by**: Tobias (colours), Claude (matching)
- **Decision**: For the flex calendar Tobias gave #19522F, #F85C20, #E48609, #070702, #F9D4AA. Matched to the nearest swatches in the Beige Test ramps (CIELAB distance): Groen −60 #0A4C1F, Oranje #EE7200 (the system has no redder orange; ΔE 16), Oranje +20 #F18E33, Zwart #0D0C0B, Oranje +70 #FAD5B3.
- **Status**: active

### D-016 · Marker lines heavier
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: Pen and marker lines over photos are about twice as thick (12 px pen, 15 px loops at 1080 wide), handwriting at 66 to 72 px, and prints get real tape.
- **Status**: active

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
- **Status**: active, "to come" part superseded by D-110

### D-110 · Real Morioka Shoten photos
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: Tobias supplied photos of the real shop (storefront, facade, room, desk, door, lamp, round window, building). They are in `public/one-book/assets/store/`, each with a halftone. The "no other shop as Morioka Shoten" rule of D-109 stays; only its "to come" placeholder is replaced. The source of these photos still has to be confirmed and credited before anything is published.
- **Status**: active (credit open, see O-009)

### D-111 · Real 1946 Ginza map
- **Date**: 2026-12-08 · **Decided by**: Tobias (brief), Claude (source)
- **Decision**: The Ginza map is AMS L902 sheet 12 (Tokyo, 1946), University of Texas PCL, public domain (`map-ginza-1946.jpg`, one-ink version `map-ginza-1946-ink.png`). A small red sticker marks Ginza 1-chome.
- **Status**: active

### D-112 · Timing is generated from the VO
- **Date**: 2026-12-08 · **Decided by**: Claude (default)
- **Decision**: After any VO change, run `python3 scripts/voice.py` as before, then `python3 scripts/timing-ts.py one-book` to rewrite `src/projects/one-book/timing.ts` from `timing.json`. Never hand-edit timing.ts.
- **Status**: active

### D-113 · Picker round 2
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: Round 2 options per Tobias's notes on round 1 (`projects/one-book/picks-round1.json`). Composition `OneBookOptions2`, code in `options/r2a.tsx`, `r2b.tsx`, `r2c.tsx` and `kit2.tsx`. Built with `python3 scripts/build-picker.py <beats.json> --round 2` and published to the same picker page, which shows the round-1 pick beside each row. Round-2 picks go to the db collection `picks2`; round 1 stays in `picks`.
- **Status**: active

### D-114 · Picker round 3, clips in the picker
- **Date**: 2026-12-08 · **Decided by**: Claude (default)
- **Decision**: Round 2 picks are recorded in `projects/one-book/picks-round2.json`. Round 3 (`options/r3.tsx`, composition `OneBookOptions3`) covers only the beats still open; picks go to `picks3`. Options that need motion are marked `anim: true`, rendered as clips (`OneBookClip3-<n>`, with the beat's VO) and play in the picker. Build: `python3 scripts/build-picker.py <beats.json> --round 3`.
- **Status**: active

### D-115 · Picker round 4
- **Date**: 2026-12-08 · **Decided by**: Claude
- **Decision**: Round 4 lives on the same picker page and saves to collection `picks4`. Each scene's dashed card shows the round 3 pick with both the page note and any chat note; scenes with no round 3 pick show what round 3 showed. A scene can now have up to eight options (the empty-handed beat has six).
- **Status**: active

### D-116 · Picker round 5
- **Date**: 2026-12-08 · **Decided by**: Claude
- **Decision**: Round 5 is on the same picker page, collection `picks5`, and only holds the four scenes still open. A scene option can now be a clip with its own sound (`own: true` in r5.tsx), in which case the beat's voice-over and subtitle are left out.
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

### D-206 · No asterisk on the jam study
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: The "honest asterisk" beat is dropped: the study is taken as true (see D-203). The VO line is now "Anyone who has walked out of a bookstore empty-handed knows the feeling." The beat shows the empty-handed feeling instead. New VO total: 89.1 s.
- **Status**: active

### D-207 · Locked scenes after round 2
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: Cold open = round 2 B (blue board, the shop in the middle). Room = round 2 C (cookbook week: ceramics). Round 2 picks with notes, to refine: usual fix B (animate: book alone, then stuff slow to fast, no handwriting), jam A ('bought' instead of 'bought a jar'), Morioka E (squared paper, heavier marker), turn A (all books cut paper). Problem goes back to round 1 A, without the photo.
- **Status**: active

### D-208 · Landing is one photo
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: The landing is a single photo of the shop, centred on layered cream and white paper, nothing else.
- **Status**: superseded by D-213

### D-209 · Locked scenes after round 3
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: Flex = round 3 B (desktop week, the orange bar dragged in), without the 'This week' heading. Problem = round 3 A (bars on cotton). Usual fix = round 3 B (three-waves clip). Jam = round 3 B ('bought' slips). Round 3 picks and notes are in `projects/one-book/picks-round3.json`, chat notes under `chat`.
- **Status**: active

### D-210 · The turn: one yellow book, everything else blue
- **Date**: 2026-12-08 · **Decided by**: Tobias (palette, from a product-photo reference), Claude (mapping)
- **Decision**: The turn is round 3 B (3 by 4 paper case) without 'this one', centred above the subtitle. The one book is Geel; the case, spines, back and ground are shades of the Hemel ramp (+80 to −80), each spine keeping its lightness. A soft dark-teal vignette, as in the reference.
- **Status**: active

### D-211 · The point: rings, plain candle
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: The point is round 3 B (two target diagrams) without the 'shelf' and 'room' labels. The candle is a plain white bar with a yellow flame, the size and place of the red book below, in a brown centre ring.
- **Status**: active

### D-212 · Empty-handed in the round 1 style
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: The empty-handed beat goes back to the round 1 look (black label, a big red cut glyph, a newsprint slip, mauve newsprint ground), in several simple variations. Doors and figures are out.
- **Status**: active

### D-213 · The landing is the photo alone
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: Supersedes D-208. The landing is the photo through the open door (storefront.jpg), alone on a plain cream ground: no paper under it, no border, no frame.
- **Status**: active

### D-214 · Virgil is the clip itself
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: The Virgil beat shows a video of Abloh speaking, on black or antraciet, nothing else. Until the clip exists the options use a placeholder still (D-204 photo). See O-011.
- **Status**: active

### D-215 · Morioka: one faint grid
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: Round 3's layered grid sheets were too busy. The Morioka chain sits on one plain sheet with a single block grid at about 5 to 8% strength.
- **Status**: active

### D-216 · Locked scenes after round 4
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: Flex = round 4 A (desktop week, no heading). Morioka = round 4 A (one faint grid). Landing = round 4 A (the photo alone, medium size). Empty-handed = round 4 F ('in the bag' over two red brackets) with the line under it removed. The picks and notes are in `projects/one-book/picks-round4.json`.
- **Status**: active

### D-217 · Virgil is his own clip, on white
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: Supersedes the dark ground in D-214. Tobias supplied the clip (`public/one-book/assets/virgil-clip.mp4`, 640x360, 33 s, XQ watermark bottom right, source unknown). It sits 16:9 on plain white with a 70 px margin each side and rounded corners, no shadow. His line runs from 7.7 s to 16.3 s of the source, so the clip starts at 7.46 s with his own sound. The Kokoro line for this beat then needs re-timing (a short intro, then his clip), which has not been done: see O-011.
- **Status**: active for the Paper and Studio cuts; superseded by D-231 for the Collage cut

### D-218 · The turn: bordeaux ground
- **Date**: 2026-12-08 · **Decided by**: Tobias (colour), Claude (shade)
- **Decision**: Amends D-210: the turn is round 4 C (deep blues, glowing cubby) with the ground changed from blue to bordeaux. The colour system has no bordeaux (Donkerrood is brown), so the candidates are cut from Rood #A41C25: #6E1220 and #4A0C18, plus Donkerrood #641602 as the in-system option.
- **Status**: active, shade open

### D-219 · The point: a slimmer candle
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: Amends D-211: the candle is thinner than the red book (round 5 tries 40 px and 28 px against the book's 60). The brown for the circle is still open (chestnut #6B3F1F or bos #473C2B).
- **Status**: active, details open

### D-220 · A second version: the Studio cut
- **Date**: 2026-12-08 · **Decided by**: Tobias (direction), Claude (execution)
- **Decision**: Tobias attached a Figma moodboard (olive, terracotta, burgundy, warm directional light, tactile craft, Aesop still lifes) and asked for a version that is restrained, thoughtful, expensive, a craftsman's, "like Aesop, simple, very desirable". Asked whether to spend Figma AI credits on photo plates he answered: make a new version, keep the Vox style (layered grounds, stepped motion, tiny RGB split, hard cuts, subtitles) but in his aesthetic. The result is a complete second reel, `OneBookStudio` (`src/projects/one-book/studio/`), on the same voice-over and timing as the paper cut. The paper cut and its picks (D-207, D-209, D-216 and the rest) stay untouched; Tobias chooses between them.
- **Status**: active, awaiting his reaction

### D-221 · Studio: no AI images, materials instead
- **Date**: 2026-12-08 · **Decided by**: Claude (Tobias did not opt in to spending credits)
- **Decision**: No generated photo plates. The realism comes from procedural cloth, felt and walnut grounds (`scripts/textures.py studio`), long warm shadows to the lower right (`LightCtx` "studio" in `src/style/paper.tsx`), real tools (pencil, boxwood ruler) and the shop photos as small warm-graded prints on the bench, because they are only 300 to 1000 px.
- **Status**: active

### D-222 · Studio palette
- **Date**: 2026-12-08 · **Decided by**: Claude, from the moodboard
- **Decision**: Olive #5C6338, terracotta (brand #A74025), burgundy #4E1625, oat, linen, cotton, walnut #2B1D14, tobacco and a little brass. The one book stays Geel -20 #CF9B14, so it is the only saturated yellow. The Hemel blues are not used in this cut. Burgundy is cut by hand: Tobias's system has no bordeaux (see D-218).
- **Status**: superseded by D-226 (one palette per setting, from the references)

### D-223 · Studio: the pool of light is the story
- **Date**: 2026-12-08 · **Decided by**: Claude
- **Decision**: Everything is shot on one bench under one lamp, and a soft pool of light (multiply gradient) narrows onto the one book as the reel goes: wide on the clutter, tight on the cubby in the turn, opening again on the photograph at the end. In the turn the case is warm (walnut, olive, terracotta, oat) on the bordeaux felt, with the book still Geel and glowing. This amends D-210 and D-218 for the Studio cut only: the deep blues are gone. The Virgil beat has no vignette, because he asked for plain white (D-217).
- **Status**: superseded by D-225 (no lighting, no pool of light)

### D-224 · Studio: Virgil is in the timeline
- **Date**: 2026-12-08 · **Decided by**: Claude
- **Decision**: The Studio cut re-times the Virgil beat: Kokoro says "The designer Virgil Abloh once put it like this." (62 frames over the first frame of the clip), then his clip plays with his own sound (222 frames, from 7.46 s of the source). Every later beat moves 33 frames, so the reel is 2210 frames (92.1 s). The subtitles for the clip are his words, from the transcript. The paper cut still has the old timing. The source and rights of the clip stay open (O-011).
- **Status**: active

### D-225 · Collage cut: own the full collage style
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: After the Studio cut Tobias said the lighting made it "uncanny and fake" and asked for the real Vox explainer look: no vignette, no soft shadows, no lighting, no props that imply a camera filmed a desk (pencil, ruler: "just show the bar chart"), and characters and books as paper cut, with rich textures or real photos. Built as a third composition, `OneBookCollage` (`src/projects/one-book/collage/`): flat grounds with print grain, hard-edged cut shapes, translucent multiply overlaps, marbled ink, halftone photographs, stepped placement and the lens fringe kept. Same voice-over, timing, Virgil beat and subtitles as the Studio cut (D-224). The paper cut and the Studio cut stay in the repo.
- **Status**: active, awaiting his reaction

### D-226 · Collage: one colour combination per setting
- **Date**: 2026-12-08 · **Decided by**: Tobias (references), Claude (assignment)
- **Decision**: Four combinations taken from the four references he attached, each setting uses one and nothing else: A olive, red, cream, maroon (cold open, jam, point); B deep green, orange, mustard, black (problem, room, landing); C red, cream, tan, with a printed grid (flex, empty-handed); D blue, yellow routed lines, orange, teal, navy (usual fix, Morioka, turn). The one book is the same yellow (#EBA716) in every setting. The references themselves are not used as assets, only their colours.
- **Status**: active

### D-227 · Collage: what the real photographs are
- **Date**: 2026-12-08 · **Decided by**: Claude
- **Decision**: The real-photo layer is the shop's own photographs and the 1946 map as one-colour halftone prints (the existing `*-halftone.png`, ink coloured per setting over a sheet of paper colour, cropped into strips), plus the old Ginza, bookshop and jars halftones. Marbled ink shapes are generated (`scripts/collage.py`). No AI images. Archive photographs of strangers were tried and dropped: Wikimedia rate-limits the proxy and the Library of Congress set is wartime portraits of named people with no link to the story.
- **Status**: active

### D-228 · Collage cut approved; Söhne Kräftig 500 is the only type
- **Date**: 2026-12-08 · **Decided by**: Tobias
- **Decision**: Tobias on the Collage cut: "i really like this style" (answers the wait in D-225). Then: "lets not use underbrush. and use only soehne kraftig fw-500." Every word in the Collage cut is Söhne Kräftig 500 (`KRAFTIG` in `collage/kit.tsx`: labels, headlines, big numbers, bracket glyphs, subtitles). No Underbush, no Buch, no Halbfett. The old `Hand` handwriting component is no longer used in this cut. Big type reads lighter than it did at 600; sizes were kept.
- **Status**: active

### D-229 · Collage round 2: the review fixes
- **Date**: 2026-12-08 · **Decided by**: Tobias ("fix:" on a frame-by-frame review that scored the reel 6/10), Claude (what to do about each point)
- **Decision**: All 12 scenes re-laid inside Instagram's safe box (nothing that matters above y 215, below y 1290 or right of x 950; captions at y 1330, in the 0.68 to 0.76 band). Labels are 36 px and up. Frame 0 is now the hook: the question "Why does this bookstore only sell one book?", the yellow book and a huge "One book." (the first 2 s work with the sound off). The last second of the reel is that same frame again, so it loops. Jam study: the table starts on "jam table" and each panel draws the same 100 shoppers, 3 lit against 30 lit, so the tenfold jump is visible. Usual fix: three beats (spines multiplying, more shelves, more stuff at a till). Room: pieces swap and arrive one by one when it "rebuilds", weeks 10 to 14 are labelled. Turn: shelf books have varied widths, bands, labels and leans. Point: a bigger candle (and book) straddling the rings, so they read as targets and not as an eye. Chart bars use a "lite" marble (veins in a darker shade of the bar, not black, `scripts/collage.py`). Subtitles are hand-broken on clauses (`collage/timeline.ts`), spelled "flavors" like the labels, and left out where a label already says it (10,000 books, 30% did, "Morioka designs the room", the last line). The last line is now the biggest type on its frame, with the yellow book back under it.
  Kept although the review disagreed, because Tobias locked them: the "[ ]" and "in the bag" (D-216), the rings (D-211), the shop photo alone as the ending image (D-213; the type sits under the photo, the photo itself is untouched), and the usual-fix beat itself. Not touched, as the review said: the bars at 13 to 17 s, the Morioka collage, the stepped paper motion, the voice pace.
- **Status**: active

### D-230 · Collage: a clearer Tokyo scene
- **Date**: 2026-12-08 · **Decided by**: Tobias ("the second scene with tokyo, 8 to 14 june i dont find clear enough. make a much clearer different scene, keep the colorstyle."), Claude
- **Decision**: The three itinerary lanes with 21 tiny labels are gone, and so are the invented dates and stops. New scene, same red grid palette: a seven-day calendar, a yellow "One book, all week" bar laid across all seven days, then ten itinerary cards of which five carry the yellow book ("Morioka Shoten is on half of them"). The bar slides in on "one book", the cards on "half", the five books on "design world's".
- **Status**: active

### D-231 · Collage: Virgil bigger, 9:16, on the red grid
- **Date**: 2026-12-08 · **Decided by**: Tobias ("make the virgil video bigger and 9/16", "put a bg on it with a color combination maybe like a grid")
- **Decision**: Supersedes D-217 for the Collage cut (the Paper and Studio cuts keep the white ground). The clip is cropped to portrait, 600 x 1067, centred a little right of the middle so his face sits in the centre and part of the can stays in. It sits on the red grid of palette C with a cream mount. The words are set big on his own words: "White gallery" and "Garage" as tags on the clip, "ART" and "TRASH" as paper strips at its sides, stepped punch-ins (1.08, 1.2, back out, 1.22). His sound is matched to the voice-over (it was about 3 LU too loud at volume 3). The source is 640 x 360, so the crop is enlarged about 3.2 times and is soft; a better source would fix that (O-011).
- **Status**: active

### D-232 · Collage: sound design as one mastered mix
- **Date**: 2026-12-08 · **Decided by**: Tobias ("add sound design. add like either marimba sound (known in the explainer video space) or something else, with sound effects."), Claude
- **Decision**: Marimba, because it is the explainer sound and style/09 asks for it. `scripts/collage-audio.py` builds one file, `public/one-book/collage/mix.mp3`, which Remotion plays as a single `<Audio>`: the voice-over (compressed, peaks at -6 dBFS) with Virgil's own sound in his gap, a synthesised marimba bed (C major pentatonic arpeggios, 120 bpm, bass note and bell, 20 dB under the voice, +5 dB in the pauses and the last 1.5 s, a chord that rings out), and 239 effects (pop, tick, slide, whoosh, slam, thud, draw, till bell, marimba notes, riser) on the exact landing frame, planned in `collage/cues.ts` from the same word timings as the pictures. Master: two-pass loudnorm. Measured on the mp3: -14.1 LUFS integrated, -1.4 dBTP, LRA 2.9 LU (target -14 and -1). The last 1.9 s are no longer silent.
- **Status**: superseded by D-234 (the bouncy marimba bed and pop effects; the one-mix pipeline and the loudness targets stay)

### D-233 · Review by stills, not by full render
- **Date**: 2026-12-08 · **Decided by**: Tobias ("dont render it fully but just give me frames out of it if thats faster")
- **Decision**: Reviews of the Collage cut go out as stills and contact sheets. `scripts/stills.mjs` renders many stills from one bundle. The full MP4 is only rendered when Tobias asks for it. The audio can be heard as `mix.mp3` on its own.
- **Status**: active

### D-234 · Collage: sound is serene, natural, pure
- **Date**: 2026-12-08 · **Decided by**: Tobias ("make the sound less gamification dopamine and make it serene, easy, natural, pure"), Claude
- **Decision**: The rhythmic marimba and the pop / riser / slam effects are gone. The bed is a slow pad (two soft sines per note, 2.2 s attack, 3 s release) on four chords of 8 s each (Cmaj9, Am9, Fmaj7, Gsus2) with a few soft felt marimba notes that ring out, low-passed and run through a synthetic room (about 2.6 s). The effects are paper and air only: a soft set-down, a slide, a rustle, a breath at every beat change, a pencil line, and a single quiet chime on the big numbers (3 and 30 in the jam, "choosing" at the end). Their peaks sit at -21 to -30 dBFS before mastering (voice peaks at -6), in the same room. The bed lifts 4 dB in pauses and the last 1.5 s, drops 6 dB under Virgil. Measured on the mp3: -14.0 LUFS integrated, -1.4 dBTP, LRA 1.7 LU. The clip is level-matched to the voice plus 1 LU before mastering.
- **Status**: active, the sounds are still synthesised (O-013)

### D-235 · Collage: subtitles are cut paper, set low
- **Date**: 2026-12-08 · **Decided by**: Tobias ("make the subtitles sit more towards the bottom ... chop it up per word and make each word ... rotated left or right ... part of the video itself ... if there are more ways that you can integrate it more, do that."), Claude
- **Decision**: The black caption box is gone. Every word is its own slip of the scene's paper (cream, with about one word in four in the scene's accent), 48 px Söhne Kräftig 500, rotated 1 to 3.6 degrees left or right, a few pixels off the baseline, with the scissor edge and the print grain. Words land on the frame they are spoken (real word times from the voice-over, spread for Virgil's own words), stepped on 2s like the rest of the paper. The block is anchored at y 1490 and grows upward, so it sits above where Instagram starts its caption and comments (about y 1500) and clears Virgil's clip (bottom y 1289) on two lines. It lives inside the lens split, so it gets the same RGB fringe as the scenes, and under the same grain. Pauses stay empty on purpose.
- **Status**: active

### D-236 · Full render: lower concurrency
- **Date**: 2026-12-08 · **Decided by**: Tobias ("render the full video now"), Claude
- **Decision**: The full MP4 is rendered again now (this reverses D-233 for the MP4 only; stills stay the review method). A first run at concurrency 4 crashed the browser at frame 704 (the jam scene, many filtered layers), so the render runs at concurrency 2.
- **Status**: active

### D-237 · Collage: Tobias's own voice is the voice-over
- **Date**: 2026-12-08 · **Decided by**: Tobias ("use my recording ... put in the video also my videos"), Claude
- **Decision**: The Collage cut no longer uses Kokoro. The voice-over is Tobias's phone recording (Instagram Edits prompter, about 10 minutes, many takes of the script, on camera). The first take (raw 0 to 19.8 s, "not good" per Tobias) is skipped. `scripts/own-voice.py` cuts the best phrases out of the later takes and builds `public/one-book/own/voice-own.flac` plus `src/projects/one-book/own/timing-own.ts`, which replaces the Kokoro timing for this cut only. The Kokoro files stay in the repo for the other cuts. The 700 MB recording stays out of the repo; it is rebuilt with `python3 -I scripts/own-voice.py <recording.mp4> <workdir>`.
- **Status**: partly superseded by D-242 (the voice now comes from the voice memo; the on-camera shots and the pipeline stay)

### D-238 · Own voice: enhancement chain and mastering
- **Date**: 2026-12-08 · **Decided by**: Tobias ("make my voice sound good as a voiceover"), Claude
- **Decision**: iPhone, storage room. The phone already gates most of the room (floor between -45 and -80 dBFS), so the clean-up is light on purpose, a heavy denoiser would make him sound underwater. Chain on the whole recording: high-pass 70 Hz, RNNoise (`arnndn`, mix 0.8), cuts at 280 and 520 Hz for boxiness and the small-room hum, boosts at 3.2 and 5.4 kHz for presence, +2 dB shelf at 8.5 kHz, compressor 2.5:1, limiter. Then every phrase is levelled to -23 dBFS speech RMS (at most 6 dB of movement), 8 ms fades at every cut. `collage-audio.py` adds a lighter second compression for his voice and the same serene bed as D-234. Measured on `mix.mp3`: -14.0 LUFS integrated, -1.5 dBTP, LRA 2.3 LU, 108.1 s. Claude cannot listen: the quality is measured and transcribed back (the assembled voice-over reads correctly through Whisper), not heard. Tobias is the ear.
- **Status**: partly superseded by D-243 (the chain now only treats the voice on the three camera shots)

### D-239 · Own voice: which takes, and how they are cut
- **Date**: 2026-12-08 · **Decided by**: Tobias ("best sounding, best looking, punchiest ... filler words help me being natural ... I talk a little slower with small breaks, I think that's fine"), Claude
- **Decision**: Phrase-level picks, not whole takes. Whisper's word times drift up to half a second over a long file, so every cut is placed on energy (speech islands above -52 dBFS) and each island is transcribed alone. His wording stays where it is natural ("there's like photos on the wall", "the less likely they are willing to buy", "Researchers put a jam table in a supermarket"). Pauses are rebuilt and tightened (sentence 0.45 to 0.55 s, clause 0.3 to 0.4 s, inside a phrase 0.15 to 0.25 s, where the recording has 0.6 to 1.3 s of hesitation) but never removed, because he said the slower pace with small breaths is fine. Two fixes: "In 2015, he opened a shop in Ginza," is spliced to "in a small building from 1929." because in the take he said 1921; "So Yoshiyuki Morioka went the other way." and "Virgil Abloh once said it like this." are the cleanest reads of those lines. The asterisk beat is dropped: no take has "Anyone who has walked out of a bookstore empty-handed knows the feeling". Result: 108.1 s (the Kokoro cut was 92.1 s). "Half the design world's Tokyo itinerary" keeps the script wording; his "top of every designer's itinerary" variant is not used.
- **Status**: superseded by D-244 (the picks are now made from the voice memo; the rebuilt pauses stay, tighter)

### D-240 · Own voice: Tobias on camera
- **Date**: 2026-12-08 · **Decided by**: Tobias ("put in the video also my videos ... for example at the start"), Claude
- **Decision**: Three shots, cut from the same takes as the audio so the lips match: the hook ("This bookstore in Tokyo only sells one book." until "one book", then the Hero lands), the line before Virgil's clip ("Virgil Abloh once said it like this."), and the turn ("So here's the thing, you can't build a room around 10,000 books," until the shelf takes over). Each shot is a full 9:16 frame inset on the scene's cream paper (20 px border, scissor edge), muted (the voice is the mix), 24 fps, 1080x1920, so it sits in the collage and not on top of it. Clips live in `public/one-book/own/cam-*.mp4`.
- **Status**: active

### D-241 · Collage: subtitles follow his words
- **Date**: 2026-12-08 · **Decided by**: Claude (follows D-235)
- **Decision**: The subtitle text is no longer typed per beat. It is generated from the word times of his voice-over (`chunkBeat` in `collage/timeline.ts`): one clause at a time, broken on sentence ends, commas and pauses of 16 frames or more, split in equal parts when a clause runs over 8 words or 46 characters, and never ending a line on a word that opens a phrase (a, the, of, to, in, and, by ...). A slip lingers 18 frames after its last word. The look is unchanged from D-235. The landing card still reads "You become one by choosing." while he says "destination": the card is the written form, the slips carry his words.
- **Status**: active

### D-242 · The voice memo is the voice of the reel
- **Date**: 2026-12-08 · **Decided by**: Tobias ("is this recording better? is it possible to use this audio? refine it and cut it sharp"), Claude
- **Decision**: A Voice Memos recording (4 min 19 s, stereo AAC, 48 kHz, one long read of the script with retakes) replaces the video's audio as the voice. Measured against the video recording, same method on both: speech 7 dB hotter (-20.4 against -27.1 dBFS RMS); noise 39 dB under the speech against 43 (the video's floor is gated by the Edits app, so its floor says little); room tail the same (the level falls 25 dB in 100 ms after a phrase, against 21); long-term spectrum much fuller and brighter, 160 to 630 Hz sits 8 to 14 dB over 1 kHz where the video sits between -3 and 4 dB, and 2 to 5 kHz is 2 to 8 dB higher. That is a closer microphone, not a cleaner room. It also holds two lines the video takes never had: the replication caveat and the empty-handed line. It has no picture, see D-245. Claude cannot hear it; two A/B clips of the same three lines (video voice, voice memo) went to Tobias at the same loudness.
- **Status**: active, awaiting Tobias's listen (O-018)

### D-243 · Voice memo: enhancement chain
- **Date**: 2026-12-08 · **Decided by**: Claude
- **Decision**: Stereo to mono (mid, the sides are 9 dB down and add room), high-pass 75 Hz, RNNoise at 75 % (the room is quiet, it only polishes), -3 dB at 200 Hz and -2 dB at 450 Hz (proximity), -2 dB at 4.2 kHz (phone-mic presence peak), compressor 2.2:1, limiter; then every phrase is levelled to -23 dBFS speech RMS (at most 6 dB of movement), 8 ms fades. A first try matched the memo to the video's tone and cut up to 8 dB of body, which would have thinned a good voice: the video's microphone is the thin one, so the trims stay small. `collage-audio.py` adds its light second compression and the serene bed (D-234). Measured on `mix.mp3`: -14.0 LUFS, -1.5 dBTP, LRA 1.9 LU, 101.3 s.
- **Status**: active

### D-244 · The cut from the voice memo, sharper
- **Date**: 2026-12-08 · **Decided by**: Tobias ("cut it sharp"), Claude
- **Decision**: Phrase-level picks from the memo, the last clean pass of each line (chosen by recogniser confidence and pitch range as well as by the transcript; no ears involved). The small recogniser misheard three lines, so the doubtful phrases were checked with the medium model: "went the other way", "30% did", "You become one by choosing". His own words stay: "researchers put out the jam table in the supermarket", "They designed a room around it", "And his idea was simple". Pauses are tighter than before: sentence 0.35 to 0.45 s, clause 0.2 to 0.3 s, inside a phrase 0.12 to 0.2 s (the memo has 0.4 to 2 s of hesitation there), but the small breaths stay. "That's why you make plans to go there." is gone, the memo does not say it. "A cookbook brings ceramics." is the weakest line (two short islands, the recogniser struggled with it). Result: 101.3 s (the video-voice cut was 108.1 s).
- **Status**: active, see O-019

### D-245 · Camera shots keep the video's own voice
- **Date**: 2026-12-08 · **Decided by**: Claude (follows D-240)
- **Decision**: The memo has no picture, and lips cannot be synced to another performance, so the three on-camera shots keep the voice of the video take they were cut from: the hook ("This bookstore in Tokyo only sells one book."), the line before Virgil, and the first clause of the turn ("So here's the thing, you can't build a room around 10,000 books,"). The memo takes over at the cut, in the turn at the sentence end ("You can only do it around one."). The camera voice is moved towards the memo's tone with a match EQ (smoothed, at most 4 dB, no boost under 125 Hz), because the camera mic sits at least 6 dB under in the body (100 to 630 Hz) and 4 to 6 dB under in 2 to 5 kHz (after the video's own chain). It will still sound like a different microphone for 3 to 4 s at a time. If that bothers Tobias: drop the shots, or film again while the memo runs (O-020).
- **Status**: active, see O-020

### D-246 · The asterisk beat is back, as a footnote
- **Date**: 2026-12-08 · **Decided by**: Claude (reverses the omission in D-239)
- **Decision**: "Well, that study has been hard to replicate. But anyone who has walked out of a bookstore empty-handed knows the feeling." is the asterisk beat again (7 s). The caveat gets a cream asterisk and a tag "hard to replicate"; both stay until "empty-handed", where the brackets land as before. Sound cues for it are back in `cues.ts`.
- **Status**: active

### D-247 · Subtitles: lone comma words, cut points
- **Date**: 2026-12-08 · **Decided by**: Claude (follows D-241)
- **Decision**: A clause never leaves a lone word that ends on a comma ("10,000 | books,") and never carries it into the next sentence: it joins the clause before it. When a long clause is split, the cut goes right before a preposition or conjunction when one is within a word of the middle ("researchers put out the jam table | in the supermarket"). The scene cue table (`ALIAS` in `collage/timeline.ts`) shrank to the two words he says differently from the scene's key ("six" for 6, "Ginza" for Jinza): every other cue word is spoken as written, checked by a script over all 84 lookups.
- **Status**: active

### D-248 · A second version: "The Question"
- **Date**: 2026-12-08 · **Decided by**: Tobias (asked for a second version in this structure), Claude (the mapping)
- **Decision**: A second reel beside the Collage, which stays as it is: composition `OneBookQuestion` in `src/projects/one-book/question/`. The structure is Tobias's: Hook 0:00-0:03 (~12 words, a question the viewer cannot answer), Setup 0:03-0:08 (~20 words, the oddness in one line, then "I went digging"), Proof 0:08-0:35 (~108 words, three findings from least to most surprising, one picture each), Mechanic 0:35-0:48 (~52 words, the answer in one sentence), Landing 0:48-0:55 (~28 words, quiet). It is cut into 13 beats: hook, setup, Proof 1 the market (markets, usual-fix), Proof 2 choice has a ceiling (choice, study, debate), Proof 3 the surprise (surprise, room), Mechanic (answer, object, turn), landing. Each finding carries its number on a round slip of paper in the top corner (1, 2, 3). Kit, palettes, Söhne Kräftig only, per-word paper slips, serene sound and the loop (last frame = first frame) are the Collage's. His words fit the budget (12 / 22 / 107 / 48 / 28); his pace does not: 74.3 s, not 55 s (O-023).
- **Status**: active

### D-249 · Voice of the second version: the memo Damasstraat_65_10
- **Date**: 2026-12-08 · **Decided by**: Claude (follows D-242 and D-243)
- **Decision**: The memo is the whole voice-over; there are no camera shots in this version. `scripts/own-voice-q.py` reuses the building blocks of `own-voice.py`: the same enhancement chain (D-243), plus a match EQ towards the first memo because this recording is closer and bassier (+5 to +8 dB at 100-630 Hz against memo 1, measured): at most -5 dB per band, no boosts. Every part is levelled to -23 dBFS speech, pauses are rebuilt (sentence about 0.4 s, clause 0.2-0.3 s, inside a phrase 0.12-0.2 s), breath and room noise are trimmed at both ends of every part (first and last 10 ms frame above -34 dB). Takes were picked by how confidently the recogniser reads the intended text off the audio (forced decoding), by level and by pitch movement. A fresh transcription of the finished cut reads as the script; subtitle word times sit within 0.05 s of it for 80 % of the words.
- **Status**: active, see O-021 to O-023

### D-250 · Edits inside the second version's voice
- **Date**: 2026-12-08 · **Decided by**: Claude
- **Decision**: (1) "Japan had 21,000" is the take at 61.2 s of the memo, "bookstores at the start of the century." the take at 75.5 s, joined inside the closed /d/ of "thousand": his last two takes say 20,000, the figure behind the graphic (and the first version) is 21,000 (O-021). (2) "Not the feeling of walking out empty-handed." is not used: he said "I think we need to delete that line" right after it. (3) "Third, the real surprise," is the front of the take at 178.1 s (the same take stumbles on the name), the rest of the sentence comes from the take at 211 s. (4) "So, I went digging." is the take at 44.2 s; the two earlier takes say "dinging". (5) "Yet designers fly across the world for this single room in Ginza." joins "Yet", which he said as its own 0.5 s island, to the sentence. (6) Subtitles show his words as written in the script ("Choice", "ceramics", "Six jams got 30%"), the recogniser heard "Joyce", "caramics" and "6 jams called 30" (O-022).
- **Status**: active

### D-251 · Pictures of the second version
- **Date**: 2026-12-08 · **Decided by**: Claude
- **Decision**: Reused from the Collage (exported from `Collage.tsx`): the hook and the loop (frame 0), the shelves of the survivors, the room that rebuilds every week (cued on the new sentences), the cubby shelf and the closing window ("10,000 books" / "only"). New: setup (ten shops, five of them vanish; three designers draw routes to the one room; a paper shovel and "I went digging."), markets (21,000 against half), choice (a stack of jars under a ceiling), study (the two 100-shopper panels), debate (3%, 30%, a question mark, "still debated"), surprise (one title on a table, the 1929 building, the Ginza map), answer ("stocking a store" struck out, "designing a room", four walls and a door round the book), object (the same candle in a white gallery and in a garage) and landing (the shelf fills again, "Quieter.", the table is cleared, one book stays, a room is built round it, then frame 0). The Virgil clip is not in this version: Tobias paraphrases him ("The exact same object feels completely different depending on where you put it."), so the picture is the candle in two rooms, without the ART and TRASH words (O-024).
- **Status**: active

### D-252 · Sound of the second version
- **Date**: 2026-12-08 · **Decided by**: Claude (follows D-234)
- **Decision**: Same recipe as the Collage (serene pad bed, soft paper sounds on the frame their picture lands, voice about 22 dB over the bed, -14 LUFS, -1.5 dBTP). 154 cues in `cues-q.ts`, computed from the same word times as the scenes. `scripts/collage-audio.py` now takes a plan without a clip and with its own `out` path, so the second mix is `public/one-book/question/mix-q.mp3`: -14.0 LUFS, 1.7 LU range, -1.5 dBTP.
- **Status**: active

### D-253 · Third version from the new recording
- **Date**: 2026-12-09 · **Decided by**: Claude (Tobias asked for a new version from the new audio and video, "choose the most engaging parts")
- **Decision**: New composition `OneBookThird` (`src/projects/one-book/third/`), 1080x1920, 24 fps, 2011 frames = 83.8 s. Source: the voice memo `Damasstraat_65_2.m4a` and the video `IMG_7413.MOV` (recorded separately). The words are what he says in the recording, cut down to the most engaging parts: hook, absence, Morioka, the room, "so think about it", real positioning, one thing, Virgil, marketing, the real question, 10,000 things, "You do for one." The reel ends on the red "One." card; there is no loop back to frame 0 in this version (O-027). Script: `scripts/own-voice-3.py` (`python3 -I scripts/own-voice-3.py <memo> <video> <workdir> <selection json> <ltas json>`), which also writes `src/projects/one-book/third/timing-3.ts`.
- **Status**: active

### D-254 · Take selection by measurement
- **Date**: 2026-12-09 · **Decided by**: Claude
- **Decision**: The memo holds two full run-throughs and loose retakes. The second run-through is the base, because it is the most recent and the cleanest read; a line from another pass is used only where a take there measured better. Claude cannot hear, so each candidate was scored on what can be measured: pitch movement (F0 spread), level, length and placement of gaps, voicing, and whether the island starts or ends inside a word. Whisper (medium.en, word level on the chosen spans only) gave the words; its timestamps are about 0.2 s early at the head of an island, so the cut edges are found from the audio energy, not from the transcript. "You do for one." measured flat in pitch but loud; the alternative "They only fly for one." (memo 979.62 to 981.1, last word soft) was left out.
- **Status**: active

### D-255 · Voice chain of the third version
- **Date**: 2026-12-09 · **Decided by**: Claude (follows D-243; Tobias asked to remove breaths in the way and to sound like a better microphone)
- **Decision**: iPhone 12 memo, in this order per cut: high-pass 75 Hz, rnnoise (`cb.rnnn`, mix 0.6); breath removal on a 10 ms level track (frames below -34 dBFS with nothing above -30 dBFS within 50 ms get -18 dB, 20 ms ramps), plus trimming each cut to its first and last frame above -34 dBFS, so inhales before a sentence and exhales after it are gone while the breath inside a sentence is only softened; matching EQ toward the median spectrum of the nine reference reels (limit plus or minus 3.5 dB, no boost below 125 Hz, so the room does not turn into mud); level to -23 dBFS speech RMS (plus or minus 6 dB per cut); pauses rebuilt by hand (0.28 to 0.55 s) instead of kept from the memo; 2:1 compressor and limiter on the assembled track. Measured result: breath-to-speech ratio about 11 dB better on average. It is a clean-up and a tonal match, not a microphone swap: the room and the phone capsule are still there.
- **Status**: active

### D-256 · Camera shots on the real voice
- **Date**: 2026-12-09 · **Decided by**: Claude (follows D-245; the film-yourself option of O-020)
- **Decision**: The memo and the video were recorded together: memo time = video time + 5.515 s (checked at every shot, within 5 ms). Five lines stay on camera, each cut per part from the video so that lips and the memo's voice are the same frame: the hook, "So think about it...", "This guy said this.", "But actually, the real question to answer is for who are you?" and "You do for one." The shots are 24 fps h264, tone-mapped from the phone's HLG to SDR (`zscale` + `tonemap=hable`), which makes the colours a little warmer than the phone's own preview. Each shot sits in a cream paper border with a scissor-cut edge and a stepped push-in. Everything else is pictures.
- **Status**: active

### D-257 · What was cut, and the length
- **Date**: 2026-12-09 · **Decided by**: Claude
- **Decision**: Dropped, because they are the loose or repeated spots: "In many copies", "I mean, look at it. I want to go there." (an ad lib, memo 1165 to 1170), "to have something for everyone", and the lesson lead-in "I think the lesson here is that". The Virgil clip is back, as in the first version (his four lines are timed on the clip, 222 frames). 83.8 s is longer than v2 (74 s) and shorter than the first collage (101 s); the words are what the recording says, the pauses are 0.28 to 0.55 s. Open: O-026.
- **Status**: active (length, cue count and mix figures superseded by D-259)

### D-258 · Pictures and sound of the third version
- **Date**: 2026-12-09 · **Decided by**: Claude (follows D-234, D-251, D-252)
- **Decision**: Pictures are the collage kit's: "No." with struck-out shelves, the room that rebuilds itself, the map with a route to the shop, twelve people in a crowd that turns into "inventory", "for no one.", the book and "One thing.", the Virgil clip, 10,000 with a crossed-out route. Subtitles are cut-paper slips set low, one clause at a time. Sound as before: serene pad bed, soft paper sounds on the frame their picture lands (about 106 cues in `cues-3.ts`, none on camera shots), voice about 22 dB over the bed. `public/one-book/third/mix-3.mp3`: -14.0 LUFS, 3.0 LU range, -1.5 dBTP, 83.8 s. Frame 0 is the hook camera shot; the last frame is the red "One." card.
- **Status**: active (length, cue count and mix figures superseded by D-259)

### D-259 · Two joins re-cut after checking the word times against the audio
- **Date**: 2026-12-09 · **Decided by**: Claude (follows D-254)
- **Decision**: The first full render showed an empty red screen for 1.5 s at the start of the positioning beat. Checking every word's start against the voice track (level in the first 0.25 s of each word) found two words that start in silence, both because Whisper smeared the word times across a pause: "That is what ... real positioning does." (a 0.8 s hesitation with an inhale, "That" was placed 1.1 s late) and "Most founders try to ... treat positioning as marketing." (a 0.6 s hesitation with an inhale, "treat" 0.5 s early). Both are now cut in two at the pause (memo 1174.18 to 1175.06 and 1175.84 to 1177.39 with 0.34 s between; 1289.50 to 1290.70 and 1291.36 to 1293.05 with 0.12 s between), the inhale is left out, and the word times of those parts come from the audio (`even` option in `scripts/own-voice-3.py`), not from Whisper. A tan paper dot sits on the red grid from "That" until "Most brands", so the opening phrase is not on an empty screen (cue added). After the fix no word starts in silence and no silence inside a beat is longer than 0.55 s. New figures, replacing the length and mix numbers of D-257 and D-258: 1987 frames = 82.8 s, 107 cues, mix -14.0 LUFS, 2.6 LU range, -1.5 dBTP.
- **Status**: active (cue count superseded by D-260)

### D-260 · Empty openings filled
- **Date**: 2026-12-09 · **Decided by**: Claude (follows D-259)
- **Decision**: A scan of the rendered video for stretches where the picture area (above the subtitles) is nearly empty for 0.8 s or more found two more beats that open on bare ground while the sentence is already being said: "chose" (1 s before "chose" lands) and "tenk" (1 s before "10,000" lands, and 0.8 s at the turn to "And nobody is going to fly"). Fixed with paper slips on the word being said, no new picture: "Morioka Shoten" on "Morioka" (stays above the book), "you" on "you" (swapped for the big "10,000" when it lands), and "nobody" on the second "nobody" (swapped for the small "10,000" before "different"). Sound cues on each. 110 cues now (replaces D-259's 107); mix figures unchanged: 1987 frames = 82.8 s, -14.0 LUFS, 2.6 LU, -1.5 dBTP. The positioning beat keeps its single dot (D-259) as the only picture for its first 1.3 s: kept on purpose, it is the held breath before "real positioning".
- **Status**: active

### D-261 · Pieces for his Premiere cut
- **Date**: 2026-12-09 · **Decided by**: Tobias (asked for it), Claude (approach)
- **Decision**: Tobias edits the final in Premiere from here (`One-Book-Reel-Cut.mp4`, 73.3 s, 23.976 fps, his colour grade and audio). The motion design is delivered as separate clips: 1080x1920, 23.976 fps (the compositions run at 24000/1001, so no retime), no sound, no subtitles, everything on the centre axis. Timing comes from his cut: faster-whisper on its audio, aligned word by word to the third version's words (180 of 204 matched, the rest interpolated; his added lines "in many copies" and "I mean, look at it" are appended to the beat before them). Each clip starts 0.10 s before the first word of its line and ends 0.45 s after the last (`scripts/cut-timing.py` writes `pieces/timing-cut.ts`; `scripts/pieces-table.py` writes the timecode table). His on-camera lines (the hook, "This guy said this.") get no clip. The "one" clip runs 2.2 s past the end of his cut (3 s minimum so the book can land): trim it. Compositions are `OBP-*` (`pieces/Scenes.tsx`, `pieces/Extras.tsx`, helpers in `pieces/kit2.tsx`).
- **Status**: active

### D-262 · Text became picture
- **Date**: 2026-12-09 · **Decided by**: Tobias (asked for text that enhances), Claude (devices)
- **Decision**: Where the third version wrote out what he says and crossed it out, each clip now uses a device: absence (a shelf, a wall of covers and a stack of notebooks leave, a dashed ghost stays), morioka (room measured with dimension lines, a pin on Tokyo, a week strip, then the same book many times), think (a plane flies past ordinary shops to one pin, then crop marks around the shop front), positioning (one exact dot, the same person everywhere, a slab presses them into stock, an empty outline), chose (twelve books, one kept and grown with a sticker; the shop front turns into a pin everyone routes to), marketing (the dot is not the megaphone: waves, banner, web page), question (a question mark whose dot becomes a person), tenk (a counter that runs to 10,000 and drains, a plane that turns back), one (a giant 1). The type that remains is Söhne Kräftig only, used as a number or sticker ("1929", the counter, ART, TRASH).
- **Status**: active

### D-263 · The room, redone
- **Date**: 2026-12-09 · **Decided by**: Tobias (asked: less busy, an experience, the room with things on the wall and prints, the background may change), Claude (design)
- **Decision**: The room clip is now one room in elevation inside a black frame: wall, floor, a plinth, the book. On "rebuilds" the wall, the sheet behind it and the book flip five times 9 frames apart (stop-motion), then three settled weeks: ceramics (two shelves, nine pieces, calm), prints (five halftone prints on the wall), the author (table, author, two visitors). The ground sheet changes colour with every wall. It replaces the plan view of the collage's Room beat for the Premiere pieces; the collage itself is unchanged.
- **Status**: active

### D-264 · Virgil clip: one big frame, his audio only
- **Date**: 2026-12-09 · **Decided by**: Tobias (asked), Claude (details)
- **Decision**: A 4:5 crop of the 640x360 source (288x360 px from x=150, around him; the "33" counter and the XQ mark fall outside the crop), upscaled to 840x1050 (lanczos, light unsharp), centered in a cream border on the red grid, 10.05 s (source 6.70 s to 16.75 s). Sound: his voice only, no music (high-pass 70 Hz, light denoise, -16 LUFS, -1.5 dBTP). The same words sit 37.04 s later in his cut (cross-correlation of the two audio tracks, peak 0.78), so the clip placed at 00:00:43:17 lines up with the Virgil audio already in his cut. ART, TRASH and the two tags are kept from the third version, now on Whisper word times of the source (gallery 10.28 s, art 12.16 s, garage 14.40 s, trash 15.94 s). The crop hides the watermark; where the clip comes from and whether it may be used is still O-011.
- **Status**: active

### D-265 · Start plates and photo clips
- **Date**: 2026-12-09 · **Decided by**: Tobias (asked), Claude (design)
- **Decision**: Three start plates (blue, olive, green; 8 s) for laying himself over: the shop front in a big frame, around it more frames (photo frames that swap their print every 2.5 s, empty dashed ones), crop and registration marks, measuring lines, tape, a barcode, plus signs. Seven photo clips (7 s): shop front with three details pulled out, a cluster (lamp, round window, desk), the building rising with its floors ticked off and a 1929 sticker, the interior with an empty dashed frame where a portrait of Morioka would go, night, a pinned wall of all nine store photos, Ginza (1900 photograph, 1946 map). All from the existing halftones. There is no photo of Morioka himself or of his books in the project, and none in the essay folder in Dropbox, so none was made up (O-030). Three store photos are tiny (316 to 332 px wide); they are used small.
- **Status**: active

### D-266 · Ten cover options, in the language of his feed
- **Date**: 2026-12-09 · **Decided by**: Tobias (asked: clickable, personal, his visual language, the hook in text), Claude (design)
- **Decision**: Ten reel covers, 1080x1920, built from his own feed board (Figma "The Beige Test · results", page "Kleuren · Aesop", frame "Frame 39687"): the hook one word per label block (cream with an ink outline, or solid ink; the first block rounded top-left, the last rounded bottom-right), thin ink crosshair lines through the field, flat Aesop tones (olive #435926, terracotta #A94E2A, mustard #D4A24C, blue-grey #A9BCBF, cream #F6ECDB, lilac #9C93B0), Söhne Kräftig only. The hook is the line from his cut, "Why does this bookstore only sell one book?". Faces are cut out of his own graded hook shots (frames of One-Book-Reel-Cut.mp4, MediaPipe selfie segmentation plus GrabCut, cream die-cut rim as in the moodboard's sticker edge), shown natural, not halftoned. Everything that matters sits in the central 3:4 band (y 240 to 1680), so the profile grid (3:4 crop) and the Reels tab (9:16) both work. The ten: 01 feed tile in olive with him below, 02 giant "one book?" with him peeking over it, 03 shop photo in a frame with his face as a sticker, 04 crossword where the hook is the puzzle, 05 split (him above, the shop below), 06 the shop built from shapes, 07 a giant "1" rising behind him, 08 one book on an empty shelf, 09 his face poster size in front of a giant "?", 10 the building full bleed with label blocks. Code: `scripts/covers/build.mjs` (Playwright, run `node scripts/covers/build.mjs <outdir>`), cut-out prep in `scripts/covers/`, his cut-outs in `public/one-book/covers/`.
- **Status**: superseded by D-267

### D-267 · Ten cover options, redone in the craft language of his Figma
- **Date**: 2026-12-09 · **Decided by**: Tobias (corrected the brief: "I meant all the images of craft and restrained eye candy"), Claude (design)
- **Decision**: D-266 drew on the wrong part of his Figma (the feed quote tiles). The covers now come from the craft and restrained images in "The Beige Test · results": the Aesop carton photograph, the black cut-paper icon sheets with one spot colour on warm paper, and his own one-ink stipple portraits (the green, brown and blue-grey ones). Ten covers, 1080x1920, each one object that answers the hook, hand-drawn as SVG: 01 a magnet pulling iron filings to one gold book, 02 the book alone on a pedestal under one lamp, 03 a door ajar with the book on the threshold, 04 scales where one book outweighs a stack of thin sheets, 05 his stippled portrait on a terracotta field, 06 a spyglass looking at a tiny house, 07 a black envelope with a gold seal and the shop on a perforated stamp, 08 a dark Aesop-style carton that says "One book.", 09 one book on a shelf next to a vase, 10 a black hand mirror with his portrait in a sage disc. The hook is the line from his cut ("Why does this bookstore only sell one book?"), Söhne Kräftig only, left aligned in the same restrained way as his feed (no label blocks). Palette measured from his Figma: paper #EEEDE9, ink #141412, sage #A4A870, copper #BE7440, gold #CDA03F, blue #8EA5BE, terracotta #A9502B, dark #1B1712, khaki #77723F, cream #EFE6D2. Edges are roughened with an SVG displacement filter (cut paper), coloured shapes get a paper fibre, and a final grain pass adds paper tooth and a speckle lift in the blacks (`scripts/covers/grain.py`). The portraits on 05 and 10 are his own stipple images from the Figma, re-dithered to 1-bit (`scripts/covers/inkprep.py`, outputs `public/one-book/covers/ink-full.png` and `ink-mirror.png`); no Figma AI credits were spent. The icons are my own drawings, not his AI-generated sheets. The shop photograph on 07 (stamp) is the one from the reel. Hook and objects stay inside the central 3:4 band (y 240 to 1680) so the profile grid and the Reels tab both work, with at least 60 px margin to the bottom of the crop. Code: `scripts/covers/craft.mjs` (Playwright, run `node scripts/covers/craft.mjs <outdir>` then `python3 scripts/covers/grain.py <outdir>`). The round 1 generator `scripts/covers/build.mjs` stays in the repo.
- **Status**: active, awaiting his pick (O-033)

### D-268 · Photo clips and start plate in the red style, real photographs with a film look
- **Date**: 2026-12-09 · **Decided by**: Tobias (asked: after the hook question show somewhat normal photos, not zoomed in, not one-colour dots; real photos, maybe with a film effect; in the red style), Claude (design)
- **Decision**: Reads "the red style" as palette C of the collage kit (red #C8222B with the darker red grid, cream mounts, tan, olive-gold, as on the Virgil clip, D-264). Seven photo clips (7 s) and one start plate (8 s) are redone in it, as new compositions `OBP-red-*` (`src/projects/one-book/pieces/RedPhotos.tsx`); the halftone ones (D-265) stay in the repo. The photographs are the real colour ones at their natural framing, no crop: shop front, room, round window, lamp, desk, door at night, facade, building, room with a visitor. Two of them are photographs of prints, so they are cropped to the clean photo (`scripts/film-photos.py`: building, visitor). Each photo sits on a cream mount with a scissor edge and is placed on 2s like the rest of the cut. Film look, live on every frame: a warm grade (slight sepia, contrast, saturation), halation (a soft red glow round the lights), grain that changes each frame, dust specks and the odd hair or scratch (new every third frame), gate weave (up to 1 px), exposure flicker (about 3.5 %), a slow orange light leak on one edge of some prints, a soft vignette. The clips: storefront (one big photo, name tag), details (lamp, round window, desk, each whole), building (rises floor by floor, ticks, a 1929 sticker), interior (room and visitor plus the empty frame for a portrait of Morioka, O-030), night (street at night and the shop at dusk), wall (all nine photos pinned, each whole), Ginza (the 1946 map as a real colour scan cropped round Ginza, a 1900 street photograph, a pin). The start plate keeps the old plate's furniture (crop and registration marks, measuring lines, tape, barcode, plus signs, more frames) with one normal landscape photo of the shop in a tan frame, room around it for him. The two Ginza photographs are greyscale reconstructions: only the halftones were kept and the Library of Congress originals could not be fetched (the site blocks automated requests), so a low-pass at about the dot pitch turns the dots back into tone. They are soft; the grain hides most of that. The old night postcard is not an exact copy of the original.
- **Status**: active

### D-269 · Him cut out of the hook shot, with alpha
- **Date**: 2026-12-09 · **Decided by**: Tobias (asked: cut me out with an alpha layer, from the first frames of his cut), Claude (method)
- **Decision**: The clip he uploaded (`One Book - Reel Cut first frame.mp4`, 58 frames, 1080x1920, 23.976 fps) holds his hook shot in frames 1 to 53 and a green plate from frame 54 (a hard cut, found by frame difference), so only frames 1 to 53 (2.21 s) are cut out. Method: Robust Video Matting (mobilenetv3, onnx, run on CPU at downsample 0.3, recurrent state warmed up on the first frame), alpha cleaned (below 0.015 to 0, above 0.985 to 1), colour taken from the real frame where the alpha is solid and from the model's foreground estimate in the soft edge, so no wall colour sits in the hair. Phone, both hands (the motion-blurred hand is semi-transparent) and hair tips are in. Delivered as ProRes 4444 with alpha (`tobias-hook-alpha.mov`, 1080x1920, 23.976 fps, 53 frames, no sound: the sound is already in his cut), plus a preview on the red grid. Script: `scripts/cutout-video.py` (`python3 scripts/cutout-video.py <frames dir> <rvm.onnx> <out dir> <first> <last>`, model from github.com/PeterL1n/RobustVideoMatting, v1.0.0, `rvm_mobilenetv3_fp32.onnx`; its code is GPL-3.0). The clip itself is not committed (94 MB), the script reproduces it.
- **Status**: active

### D-270 · The alpha clip re-delivered: clean colour under the alpha, Rec.709, three formats
- **Date**: 2026-12-09 · **Decided by**: Tobias (reported: his editor says "media unreadable" for the ProRes file, QuickTime shows a smeared wall where it should be transparent), Claude (fix)
- **Decision**: Amends the delivery of D-269 (the cut-out itself stays). Found in the first file: the colour under the transparent pixels (68 % of the frame) was leftover smear from the matting model, so any player that ignores alpha showed it; and the ProRes was converted with ffmpeg's default (Rec.601) matrix and had no colour tags, so colours would drift against his Rec.709 timeline. Now: the colour under alpha is the nearest solid foreground colour out to 10 px, black beyond (`scripts/cutout-clean.py`, seeds only from pixels with alpha 128 or more, so no wall tint in the soft edge); ProRes 4444 is converted with the Rec.709 matrix, limited range, and tagged bt709 (`tobias-hook-alpha.mov`, 47 MB, decoded colour error against the source 0.05 levels, alpha error 0.01); plus a VP9 WebM with alpha (`tobias-hook-alpha.webm`, 1.7 MB, for Chromium-based tools and Remotion) and the 53 RGBA PNGs zipped (`tobias-hook-alpha-png-sequence.zip`, for any editor that imports image sequences). Why his editor (FilmCraft, project `One-Book-Reel.fcproj`) cannot read the ProRes 4444 file is not known; the file plays in QuickTime and decodes in ffmpeg. Which of the three it takes is for him to report.
- **Status**: active

### D-271 · A new cover in the red plate world, him on top, the title as subtitle slips
- **Date**: 2026-12-09 · **Decided by**: Tobias (brief: "a new cover for the reel with exactly this. I really like how this looks, but with me on top of it, and the title needs to be in there", the title in the style of the subtitles, "like in blocks", "make it a nice package"; then "a cutout where my mouth is closed" and "where hands are active", pointing at 00:17:28:07 of the original file), Claude (design)
- **Decision**: Adds to the ten covers of D-267, does not replace them. No attachment came with "exactly this", so I read it as the red look of D-268: red grid ground, framed film-look shop photo, registration marks and tape, the yellow book. He sits on top, cut out with the same video matting as D-269, from the **raw take IMG_7413.MOV at about 00:17:28:01** (1048.0 s, a few frames before the one he pointed at, because there his mouth is open mid-word): lips closed, eyes on the camera, right hand open and raised, phone in the left. Placed with `scripts/cover-cutout.py` (cream die-cut rim, no shadow). The title is set in the subtitle language (`SubWordSlip` look: one slip per word, Söhne Kräftig, cut-paper edge, a little lean, cream paper; "one book?" on ink, "Tokyo" on tan) and sits above his head, inside the central 3:4 band (y 240 to 1680) so the profile grid crop does not cut it. Two layouts (A: photo big behind him, title over it; B: bigger title, small tilted print beside his head) times two hooks (with and without "in Tokyo"): `OBP-cover-A-tokyo`, `OBP-cover-A-short`, `OBP-cover-B-tokyo`, `OBP-cover-B-short` in `pieces/CoverRed.tsx`, stills with `scripts/stills-png.mjs`. His hands span almost the whole width, so the cut-out is scaled only 1.09x (A) and 1.15x (B); a bigger face would crop the hands.
- **Status**: active

---

## Open items (need Tobias)

- ~~O-001 · Stand-in fonts.~~ Resolved by D-008 and D-009.
- **O-002 · Systems proof treatment.** Tobias (2026-12-08): the systems proof doesn't have the same depth and richness as the paper proof, and doesn't feel like one single video. To revisit.
- ~~O-003 · Ballpoint ink colour.~~ Resolved by D-010.
- **O-004 · VO pronunciation.** Whisper heard "Yashiyuki", "Jinza" and "Virgil LeBlot". Tobias will listen and confirm that Kokoro says Yoshiyuki, Ginza and Abloh correctly.
- **O-005 · Price tag.** The ¥3,000 on the candle (beat "point") was invented as a placeholder. Real price or no price?
- ~~O-006 · Ransom letters.~~ Resolved by D-011. Was: The cut-out ransom numbers still mix display faces (Alfa Slab, Anton and others), as in the 1984/2005 frame Tobias liked. Should they stay as an exception to D-008, or become Söhne in mixed weights and papers?
- **O-007 · Underbush in the repo.** The Underbush font files are committed to the private repo (D-009). Fine, or gitignore them like Söhne?
- **O-008 · Scene picks.** Waiting on Tobias's picks in the "One book scene picker" page (artifact slug 8c5cf316-87af-4429-baa7-a8a37412c201; picks are in its db collection `picks`). Round 1 done (`projects/one-book/picks-round1.json`); round 2 done (`picks-round2.json`); round 3 done (`picks-round3.json`); round 4 done (`picks-round4.json`); round 5 waiting, collection `picks5` (D-116): candle width and brown, bordeaux shade.
- **O-009 · Store photo credit.** Where do the Morioka Shoten photos come from (photographer, press kit, own photos), and what credit line do they need? Needed before publishing.
- **O-010 · Landing photo of Morioka.** Tobias would like Morioka himself in front of the shop. None of the supplied photos is confirmed to show him; a usable, credited photo of him is needed for that version.
- **O-012 · Hands and cut-out photographs.** The Vox look leans on cut-out hands and faces as halftone photographs. We have none that belong to this story. Options: Tobias supplies a few (hands, a reader), or he approves spending Figma AI credits on a few cut-out plates (D-225). Until then the Collage cut uses the shop photographs, marbled ink and paper-cut figures.
- **O-011 · Abloh clip.** Tobias supplied the clip (D-217). Still needed: where it comes from, whether we may use it, and the credit; it carries an XQ watermark. The Kokoro line for this beat must be re-timed around his own voice (intro, then his 8.6 s), and the paper animatic does not yet use the clip (the Studio cut does, D-224). His wording ("if I put this candle in an all white gallery space, it looks like a piece of art. If I put it in a garage, it looks like a piece of trash") settles D-205.
- **O-013 · Licensed marimba and effects.** The marimba bed and all effects in `mix.mp3` are synthesised (D-232). They are clean and sit on the frame, but they are not Epidemic Sound quality. Before publishing: a licensed marimba track (about 120 bpm, C major) and a paper / whoosh / pop pack, or approval to keep the synthesised ones. `scripts/collage-audio.py` takes the new files in one place.
- **O-014 · Length.** The review wanted about 75 s and a cut of the usual-fix beat. The reel is 92.1 s. Cutting or merging beats needs the Kokoro voice-over re-timed, so it was not done (D-229 keeps the beat). Decide whether to go for 75 s.
- ~~O-015 · The empty-handed line.~~ Resolved by D-242 and D-246: the voice memo has it.
- **O-016 · The first video.** I treated raw 0 to 19.8 s as "the first video" and skipped it (the first hard cut in the file). Confirm that is the one you meant.
- **O-017 · 108 s.** The reel is now 108.1 s with his slower pace and small breaths (was 92.1 s; O-014 still asks for about 75 s). Fine to keep, or should I cut harder, for example by tightening the pauses further or merging the usual-fix beat?
- **O-018 · Listen.** Claude measured the voice (-23 LUFS speech, -14 LUFS master) but cannot hear it. If anything sounds thin, over-clean or harsh, say what and the chain in `scripts/own-voice.py` gets adjusted.
- **O-019 · Re-record two lines.** "A cookbook brings ceramics." is the weakest phrase in the memo (the recogniser could not agree on it, it may be mumbled): say it again, a little slower, in the same room. The same goes for "With six flavors, 30% did." if it sounds thin to you (one take only).
- **O-020 · Camera shots and the voice.** The three face shots carry the video's voice (D-245), the rest is the memo. Keep that, drop the face shots, or film yourself again with the voice memo running next to the phone (then the lips and the good voice are one take)?
- **O-021 · 21,000 or 20,000?** In the memo's last two takes you say "twenty thousand bookstores", before that four times "twenty-one". I kept 21,000 (D-250, and the graphic says so). If 20,000 was deliberate (rounded), say so and the line and the bar change.
- **O-022 · Listen to the second voice.** Claude cannot hear it. Things to listen for: "Choice has a ceiling." (the recogniser hears "Joyce"), "First, the markets." (plural, as said), "Six jams got 30%." (it heard "called 30"), and the last words "around it." (the pitch tracker says it lifts a little). If one of them sounds off, say which and it is re-picked, or re-record it (the second memo's take list is in `scripts/own-voice-q.py`).
- **O-023 · Length.** 74.3 s against the 55 s of the template: the words fit the budget, the pace does not (Proof is 38 s instead of 27, Mechanic 15 s instead of 13). To get closer to 55 s: drop "More shelves. More titles and more stuff at checkout." (3 s), drop "Psychologists still debate the numbers." (2 s), or tighten every pause by a third (about 4 s). Which?
- **O-024 · Virgil in the second version.** The clip is out (D-251). Want it back as the proof for "the same object feels different", or is the candle in two rooms enough?
- **O-025 · Listen to the third voice.** Claude measured it (-23 LUFS speech, -14 LUFS master, breaths about 11 dB lower) but cannot hear it. Things to listen for: any breath that still sticks out before a cut, a voice that is too clean or thin after the noise reduction, "You do for one." (flat in pitch, loud) and the start of "But actually,". Say which and the cut or chain is changed (`scripts/own-voice-3.py`).
- **O-026 · Subtitle words I could not confirm.** "doing it" or "doing that" in "by doing it, you've flattened everything into inventory", "You become for no one", "You do for one." (or "You do it for one."), and "for who are you?" (kept as you said it). Tell me the real words and the subtitles are fixed; if the sentence should be grammatical, say so, then the line is re-picked or re-recorded.
- **O-027 · Ending and loop.** The reel ends on the "One." card and does not loop back to the hook (D-253). Keep, or end on "They only fly for one." (memo 979.62 to 981.1), or add a loop back to frame 0?
- **O-028 · Length and the two spots left out.** 82.8 s (D-259, was 83.8 s in D-257). Should "In many copies" or "I mean, look at it. I want to go there." come back (about 4 s together), or cut harder toward 75 s (O-014, O-023)?
- **O-029 · Listen to the two joins.** "That is what | real positioning does." (0.34 s between) and "try to | treat positioning" (0.12 s between) are cuts inside a sentence, set at the pause where he took a breath (D-259). Claude can see the level at the join, not hear it. If either sounds chopped, say which and the pause is lengthened or the original hesitation put back.
- **O-030 · Morioka himself and his books.** Tobias asked for photos of Morioka and of his books. There are none (see O-010). Send them, with credit (O-009), and the photo clips get two more; until then the interior clip holds an empty dashed frame for the portrait.
- **O-031 · Listen to the Virgil clip.** The clip's sound is levelled from a low-bitrate source (raw level -33.8 LUFS, lifted about 18 dB, lightly denoised). Claude can measure it, not hear it: say if the hiss or the lift is audible in your mix.
- ~~O-032 · Pick the cover.~~ Superseded by D-267 and O-033. Was: Which of the ten (D-266)? The text is the hook as spoken ("Why does this bookstore only sell one book?"); a shorter line ("Why only one book?") would read bigger in the grid. Covers 03 and 10 use the same shop photo as the reel, so O-009 (credits) and O-010 apply. The face is a frame of his hook take, so a still shot just for the cover (looking straight at the lens, better light, no phone) would be sharper than a video frame upscaled to 1.5x to 1.9x.
- **O-033 · Pick the cover.** Which of the ten (D-267)? The text is the hook as spoken; a shorter line ("Why only one book?") would read bigger in the grid, say if you want it. The icons are my own drawings in your language, not your AI sheets: if you want one of them in your real hand, I can make it a base to redraw. 05 and 10 reuse your stipple portrait from the Figma; a fresh still of you for the cover (looking at the lens, good light) would give a sharper stipple. Cover 07 puts the shop photo on a stamp, so O-009 (credits) applies to it.
- **O-034 · Sharper Ginza photographs.** The 1900 street and the night view in `OBP-red-ginza` and `OBP-red-night` are recovered from halftones (D-268), so they are soft. If you want them sharp, download the originals from loc.gov (items 00650289 and 2025713298; the second one needs its rights statement checked, see credits) and drop them in `public/one-book/assets/`; the clips then take them. Same for the shop photos: three are only 316 to 332 px wide and are used small.
- **O-035 · Which alpha format does your editor take?** The first ProRes 4444 file came up "media unreadable" in FilmCraft (D-270). Try, in this order: the WebM, the PNG sequence (import as image sequence), the new ProRes. Tell me which loads, and I use that for every cut-out from now on. If none do, the fallback is that I composite you onto the start plate myself and deliver the finished clip.
- **O-036 · Which hook on the cover?** "Why does this bookstore in Tokyo only sell one book?" or "Why does this bookstore only sell one book?" (D-271). Both are rendered in both layouts. My lean: Tokyo on the cover (a stranger in the grid has no other way to know where this is, and "Tokyo" is a reason to stop scrolling), the short one in the spoken hook (it runs better out loud). Your call; if the cover and the spoken hook should match word for word, the short one wins. Also open: the shop photo on the cover needs the credit from O-009 before publishing, and the face is a 1.1x upscale of a 1080 x 1920 frame, so it is a little soft at full size.
