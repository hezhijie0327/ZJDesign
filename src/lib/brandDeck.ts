// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// Shared Golden Matter presentation token source (pure constants in lib/ so
// deck, markdown, matter and playground layers all consume one physical
// module without cross-domain imports) — shared by the family PPT
// template (playground/src/deck/* — screen SpecStage, native print and PPTX
// export) and the Marp slide theme (src/markdown/marp-theme.ts). Internal
// physical module — not re-exported from the ./deck barrel.
//
// Color rule: screen and Marp CSS consume `var(--…)` tokens (DECK_CSS and the
// custom-property blocks below). Bare 6-digit uppercase hex values (no leading
// "#") live ONLY in DECK_HEX_TIERS for the PPTX exporter and are derived from —
// and pinned byte-identical to — src/tokens/tokens.css by
// tests/deck-tokens-contract.test.ts.

export type DeckTier = "light" | "dark" | "black";

export type DeckColor =
  | "bg"
  | "paper"
  | "surface"
  | "surface-2"
  | "line"
  | "ink"
  | "ink-2"
  | "ink-3"
  | "accent"
  | "gold"
  | "gold-hover"
  | "soft"
  | "highlight"
  | "contrast"
  | "brand-period"
  | "danger"
  | "ok"
  | "slate"
  | "rust"
  | "rust-deep"
  | "blue-deep"
  | "plum"
  | "code-bg"
  | "code-fg"
  | "plate"
  | "plate-ink"
  | "plate-muted"
  | "plate-faint"
  | "plate-gold"
  | "plate-hairline"
  | "ghost";

/** Token-backed CSS variable names in tokens.css (used by the contract test). */
export const DECK_TOKEN_VAR: Partial<Record<DeckColor, string>> = {
  bg: "--bg",
  surface: "--surface",
  "surface-2": "--surface-2",
  paper: "--paper",
  line: "--line",
  ink: "--ink",
  "ink-2": "--ink-2",
  "ink-3": "--ink-3",
  accent: "--accent",
  gold: "--accent-strong",
  "gold-hover": "--accent-strong-hover",
  soft: "--accent-soft",
  highlight: "--highlight-bg",
  contrast: "--accent-contrast",
  danger: "--danger",
  ok: "--ok",
  slate: "--chart-slate",
  rust: "--chart-rust",
  "rust-deep": "--chart-clay",
  "blue-deep": "--chart-blue",
  plum: "--chart-plum",
  "code-bg": "--code-bg",
  "code-fg": "--code-fg",
  "brand-period": "--brand-period",
};

