// The deck template's single palette & type table. Every color key resolves to a
// CSS custom property in the preview (token vars cross-fade across light/dark/black;
// plate/ghost vars live on the stage root so print can re-map them to physical
// light ink on white paper). PPTX export resolves the SAME keys to hex values from
// the selected tier (DECK_HEX_TIERS, derived from tokens.css and pinned verbatim
// by tests/deck-tokens-contract.test.ts). All hexes are bare 6-digit uppercase with
// NO leading "#" (pptxgenjs consumes raw hex; CSS gets "#" only via vars).
// Physical ink plates never flip on screen; on physical print they become white
// paper with light ink (see SpecStage.tsx SPEC_DECK_CSS).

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
