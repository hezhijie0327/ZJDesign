// Shared literal token palette for mermaid theme variables and SVG finishing.
// Mermaid's theme engine and string post-processor both need LITERAL hex values
// (mermaid 13 rejects `var(--surface)` in themeVariables and computes contrast
// from literal colors; standalone SVG clones need inline literal colors too).

import type { ThemeTier } from "../hooks/theme.ts";
import { tokenValue } from "../hooks/tokenValue.ts";

export interface PaletteFallbacks {
  surface: string;
  paper: string;
  surface2: string;
  line: string;
  ink: string;
  ink2: string;
  ink3: string;
  accent: string;
  accentStrong: string;
  accentSoft: string;
  accentContrast: string;
  danger: string;
  dangerSoft: string;
  chartGold: string;
  chartBlue: string;
  chartTeal: string;
  chartRust: string;
  chartPlum: string;
  chartGreen: string;
  chartSlate: string;
  chartClay: string;
  chartIris: string;
}

// Fallback mirrors of tokens.css `:root` / `.dark` / `.black` hex values for
// non-stylesheet environments (jsdom where document.styleSheets has no rules).
// Pinned against tokens.css by tests.
const LIGHT_FALLBACKS: PaletteFallbacks = {
  surface: "#fcfcfa",
  paper: "#fffefb",
  surface2: "#efede7",
  line: "#e3e0d8",
  ink: "#1e1b16",
  ink2: "#5f5a50",
  ink3: "#686257",
  accent: "#875b06",
  accentStrong: "#e2b13c",
  accentSoft: "#f5eedb",
  accentContrast: "#241b0d",
  danger: "#b83b2e",
  dangerSoft: "#f7e8e4",
  chartGold: "#866410",
  chartBlue: "#5a7ba6",
  chartTeal: "#3d8a8a",
  chartRust: "#b4635a",
  chartPlum: "#8a6a9e",
  chartGreen: "#4d8a5f",
  chartSlate: "#6e7b8f",
  chartClay: "#a66b4d",
  chartIris: "#5b6fb8",
};

const DARK_FALLBACKS: PaletteFallbacks = {
  surface: "#1f1d19",
  paper: "#27231b",
  surface2: "#2a2722",
  line: "#3c372e",
  ink: "#eee9de",
  ink2: "#b4aea1",
  ink3: "#a39d90",
  accent: "#ebc264",
  accentStrong: "#e6b94a",
  accentSoft: "#3b311d",
  accentContrast: "#21180a",
  danger: "#ee8575",
  dangerSoft: "#2e1e1b",
  chartGold: "#d4b34a",
  chartBlue: "#8fb0d8",
  chartTeal: "#6cc4c4",
  chartRust: "#e0968c",
  chartPlum: "#b99ccb",
  chartGreen: "#7ab86a",
  chartSlate: "#9aa8bd",
  chartClay: "#d09a72",
  chartIris: "#8fa0e8",
};

const BLACK_FALLBACKS: PaletteFallbacks = {
  ...DARK_FALLBACKS,
  surface: "#0b0b0c",
  paper: "#16130e",
  surface2: "#171614",
  line: "#2b2822",
  ink: "#eeeae1",
  ink2: "#aba59a",
  ink3: "#969084",
  accentSoft: "#302715",
  dangerSoft: "#261614",
};

const TOKEN_NAMES: Record<keyof PaletteFallbacks, string> = {
  surface: "--surface",
  paper: "--paper",
  surface2: "--surface-2",
  line: "--line",
  ink: "--ink",
  ink2: "--ink-2",
  ink3: "--ink-3",
  accent: "--accent",
  accentStrong: "--accent-strong",
  accentSoft: "--accent-soft",
  accentContrast: "--accent-contrast",
  danger: "--danger",
  dangerSoft: "--danger-soft",
  chartGold: "--chart-gold",
  chartBlue: "--chart-blue",
  chartTeal: "--chart-teal",
  chartRust: "--chart-rust",
  chartPlum: "--chart-plum",
  chartGreen: "--chart-green",
  chartSlate: "--chart-slate",
  chartClay: "--chart-clay",
  chartIris: "--chart-iris",
};

export interface TierPalette extends PaletteFallbacks {
  /** Soft warm-stone hairline for node borders (between --line and --ink-3). */
  borderSoft: string;
  /** Burnished amber open-chevron stroke (mix of --accent + --accent-strong, ≥3:1 on surface). */
  chevronStroke: string;
  /** The 12-slot family chart series ramp (mirrors matter/Charts CHART_SERIES order). */
  series: string[];
}

function parseColorRgb(input: string): [number, number, number] | null {
  const s = input.trim();
  if (s.startsWith("#")) {
    const h = s.slice(1);
    if (h.length === 3) {
      const r = Number.parseInt(h[0]! + h[0], 16);
      const g = Number.parseInt(h[1]! + h[1], 16);
      const b = Number.parseInt(h[2]! + h[2], 16);
      return Number.isNaN(r + g + b) ? null : [r, g, b];
    }
    if (h.length >= 6 && h.length <= 8) {
      const r = Number.parseInt(h.slice(0, 2), 16);
      const g = Number.parseInt(h.slice(2, 4), 16);
      const b = Number.parseInt(h.slice(4, 6), 16);
      return Number.isNaN(r + g + b) ? null : [r, g, b];
    }
    return null;
  }
  const m = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(s);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function toHexColor(value: string): string | null {
  const rgb = parseColorRgb(value);
  if (!rgb) return null;
  return `#${rgb
    .map((v) =>
      Math.max(0, Math.min(255, Math.round(v)))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

/** Linear sRGB blend: `amount` of `tint` over `base` (0..1). */
export function mixHex(base: string, tint: string, amount: number): string {
  const b = parseColorRgb(base) ?? [0, 0, 0];
  const t = parseColorRgb(tint) ?? [0, 0, 0];
  return `#${[0, 1, 2]
    .map((i) =>
      Math.round(b[i]! * (1 - amount) + t[i]! * amount)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = (parseColorRgb(hex) ?? [0, 0, 0]).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

export function contrastRatio(a: string, b: string): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/** Pick the candidate ink with the highest WCAG contrast on `bg`. */
export function bestInkOn(bg: string, candidates: readonly string[]): string {
  let best = candidates[0]!;
  for (const c of candidates) {
    if (contrastRatio(c, bg) > contrastRatio(best, bg)) best = c;
  }
  return best;
}

export function mermaidPaletteForTier(tier: ThemeTier): TierPalette {
  const fb = tier === "black" ? BLACK_FALLBACKS : tier === "dark" ? DARK_FALLBACKS : LIGHT_FALLBACKS;
  const base = {} as Record<keyof PaletteFallbacks, string>;
  for (const key of Object.keys(TOKEN_NAMES) as (keyof PaletteFallbacks)[]) {
    const raw = typeof document === "undefined" ? "" : tokenValue(TOKEN_NAMES[key], tier);
    base[key] = (raw ? toHexColor(raw) : null) ?? fb[key];
  }
  // CHART_SERIES order from src/matter/Charts/series.ts (literal hexes for mermaid).
  const series = [
    base.chartGold,
    base.chartBlue,
    base.chartTeal,
    base.chartRust,
    base.chartPlum,
    base.chartGreen,
    base.chartSlate,
    base.chartClay,
    base.accentStrong,
    base.chartIris,
    base.accent,
    base.ink3,
  ];
  const borderSoft = mixHex(base.surface, base.ink3, 0.28);
  const chevronStroke = mixHex(base.accent, base.accentStrong, 0.35);
  return { ...base, borderSoft, chevronStroke, series };
}
