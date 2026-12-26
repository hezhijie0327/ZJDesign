// The deck template's single style source: every color the 14-slide spec
// references is defined HERE, once, derived from the family tokens.css light
// contract (pinned by tests/deck-tokens-contract.test.ts so the palette can
// never drift back to legacy hexes). The React preview resolves token keys to
// CSS variables (so light/dark/black cross-fade stays live); the pptxgenjs
// exporter resolves them to the light-tier hex (a generated .pptx has no
// theme flip — light is the design of record). Ink plates are physical values
// derived from token hexes that never flip, same precedent as --scrim.

export type DeckColor =
  | "bg"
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
  | "danger"
  | "ok"
  | "slate"
  | "rust"
  | "rust-deep"
  | "blue-deep"
  | "plum"
  | "code-bg"
  | "plate"
  | "plate-ink"
  | "plate-muted"
  | "plate-faint"
  | "plate-gold"
  | "plate-hairline"
  | "ghost";

/** Light-tier hex of record (pptx exporter) — token-backed values match tokens.css verbatim. */
export const DECK_HEX: Record<DeckColor, string> = {
  bg: "F6F5F2",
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
  danger: "B83B2E",
  ok: "2D6E4C",
  slate: "6E7B8F",
  rust: "B4635A",
  "rust-deep": "A66B4D",
  "blue-deep": "5A7BA6",
  plum: "8A6A9E",
  "code-bg": "F6F4EE",
  plate: "#1E1B16",
  "plate-ink": "#FFFEFB",
  "plate-muted": "#B4AEA1",
  "plate-faint": "#A39D90",
  "plate-gold": "#E2B13C",
  "plate-hairline": "#3C372E",
  ghost: "#3C372E",
};

/** CSS color the React preview renders (token vars cross-fade with the tiers). */
export const DECK_CSS: Record<DeckColor, string> = {
  bg: "var(--bg)",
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
  danger: "var(--danger)",
  ok: "var(--ok)",
  slate: "var(--chart-slate)",
  rust: "var(--chart-rust)",
  "rust-deep": "var(--chart-clay)",
  "blue-deep": "var(--chart-blue)",
  plum: "var(--chart-plum)",
  "code-bg": "var(--code-bg)",
  plate: "#" + DECK_HEX["plate"],
  "plate-ink": "#" + DECK_HEX["plate-ink"],
  "plate-muted": "#" + DECK_HEX["plate-muted"],
  "plate-faint": "#" + DECK_HEX["plate-faint"],
  "plate-gold": "#" + DECK_HEX["plate-gold"],
  "plate-hairline": "#" + DECK_HEX["plate-hairline"],
  ghost: "#" + DECK_HEX["ghost"],
};

export type DeckFont = "serif" | "sans" | "mono" | "latin-serif";

/** CSS family (preview) per font key. */
export const DECK_FONT_CSS: Record<DeckFont, string> = {
  serif: "var(--font-serif)",
  sans: "var(--font-sans)",
  mono: "var(--font-mono)",
  "latin-serif": "Georgia, 'Times New Roman', serif",
};

/** PPT face (exporter) per font key. SimSun Latin is typewriter-style, so
 *  pure-Latin display runs use Georgia. */
export const DECK_FONT_PPT: Record<DeckFont, string> = {
  serif: "宋体",
  sans: "微软雅黑",
  mono: "Consolas",
  "latin-serif": "Georgia",
};

/** Canvas of record: 1920×1080 px; pptx inches = px / 144, ppt pt = px / 2. */
export const DECK_W = 1920;
export const DECK_H = 1080;
