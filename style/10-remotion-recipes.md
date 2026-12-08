# 10 · Remotion recipes

The components below exist in the project and compile. `src/StyleProof.tsx` uses most of them and renders to `out/style-proof.mp4`.

```
src/style/theme.ts     tokens: FPS 24, 1080x1920, dark + paper palettes, fonts, layout bands, finish defaults
src/style/time.ts      stepped(), useHandFrame(), sec(), rand()
src/style/motion.tsx   Pop, Slam, DropIn, DrawOn, wobblyRect, TypeOn, Boil
src/style/surface.tsx  Tint, FadeImage, Grain, HalftoneMesh, Grid, Vignette, RGBSplit, Camera, ScreenRecording, Caption, Captions
src/style/ransom.tsx   RansomText, LightStudio, ArchivalPhoto, Subtitle  (light mode)
public/fonts/          local font files (renders never fetch fonts from the network); Söhne in public/fonts/soehne/
```

## Composition defaults

```tsx
<Composition id="Reel" component={Reel} fps={24} width={1080} height={1920} durationInFrames={sec(45)} />
```

Render: `npx remotion render Reel out/reel.mp4 --codec=h264 --crf=16`. Proof: `npx remotion still Reel out/f.png --frame=120 --scale=0.5`.

## Frame skeleton (every scene)

```tsx
<AbsoluteFill style={{ background: dark.ink1 }}>             {/* 1 base plate */}
  <Tint id="bgA" opacity={0.5}>                               {/* 2 tinted support imagery */}
    <FadeImage src={staticFile("assets/newspaper.jpg")} fade="bottom" style={{...}} />
  </Tint>
  <Grid />                                                    {/* 3 structure */}
  <Camera keys={[{ f: 0, scale: 1 }, { f: 72, scale: 1.08 }]}>
    {/* 4 content cut-outs, 5 annotation, 6 display type */}
  </Camera>
  <Captions chunks={chunks} />                                {/* 7 caption */}
</AbsoluteFill>
```

Global finish wraps the whole reel once, in this order:

```tsx
<RGBSplit kickAt={cutFrames}>{scenes}</RGBSplit>
<HalftoneMesh />
<Grain />
<Vignette />
```

`RGBSplit` renders its children twice (clean + split copy masked to the edges), so use it once at the top level.

## Light mode skeleton (default)

```tsx
<RGBSplit variant="blueLift" px={2.5} kickAt={cutFrames}>
  <Sequence durationInFrames={60}>
    <LightStudio />
    <RansomText text="1984" at={2} seed={7} size={170} style={{ position: "absolute", top: 190, left: 0, right: 0 }} />
    <Slam at={10} style={{ position: "absolute", top: 470, left: 200 }}>
      <ArchivalPhoto src={staticFile("assets/x/photo.jpg")} width={680} height={950} />
    </Slam>
    <Subtitle text="a graphic design magazine published sixty-nine issues" at={26} top={1290} />
  </Sequence>
</RGBSplit>
<HalftoneMesh light opacity={0.035} />
<Grain opacity={0.05} />
```

See `src/LightProof.tsx` for the working version.

## Recipes by effect

| Want | Use | Notes |
|---|---|---|
| Pop an icon or label | `<Pop at={f}>` | 4 frames, 0.3 → 1.08 → 1 |
| Slam a document | `<Slam at={f}>` + add `f` to `kickAt` | 2f settle + 3f shake |
| New scene drops in | `<DropIn at={f}>` | 7f ease-out, keep the old scene underneath |
| Hand-drawn box | `<DrawOn d={wobblyRect(x,y,w,h,seed)} viewBox="0 0 1080 1920" duration={30} />` | stepped on 2s; use a new seed per box |
| Arrow / underline / chart line | `<DrawOn d="M ... C ..." />` | any SVG path; for charts draw each series with the same `at` |
| Serif typing on | `<TypeOn chunks={[{text:"Look ", at: sec(0.1)}, ...]} />` | chunks from word timestamps |
| Boiling title | `<Boil text="THE MARIMBA" />` | amp 3px, step 3 |
| Map blacks/whites | `<Tint black="#1C1C1C" white="#E4E3E0">` | needs a unique `id` per instance |
| Fade an image into the base | `<FadeImage fade="bottom" fadeStart={40} fadeEnd={95} />` | |
| Filmed-monitor look | `<ScreenRecording>{uiScreenshot}</ScreenRecording>` | tilt, DOF blur band, moiré, handheld drift |
| Camera moves | `<Camera keys={[...]} />` | smooth; for punch-ins use keys 5f apart |
| Captions | `<Captions chunks={...} variant="pill" />` | 1 to 3 words per chunk |
| Documentary subtitle | `<Subtitle text at until top />` | light mode default |
| Cut-out letters | `<RansomText text="1984" seed={7} />` | change `seed` to reshuffle |
| Light base | `<LightStudio warm? />` | Mauve 50 / Crème centre, Zand vignette |
| Archival photo | `<ArchivalPhoto src width height />` | B/W, lifted, pale border |
| Scene sequencing | `<Series>` / `<Sequence from durationInFrames>` | hard cuts = adjacent sequences, no transition component |

## Still to build (next iteration)

- `CutOut`: image with optional white sticker edge (CSS `filter: drop-shadow` stacked 8x at 1px) and torn-edge masks
- `Halftone`: per-image halftone via SVG/WebGL shader (dot screen at 45°)
- `Hand`: animated hand cut-out that carries an object in and exits
- `Burst`: radiating lines that wiggle on 2s
- `CRTOn`: line → bars → content switch
- `Waveform`: `@remotion/media-utils` `visualizeAudio` drawn as a glowing yellow waveform on a red centre line
- `Ruler`: scrolling decade timeline
- `ChartLines`: data → SVG path → `DrawOn`, with the stepped wobble on the image underneath
- Whisper step: VO → `words.json` → `chunks` and event frames (the transcription script already exists, see `09`)
