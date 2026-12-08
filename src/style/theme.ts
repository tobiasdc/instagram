// Design tokens for the explainer reel style. See style/02-color.md and style/03-typography.md.
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Fonts ship in public/fonts (downloaded from Google Fonts) so renders never depend on the network.
const local = (family: string, file: string, weight: string, style = "normal") =>
  loadFont({ family, url: staticFile(`fonts/${file}`), weight, style });

local("Oswald", "Oswald-600.woff2", "600");
local("Oswald", "Oswald-700.woff2", "700");
local("Bebas Neue", "BebasNeue-400.woff2", "400");
local("Playfair Display", "PlayfairDisplay-900i.woff2", "900", "italic");
local("Newsreader", "Newsreader-400.woff2", "400");
local("Newsreader", "Newsreader-600.woff2", "600");
local("IBM Plex Mono", "IBMPlexMono-500.woff2", "500");
local("Archivo Black", "ArchivoBlack-400.woff2", "400");
local("Caveat", "Caveat-700.woff2", "700");

// Söhne (Klim), licensed: order 26081058, v1.119, 509 glyphs. Weights owned: Buch, Kräftig, Halbfett.
// Do not commit these files to any repository (see .gitignore); the licence covers use, not redistribution.
local("Soehne", "soehne/Soehne-Buch.otf", "400");
local("Soehne", "soehne/Soehne-Kraftig.otf", "500");
local("Soehne", "soehne/Soehne-Halbfett.otf", "600");
// Underbush: Tobias's own handwriting face (drawn with Claude, 2026). Regular/Light for notes,
// Title for large handwritten words. Used for every handwritten mark; everything else is Söhne.
local("Underbush", "underbush/Underbush-Light.ttf", "300");
local("Underbush", "underbush/Underbush-Regular.ttf", "400");
local("Underbush Title", "underbush/UnderbushTitle-Light.ttf", "300");
local("Underbush Title", "underbush/UnderbushTitle-Regular.ttf", "400");
local("Inter", "Inter-400.woff2", "400");
local("Inter", "Inter-700.woff2", "700");
local("Inter", "Inter-900.woff2", "900");

// Extra display faces for ransom-note letters (each letter "cut from a different magazine").
local("Alfa Slab One", "AlfaSlabOne-400.woff2", "400");
local("Abril Fatface", "AbrilFatface-400.woff2", "400");
local("Anton", "Anton-400.woff2", "400");
local("Bungee", "Bungee-400.woff2", "400");
local("Rubik Mono One", "RubikMonoOne-400.woff2", "400");
local("DM Serif Display", "DMSerifDisplay-400.woff2", "400");
local("Chivo", "Chivo-900.woff2", "900");

export const FPS = 24;
export const W = 1080;
export const H = 1920;

/** Söhne (licensed). Inter only as a safety net for exotic glyphs. Söhne weights: 400, 500, 600. */
const SOEHNE = `"Soehne", "Inter", sans-serif`;

export const fonts = {
  sans: SOEHNE, // Tobias's typeface: body, subtitles, labels, headlines
  caption: SOEHNE,
  headline: SOEHNE, // Halbfett 600, large; was Bebas Neue
  condensed: "Bebas Neue", // only where a condensed cut is needed (Söhne Schmal if licensed)
  punch: "Playfair Display",
  serif: SOEHNE, // was Newsreader; Söhne for everything (D-008)
  mono: "IBM Plex Mono",
  numeral: "Archivo Black",
  hand: `"Underbush", "Soehne", sans-serif`, // handwriting (D-009)
  handTitle: `"Underbush Title", "Underbush", sans-serif`,
};

export const dark = {
  ink0: "#0A0A0A",
  ink1: "#141414",
  ink2: "#1B1A1A",
  ink3: "#2A2C2E",
  ash: "#4A4A4B",
  bone: "#E4E3E0",
  paperWhite: "#F2F1EC",
  yellow: "#F3EF30",
  yellowSoft: "#E6E88D",
  lime: "#D4DE2C",
  red: "#E2141A",
  redDeep: "#BB1C1C",
  cyan: "#35C6E6",
  purple: "#6A1FD0",
  blue: "#4A5FD6",
  sky: "#467FB2",
} as const;

/**
 * Tobias's palette: "Kleuren in gebruik" from the Figma file "The Beige Test · results"
 * (section "Kleuren · The Beige Test"). Exact values from the layer names. Extended ramps live in that file.
 */
