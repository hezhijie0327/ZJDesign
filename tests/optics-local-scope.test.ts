import { existsSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { compile } from "tailwindcss";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { BTN_PRIMARY, CARD, GLASS, INPUT } from "../src/styles/fragments.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");

// Minimal structural types for puppeteer-core resolved from lighthouse (keeps
// tsc independent of whether puppeteer-core is hoisted into root node_modules).
interface ElementHandleLike {
  boundingBox(): Promise<{ x: number; y: number; width: number; height: number } | null>;
  evaluate<R, A extends unknown[]>(fn: (el: Element, ...args: A) => R | Promise<R>, ...args: A): Promise<R>;
  screenshot(opts: { path: string; type?: string }): Promise<unknown>;
}
interface PageLike {
  setViewport(opts: { width: number; height: number; deviceScaleFactor?: number }): Promise<void>;
  emulateMediaFeatures(features: Array<{ name: string; value: string }>): Promise<void>;
  setContent(html: string, opts?: { waitUntil?: string }): Promise<void>;
  close(): Promise<void>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  $(selector: string): Promise<ElementHandleLike | null>;
  mouse: { move(x: number, y: number): Promise<void>; down(): Promise<void>; up(): Promise<void> };
  screenshot(opts?: { path?: string; type?: string }): Promise<unknown>;
}
interface BrowserLike {
  newPage(): Promise<PageLike>;
  close(): Promise<void>;
}

function findBrowserExecutable(): string | null {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const candidates = [
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/microsoft-edge",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
  ];
  for (const p of candidates) if (existsSync(p)) return p;

  const cacheRoots = [
    process.env.PLAYWRIGHT_BROWSERS_PATH && process.env.PLAYWRIGHT_BROWSERS_PATH !== "0"
      ? process.env.PLAYWRIGHT_BROWSERS_PATH
      : null,
    join(homedir(), "Library", "Caches", "ms-playwright"),
    join(homedir(), ".cache", "ms-playwright"),
  ].filter((x): x is string => Boolean(x) && existsSync(x as string));

  for (const cacheRoot of cacheRoots) {
    for (const kind of ["chromium_headless_shell-", "chromium-"]) {
      for (const entry of readdirSync(cacheRoot)
        .filter((n) => n.startsWith(kind))
        .sort()
        .reverse()) {
        const base = join(cacheRoot, entry);
        for (const sub of readdirSync(base)) {
          for (const bin of ["chrome-headless-shell", "Chromium", "chrome"]) {
            const binPath = join(base, sub, bin);
            if (existsSync(binPath)) return binPath;
            // Playwright macOS bundles nest binaries inside <Name>.app/Contents/MacOS/
            const macBin = join(base, sub, `${bin}.app`, "Contents", "MacOS", bin);
            if (existsSync(macBin)) return macBin;
          }
        }
      }
    }
  }
  return null;
}

const browserPath = findBrowserExecutable();
const rootRequire = createRequire(join(ROOT, "package.json"));
const fromLighthouse = createRequire(rootRequire.resolve("lighthouse"));

async function buildTestCss(): Promise<string> {
  const compiler = await compile('@import "tailwindcss";\n@import "./src/tokens/index.css";\n', {
    base: ROOT,
    loadStylesheet: async (id, base) => {
      let p: string;
      if (id === "tailwindcss") p = rootRequire.resolve("tailwindcss/index.css");
      else if (id.startsWith("tailwindcss/")) p = rootRequire.resolve(id);
      else p = resolve(base, id);
      const { readFileSync } = await import("node:fs");
      return { path: p, content: readFileSync(p, "utf8"), base: dirname(p) };
    },
  });
  const extra = new Set<string>([
    "paper-optics",
    "card-sheen",
    "glass-optics",
    "glass-sheen",
    "ink-stamp",
    "field-optics",
    "bg-surface",
    "bg-glass",
    "bg-accent-strong",
    "text-accent-contrast",
  ]);
  for (const frag of [CARD, GLASS, BTN_PRIMARY, INPUT]) {
    for (const token of frag.split(/\s+/)) {
      if (token && !token.includes("!")) extra.add(token);
    }
  }
  return compiler.build([...extra]);
}

