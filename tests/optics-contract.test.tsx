import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import * as fragments from "../src/styles/fragments.ts";
import { cn } from "../src/styles/index.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const TOKENS_DIR = join(HERE, "..", "src", "tokens");
const readTokenCss = (name: string) => readFileSync(join(TOKENS_DIR, name), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

const tokensCss = readTokenCss("tokens.css");
const opticsCss = readTokenCss("optics.css");
const paperCss = readTokenCss("paper.css");
const printCss = readTokenCss("print.css");

/** Extract a CSS rule body with balanced braces (handles nested @media / & blocks). */
function ruleBody(css: string, selector: string, from = 0): string {
  const start = css.indexOf(selector, from);
  if (start < 0) throw new Error(`selector not found: ${selector}`);
  const open = css.indexOf("{", start);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  throw new Error(`unclosed rule: ${selector}`);
}

// ── CSS Color 4 OKLab interpolation + WCAG relative luminance ─────────────────
type LinRgb = [number, number, number];
type Oklab = [number, number, number];

function srgbChannelToLinear(c: number): number {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function hexToLin(hex: string): LinRgb {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => srgbChannelToLinear(Number.parseInt(h.slice(i, i + 2), 16) / 255)) as LinRgb;
}

function linToOklab([R, G, B]: LinRgb): Oklab {
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function oklabToLin([L, a, b]: Oklab): LinRgb {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    Math.max(0, 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    Math.max(0, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    Math.max(0, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

function mixHexOklab(h1: string, h2: string, t: number): LinRgb {
  const a = linToOklab(hexToLin(h1));
  const b = linToOklab(hexToLin(h2));
  return oklabToLin([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
}

function blendSrgbAlpha(fg: LinRgb, alpha: number, bg: LinRgb): LinRgb {
  // Linear approximation of alpha compositing is close, use exact sRGB-space blend below:
  const s = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
  const out = fg.map((c, i) => s(c) * alpha + s(bg[i] as number) * (1 - alpha)) as LinRgb;
  return out.map(srgbChannelToLinear) as LinRgb;
}

function luminance([R, G, B]: LinRgb): number {
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

function contrast(a: LinRgb, b: LinRgb): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

describe("natural-optics token & utility governance (non-color model, 39 colors untouched)", () => {
  it("keeps all registered <color> @property tokens in tokens.css (none added to optics/paper/press utilities)", () => {
    const colorProps = [...tokensCss.matchAll(/@property\s+(--[\w-]+)\s*\{\s*syntax:\s*"<color>"/g)].map((m) => m[1]);
    expect(colorProps).toHaveLength(39);
    for (const css of [opticsCss, paperCss]) {
      expect(css).not.toMatch(/@property\s+--[\w-]+\s*\{\s*syntax:\s*"<color>"/);
    }
    // Optical layer utilities never repaint background-color
    for (const name of ["paper-optics", "glass-optics", "ink-stamp", "field-optics"]) {
      const body = ruleBody(opticsCss, `@utility ${name} {`);
      expect(body).toContain("background-image:");
      expect(body).not.toContain("background-color:");
    }
  });

  it("keeps .theme-light non-color material mirrors in sync with :root and print resets safe", () => {
    const rootBody = ruleBody(tokensCss, ":root {");
    const lightScope = ruleBody(tokensCss, ".theme-light {");
    for (const key of [
      "--glass-bg",
      "--glass-strong",
      "--glass-line",
      "--shadow-glass",
      "--shadow-pressed",
      "--specular-k",
    ]) {
      const val = (s: string) => s.match(new RegExp(`${key}:\\s*([^;]+);`))?.[1]?.trim();
      expect(val(lightScope), `theme-light ${key}`).toBe(val(rootBody));
    }
    // No yellow bottom caustic in glass optical layers or --shadow-glass
    const varValue = (css: string, name: string) => {
      const idx = css.indexOf(`${name}:`);
      expect(idx, `var ${name}`).toBeGreaterThanOrEqual(0);
      return css.slice(idx, css.indexOf(";", idx));
    };
    const glassLayersValue = varValue(opticsCss, "--glass-optical-layers");
    expect(glassLayersValue).toContain("--light-specular");
    expect(glassLayersValue).not.toContain("--accent-strong");
    expect(varValue(ruleBody(tokensCss, ":root {"), "--shadow-glass")).not.toContain("226 177 60");
    expect(varValue(ruleBody(tokensCss, ".dark {"), "--shadow-glass")).not.toContain("230 185 74");
    expect(varValue(ruleBody(tokensCss, ".black {"), "--shadow-glass")).not.toContain("230 185 74");
  });

  it("declares optical layer lists on host classes (local scope), never pre-bound on :root or tier scope selectors", () => {
    for (const sel of [":root {", ".dark {", ".black {", ".theme-light {"]) {
      const body = ruleBody(opticsCss, sel);
      for (const layerVar of [
        "--paper-optical-layers",
        "--glass-optical-layers",
        "--ink-stamp-layers",
        "--field-optical-layers",
      ]) {
        expect(body, `${sel} must not declare ${layerVar}`).not.toContain(`${layerVar}:`);
      }
    }
    const layerBlock = ruleBody(opticsCss, "@layer utilities {");
    const selBefore = (varDecl: string) => {
      const idx = layerBlock.indexOf(`${varDecl}:`);
      expect(idx, `${varDecl} declared in @layer utilities`).toBeGreaterThanOrEqual(0);
      return layerBlock.slice(layerBlock.lastIndexOf("}", idx) + 1, idx);
    };
    expect(selBefore("--paper-optical-layers")).toContain(".paper-optics");
    expect(selBefore("--paper-optical-layers")).toContain(".card-sheen");
    expect(selBefore("--glass-optical-layers")).toContain(".glass-optics");
    expect(selBefore("--glass-optical-layers")).toContain(".glass-sheen");
    expect(selBefore("--ink-stamp-layers")).toContain(".ink-stamp");
    expect(selBefore("--field-optical-layers")).toContain(".field-optics");
  });

  it("brings paper-note, paper-note--blank, paper-receipt and photo-frame into --paper-optical-layers without breaking silhouettes", () => {
    const componentsLayer = paperCss.slice(
      paperCss.indexOf("@layer components"),
      paperCss.indexOf("@utility marker-strip"),
    );
    for (const cls of [".paper-note", ".paper-note--blank", ".photo-frame"]) {
      expect(ruleBody(componentsLayer, `${cls} {`)).toContain("background-image: var(--paper-optical-layers)");
    }
    expect(ruleBody(componentsLayer, ".paper-note {")).toContain("clip-path: var(--torn-note-clip)");
    expect(ruleBody(componentsLayer, ".paper-note--ruled {")).toContain("repeating-linear-gradient(");
    expect(ruleBody(componentsLayer, ".paper-note--ruled {")).toContain("var(--paper-optical-layers)");
    expect(ruleBody(componentsLayer, ".photo-frame {")).toContain("border-radius: var(--radius-md)");

    const receipt = ruleBody(paperCss, "@utility paper-receipt {");
    expect(receipt).toContain("background-image: var(--paper-optical-layers)");
    expect(receipt).toContain("mask:");
    expect(receipt).toContain("conic-gradient(");
  });
});

describe("optical & press cn() merge groups", () => {
  it("merges optical-paint utilities mutually exclusively in either order without dropping card/glass sheen", () => {
    expect(cn("paper-optics", "card-sheen")).toBe("card-sheen");
    expect(cn("card-sheen", "paper-optics")).toBe("paper-optics");
    expect(cn("glass-optics", "glass-sheen")).toBe("glass-sheen");
    expect(cn("glass-sheen", "glass-optics")).toBe("glass-optics");
    expect(cn("ink-stamp", "field-optics")).toBe("field-optics");
    expect(cn("paper-optics", "ink-stamp")).toBe("ink-stamp");
    expect(fragments.CARD_SHEEN).not.toContain("paper-optics");
    expect(fragments.CARD_SHEEN).toContain("card-sheen");
    expect(fragments.GLASS_SHEEN).not.toContain("glass-optics");
    expect(fragments.GLASS_SHEEN).toContain("glass-sheen");
    expect(fragments.GLASS_SHEEN).toContain("bg-glass-strong"); // NavBar navigation legibility
  });

  it("merges press-motion with transition overrides and keeps glass-icon/primary static optics + press tracks", () => {
    expect(fragments.PRESS).toBe("press-motion active:scale-[0.975] active:dur-press");
    expect(cn(fragments.PRESS, "transition-colors")).toBe("active:scale-[0.975] active:dur-press transition-colors");
    expect(cn("transition-shadow", fragments.PRESS)).toContain("press-motion");
    expect(cn("transition-shadow", fragments.PRESS)).not.toContain("transition-shadow");

    expect(fragments.GLASS_ICON_BTN).toContain("glass-optics");
    expect(fragments.GLASS_ICON_BTN).toContain("bg-glass-strong");
    expect(fragments.GLASS_ICON_BTN).toContain("backdrop-blur-glass");
    expect(fragments.GLASS_ICON_BTN).not.toContain("transition-all");
    expect(fragments.ICON_BTN_PRIMARY).not.toContain("transition-all");
    expect(fragments.ICON_BTN_PRIMARY).toContain("press-motion");
    expect(fragments.CHIP_ACCENT_SOFT).not.toContain("transition-all");
  });
});

describe("press-motion chromatic safety (no spring overshoot on colors; every frame >= 4.5:1)", () => {
  const pressBlock = ruleBody(paperCss, "@utility press-motion {");

  it("separates mechanical tracks from monotonic --dur-fast --ease-standard chromatic tracks", () => {
    expect(pressBlock).not.toContain("transition-all");
    for (const prop of ["background-color", "border-color", "color"]) {
      const line = pressBlock.split(",").find((part) => part.trim().startsWith(prop));
      expect(line, `press-motion track for ${prop}`).toBeTruthy();
      expect(line).toContain("var(--dur-fast)");
      expect(line).toContain("var(--ease-standard)");
      expect(line).not.toContain("var(--ease-spring)");
    }
    // Mechanical scale/transform retain detent spring on release (colors never do)
    expect(pressBlock).toContain("scale var(--dur-base) var(--ease-spring)");
  });

  it("keeps Danger, ChipDanger, Primary, GlassIconBtn and ChipAccentSoft hover interpolation >= 4.5:1 at EVERY sampled frame", () => {
    const palettes: Record<string, Record<string, string>> = {};
    const varsIn = (css: string, sel: string) => {
      const out: Record<string, string> = {};
      for (const m of ruleBody(css, sel).matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
        out[m[1] as string] = (m[2] as string).trim();
      }
      return out;
    };
    const root = varsIn(tokensCss, ":root {");
    palettes.light = { ...root, ...varsIn(tokensCss, ":root {") };
    palettes.dark = { ...root, ...varsIn(tokensCss, ".dark {") };
    palettes.black = { ...root, ...varsIn(tokensCss, ".dark {"), ...varsIn(tokensCss, ".black {") };

    for (const [tier, pal] of Object.entries(palettes)) {
      const v = (k: string) => pal[k] as string;
      // BTN_DANGER: text-danger on bg-danger-soft is HELD CONSTANT through hover (border & shadow carry hover)
      const dangerMin = contrast(hexToLin(v("--danger")), hexToLin(v("--danger-soft")));
      expect(dangerMin, `${tier} BTN_DANGER hover frames`).toBeGreaterThanOrEqual(4.5);

      // CHIP_DANGER: text-on-danger on bg-danger held constant (on-danger border rim only)
      const chipDangerMin = contrast(hexToLin(v("--on-danger")), hexToLin(v("--danger")));
      expect(chipDangerMin, `${tier} CHIP_DANGER hover frames`).toBeGreaterThanOrEqual(4.5);

      // BTN_PRIMARY / ICON_BTN_PRIMARY: text-accent-contrast on bg-accent-strong held constant
      const primaryMin = contrast(hexToLin(v("--accent-contrast")), hexToLin(v("--accent-strong")));
      expect(primaryMin, `${tier} BTN_PRIMARY hover frames`).toBeGreaterThanOrEqual(4.5);

      // CHIP_ACCENT_SOFT: text-accent → text-accent-hover on constant bg-accent-soft
      for (let i = 0; i <= 100; i++) {
        const fg = mixHexOklab(v("--accent"), v("--accent-hover"), i / 100);
        const bg = hexToLin(v("--accent-soft"));
        expect(contrast(fg, bg), `${tier} CHIP_ACCENT_SOFT t=${i / 100}`).toBeGreaterThanOrEqual(4.5);
      }

      // GLASS_ICON_BTN: text-ink → text-accent on bg-glass-strong (92% surface over black, white or surface backdrop)
      for (const backdropHex of [v("--surface"), "#000000", "#ffffff"]) {
        const bgLin = blendSrgbAlpha(hexToLin(v("--surface")), 0.92, hexToLin(backdropHex));
        for (let i = 0; i <= 100; i++) {
          const fg = mixHexOklab(v("--ink"), v("--accent"), i / 100);
          expect(
            contrast(fg, bgLin),
            `${tier} GLASS_ICON_BTN backdrop=${backdropHex} t=${i / 100}`,
          ).toBeGreaterThanOrEqual(4.5);
        }
      }
    }

    // Fragments really hold those foreground/background pairs constant (never old inversions)
    expect(fragments.BTN_DANGER).not.toContain("hover:text-on-danger");
    expect(fragments.BTN_DANGER).not.toMatch(/hover:bg-danger(?:\s|$)/);
    expect(fragments.BTN_DANGER).toContain("bg-danger-soft");
    expect(fragments.BTN_DANGER).toContain("text-danger");
    expect(fragments.CHIP_DANGER).not.toContain("hover:text-danger");
    expect(fragments.BTN_PRIMARY).not.toContain("hover:bg-accent-strong-hover");
    expect(fragments.ICON_BTN_PRIMARY).not.toContain("hover:bg-accent-strong-hover");
  });
});

describe("print and screen print-preview optical hygiene", () => {
  const clearClasses = [
    ".paper-optics",
    ".glass-optics",
    ".ink-stamp",
    ".field-optics",
    ".card-sheen",
    ".glass-sheen",
    ".paper-note",
    ".photo-frame",
    ".paper-receipt",
  ];

  it("clears optical/sheen background-images and contour filters inside @media print from any palette", () => {
    const mediaStart = printCss.indexOf("@media print {");
    const mediaEnd = printCss.indexOf("@media print and");
    const printBlock = printCss.slice(mediaStart, mediaEnd);
    const firstClearSelector = printBlock.slice(
      printBlock.indexOf(".paper-optics,"),
      printBlock.indexOf("background-image: none !important"),
    );
    for (const cls of clearClasses) expect(firstClearSelector).toContain(cls);
    expect(printBlock).toContain("background-image: none !important");
    expect(printBlock).toContain("filter: none !important");
    expect(printBlock).toContain("backdrop-filter: none !important");
    // Ruled note keeps rules on paper
    expect(ruleBody(printBlock, ".paper-note--ruled {")).toContain("repeating-linear-gradient(");
    // Non-color shadow resets are `none` (never `initial` on unregistered --shadow-*)
    expect(printBlock).not.toMatch(/--shadow-[\w-]+:\s*initial/);
    expect(printBlock).toContain("--shadow-card: none");
    expect(printBlock).toContain("--glass-bg: var(--surface)");
    expect(printBlock).toContain("--glass-strong: var(--surface)");
  });

  it("clears optical/sheen/contour/shadow effects on #zjs-print-view-root for the SCREEN preview face too", () => {
    // Unscoped #zjs-print-view-root rules apply on screen when .zjs-print-preview is set and in print
    const screenScopedIdx = printCss.indexOf("@media screen {");
    const unscoped = printCss.slice(screenScopedIdx);
    const firstPreviewClear = unscoped.slice(
      unscoped.indexOf("#zjs-print-view-root .paper-optics,"),
      unscoped.indexOf("background-image: none !important"),
    );
    for (const cls of clearClasses) expect(firstPreviewClear).toContain(`#zjs-print-view-root ${cls}`);
    expect(unscoped).toContain("background-image: none !important");
    expect(ruleBody(unscoped, "#zjs-print-view-root .paper-contour {")).toContain("filter: none !important");
    const previewRootRule = ruleBody(unscoped, "#zjs-print-view-root {\n  --glass-bg:");
    expect(previewRootRule).toContain("--glass-bg: var(--surface)");
    expect(previewRootRule).toContain("--glass-strong: var(--surface)");
    expect(previewRootRule).toContain("--shadow-card: none");
  });

  it("pins pure #ffffff surface grounds on paper and screen preview from any palette", () => {
    const css = printCss.replace(/\r\n/g, "\n");
    const whiteTokens = [
      "--bg",
      "--paper",
      "--surface",
      "--surface-2",
      "--accent-soft",
      "--danger-soft",
      "--warning-soft",
      "--ok-soft",
      "--code-bg",
    ];

    const mediaStart = css.indexOf("@media print {");
    const mediaEnd = css.indexOf("@media print and");
    const printBlock = css.slice(mediaStart, mediaEnd);
    const rootBody = ruleBody(printBlock, "\n  :root {");
    // :root must come after the .dark/.black `initial` reset so it wins for surfaces
    expect(css.indexOf("\n  :root {", mediaStart)).toBeGreaterThan(css.indexOf("  .dark,\n  .black {", mediaStart));
    for (const token of whiteTokens) {
      expect(rootBody, `print :root ${token}`).toContain(`${token}: #ffffff;`);
    }
    expect(ruleBody(printBlock, ".callout {")).toContain("background-color: #ffffff !important;");
    expect(ruleBody(printBlock, ".paper-tape {")).toContain("background-image: none !important;");
    expect(ruleBody(printBlock, "mark::before,\n  .mark-highlight::before {")).toContain("content: none !important;");

    // Screen preview + pipeline print root: the white-ground override must follow
    // the dark/black preview `initial` reset so .dark preview grounds stay white.
    const darkPreviewResetIdx = css.indexOf(".dark #zjs-print-view-root.zjs-print-preview,");
    expect(darkPreviewResetIdx).toBeGreaterThan(0);
    const previewBody = ruleBody(
      css,
      "#zjs-print-view-root,\n.dark #zjs-print-view-root.zjs-print-preview,",
      darkPreviewResetIdx,
    );
    expect(
      css.indexOf("#zjs-print-view-root,\n.dark #zjs-print-view-root.zjs-print-preview,", darkPreviewResetIdx),
    ).toBeGreaterThan(darkPreviewResetIdx);
    for (const token of whiteTokens) {
      expect(previewBody, `preview root ${token}`).toContain(`${token}: #ffffff;`);
    }
    const unscoped = css.slice(css.indexOf("@media screen {"));
    expect(ruleBody(unscoped, "#zjs-print-view-root .callout {")).toContain("background-color: #ffffff !important;");
    expect(ruleBody(unscoped, "#zjs-print-view-root .paper-tape {")).toContain("background-image: none !important;");
  });
});

describe("print.css liquid, switch and streaming paper hygiene", () => {
  it("settles liquid indicator and stamp thumb offsets and clears switch pseudo crest on both paper and screen preview", () => {
    const mediaStart = printCss.indexOf("@media print {");
    const mediaEnd = printCss.indexOf("@media print and");
    const printBlock = printCss.slice(mediaStart, mediaEnd);
    const screenScopedIdx = printCss.indexOf("@media screen {");
    const unscoped = printCss.slice(screenScopedIdx);

    for (const body of [printBlock, unscoped]) {
      expect(body).toContain("span[data-stamp-thumb]");
      expect(body).toContain("transform: none !important");
      expect(body).toContain(".switch-track::before");
      expect(body).toContain(".zjs-skeleton::after");
    }
    expect(ruleBody(printBlock, ".zjs-shimmer-text {")).toContain("color: var(--ink-2) !important");
    expect(ruleBody(printBlock, ".zjs-shimmer-text {")).toContain("-webkit-text-fill-color: var(--ink-2) !important");
    expect(ruleBody(unscoped, "#zjs-print-view-root .zjs-shimmer-text {")).toContain(
      "-webkit-text-fill-color: var(--ink-2) !important",
    );
    expect(printBlock).toContain("--switch-thumb: #fffefb;");
    expect(unscoped).toContain("--switch-thumb: #fffefb;");
    expect(printCss).not.toMatch(/--switch-thumb:\s*initial/);
  });
});
