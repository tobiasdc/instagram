# 13 · QA checklist

Run on proof stills (`--scale=0.5`) and one full render before anything ships.

## Look
- [ ] No frame has a flat single-colour background (except a deliberate before-state)
- [ ] Blacks never below ~`#131313` across large areas; whites never pure `#FFFFFF` across large areas
- [ ] Max 2 accent hues per scene; accent area under ~10%
- [ ] Background imagery is tinted and quieter than the content plane
- [ ] Hero cut-outs keep their real colour and have a glow or floor shadow
- [ ] Max 3 type roles per frame; display type ≤ 6 words
- [ ] At least one type element is layered between image planes
- [ ] RGB split invisible at the centre, barely visible at the edges, kicks only on cuts/slams
- [ ] No type inside IG safe-zone exclusions (top 210px, bottom 420px, right 130px)

## Paper (paper mode)
- [ ] No text in caps with added letter-spacing anywhere: no kickers, tags or eyebrows. Caps only as found type on a photographed object
- [ ] Could every element be made with paper, scissors, a printer, a highlighter and a lamp? If not, rebuild or cut it
- [ ] No vector underlines, boxes or strokes: paper strips, highlighter or pencil instead
- [ ] Every piece has a cut or torn edge, fibre, and a tight shadow falling down
- [ ] Type on light paper multiplies in; type on dark paper is crisp and readable
- [ ] Nothing scales or fades: pieces are placed (offset → home over 4 frames on 2s)
- [ ] Halftone cut-outs are opaque and cut along the subject, not a rectangle with a background
- [ ] Blue-lift fringe ≤ 1.5px outside the cut kicks; no coloured line at the frame edges

## Motion
- [ ] No fades on entrances/exits (background imagery excepted)
- [ ] Collage elements and draw-ons step on 2s or 3s; the camera is smooth
- [ ] Something changes every 0.5 to 1s; every scene ≤ 4s (unless a deliberate hold on a pun)
- [ ] Every entrance lands on a voice event (check against `words.json`)
- [ ] Nothing in a held shot is fully static

## Sound
- [ ] Voice on frame 0
- [ ] Music bed continuous, ducked under the voice
- [ ] Every placement, slam, drop and strip has an SFX on the landing frame (paper slap, slide, tap)
- [ ] Master -14 LUFS integrated, true peak ≤ -1 dBTP (`ffmpeg -i out.mp4 -af ebur128 -f null -`)

## Content
- [ ] No borrowed brand marks (wordmarks, logos) unless the piece is commentary that needs them
- [ ] Every image has a source and licence in `credits.md`
- [ ] No generated image passed off as a real archival record