export const brand = {
  // Licht
  wit: "#FFFFFF",
  creme: "#FFFAEB",
  mauve50: "#F3F2F0",
  tintCreme: "#F7F7ED",
  tintHemel: "#EDF5F7",
  tintMauve: "#EDE8E9",
  tintRoze: "#F7EDF7",
  roze: "#FCDBFF",
  hemel: "#82D5F4",
  geel: "#FFBF16",
  zand: "#C8C0A8",
  rozeBruin: "#B99F99",
  groen: "#06AC3E",
  oranje: "#EE7200",
  // Donker
  zwart: "#0D0C0B",
  antraciet: "#212121",
  mauve800: "#3B3836",
  bos: "#473C2B",
  olijf: "#685017",
  mauve: "#6E554E",
  mauveScore: "#6E5458",
  terracotta: "#A74025",
  rood: "#A41C25",
  donkerrood: "#641602",
} as const;

/**
 * Light studio: the default mode. Structure measured on reference 11 (soft radial light, strong vignette:
 * centre ~#E6E3E7, corners ~#A19EA2), recoloured with the brand palette.
 */
export const light = {
  centre: brand.mauve50,
  centreWarm: brand.creme, // for warmer pieces
  edge: brand.zand, // vignette target; reference falls ~30% darker at the corners
  ink: brand.zwart,
  inkSoft: brand.antraciet,
  subtitleBox: brand.zwart,
  photoBorder: brand.tintCreme,
  highlight: brand.geel, // draw-on boxes, highlighter, light cones
  alarm: brand.rood, // caption pill variant, cross-outs
  data: brand.oranje, // bars, chart lines
  structure: brand.hemel, // arrows, grid accents, diagram lines
  positive: brand.groen,
  // Ransom swatches: paper colours letters are "cut out" on. Reference 12 mixes cream, tan, pale grey,
  // blue, coral-red and grey; these are the brand equivalents.
  swatches: [brand.creme, brand.zand, brand.mauve50, brand.hemel, brand.rood, brand.rozeBruin, brand.geel, brand.zwart, brand.tintMauve, brand.oranje, brand.terracotta, brand.roze],
} as const;

/** Fonts the ransom letters draw from. */
export const ransomFonts = [
  // condensed, wide, serif, sans, light and black: each letter cut from a different magazine (D-011)
  { family: "Bebas Neue", weight: 400 },
  { family: "Oswald", weight: 700 },
  { family: "Soehne", weight: 400 },
  { family: "Soehne", weight: 500 },
  { family: "Newsreader", weight: 600 },
  { family: "Alfa Slab One", weight: 400 },
  { family: "Abril Fatface", weight: 400 },
  { family: "Anton", weight: 400 },
  { family: "Archivo Black", weight: 400 },
  { family: "Rubik Mono One", weight: 400 },
  { family: "DM Serif Display", weight: 400 },
  { family: "Chivo", weight: 900 },
  { family: "Bungee", weight: 400 },
  { family: "Soehne", weight: 600 },
  { family: "Playfair Display", weight: 900, style: "italic" as const },
];

export const paper = {
  paper0: "#F5F6ED",
  paper1: "#E0E0D6",
  paper2: "#C0BFB4",
  warm: "#F3ECE4",
  inkPrint: "#1D1B1A",
  redOrange: "#FF4B2B",
  cobalt: "#1F5FD6",
  coral: "#F2706B",
  oxblood: "#8C2A2A",
  olive: "#B5A94A",
  yellow: "#F2D02B",
  ballpoint: "#2F45D8",
} as const;

// Layout bands as fractions of H. See style/04-layout-9x16.md.
export const bands = { headerTop: 0.11, stageTop: 0.22, stageBottom: 0.68, caption: 0.72 } as const;

// Global finish defaults. See style/05-textures-and-surface.md.
export const finish = {
  mode: "light" as "light" | "dark", // default since 2026-12-08: lighter, per Tobias
  grainOpacity: 0.06,
  meshOpacity: 0.06,
  vignette: 0.3,
  rgbSplitPx: 1.25, // at frame edges, horizontal; 0 at centre
  rgbKickPx: 5, // for 2 frames on cuts and slams
  // Reference 12 shows a vertical BLUE fringe: blue sits 2 to 5px above red+green
  // (yellow fringe on top edges, violet on bottom edges). Measured on the ransom close-up.
  blueLiftPx: 2.5,
} as const;