/** Per-tier hex values (bare 6-digit uppercase, no "#") for the PPTX exporter. */
export const DECK_HEX_TIERS: Record<DeckTier, Record<DeckColor, string>> = {
  light: {
    bg: "F6F5F2",
    paper: "FFFEFB",
    surface: "FCFCFA",
    "surface-2": "EFEDE7",
    line: "E3E0D8",
    ink: "1E1B16",
    "ink-2": "5F5A50",
    "ink-3": "686257",
    accent: "875B06",
    gold: "E2B13C",
    "gold-hover": "D6A32E",
    soft: "F5EEDB",
    highlight: "F5DF9C",
    contrast: "241B0D",
    "brand-period": "E2A318",
    danger: "B83B2E",
    ok: "2D6E4C",
    slate: "6E7B8F",
    rust: "B4635A",
    "rust-deep": "A66B4D",
    "blue-deep": "5A7BA6",
    plum: "8A6A9E",
    "code-bg": "F6F4EE",
    "code-fg": "221E18",
    plate: "1E1B16",
    "plate-ink": "FFFEFB",
    "plate-muted": "B4AEA1",
    "plate-faint": "A39D90",
    "plate-gold": "E2B13C",
    "plate-hairline": "3C372E",
    ghost: "3C372E",
  },
  dark: {
    bg: "161512",
    paper: "27231B",
    surface: "1F1D19",
    "surface-2": "2A2722",
    line: "3C372E",
    ink: "EEE9DE",
    "ink-2": "B4AEA1",
    "ink-3": "A39D90",
    accent: "EBC264",
    gold: "E6B94A",
    "gold-hover": "EFC661",
    soft: "3B311D",
    highlight: "4A3D20",
    contrast: "21180A",
    "brand-period": "E2A318",
    danger: "EE8575",
    ok: "7CC497",
    slate: "9AA8BD",
    rust: "E0968C",
    "rust-deep": "D09A72",
    "blue-deep": "8FB0D8",
    plum: "B99CCB",
    "code-bg": "12110E",
    "code-fg": "E8E1D2",
    plate: "1E1B16",
    "plate-ink": "FFFEFB",
    "plate-muted": "B4AEA1",
    "plate-faint": "A39D90",
    "plate-gold": "E6B94A",
    "plate-hairline": "3C372E",
    ghost: "3C372E",
  },
  black: {
    bg: "000000",
    paper: "16130E",
    surface: "0B0B0C",
    "surface-2": "171614",
    line: "2B2822",
    ink: "EEEAE1",
    "ink-2": "ABA59A",
    "ink-3": "969084",
    accent: "EBC264",
    gold: "E6B94A",
    "gold-hover": "EFC661",
    soft: "302715",
    highlight: "44391C",
    contrast: "21180A",
    "brand-period": "E2A318",
    danger: "EE8575",
    ok: "7CC497",
    slate: "9AA8BD",
    rust: "E0968C",
    "rust-deep": "D09A72",
    "blue-deep": "8FB0D8",
    plum: "B99CCB",
    "code-bg": "12110E",
    "code-fg": "E8E1D2",
    plate: "1E1B16",
    "plate-ink": "FFFEFB",
    "plate-muted": "B4AEA1",
    "plate-faint": "A39D90",
    "plate-gold": "E6B94A",
    "plate-hairline": "3C372E",
    ghost: "3C372E",
  },
};

/** Light-tier hex of record — kept for compatibility with existing importers. */
export const DECK_HEX: Record<DeckColor, string> = DECK_HEX_TIERS.light;

/** CSS color per key in the preview — always a var() reference, never a literal hex. */
export const DECK_CSS: Record<DeckColor, string> = {
  bg: "var(--deck-bg)",
  paper: "var(--paper)",
  surface: "var(--surface)",
  "surface-2": "var(--surface-2)",
  line: "var(--line)",
  ink: "var(--ink)",
  "ink-2": "var(--ink-2)",
  "ink-3": "var(--ink-3)",
  accent: "var(--accent)",
  gold: "var(--accent-strong)",
  "gold-hover": "var(--accent-strong-hover)",
  soft: "var(--accent-soft)",
  highlight: "var(--highlight-bg)",
  contrast: "var(--accent-contrast)",
  "brand-period": "var(--brand-period)",
  danger: "var(--danger)",
  ok: "var(--ok)",
  slate: "var(--chart-slate)",
  rust: "var(--chart-rust)",
  "rust-deep": "var(--chart-clay)",
  "blue-deep": "var(--chart-blue)",
  plum: "var(--chart-plum)",
  "code-bg": "var(--code-bg)",
  "code-fg": "var(--code-fg)",
  plate: "var(--deck-plate)",
  "plate-ink": "var(--deck-plate-ink)",
  "plate-muted": "var(--deck-plate-muted)",
  "plate-faint": "var(--deck-plate-faint)",
  "plate-gold": "var(--deck-plate-gold)",
  "plate-hairline": "var(--deck-plate-hairline)",
  ghost: "var(--deck-ghost)",
};

export type DeckFont = "serif" | "sans" | "mono" | "latin-serif";

/** CSS family (preview) per font key — family token stacks, zero webfonts. */
export const DECK_FONT_CSS: Record<DeckFont, string> = {
  serif: "var(--font-serif)",
  sans: "var(--font-sans)",
  mono: "var(--font-mono)",
  "latin-serif": "Georgia, 'Times New Roman', serif",
};

/** Latin PPT face per font role. Pure-Latin display/serif runs use Georgia so
 *  SimSun's typewriter Latin never leaks in; CJK glyphs pick <a:ea> via
 *  PPT_LATIN_TO_EA during the post-write OOXML pass (English font names resolve
 *  reliably through fontconfig on macOS and natively on Windows). */