// Probe keys covering the 4 standalone material utilities, both sheen utilities
// (unwired and active composed stacks), plus real composed fragments CARD & INPUT.
const PROBE_DEFS = [
  { key: "paper", cls: "paper-optics bg-surface", extraAttr: "", style: "" },
  { key: "cardFragment", cls: CARD, extraAttr: "", style: "" },
  { key: "cardSheen", cls: "card-sheen bg-surface", extraAttr: "", style: "" },
  {
    key: "cardSheenActive",
    cls: "card-sheen bg-surface",
    extraAttr: 'data-sheen="active"',
    style: "--spot-x: 40px; --spot-y: 20px; --view-x: -0.4; --view-y: -0.2;",
  },
  { key: "glass", cls: "glass-optics bg-glass", extraAttr: "", style: "" },
  { key: "glassFragment", cls: GLASS, extraAttr: "", style: "" },
  { key: "glassSheen", cls: "glass-sheen bg-glass", extraAttr: "", style: "" },
  {
    key: "glassSheenActive",
    cls: "glass-sheen bg-glass",
    extraAttr: 'data-sheen="active"',
    style: "--spot-x: 40px; --spot-y: 20px; --view-x: -0.4; --view-y: -0.2;",
  },
  {
    key: "stamp",
    cls: "ink-stamp bg-accent-strong text-accent-contrast",
    extraAttr: "",
    style: "--stamp-sheen: 0;",
  },
  {
    key: "stampHoverCrest",
    cls: "ink-stamp bg-accent-strong text-accent-contrast",
    extraAttr: "",
    style: "--stamp-sheen: 1;",
  },
  { key: "field", cls: "field-optics bg-surface", extraAttr: "", style: "" },
  { key: "inputFragment", cls: INPUT, extraAttr: 'style="--stamp-sheen:0"', style: "" },
] as const;

let compiledCssCache = "";

async function readProbeMap(
  page: PageLike,
): Promise<Record<string, { bgImage: string; alpha: string; bgColor: string }>> {
  return page.evaluate(() => {
    const out: Record<string, { bgImage: string; alpha: string; bgColor: string }> = {};
    for (const el of Array.from(document.querySelectorAll("[data-probe]"))) {
      const cs = getComputedStyle(el);
      out[el.getAttribute("data-probe") as string] = {
        bgImage: cs.backgroundImage,
        alpha: cs.getPropertyValue("--sheen-alpha").trim(),
        bgColor: cs.backgroundColor,
      };
    }
    return out;
  });
}

async function renderScenario(
  page: PageLike,
  htmlClass: string,
  scopeCls: string | null,
): Promise<Record<string, { bgImage: string; alpha: string; bgColor: string }>> {
  const probesHtml = PROBE_DEFS.map((p) => {
    const extraAttrs = p.key === "inputFragment" ? "" : p.extraAttr;
    return `<div data-cmp="1" data-probe="${p.key}" class="${p.cls}" ${extraAttrs} style="width:220px;height:120px;${p.style}"></div>`;
  }).join("");
  const bodyHtml = scopeCls
    ? `<div class="outer-wrap" style="padding:8px"><div class="${scopeCls}" style="padding:12px">${probesHtml}</div></div>`
    : probesHtml;
  const html = `<!doctype html><html class="${htmlClass}"><head><style>${compiledCssCache}\n[data-cmp]{transition:none!important;}</style></head><body style="margin:0">${bodyHtml}</body></html>`;
  await page.setContent(html, { waitUntil: "load" });
  await page.mouse.move(2, 2);
  await page.evaluate(() => new Promise<void>((r) => requestAnimationFrame(() => r())));
  return readProbeMap(page);
}

const COLOR_HELPER = `
  const __cv = document.createElement("canvas");
  __cv.width = 1; __cv.height = 1;
  const __ctx = __cv.getContext("2d", { willReadFrequently: true });
  window.__toSrgb = (cssColor, backdropCss = "rgb(255,255,255)") => {
    __ctx.globalCompositeOperation = "copy";
    __ctx.fillStyle = backdropCss; __ctx.fillRect(0, 0, 1, 1);
    __ctx.globalCompositeOperation = "source-over";
    __ctx.fillStyle = cssColor; __ctx.fillRect(0, 0, 1, 1);
    const d = __ctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2]];
  };
`;

