# 07 · Transitions

## Cut grammar

[measured] Cut detection (scene change > 0.2) found 23 cuts in 48s (music) and ~60 in 42s (editorial, which includes several fast flurries). Shots last **1.5 to 4s**; a flurry is 3 to 6 changes in under 0.5s.

**Default: hard cut, on a word.** [observed] Cut on the first syllable of a new clause or right after a sentence-ending pause.

## The allowed set

| Transition | When | Spec | Source |
|---|---|---|---|
| **Hard cut** | 80% of all changes | 0f | [observed] |
| **Before / after hard cut** | showing a contrast ("now watch what happens") | cut to the flattened version, deface it (purple scribble lines, "BORING 👎"-style label), cut back | [observed] editorial 5 to 7s |
| **Drop in from top** | new scene with a big new subject | whole new scene slides down from -H to 0 over 6 to 8f, ease-out, the old scene stays put underneath | [measured] 374f to 382f |
| **Slam** | documents, evidence | new image appears oversized then settles in 2 to 3f, 2px shake, paper-hit SFX | [measured] 686f to 688f |
| **Flurry** | showing "many examples" | 3 to 6 images, 2 to 3f each, each slammed or popped, rotated randomly ±6° | [observed] editorial 28.6 to 29.2s |
| **Match on shape** | moving between two scenes about the same object | same object in the same spot, background swaps under it | [observed] Vox logo shot, Capitol variants |
| **CRT switch** | TV or screen content changes | 1f white horizontal line, 2 to 4f colour bars or noise, new content | [observed] music 10 to 13s |
| **Page turn / peel** | rare, desk scenes | corner peels over 8 to 10f | [observed] music 35.5s, once |

Not allowed: cross-dissolves between scenes, zoom blurs, spins, glitch packs, light-leak transitions, swipes with motion trails.

## RGB kick

On every hard cut and slam, the RGB split jumps to 4 to 6px for 2 frames (see `05`). [brief]