export const DECK_FONT_PPT: Record<DeckFont, string> = {
  serif: "Georgia",
  sans: "Arial",
  mono: "Consolas",
  "latin-serif": "Georgia",
};

/** OOXML <a:ea> typeface chosen from each run's <a:latin> face:
 *  SimSun resolves to Songti SC on macOS fontconfig when lang="zh-CN", and is
 *  native SimSun on Windows; Microsoft YaHei is native on Windows and resolves
 *  to Hiragino Sans GB on macOS fontconfig. */
export const PPT_LATIN_TO_EA: Record<string, string> = {
  Georgia: "SimSun",
  Arial: "Microsoft YaHei",
  Consolas: "Microsoft YaHei",
};

/** Canvas of record: 1920×1080 px; pptx inches = px / 144 (13.333…×7.5 in), ppt pt = px / 2. */
export const DECK_W = 1920;
export const DECK_H = 1080;
export const DECK_PX_PER_IN = 144;

export const PHI = 1.61803398875;

/** φ^(1/3) perceptual step anchored at `anchor` px, snapped to the 4px grid.
 *  The PPT 1920×1080 ladder uses anchor 28; Marp's 1280×720 slide canvas uses
 *  anchor 24 so both share the same φ step math at their native canvas sizes. */
export function phiTypeStep(anchor: number, step: number): number {
  return Math.round((anchor * PHI ** (step / 3)) / 4) * 4;
}

/** Marp slide canvas (16:9, scaled into `.deck-stage` by DeckViewer). */
export const MARP_W = 1280;
export const MARP_H = 720;

/** Marp type ramp on the shared φ^(1/3) ladder (anchor 24 body, line heights on
 *  the 4px grid: 20/24/28/32/36/40/48/68). `title`/`hero` keep the fixed display
 *  rungs proven by the brand deck demo slides. */
export const MARP_TYPE = {
  meta: phiTypeStep(24, -1), // 20
  body: phiTypeStep(24, 0), // 24
  lead: phiTypeStep(24, 1), // 28
  sub: phiTypeStep(24, 2), // 32
  sectionTitle: phiTypeStep(24, 3), // 40
  title: 56,
  hero: 64,
} as const;

/** Physical carbon ink plate custom properties on screen: identical values on
 *  every palette tier (PPT `plate-*` contract). `plate-gold` follows the live
 *  tier `--accent-strong` so screen vars and PPTX `plate-gold` hexes agree. */
export const DECK_PLATE_VARS_MAP: Record<string, string> = {
  "--deck-plate": `#${DECK_HEX.plate}`,
  "--deck-plate-ink": `#${DECK_HEX["plate-ink"]}`,
  "--deck-plate-muted": `#${DECK_HEX["plate-muted"]}`,
  "--deck-plate-faint": `#${DECK_HEX["plate-faint"]}`,
  "--deck-plate-gold": "var(--accent-strong)",
  "--deck-plate-hairline": `#${DECK_HEX["plate-hairline"]}`,
  "--deck-ghost": `#${DECK_HEX.ghost}`,
};

export const DECK_PLATE_VARS = Object.entries(DECK_PLATE_VARS_MAP)
  .map(([key, value]) => `${key}: ${value};`)
  .join(" ");

/** Static diffuse top-left key-light field on the physical ink plate. */
export const DECK_PLATE_SPECULAR_BG =
  "radial-gradient(150% 140% at 0% 0%, color-mix(in oklab, var(--light-specular) calc(var(--specular-k, 1) * 3.2%), transparent) 0%, transparent 72%)";

/** Physical white-paper print remap for plate/ground custom properties (shared
 *  by PPT `paperHygiene` and Marp `marpPaperRules`). */
export const DECK_PLATE_PRINT_VARS = [
  "--deck-bg: #ffffff;",
  "--deck-plate: #ffffff;",
  "--deck-plate-ink: var(--ink);",
  "--deck-plate-muted: var(--ink-2);",
  "--deck-plate-faint: var(--ink-3);",
  "--deck-plate-gold: var(--accent);",
  "--deck-plate-hairline: var(--line);",
  "--deck-ghost: var(--surface-2);",
].join(" ");