function contrastFromRgb(a: number[], b: number[]): number {
  const lum = (rgb: number[]) => {
    const [r, g, b] = rgb.map((v) => {
      const c = v / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const l1 = lum(a),
    l2 = lum(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/** Extracts slash-alphas from serialized oklab()/rgba() gradient stops (skips rgba(0,0,0,0) which has no slash). */
function gradientAlphas(bgImage: string): number[] {
  return [...bgImage.matchAll(/\/\s*([0-9.]+)\s*\)/g)].map((m) => Number(m[1]));
}

let sharedBrowser: BrowserLike | null = null;
let browserDisplay: BrowserDisplay | null = null;

beforeAll(async () => {
  compiledCssCache = await buildTestCss();
  if (browserPath) {
    const puppeteerMod = fromLighthouse("puppeteer-core") as {
      default?: { launch(opts: Record<string, unknown>): Promise<BrowserLike> };
      launch?: (opts: Record<string, unknown>) => Promise<BrowserLike>;
    };
    const launcher =
      puppeteerMod.default ?? (puppeteerMod as { launch(opts: Record<string, unknown>): Promise<BrowserLike> });
    browserDisplay = await startBrowserDisplay();
    sharedBrowser = await launcher.launch({
      executablePath: browserPath,
      headless: !browserDisplay.display,
      ...(browserDisplay.display ? { env: { ...process.env, DISPLAY: browserDisplay.display } } : {}),
      args: ["--no-sandbox", "--disable-dev-shm-usage"],
    });
  }
}, 60000);

afterAll(async () => {
  if (sharedBrowser) await sharedBrowser.close();
  if (browserDisplay) await browserDisplay.stop();
}, 30000);

describe("real-browser local evaluation scope for optical layer lists", () => {
  it.skipIf(!browserPath)(
    "nested .dark on light html equals global dark for all material and sheen layer lists (and differs from global light)",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        await page.setViewport({ width: 1400, height: 1200, deviceScaleFactor: 1 });
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
        const globalLight = await renderScenario(page, "", null);
        const globalDark = await renderScenario(page, "dark", null);
        const nestedDark = await renderScenario(page, "", "dark");

        for (const p of PROBE_DEFS) {
          const k = p.key;
          expect(nestedDark[k]?.bgImage, `nested .dark vs global dark for ${k}`).toBe(globalDark[k]?.bgImage);
          // Non-trivial guard: pre-fix code produced globalLight for every nested scope
          expect(nestedDark[k]?.bgImage, `nested .dark must NOT reuse global light for ${k}`).not.toBe(
            globalLight[k]?.bgImage,
          );
        }
        expect(nestedDark.cardSheenActive?.alpha).toBe("1");
        expect(nestedDark.glassSheenActive?.alpha).toBe("1");
        // Composed base layers also match their local dark colors (e.g. --accent-soft #3b311d dark, not #f5eedb light)
        expect(globalDark.paper?.bgImage).toContain("0.03");
        expect(nestedDark.paper?.bgImage).toBe(globalDark.paper?.bgImage);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  it.skipIf(!browserPath)(
    "nested .theme-light on dark and black html equals global light for all material and sheen layer lists (and differs from host tier)",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        await page.setViewport({ width: 1400, height: 1200, deviceScaleFactor: 1 });
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
        const globalLight = await renderScenario(page, "", null);
        const globalDark = await renderScenario(page, "dark", null);
        const globalBlack = await renderScenario(page, "dark black", null);
        const themeLightOnDark = await renderScenario(page, "dark", "theme-light");
        const themeLightOnBlack = await renderScenario(page, "dark black", "theme-light");

        for (const p of PROBE_DEFS) {
          const k = p.key;
          expect(themeLightOnDark[k]?.bgImage, `theme-light on dark vs global light for ${k}`).toBe(
            globalLight[k]?.bgImage,
          );
          expect(themeLightOnBlack[k]?.bgImage, `theme-light on black vs global light for ${k}`).toBe(
            globalLight[k]?.bgImage,
          );
          expect(themeLightOnDark[k]?.bgImage, `theme-light on dark must NOT reuse dark layers for ${k}`).not.toBe(
            globalDark[k]?.bgImage,
          );
          expect(themeLightOnBlack[k]?.bgImage, `theme-light on black must NOT reuse black layers for ${k}`).not.toBe(
            globalBlack[k]?.bgImage,
          );
        }
      } finally {
        await page.close();
      }
    },
    60000,
  );

  it.skipIf(!browserPath)(
    "local dark on light matches global dark ink-stamp crest specular-k and local paper gains; local light on dark matches global light",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        await page.setViewport({ width: 1400, height: 1200, deviceScaleFactor: 1 });
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
        const globalLight = await renderScenario(page, "", null);
        const globalDark = await renderScenario(page, "dark", null);
        const localDark = await renderScenario(page, "", "dark");
        const localLightOnDark = await renderScenario(page, "dark", "theme-light");

        // Specular-k scaled ink-stamp crest: light specular-k=1 -> 0.32 / 0.14, dark specular-k=0.42 -> 0.1344 / 0.0588
        expect(gradientAlphas(globalLight.stamp!.bgImage).slice(0, 2)[0]).toBeCloseTo(0.32, 4);
        expect(gradientAlphas(globalDark.stamp!.bgImage).slice(0, 2)[0]).toBeCloseTo(0.1344, 4);
        expect(gradientAlphas(localDark.stamp!.bgImage).slice(0, 2)[0]).toBeCloseTo(0.1344, 4);
        expect(gradientAlphas(localDark.stampHoverCrest!.bgImage).slice(0, 2)[0]).toBeCloseTo(0.1722, 4);
        expect(gradientAlphas(localLightOnDark.stampHoverCrest!.bgImage).slice(0, 2)[0]).toBeCloseTo(0.41, 4);
        expect(gradientAlphas(globalLight.paper!.bgImage)[0]).toBeCloseTo(0.05, 4);
        expect(gradientAlphas(localDark.paper!.bgImage)[0]).toBeCloseTo(0.03, 4);
        expect(gradientAlphas(localLightOnDark.paper!.bgImage)[0]).toBeCloseTo(0.05, 4);
      } finally {
        await page.close();
      }
    },
    60000,
  );

  for (const scenario of [
    { name: "global light", htmlClass: "", wrapCls: null, specK: 1, expectedBg: "rgb(226, 177, 60)" },
    { name: "global dark", htmlClass: "dark", wrapCls: null, specK: 0.42, expectedBg: "rgb(230, 185, 74)" },
    { name: "global black", htmlClass: "dark black", wrapCls: null, specK: 0.52, expectedBg: "rgb(230, 185, 74)" },
    {
      name: "nested .dark on light html",
      htmlClass: "",
      wrapCls: "dark",
      specK: 0.42,
      expectedBg: "rgb(230, 185, 74)",
    },
  ]) {
    it.skipIf(!browserPath)(
      `real primary Button face hover paints local crest (${scenario.name}), keeps bg/contrast safe, returns on active/leave`,
      async () => {
        const page = await sharedBrowser!.newPage();
        try {
          await page.setViewport({ width: 1200, height: 800, deviceScaleFactor: 1 });
          await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
          const btnHtml = `<button id="primary-btn" type="button" class="${BTN_PRIMARY}" style="position:fixed;left:80px;top:80px">Primary action</button>`;
          const bodyInner = scenario.wrapCls ? `<div class="${scenario.wrapCls}">${btnHtml}</div>` : btnHtml;
          await page.setContent(
            `<!doctype html><html class="${scenario.htmlClass}"><head><style>${compiledCssCache}</style></head><body style="margin:0;background:var(--bg)">${bodyInner}</body></html>`,
            { waitUntil: "load" },
          );
          await page.evaluate(COLOR_HELPER);
          const handle = await page.$("#primary-btn");
          expect(handle).not.toBeNull();
          const btn = handle as ElementHandleLike;
          const box = await btn.boundingBox();
          expect(box).not.toBeNull();
          const b = box as { x: number; y: number; width: number; height: number };
          const cx = b.x + b.width / 2,
            cy = b.y + b.height / 2;

          await page.mouse.move(2, 2);
          await new Promise((r) => setTimeout(r, 320));
          const readState = () =>
            btn.evaluate((el) => {
              const cs = getComputedStyle(el);
              const toSrgb = (window as unknown as { __toSrgb: (c: string, bg?: string) => number[] }).__toSrgb;
              return {
                bgImage: cs.backgroundImage,
                bgColor: cs.backgroundColor,
                color: cs.color,
                fgRgb: toSrgb(cs.color),
                bgRgb: toSrgb(cs.backgroundColor, getComputedStyle(document.body).backgroundColor),
                stampSheen: Number.parseFloat(cs.getPropertyValue("--stamp-sheen")),
              };
            });

          const rest = await readState();
          expect(rest.stampSheen).toBe(0);
          const restAlphas = gradientAlphas(rest.bgImage);
          expect(restAlphas[0]).toBeCloseTo(0.32 * scenario.specK, 4);
          expect(restAlphas[1]).toBeCloseTo(0.14 * scenario.specK, 4);

          // Start per-frame recorder across hover-in, active press, and leave
          await btn.evaluate((el) => {
            const w = window as unknown as {
              __frames: Array<{ fg: number[]; bg: number[]; bgColor: string; stampSheen: number; bgImage: string }>;
              __rec: boolean;
              __toSrgb: (c: string, bg?: string) => number[];
            };
            w.__frames = [];
            w.__rec = true;
            const loop = () => {
              if (!w.__rec) return;
              const cs = getComputedStyle(el);
              w.__frames.push({
                fg: w.__toSrgb(cs.color),
                bg: w.__toSrgb(cs.backgroundColor, getComputedStyle(document.body).backgroundColor),
                bgColor: cs.backgroundColor,
                stampSheen: Number.parseFloat(cs.getPropertyValue("--stamp-sheen")),
                bgImage: cs.backgroundImage,
              });
              requestAnimationFrame(loop);
            };
            requestAnimationFrame(loop);
          });

          await page.mouse.move(cx, cy);
          await new Promise((r) => setTimeout(r, 420)); // > dur-base 243ms

          const hover = await readState();
          expect(hover.stampSheen).toBeCloseTo(1, 2);
          expect(hover.bgImage).not.toBe(rest.bgImage);
          const hoverAlphas = gradientAlphas(hover.bgImage);
          expect(hoverAlphas[0]).toBeCloseTo(0.41 * scenario.specK, 4);
          expect(hoverAlphas[1]).toBeCloseTo(0.19 * scenario.specK, 4);
          expect(hover.bgColor).toBe(scenario.expectedBg);
          expect(hover.bgColor).toBe(rest.bgColor);
          expect(hover.color).toBe(rest.color);

          // Active press while hovered: bg stays constant, contrast stays >=4.5
          await page.mouse.down();
          await new Promise((r) => setTimeout(r, 220));
          const active = await readState();
          expect(active.bgColor).toBe(rest.bgColor);
          expect(contrastFromRgb(active.fgRgb, active.bgRgb)).toBeGreaterThanOrEqual(4.5);
          await page.mouse.up();

          // Leave: --stamp-sheen returns to 0 and computed background-image returns to exact rest stack
          await page.mouse.move(2, 2);
          await new Promise((r) => setTimeout(r, 420));
          const afterLeave = await readState();
          expect(afterLeave.stampSheen).toBeCloseTo(0, 3);
          expect(afterLeave.bgImage).toBe(rest.bgImage);
          expect(afterLeave.bgColor).toBe(rest.bgColor);

          const frames = await btn.evaluate(() => {
            const w = window as unknown as {
              __rec: boolean;
              __frames: Array<{ fg: number[]; bg: number[]; bgColor: string }>;
            };
            w.__rec = false;
            return w.__frames;
          });
          expect(frames.length).toBeGreaterThan(20);
          let minContrast = Infinity;
          for (const fr of frames) {
            expect(fr.bgColor).toBe(scenario.expectedBg);
            minContrast = Math.min(minContrast, contrastFromRgb(fr.fg, fr.bg));
          }
          expect(minContrast).toBeGreaterThanOrEqual(4.5);

          // Active-press then drag-out leave also returns to rest optical layers
          await page.mouse.move(cx, cy);
          await new Promise((r) => setTimeout(r, 320));
          await page.mouse.down();
          await page.mouse.move(b.x + b.width + 60, b.y + b.height + 60);
          await page.mouse.up();
          await new Promise((r) => setTimeout(r, 420));
          const afterDragOut = await readState();
          expect(afterDragOut.stampSheen).toBeCloseTo(0, 3);
          expect(afterDragOut.bgImage).toBe(rest.bgImage);
        } finally {
          await page.close();
        }
      },
      60000,
    );
  }
});
