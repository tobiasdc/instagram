# 09 · Audio and sync

## Voice

| Property | Value | Source |
|---|---|---|
| Starts | **frame 0**, no intro, no logo sting before the first word | [measured] first word at 0.00s in both refs |
| Pace | **185 to 205 wpm** (3.1 to 3.4 words/s) | [measured] music 184 wpm, editorial 206 wpm |
| Pauses | 0.25 to 0.6s at clause/sentence ends, nothing longer except one deliberate music showcase | [measured] |
| Delivery | conversational, confident, a little conspiratorial; first line is a question or "look at this" | [observed] |
| Hook | first sentence ≤ 2.5s and contains the promise ("Why do Vox videos always sound like this?") | [measured] |

Script length rule: **words = seconds × 3.2**. A 45s reel is about 140 to 150 words.

VO options: Tobias recording himself (strongest), or Kokoro `am_michael` at speed 1.1 (the voice he picked for the Reel Bank drafts) for drafts.

## Music bed [stated + measured]

- **Always on**, from frame 0 to the end. [measured] No passage drops below -45 dB in either reference.
- The genre, in the reference's own words: marimba, "cemented into documentary culture over decades of TV", because:
  1. "its sound frequency naturally does not compete with your narrator, letting a calm voiceover be heard with clarity"
  2. "it's emotionally neutral, so viewers stay focused on the information"
  3. "we've been hearing it for so long in educational videos that we're basically Pavlov'd into leaning in"
- Adjacent instruments: pizzicato strings, pizzicato cellos, soft classical orchestra. Pro tip from the ref: "stack with soft strings or synth pads to make it feel more modern and less reality TV".
- Search terms (shown on screen in the ref): `marimba documentary music`, `marimba documentary underscore`, `pizzicato strings score`, `pizzicato strings documentary`, `classical orchestra`, `pizzicato cellos documentary score`, `pizzicato violin score`.
- Where to get it, as ranked in the reference: **A**: Audio Network, AudioJungle, Epidemic Sound. **B**: YouTube Audio Library, Ponds, Musicbed. **C**: Artlist ("not for this style of music, great platform"). KPM is the source the reference says Vox uses: "but it's expensive".
- Level: music sits **-18 to -22 dB under the voice** (ducked), rises 4 to 6 dB in pauses longer than 0.5s and in the last 1.5s. [inferred: references are not separable into stems]

## SFX [inferred, the references do not isolate them]

Every visual event that is not a camera move gets a sound. Short, dry, physical.

| Event | Sound | Length | Level vs voice |
|---|---|---|---|
| pop in | soft paper tick, marker pop | 60 to 120ms | -12 dB |
| slam | paper slap, book thump, low hit | 150 to 300ms | -8 dB |
| drop in from top | paper whoosh, short | 200 to 350ms | -14 dB |
| draw on | marker squeak / pencil scribble, looped for the stroke | stroke length | -16 dB |
| type on | soft typewriter keys, every chunk | 40ms | -20 dB |
| CRT switch | TV power thunk + static burst | 300ms | -12 dB |
| cursor click | mouse click | 30ms | -14 dB |
| number count | mechanical counter ticks | per tick | -18 dB |
| flurry | camera shutter or paper flips, one per image | 60ms each | -14 dB |

Sources: Epidemic Sound (Tobias's tutorial input recommends it for this style), or CC0 from Freesound. SFX must be provided as files; code cannot synthesise convincing paper.

## Loudness

- Master to **-14 LUFS integrated, true peak -1 dBTP** for Instagram. [measured] refs: -13.7 and -17.4 LUFS integrated.
- Voice peaks around -6 dBFS before the master limiter.

## Sync rules

1. Transcribe VO with word timestamps (Whisper). Every visual event is placed on a word start, in frames: `Math.round(word.start * 24)`.
2. Key-word display type lands **on the stressed syllable**, 0 to 2f before the word is audible.
3. Cuts happen on clause starts, or 2 to 4f after a sentence ends.
4. SFX are placed on the exact frame the visual lands (slam frame, pop overshoot frame).
5. Music: start the bed so a phrase or downbeat lands on the first hard cut after the hook (shift the music start by up to ±0.5s to make that happen).
