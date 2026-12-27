import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { COL_MAJOR, COL_MINOR, CW, GUTTER, M, PHI, TYPE } from "../playground/src/deck/grid.ts";
import { DECK_IMAGES } from "../playground/src/deck/plates.ts";
import { DECK_CONTENT, DECK_CONTENT_PRESETS, LAYOUT_IDS } from "../playground/src/deck/presets.ts";
import { DECK_SEEDS, seedPhysics } from "../playground/src/deck/seed.ts";
import { createSlides, SLIDES } from "../playground/src/deck/slides.ts";
import type { DeckColor, DeckTier } from "../playground/src/deck/tokens.ts";
import { DECK_CSS, DECK_HEX, DECK_HEX_TIERS, DECK_TOKEN_VAR } from "../playground/src/deck/tokens.ts";

const css = readFileSync(join(__dirname, "..", "src", "tokens", "tokens.css"), "utf8");
const lightStart = css.indexOf(".theme-light {");
const lightBlock = css.slice(lightStart, css.indexOf("\n}", lightStart));

function blockOf(selector: string): string {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`missing ${selector} block in tokens.css`);
  return css.slice(start, css.indexOf("\n}", start));
}

function hexIn(blockText: string, varName: string): string | null {
  const re = new RegExp(`${varName}\\s*:\\s*(#[0-9a-fA-F]{6})`);
  const m = blockText.match(re);
  return m?.[1] ? m[1].slice(1).toUpperCase() : null;
}

function lightHex(varName: string): string {
  const v = hexIn(lightBlock, varName);
  if (!v) throw new Error(`missing ${varName} in .theme-light`);
  return v;
}

function tierTokenHex(tier: DeckTier, varName: string): string {
  const themeLight = blockOf(".theme-light");
  if (tier === "light") {
    return hexIn(themeLight, varName) ?? lightHex(varName);
  }
  const dark = blockOf(".dark");
  if (tier === "dark") {
    return hexIn(dark, varName) ?? tierTokenHex("light", varName);
  }
  const black = blockOf(".black");
  return hexIn(black, varName) ?? hexIn(dark, varName) ?? tierTokenHex("light", varName);
}

function relLuminance(hex: string): number {
  const channels = [0, 2, 4].map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255);
  const linear = channels.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * (linear[0] ?? 0) + 0.7152 * (linear[1] ?? 0) + 0.0722 * (linear[2] ?? 0);
}

