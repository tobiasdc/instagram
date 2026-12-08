# 12 · Scene library

Reusable archetypes. Each was seen in a reference (timestamp given) or a moodboard still. Durations assume 3.2 words/s.

| # | Archetype | What happens | Length | Source |
|---|---|---|---|---|
| S1 | **Layered landmark** | Building cut-out on a horizon line, wordmark-sized display type behind it, sky patch, birds, wires pop in one by one on voice beats. Slow push. | 3 to 5s | editorial 0 to 4.5s |
| S2 | **Before / after** | Same composition on flat black, defaced with purple scribble lines and a "BORING"-style label, hard cut back to the layered version. | 2 to 3s | editorial 5 to 7.5s |
| S3 | **Document slam** | Newspaper or document slams in, tilted 8 to 15°, fades to black at the bottom; architecture bleeds in from an edge. | 1.5 to 3s | editorial 8 to 10s, 28.5s |
| S4 | **Chart over portrait** | B/W engraved portrait (banknote, archive) with two chart lines drawing across it, image wobbling on 3s; punch zoom with a soft glow and a handwritten label + arrow. | 3 to 4s | editorial 11 to 14.5s; moodboard 01, 09 |
| S5 | **Hand places it** | A hand cut-out carries an object into a collage (a tower into a skyline) on a torn sky patch. | 2 to 3s | editorial 15.5 to 17s |
| S6 | **Serving plate** | A hand holds a plate; coins stack up on it in pops; faint purple dotted network lines behind. | 2s | editorial 17 to 18s |
| S7 | **Big two-line statement** | Upright serif word + condensed serif caps ("Lacking / IDENTITY") over a dim, tinted image. | 1.5 to 2s | editorial 18 to 19.5s |
| S8 | **Blueprint under a spotlight** | Technical line drawing on white, mono label, spotlight cone over an object below. Zoom into details with boxes. | 2 to 4s | editorial 20.5 to 21.5s; brief |
| S9 | **Glowing waveform hook** | Dark grid, yellow glowing waveform on a red centre line reacting to audio; label pops, cyan hand-drawn arrow + punch word "*this*". | 2.5 to 3s | music 0 to 3s |
| S10 | **Vinyl timeline** | Spinning record, label swaps by era (pop), ruler with decades scrolls at the top, boiling extended title. | 4 to 6s | music 3 to 8.5s |
| S11 | **Numbered reasons** | Object (TV) centre with cyan burst lines, "WHY THIS *works*", numbers 1 2 3 pop with icon discs as each reason is said. | 3 to 4s | music 10 to 14s |
| S12 | **Annotated graph pan** | Dark textured board with a line graph; yellow hand-drawn box draws on around a region, labels inside; camera pans to the next region and the box follows. | 4 to 6s | music 14 to 19.5s |
| S13 | **Spectrum + chips** | Light grey studio base, condensed headline, gradient bar (teal → grey → lime) with a bracket, word chips in outlined pills; chips then re-stack into a vertical list. | 3 to 4s | music 20 to 23.5s |
| S14 | **Collage montage** | Archival cut-outs (bell, portrait, book page), music notes pop, handwritten quote on a curve, highlighted logo tag. | 3 to 4s | music 27.5 to 31s |
| S15 | **Filmed screen** | A website or app filmed at an angle with DOF falloff and drift; red pill captions. | 2 to 4s | music 31.5 to 35s, 41.5 to 43.5s |
| S16 | **Grid-paper list** | Grid paper desk, serif punch title ("WHAT TO *search*"), list lines appear one per beat, "*screenshot / save this*" sticker pops at an angle. | 3 to 5s | music 35.5 to 37.5s; moodboard 07 |
| S17 | **Tier ranking** | Big A/B/C letters on the left, logos pop into rows on beats. | 2 to 3s | music 37.5 to 39s |
| S18 | **Visual pun** | One object becomes another (dome → lamp), lit by a spot-colour cone. Hold it a beat longer than everything else. | 2 to 3s | moodboard 10 |
| S19 | **Number block** | Heavy grotesk number in a black label block over a bar chart with watercolour-bled bars and a dashed reference line. | 2 to 3s | moodboard 01 |

| S20 | **Ransom years** | Light studio, ransom year on top, archival B/W photo centre, ransom year below, black subtitle box over the photo's lower edge. Letters stick on 2f apart; photo slams. | 2.5 to 4s | ref 11/12, `src/LightProof.tsx` |
| S21 | **Ransom number + Söhne statement** | Big ransom number (`PaperLetters`), Söhne Halbfett word printed on a white slip, Geel paper strip under it, Buch secondary line on a torn creme slip. No kicker. | 2 to 3s | `src/PaperProof.tsx` scene 2 |
| S22 | **Watercolour bars + cut-out building** | Folded tinted sheet, 8 watercolour bars glued down 2f apart, cut black paper dash line, black "4%" slip, halftone building cut along its roofline glued over the bars' feet. | 2.5 to 3s | ref 01, `src/PaperProof.tsx` scene 3 |
| S24 | **System board** | Screenprinted ground, prints wired by orthogonal paper strips, camera starts tight on the centre node and pulls out as the wiring reaches each print. | 4 to 5s | ref 13, `src/SystemsProof.tsx` scene 1 |
| S25 | **Pinned network over an image** | Schematic print, paper dots, pins pressed in, thread pulled between them, line-screen portrait below. | 3s | ref 14, `src/SystemsProof.tsx` scene 2 |
| S26 | **Clipping pile** | Torn newsprint stacked on a speckled ground, one giant worn serif word, a headline strip, marker scraps. | 2.5 to 3s | ref 15, `src/SystemsProof.tsx` scene 3 |
| S23 | **Ransom years + archive print** | Year in ransom letters top, halftone print on photo paper centre, second year bottom, subtitle box over the print's lower edge. | 2.5s | refs 11/12, `src/PaperProof.tsx` scene 1 |

## A typical 45s structure [inferred from both refs]

| Time | Beat | Scene types |
|---|---|---|
| 0 to 3s | Hook: a question or "look at this" + the promise | S9, S1 |
| 3 to 10s | Context: what it is, how long it has been true | S10, S3, S7 |
| 10 to 30s | The meat: 2 to 3 reasons or steps, numbered | S11, S12, S4, S5, S13 |
| 30 to 40s | The turn: the practical takeaway or the surprising source | S15, S16, S17 |
| 40 to 45s | Payoff + a reason to save | S16, S18 |
