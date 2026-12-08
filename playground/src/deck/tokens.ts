// The deck template's single style source: every color the 14-slide spec
// references is defined HERE, once. The React preview resolves token keys to
// CSS variables (so light/dark/black cross-fade stays live); the pptxgenjs
// exporter resolves them to the light-tier hex (a generated .pptx has no
// theme flip — light is the design of record). Ink plates are physical values
// that never flip, same precedent as --scrim.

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
  | "contrast"
  | "danger"
  | "ok"
  | "slate"
  | "rust"
  | "rust-deep"
  | "blue-deep"
  | "code-bg"
  | "plate"
  | "plate-ink"
  | "plate-muted"
  | "plate-faint"
  | "plate-gold"
  | "plate-hairline"
  | "ghost";

/** Light-tier hex of record (pptx exporter). */
export const DECK_HEX: Record<DeckColor, string> = {
  bg: "FAF9F6",
  surface: "FFFFFF",
  "surface-2": "F1EFE8",
  line: "E6E2D7",
  ink: "201D17",
  "ink-2": "6B675C",
  "ink-3": "716C61",
  accent: "8C6800",
  gold: "F5C84C",
  "gold-hover": "EEBD35",
  soft: "FAF0CF",
  contrast: "241D0E",
  danger: "DC2626",
  ok: "15803D",
  slate: "6E7B8F",
  rust: "B4635A",
  "rust-deep": "99564E",
  "blue-deep": "4E6889",
  "code-bg": "FBFAF6",
  plate: "201D17",
  "plate-ink": "FAF9F6",
  "plate-muted": "A8A49B",
  "plate-faint": "8F8B81",
  "plate-gold": "F5C84C",
  "plate-hairline": "4A463C",
  ghost: "3A352B",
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
  contrast: "var(--accent-contrast)",
  danger: "var(--danger)",
  ok: "var(--ok)",
  slate: "var(--chart-slate)",
  rust: "color-mix(in oklab, var(--chart-rust) 82%, var(--ink))",
  "rust-deep": "color-mix(in oklab, var(--chart-rust) 82%, var(--ink))",
  "blue-deep": "color-mix(in oklab, var(--chart-blue) 80%, var(--ink))",
  "code-bg": "var(--code-bg)",
  plate: `#${DECK_HEX.plate}`,
  "plate-ink": `#${DECK_HEX["plate-ink"]}`,
  "plate-muted": `#${DECK_HEX["plate-muted"]}`,
  "plate-faint": `#${DECK_HEX["plate-faint"]}`,
  "plate-gold": `#${DECK_HEX["plate-gold"]}`,
  "plate-hairline": `#${DECK_HEX["plate-hairline"]}`,
  ghost: `#${DECK_HEX.ghost}`,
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