function contrast(a: string, b: string): number {
  const l1 = relLuminance(a);
  const l2 = relLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

describe("deck-template palette stays byte-identical to family tokens.css", () => {
  it("token-backed DECK_HEX entries match tokens.css light values verbatim", () => {
    const map: Array<[string, string]> = [
      ["bg", "--bg"],
      ["surface", "--surface"],
      ["surface-2", "--surface-2"],
      ["line", "--line"],
      ["ink", "--ink"],
      ["ink-2", "--ink-2"],
      ["ink-3", "--ink-3"],
      ["accent", "--accent"],
      ["gold", "--accent-strong"],
      ["gold-hover", "--accent-strong-hover"],
      ["soft", "--accent-soft"],
      ["highlight", "--highlight-bg"],
      ["contrast", "--accent-contrast"],
      ["danger", "--danger"],
      ["ok", "--ok"],
      ["slate", "--chart-slate"],
      ["rust", "--chart-rust"],
      ["code-bg", "--code-bg"],
    ];
    for (const [key, token] of map) {
      expect(DECK_HEX[key as keyof typeof DECK_HEX], `${key} <- ${token}`).toBe(lightHex(token));
    }
  });

  it("all three PPTX tier palettes match tokens.css light/dark/black (including inheritance)", () => {
    for (const tier of ["light", "dark", "black"] as const) {
      for (const [key, token] of Object.entries(DECK_TOKEN_VAR) as Array<[DeckColor, string]>) {
        expect(DECK_HEX_TIERS[tier][key], `${tier}.${key} <- ${token}`).toBe(tierTokenHex(tier, token));
      }
    }
  });

  it("every DECK_HEX value is a bare 6-digit hex (no #) and DECK_CSS is pure var() references", () => {
    for (const tier of ["light", "dark", "black"] as const) {
      for (const [key, value] of Object.entries(DECK_HEX_TIERS[tier])) {
        expect(value, `${tier}.${key}`).toMatch(/^[0-9A-F]{6}$/);
      }
    }
    for (const [key, value] of Object.entries(DECK_CSS)) {
      expect(value, key).toMatch(/^var\(--[a-z0-9-]+\)$/);
      expect(value, key).not.toContain("#");
    }
    // Physical carbon ink plate ground never flips on screen across tiers
    expect(DECK_HEX_TIERS.light.plate).toBe("1E1B16");
    expect(DECK_HEX_TIERS.dark.plate).toBe("1E1B16");
    expect(DECK_HEX_TIERS.black.plate).toBe("1E1B16");
    // Plate gold matches tier accent-strong so screen var(--accent-strong) and PPTX hex match
    for (const tier of ["light", "dark", "black"] as const) {
      expect(DECK_HEX_TIERS[tier]["plate-gold"]).toBe(DECK_HEX_TIERS[tier].gold);
    }
  });

  it("text color pairs used on slides keep WCAG AA (>= 4.5:1) in all three tiers", () => {
    const pairs: Array<[DeckColor, DeckColor]> = [
      ["ink", "bg"],
      ["ink-2", "bg"],
      ["ink-3", "bg"],
      ["ink", "paper"],
      ["ink", "surface-2"],
      ["accent", "bg"],
      ["accent", "soft"],
      ["contrast", "gold"],
      ["plate-ink", "plate"],
      ["plate-muted", "plate"],
      ["plate-faint", "plate"],
      ["plate-gold", "plate"],
      ["brand-period", "plate"],
      ["code-fg", "code-bg"],
      ["ok", "code-bg"],
      ["accent", "code-bg"],
      ["ink-2", "code-bg"],
      ["ink", "code-bg"],
      ["ok", "soft"],
      ["ok", "surface-2"],
      ["danger", "surface-2"],
      ["ok", "bg"],
      ["danger", "bg"],
    ];
    for (const tier of ["light", "dark", "black"] as const) {
      for (const [fg, bg] of pairs) {
        const ratio = contrast(DECK_HEX_TIERS[tier][fg], DECK_HEX_TIERS[tier][bg]);
        expect(ratio, `${tier}: ${fg} on ${bg} = ${ratio.toFixed(2)}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});

describe("Golden Matter 14-layout spec, φ grid, presets and seed physics", () => {
  const ARCHETYPES = [
    "hero",
    "agenda",
    "section",
    "image-text",
    "split",
    "gallery",
    "data",
    "chart",
    "code",
    "timeline",
    "comparison",
    "quote",
    "closing",
    "colophon",
  ];

  it("φ grid is proportional to 1/φ and canvas geometry constants are exact", () => {
    expect(PHI).toBeCloseTo(1.61803398875, 12);
    expect(2 * M + CW).toBe(1920);
    expect(COL_MAJOR + COL_MINOR + GUTTER).toBe(CW);
    expect(COL_MAJOR / (COL_MAJOR + COL_MINOR)).toBeCloseTo(1 / PHI, 3);
    expect(TYPE.meta).toBe(20);
    expect(TYPE.body).toBe(28);
  });

  it("SLIDES keeps 14 canonical layout ids, distinct editorial archetypes and default builder equality", () => {
    expect(SLIDES).toHaveLength(14);
    expect(SLIDES.map((s) => s.layout)).toEqual([...LAYOUT_IDS]);
    expect(new Set(SLIDES.map((s) => s.layout)).size).toBe(14);
    expect(SLIDES.map((s) => s.archetype)).toEqual(ARCHETYPES);
    expect(SLIDES).toEqual(createSlides());
  });

  it("every preset × seed combination yields bounded geometry, legible scales and sourced/demo labels", () => {
    for (const content of DECK_CONTENT_PRESETS) {
      for (const seed of DECK_SEEDS) {
        const slides = createSlides({ content, seed });
        expect(slides).toHaveLength(14);
        for (const s of slides) {
          expect(s.notes.trim().length).toBeGreaterThan(10);
          expect(s.title || s.els.some((e) => e.t === "text")).toBeTruthy();
          for (const el of [...s.els, ...(s.title ? [s.title] : [])]) {
            if (!("w" in el)) continue;
            if (!("rotate" in el) || !el.rotate) {
              expect(el.x, `${s.layout} x`).toBeGreaterThanOrEqual(0);
              expect(el.y, `${s.layout} y`).toBeGreaterThanOrEqual(0);
              expect(el.x + el.w, `${s.layout} right`).toBeLessThanOrEqual(1920);
              expect(el.y + ("h" in el ? el.h : 0), `${s.layout} bottom`).toBeLessThanOrEqual(1080);
            }
            if (el.t === "text") {
              const size = el.size ?? 28;
              expect(size).toBeGreaterThanOrEqual(20);
              if (el.lineHeight !== undefined) expect(el.lineHeight % 4).toBe(0);
              for (const r of el.runs) expect(r.size ?? size).toBeGreaterThanOrEqual(20);
            }
            if (el.t === "table") {
              expect(el.colWidths.reduce((a, b) => a + b, 0)).toBe(el.w);
              for (const row of el.cells) expect(row).toHaveLength(el.colWidths.length);
            }
            if (el.t === "image") {
              const asset = DECK_IMAGES[el.asset];
              expect(asset, el.asset).toBeDefined();
              expect(asset.src.startsWith("data:image/jpeg;base64,")).toBe(true);
              const bytes = Buffer.from(asset.src.split(",")[1] ?? "", "base64");
              expect(bytes[0]).toBe(0xff);
              expect(bytes[1]).toBe(0xd8);
              expect(el.alt.trim().length).toBeGreaterThan(4);
            }
          }
        }
        const chart = slides.find((s) => s.layout === "CHART");
        const chartEl = chart?.els.find((e) => e.t === "chart");
        expect(chartEl).toBeDefined();
        if (chartEl && chartEl.t === "chart") {
          expect(chartEl.series[0]?.values).toHaveLength(chartEl.labels.length);
        }
        // Synthetic chart numbers are always explicitly labeled demo data
        const chartText = JSON.stringify(chart?.els);
        expect(chartText).toContain("示例数据");
      }
    }
    // Brand hero stats cite real sources (not invented metrics)
    const brandStats = SLIDES.find((s) => s.layout === "STATS");
    expect(JSON.stringify(brandStats?.els)).toContain("tsdown.config.ts");
    expect(DECK_CONTENT.brand.stats.source).toContain("tokens.css");
  });

  it("seed physics are deterministic, content-seeded and stay in family physical ranges", () => {
    expect(seedPhysics("golden-matter")).toEqual(seedPhysics("golden-matter"));
    expect(seedPhysics("golden-matter")).not.toEqual(seedPhysics("archive-desk"));
    for (let i = 0; i < 100; i++) {
      const p = seedPhysics(`seed-${i}`);
      expect(Math.abs(p.tapeRotate)).toBeGreaterThanOrEqual(4);
      expect(Math.abs(p.tapeRotate)).toBeLessThanOrEqual(7);
      expect(Number.isInteger(p.tapeRotate)).toBe(true);
      expect(p.tapeInset).toBeGreaterThanOrEqual(24);
      expect(p.tapeInset).toBeLessThanOrEqual(40);
      expect(p.tapeInset % 4).toBe(0);
      expect(Math.abs(p.noteRotate)).toBeGreaterThanOrEqual(0.35);
      expect(Math.abs(p.noteRotate)).toBeLessThanOrEqual(0.45);
      expect(p.markRotate).toBeGreaterThanOrEqual(-0.8);
      expect(p.markRotate).toBeLessThanOrEqual(0.8);
      expect(Math.abs(p.postmarkRotate)).toBeGreaterThanOrEqual(6);
      expect(Math.abs(p.postmarkRotate)).toBeLessThanOrEqual(10);
    }
    const a = JSON.stringify(createSlides({ seed: "golden-matter" }));
    const b = JSON.stringify(createSlides({ seed: "golden-matter" }));
    const c = JSON.stringify(createSlides({ seed: "raking-light" }));
    expect(a).toBe(b);
    expect(a).not.toBe(c);
  });
});
