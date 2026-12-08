# 06 · Motion and camera

Frame counts below are at **24 fps** (references are 23.976). We render at 24 fps: stepped animation reads cleaner and matches the refs.

## Paper mode overrides this table [brief, 2026-12-08]

In the overhead paper build (`15-paper-kit.md`) nothing scales: pops, slams and draw-ons become **placements** (full size, a few px off, nudged home on 2s over 4 frames), **strips** (a paper strip slides in instead of an underline drawing on) and **steps** (bars grow in 4 steps on 2s). The timings below stay valid for durations and beats. Scale moves are for screen-recording mode only.

## Two clocks

1. **Hand clock (on 2s / 3s)**: collage elements, scribbles, draw-ons, letter boil, grain. Position values are held for 2 to 3 frames. [observed: every element build in the strips holds for 2 to 3 frames]
2. **Camera clock (on 1s)**: camera pushes, pans, background drift. Smooth, continuous.

Mixing the two is the look: a smooth camera over a world that moves in steps.

## Timing constants

| Move | Duration | Curve | Source |
|---|---|---|---|
| **Pop in** (icons, tags, labels) | 3 to 4f | scale 0.3 → 1.08 → 1.0, no fade | [measured] tag at 2f small, 4f full |
| **Slam** (documents, big images) | 2 to 3f | scale 1.08 → 1.0 with a 1f motion blur, optional 2px shake for 3f | [measured] newspaper oversized at 686f, settled at 688f |
| **Slide / drop in** (a whole scene from above) | 6 to 8f | ease-out (cubic), slight rotation settling to 0 | [measured] 374f to 382f |
| **Hand places object** | 10 to 14f | object travels in with the hand, hand exits 4 to 6f after | [observed] building placed by hand |
| **Draw on** (box, arrow, underline, chart line) | 0.8 to 1.5s | stepped progress every 2 to 3f, ease-in-out over the whole stroke | [measured] yellow box: dot at 337f, top side by 339f, three sides at ~348f, closed by ~372f |
| **Type on** | word or syllable chunks, every 2 to 3f | synced to voice | [measured] "Lo" f3, "Look" f5, "Look a" f8, "Look at" f10 |
| **Chart line draw** | 6 to 12f per segment | linear, both series drawing at once | [measured] 264f to 270f |
| **Letter boil** | new random offset every 2 to 3f | ±1 to 3px, ±1° | [observed] "THE MARIMBA" |
| **Burst lines** (lines radiating from an object) | wiggle every 2f | length ±8%, angle ±3° | [observed] TV scene |
| **Record spin / ruler scroll** | continuous | linear (spin ~33 rpm), ruler eases between decades in 8 to 10f | [observed] |
| **Camera push** | whole shot, 2 to 4s | linear or very gentle ease, scale 1.00 → 1.06 to 1.12 | [observed] |
| **Punch zoom** (emphasis) | 4 to 6f | ease-out, scale +15 to 30% toward the subject | [observed] money portrait, 13s |
| **Pan across a board** | 1 to 2s per item | ease-in-out, the annotation box travels with it | [observed] EQ graph |

## Rules

1. **No fades for entrances or exits.** Opacity is 0 or 1. Exceptions: background images may fade *in* over 6 to 10f, glows may breathe.
2. **Overshoot, never bounce twice.** One overshoot frame, then settle.
3. **Nothing is perfectly still.** In a held shot, at least one of: camera push, grain boil, letter boil, slow background drift (±10px over the shot).
4. **Every element enters on a voice event**: a word, a stressed syllable, or a pause. Use the word timestamps (see `09`).
5. **Build, then cut.** A scene adds layers on beats (3 to 6 additions), and is cut away right after the last one lands. Scenes do not empty out before cutting.
6. **Wobble on objects in charts**: an image under a chart line rotates ±1° stepped on 3s while the line draws. [observed money portrait]
7. **Hands are actors.** A vintage engraved or B/W photo hand places things, points at data, or holds a plate. [observed + moodboard 09]

## Camera

- Treat every scene as a large board (often 1.5 to 3x the frame) with a virtual camera: `{x, y, scale, rotate}`.
- Default: slow push in, 6 to 12% over the shot.
- **Blueprint and graph zooms** [brief]: start wide on the whole diagram, then 2 to 3 punch-ins to labelled details (each 6 to 10f ease-out, hold 1 to 2s), with a hand-drawn box or circle drawing on at each stop.
- Handheld drift only in screen-recording scenes (see `05`).
- Motion blur on camera moves faster than ~40px/frame. Never on stepped elements.
