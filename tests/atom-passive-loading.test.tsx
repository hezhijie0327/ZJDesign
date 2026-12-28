import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { compile } from "tailwindcss";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { KbdDemo } from "../playground/src/demos/actions.tsx";
import { SpinnerSkeletonDemo } from "../playground/src/demos/atoms.tsx";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { Badge } from "../src/atoms/Badge/Badge.tsx";
import { Kbd } from "../src/atoms/Kbd/Kbd.tsx";
import { Skeleton } from "../src/atoms/Skeleton/Skeleton.tsx";
import { Spinner } from "../src/atoms/Spinner/Spinner.tsx";
import { StatusChip } from "../src/atoms/StatusChip/StatusChip.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import * as fragments from "../src/styles/fragments.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const TOKENS_DIR = join(ROOT, "src", "tokens");
const readCss = (name: string) => readFileSync(join(TOKENS_DIR, name), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

function ruleBody(css: string, selector: string): string {
  const start = css.indexOf(selector);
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

function srgbToLin(c: number): number {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}
function lumFromRgb([r, g, b]: number[]): number {
  return 0.2126 * srgbToLin(r!) + 0.7152 * srgbToLin(g!) + 0.0722 * srgbToLin(b!);
}
function hexToRgb(hex: string): number[] {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => Number.parseInt(h.slice(i, i + 2), 16));
}
function contrastRgb(a: number[], b: number[]): number {
  const la = lumFromRgb(a);
  const lb = lumFromRgb(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function palettes() {
  const tokensCss = readCss("tokens.css");
  const varsIn = (sel: string) => {
    const out: Record<string, string> = {};
    for (const m of ruleBody(tokensCss, sel).matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) out[m[1]!] = m[2]!.trim();
    return out;
  };
  const root = varsIn(":root {");
  return {
    light: { ...root },
    dark: { ...root, ...varsIn(".dark {") },
    black: { ...root, ...varsIn(".dark {"), ...varsIn(".black {") },
  };
}

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <I18nProvider>
      <MotionProvider enabled>{ui}</MotionProvider>
    </I18nProvider>,
  );
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  document.documentElement.removeAttribute("data-motion");
  localStorage.clear();
});

describe("Badge passive information contract (verified unchanged)", () => {
  it("renders non-interactive spans with 12px text-xs floor, no hover/sheen/press classes and no rAF on pointer events", () => {
    const raf = vi.spyOn(window, "requestAnimationFrame");
    for (const variant of ["soft", "solid", "outline"] as const) {
      for (const tone of ["neutral", "accent", "ok", "danger", "warning"] as const) {
        const { container, unmount } = render(
          <Badge tone={tone} variant={variant} size="sm">
            {tone}
          </Badge>,
        );
        const el = container.firstElementChild as HTMLElement;
        expect(el.tagName).toBe("SPAN");
        expect(el.getAttribute("role")).toBeNull();
        expect(el.tabIndex).toBe(-1);
        const cls = el.className.split(" ");
        for (const c of cls) {
          expect(c.startsWith("hover:")).toBe(false);
          expect(c.startsWith("active:")).toBe(false);
          expect(c).not.toBe("press-motion");
          expect(c).not.toBe("card-sheen");
          expect(c).not.toBe("ink-stamp");
          expect(c).not.toBe("glass-disc-sheen");
        }
        expect(cls).toContain("text-xs");
        expect(el.style.getPropertyValue("--spot-x")).toBe("");
        pointerSafeFire(el);
        expect(el.hasAttribute("data-sheen")).toBe(false);
        unmount();
      }
    }
    expect(raf).not.toHaveBeenCalled();
  });

  it("keeps every soft/solid/outline tone pair >= 4.5:1 on all three tiers and keeps xs on text-xs", () => {
    const pal = palettes();
    const pairs: Record<string, [string, string]> = {
      BADGE_SOFT_NEUTRAL: ["--ink-2", "--surface-2"],
      BADGE_SOFT_ACCENT: ["--accent", "--accent-soft"],
      BADGE_SOFT_OK: ["--ok", "--ok-soft"],
      BADGE_SOFT_DANGER: ["--danger", "--danger-soft"],
      BADGE_SOFT_WARNING: ["--warning", "--warning-soft"],
      BADGE_SOLID_NEUTRAL: ["--bg", "--ink"],
      BADGE_SOLID_ACCENT: ["--accent-contrast", "--accent-strong"],
      BADGE_SOLID_OK: ["--on-ok", "--ok"],
      BADGE_SOLID_DANGER: ["--on-danger", "--danger"],
      BADGE_SOLID_WARNING: ["--on-warning", "--warning"],
      BADGE_OUTLINE_NEUTRAL: ["--ink-3", "--surface"],
      BADGE_OUTLINE_ACCENT: ["--accent", "--surface"],
      BADGE_OUTLINE_OK: ["--ok", "--surface"],
      BADGE_OUTLINE_DANGER: ["--danger", "--surface"],
      BADGE_OUTLINE_WARNING: ["--warning", "--surface"],
    };
    for (const [key, [fg, bg]] of Object.entries(pairs)) {
      expect(fragments).toHaveProperty(key);
      for (const [tier, p] of Object.entries(pal)) {
        const ratio = contrastRgb(hexToRgb(p[fg]!), hexToRgb(p[bg]!));
        expect(ratio, `${tier} ${key} (${fg} on ${bg})`).toBeGreaterThanOrEqual(4.5);
      }
    }
    const { container } = render(
      <Badge size="xs" mono>
        42
      </Badge>,
    );
    expect(container.firstElementChild?.className.split(" ")).toContain("text-xs");
  });
});

function pointerSafeFire(el: Element) {
  fireEvent.pointerMove(el, { clientX: 10, clientY: 10, pointerType: "mouse" });
  fireEvent.mouseDown(el);
  fireEvent.pointerLeave(el);
}

describe("StatusChip passive readout contract (verified unchanged)", () => {
  it("renders span[role=img] dot + text without pointer tracking, hover states or focus target, and >= 4.5:1 per tier", () => {
    const raf = vi.spyOn(window, "requestAnimationFrame");
    const pal = palettes();
    const tones: Record<string, string> = {
      ok: "--ok",
      demo: "--accent",
      pending: "--ink-3",
      idle: "--ink-3",
      danger: "--danger",
    };
    for (const [tone, varName] of Object.entries(tones)) {
      for (const size of ["default", "compact"] as const) {
        const { container, unmount } = render(<StatusChip tone={tone as never} text={`${tone} state`} size={size} />);
        const el = container.firstElementChild as HTMLElement;
        expect(el.tagName).toBe("SPAN");
        expect(el.getAttribute("role")).toBe("img");
        expect(el.getAttribute("aria-label")).toBe(`${tone} state`);
        expect(el.tabIndex).toBe(-1);
        expect(el.className).not.toContain("hover:");
        expect(el.className).not.toContain("active:");
        expect(el.className).not.toContain("press-motion");
        pointerSafeFire(el);
        expect(el.hasAttribute("data-sheen")).toBe(false);
        expect(raf).not.toHaveBeenCalled();

        for (const [tier, p] of Object.entries(pal)) {
          const ratio = contrastRgb(hexToRgb(p[varName]!), hexToRgb(p["--surface"]!));
          expect(ratio, `${tier} StatusChip ${tone} ${size}`).toBeGreaterThanOrEqual(4.5);
        }
        unmount();
      }
    }
    // Registered small-type exception stays explicit in DESIGN.md
    const design = readFileSync(join(ROOT, "DESIGN.md"), "utf8");
    expect(design).toContain("`STATUS_CHIP` 11px (`text-chip`)");
    expect(fragments.STATUS_CHIP).toContain("text-chip");
    expect(fragments.PANEL_STATE_CHIP).toContain("text-sm");
  });
});

describe("Kbd passive keycap contract", () => {
  it("uses quiet bg-surface stock, --shadow-keycap token depth and readable legend with zero press motion or focus", () => {
    const raf = vi.spyOn(window, "requestAnimationFrame");
    const { container, rerender } = render(<Kbd>ESC</Kbd>);
    const kbd = container.firstElementChild as HTMLElement;
    expect(kbd.tagName).toBe("SPAN");
    expect(kbd.tabIndex).toBe(-1);
    const cls = kbd.className.split(" ");
    expect(cls).toContain("rounded-field");
    expect(cls).toContain("bg-surface");
    expect(cls).toContain("shadow-keycap");
    expect(cls).toContain("border-line");
    expect(cls).toContain("font-mono");
    expect(cls).toContain("text-xs");
    expect(cls).toContain("text-ink-2");
    expect(cls).not.toContain("shadow-card");
    for (const c of cls) {
      expect(c.startsWith("hover:")).toBe(false);
      expect(c.startsWith("active:")).toBe(false);
      expect(c).not.toBe("press-motion");
    }

    const styleBefore = kbd.getAttribute("style");
    pointerSafeFire(kbd);
    expect(kbd.getAttribute("style")).toBe(styleBefore);
    expect(kbd.hasAttribute("data-sheen")).toBe(false);
    expect(raf).not.toHaveBeenCalled();

    rerender(<Kbd as="kbd">⌘</Kbd>);
    expect(container.firstElementChild?.tagName).toBe("KBD");
  });

  it("keeps text-ink-2 on bg-surface legend contrast well above 4.5 on every tier", () => {
    const pal = palettes();
    for (const [tier, p] of Object.entries(pal)) {
      expect(contrastRgb(hexToRgb(p["--ink-2"]!), hexToRgb(p["--surface"]!)), `Kbd ${tier}`).toBeGreaterThan(6);
    }
  });

  it("KbdDemo mounts every key with the unified keycap shell (standalone and Hotkey combos alike)", () => {
    const { container } = renderWithProviders(<KbdDemo />);
    const standalone = container.querySelector("[data-kbd-standalone]") as HTMLElement;
    expect(standalone).not.toBeNull();
    const caps = [...standalone.querySelectorAll("span, kbd")];
    expect(caps.length).toBeGreaterThanOrEqual(5);
    for (const cap of caps) expect(cap.className).toContain("shadow-keycap");
    // Combo rows also render full keycaps (no bare shell-less keys inside a frame)
    const allCaps = container.querySelectorAll(
      "[data-doc-playground] .font-mono.rounded-field, .font-mono.shadow-keycap",
    );
    expect(allCaps.length).toBeGreaterThanOrEqual(5);
    for (const cap of allCaps) expect(cap.className).toContain("shadow-keycap");
  });
});

describe("Skeleton activity-conditional sweep & Spinner verified contract", () => {
  it("Skeleton keeps zjs-skeleton + aria-hidden + caller geometry contract without pointer/rAF work", () => {
    const raf = vi.spyOn(window, "requestAnimationFrame");
    const { container } = render(<Skeleton className="h-3 w-24 rounded-full" />);
    const el = container.firstElementChild as HTMLElement;
    expect(el.className).toContain("zjs-skeleton");
    expect(el.getAttribute("aria-hidden")).toBe("true");
    expect(el.className).toContain("h-3");
    expect(el.className).toContain("w-24");
    expect(el.className).toContain("rounded-full");
    pointerSafeFire(el);
    expect(el.hasAttribute("data-sheen")).toBe(false);
    expect(raf).not.toHaveBeenCalled();
  });

  it("Spinner is already token-paced, accessible and motion-gated globally (no atom defect found)", () => {
    const { container, rerender } = render(<Spinner size={3.5} />);
    const ring = container.firstElementChild as HTMLElement;
    expect(ring.className).toContain("animate-spin");
    expect(ring.getAttribute("aria-hidden")).toBe("true");
    expect(ring.className).toContain("border-t-transparent");
    rerender(<Spinner label="Loading" />);
    expect(screen.getByRole("status", { name: "Loading" })).toBeTruthy();
    const behaviors = readCss("behaviors.css");
    expect(behaviors).toContain('[data-motion="off"]');
    expect(behaviors).toContain("animation-iteration-count: 1 !important");
  });

  it("skeleton.css uses compositor transform keyframes with sized background band, low-energy tier knobs and static idle/reduced/motion-off states", () => {
    const css = readCss("skeleton.css");
    expect(css).toContain("background-size: 50% 100%");
    expect(css).toContain("background-repeat: no-repeat");
    expect(css).toContain("animation: var(--animate-shimmer)");
    expect(css).toContain("pointer-events: none");
    expect(css).toContain("var(--light-specular)");
    expect(css).not.toMatch(/#fff\b|#ffffff|\bwhite\b/i);
    // Geometry unchanged
    const base = ruleBody(css, ".zjs-skeleton {");
    expect(base).toContain("background: var(--surface-2)");
    expect(base).toContain("border-radius: 8px");
    // Keyframes animate transform only
    const kf = ruleBody(css, "@keyframes zjs-skeleton-sweep {");
    expect(kf).toContain("translateX(-50%)");
    expect(kf).toContain("translateX(100%)");
    expect(kf).not.toContain("background-position");
    // Activity/idle, reduced-motion and data-motion gates all zero animation AND hide ::after band
    const idle = ruleBody(css, '[aria-busy="false"] .zjs-skeleton::after');
    expect(idle).toContain("animation: none");
    expect(idle).toContain("opacity: 0");
    const rm = ruleBody(css, "@media (prefers-reduced-motion: reduce) {");
    expect(rm).toContain("animation: none !important");
    expect(rm).toContain("opacity: 0");
    const motionOff = ruleBody(css, 'html[data-motion="off"] .zjs-skeleton::after');
    expect(motionOff).toContain("animation: none !important");
    expect(motionOff).toContain("opacity: 0");
    // Scalar per-tier sweep alphas never become <color> properties
    expect(css).not.toContain('syntax: "<color>"');
    expect(ruleBody(css, ":root {")).toContain("--skeleton-sweep-alpha");
    expect(ruleBody(css, ".dark {")).toContain("--skeleton-sweep-alpha");
    expect(ruleBody(css, ".black {")).toContain("--skeleton-sweep-alpha");
    expect(ruleBody(css, ".theme-light {")).toContain("--skeleton-sweep-alpha");
  });

  it("SpinnerSkeletonDemo exposes an aria-busy activity toggle that stops sweep without unmounting specimens", () => {
    renderWithProviders(<SpinnerSkeletonDemo />);
    const region = document.querySelector("[data-skeleton-region]") as HTMLElement;
    expect(region).not.toBeNull();
    expect(region.getAttribute("aria-busy")).toBe("true");
    const countBefore = region.querySelectorAll(".zjs-skeleton").length;
    expect(countBefore).toBeGreaterThan(3);
    const sw = screen.getByRole("switch", { name: "Skeleton loading (aria-busy)" });
    fireEvent.click(sw);
    expect(region.getAttribute("aria-busy")).toBe("false");
    expect(region.querySelectorAll(".zjs-skeleton").length).toBe(countBefore);
    fireEvent.click(sw);
    expect(region.getAttribute("aria-busy")).toBe("true");
  });
});

/* ── Real-browser painted proof: moving low-energy skeleton sweep, static off states, Kbd depth ── */

/** The ::after band fades through a CSS opacity transition when the sweep
 *  stops; a single sample can catch it mid-fade on slow CI machines. Poll
 *  the computed state briefly until it holds the expected static values. */
async function settleSkeletonState(page: {
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
}): Promise<{ name: string; opacity: string }> {
  const measure = () => {
    const cs = getComputedStyle(document.getElementById("sk")!, "::after");
    return { name: cs.animationName, opacity: cs.opacity };
  };
  let state = await page.evaluate(measure);
  const settled = (s: { name: string; opacity: string }) => s.name === "none" && s.opacity === "0";
  const deadline = Date.now() + 3000;
  while (!settled(state) && Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, 100));
    state = await page.evaluate(measure);
  }
  return state;
}

interface PageLike {
  setViewport(opts: { width: number; height: number; deviceScaleFactor?: number }): Promise<void>;
  emulateMediaFeatures(features: Array<{ name: string; value: string }>): Promise<void>;
  setContent(html: string, opts?: { waitUntil?: string }): Promise<void>;
  close(): Promise<void>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  screenshot(opts?: {
    encoding?: string;
    clip?: { x: number; y: number; width: number; height: number };
  }): Promise<string>;
  mouse: { move(x: number, y: number): Promise<void>; down(): Promise<void>; up(): Promise<void> };
}
interface BrowserLike {
  newPage(): Promise<PageLike>;
  close(): Promise<void>;
}

function findBrowserExecutable(): string | null {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  for (const p of [
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ]) {
    if (existsSync(p)) return p;
  }
  const cacheRoot = join(homedir(), "Library", "Caches", "ms-playwright");
  if (existsSync(cacheRoot)) {
    for (const kind of ["chromium-", "chromium_headless_shell-"]) {
      for (const entry of readdirSync(cacheRoot)
        .filter((n) => n.startsWith(kind))
        .sort()
        .reverse()) {
        for (const sub of readdirSync(join(cacheRoot, entry))) {
          for (const bin of ["Chromium", "chrome-headless-shell", "chrome"]) {
            const p1 = join(cacheRoot, entry, sub, bin);
            if (existsSync(p1)) return p1;
            const p2 = join(cacheRoot, entry, sub, `${bin}.app`, "Contents", "MacOS", bin);
            if (existsSync(p2)) return p2;
          }
        }
      }
    }
  }
  return null;
}

const browserPath = findBrowserExecutable();
let sharedBrowser: BrowserLike | null = null;
let browserDisplay: BrowserDisplay | null = null;
let cssCache = "";

beforeAll(async () => {
  if (!browserPath) return;
  const compiler = await compile('@import "tailwindcss";\n@import "./src/tokens/index.css";\n', {
    base: ROOT,
    loadStylesheet: async (id, base) => {
      let p: string;
      const rootReq = createRequire(join(ROOT, "package.json"));
      if (id === "tailwindcss") p = rootReq.resolve("tailwindcss/index.css");
      else if (id.startsWith("tailwindcss/")) p = rootReq.resolve(id);
      else p = resolve(base, id);
      return { path: p, content: readFileSync(p, "utf8"), base: dirname(p) };
    },
  });
  cssCache = compiler.build([
    "rounded-field",
    "bg-surface",
    "shadow-keycap",
    "border",
    "border-line",
    "font-mono",
    "text-xs",
    "text-ink-2",
  ]);
  const rootRequire = createRequire(join(ROOT, "package.json"));
  const fromLighthouse = createRequire(rootRequire.resolve("lighthouse"));
  const mod = fromLighthouse("puppeteer-core") as {
    default?: { launch(o: Record<string, unknown>): Promise<BrowserLike> };
    launch?: (o: Record<string, unknown>) => Promise<BrowserLike>;
  };
  const launcher = mod.default ?? (mod as { launch(o: Record<string, unknown>): Promise<BrowserLike> });
  browserDisplay = await startBrowserDisplay();
  sharedBrowser = await launcher.launch({
    executablePath: browserPath,
    headless: !browserDisplay.display,
    ...(browserDisplay.display ? { env: { ...process.env, DISPLAY: browserDisplay.display } } : {}),
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 60_000);

afterAll(async () => {
  if (sharedBrowser) await sharedBrowser.close();
  if (browserDisplay) await browserDisplay.stop();
}, 30_000);

async function analyzeBarShot(page: PageLike, b64: string) {
  return page.evaluate(async (imgData) => {
    const im = new Image();
    im.src = `data:image/png;base64,${imgData}`;
    await im.decode();
    const cv = document.createElement("canvas");
    cv.width = im.width;
    cv.height = im.height;
    const ctx = cv.getContext("2d")!;
    ctx.drawImage(im, 0, 0);
    const lum = (r: number, g: number, b: number) => {
      const f = (v: number) => {
        const c = v / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    // Center horizontal scanline away from rounded corners; one bulk readback.
    const row = ctx.getImageData(12, Math.floor(im.height / 2), im.width - 24, 1).data;
    let maxL = 0;
    let maxR = 0;
    for (let i = 0; i < row.length; i += 4) {
      const l = lum(row[i]!, row[i + 1]!, row[i + 2]!);
      if (l > maxL) maxL = l;
      if (row[i]! > maxR) maxR = row[i]!;
    }
    return { maxL, maxR };
  }, b64);
}

describe("real-browser skeleton sweep and Kbd passive depth", () => {
  it.skipIf(!browserPath)(
    "skeleton sweep actually paints a moving low-energy light band on all three tiers and goes fully static on idle, reduced motion and data-motion=off",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        await page.setViewport({ width: 600, height: 300, deviceScaleFactor: 1 });
        const clip = { x: 40, y: 40, width: 280, height: 28 };

        for (const [tier, cls] of [
          ["light", ""],
          ["dark", "dark"],
          ["black", "dark black"],
        ] as const) {
          await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
          const html = `<div id="region" aria-busy="true"><span id="sk" class="zjs-skeleton block" style="position:fixed;left:40px;top:40px;width:280px;height:28px;display:block;border-radius:6px"></span></div>`;
          await page.setContent(
            `<!doctype html><html class="${cls}"><head><style>${cssCache}</style></head><body style="margin:0;background:var(--bg)">${html}</body></html>`,
            { waitUntil: "load" },
          );

          // Active busy sweep: distinct painted bar pixels and transforms across samples (8 samples 220ms apart)
          const bedLum = await page.evaluate(() => {
            const el = document.getElementById("sk")!;
            const cv = document.createElement("canvas");
            cv.width = 1;
            cv.height = 1;
            const ctx = cv.getContext("2d")!;
            ctx.fillStyle = getComputedStyle(el).backgroundColor;
            ctx.fillRect(0, 0, 1, 1);
            const d = ctx.getImageData(0, 0, 1, 1).data;
            const f = (v: number) => {
              const c = v / 255;
              return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
            };
            return 0.2126 * f(d[0]!) + 0.7152 * f(d[1]!) + 0.0722 * f(d[2]!);
          });

          const shots: string[] = [];
          const maxLums: number[] = [];
          const maxRs: number[] = [];
          for (let i = 0; i < 8; i++) {
            const b64 = await page.screenshot({ encoding: "base64", clip });
            shots.push(b64);
            const info = await analyzeBarShot(page, b64);
            maxLums.push(info.maxL);
            maxRs.push(info.maxR);
            if (i < 7) await new Promise((r) => setTimeout(r, 220));
          }
          const distinctShots = new Set(shots).size;
          expect(distinctShots, `${tier} skeleton bar must visually change during active loading`).toBeGreaterThan(2);

          const overallMaxL = Math.max(...maxLums);
          const bedContrast = (overallMaxL + 0.05) / (bedLum + 0.05);
          expect(bedContrast, `${tier} sweep peak is a light lift over --surface-2 bed`).toBeGreaterThan(1.03);
          expect(bedContrast, `${tier} sweep peak stays low-energy vs bed (no glare)`).toBeLessThan(1.35);
          if (tier === "light") expect(Math.max(...maxRs), "light sweep never hits white glare").toBeLessThan(254);

          const activeName = await page.evaluate(() => {
            const el = document.getElementById("sk")!;
            const cs = getComputedStyle(el, "::after");
            return {
              name: cs.animationName,
              opacity: cs.opacity,
              pointer: cs.pointerEvents,
              timing: cs.animationTimingFunction,
              dur: cs.animationDuration,
            };
          });
          expect(activeName).toEqual({
            name: "zjs-skeleton-sweep",
            opacity: "1",
            pointer: "none",
            timing: "linear",
            dur: "1.6s",
          });

          // Idle region [aria-busy="false"] stops animation and hides ::after band completely
          await page.evaluate(() => document.getElementById("region")!.setAttribute("aria-busy", "false"));
          const idleState = await settleSkeletonState(page);
          expect(idleState).toEqual({ name: "none", opacity: "0" });
          const i1 = await page.screenshot({ encoding: "base64", clip });
          await new Promise((r) => setTimeout(r, 350));
          const i2 = await page.screenshot({ encoding: "base64", clip });
          expect(i1).toBe(i2);

          // Reduced motion stops sweep even inside aria-busy="true"
          await page.evaluate(() => document.getElementById("region")!.setAttribute("aria-busy", "true"));
          await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
          const rmState = await settleSkeletonState(page);
          expect(rmState).toEqual({ name: "none", opacity: "0" });
          const r1 = await page.screenshot({ encoding: "base64", clip });
          await new Promise((r) => setTimeout(r, 350));
          const r2 = await page.screenshot({ encoding: "base64", clip });
          expect(r1).toBe(r2);

          // MotionProvider data-motion="off" gate stops sweep with motion allowed in OS
          await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
          await page.evaluate(() => document.documentElement.setAttribute("data-motion", "off"));
          const offState = await settleSkeletonState(page);
          expect(offState).toEqual({ name: "none", opacity: "0" });

          // Restore aria-busy=true after clearing data-motion -> sweep resumes
          await page.evaluate(() => document.documentElement.removeAttribute("data-motion"));
          const resumed = await page.evaluate(
            () => getComputedStyle(document.getElementById("sk")!, "::after").animationName,
          );
          expect(resumed).toBe("zjs-skeleton-sweep");
        }
      } finally {
        await page.close();
      }
    },
    60_000,
  );

  it.skipIf(!browserPath)(
    "Kbd paints --surface key face with --shadow-keycap lip depth and never transforms on hover/press",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        await page.setViewport({ width: 500, height: 300, deviceScaleFactor: 1 });
        for (const [tier, cls] of [
          ["light", ""],
          ["dark", "dark"],
          ["black", "dark black"],
        ] as const) {
          await page.setContent(
            `<!doctype html><html class="${cls}"><head><style>${cssCache}</style></head><body style="margin:0;background:var(--bg)"><kbd id="k" class="rounded-field bg-surface border border-line shadow-keycap font-mono text-xs text-ink-2" style="position:fixed;left:50px;top:50px;padding:2px 6px;display:inline-flex">ESC</kbd></body></html>`,
            { waitUntil: "load" },
          );
          const read = () =>
            page.evaluate(() => {
              const el = document.getElementById("k")!;
              const cs = getComputedStyle(el);
              return {
                bg: cs.backgroundColor,
                color: cs.color,
                shadow: cs.boxShadow,
                transform: cs.transform,
                scale: cs.scale,
                cursor: cs.cursor,
              };
            });
          const rest = await read();
          await page.mouse.move(58, 58);
          await page.mouse.down();
          await new Promise((r) => setTimeout(r, 120));
          const pressed = await read();
          await page.mouse.up();
          const nums = (s: string) => (s.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
          expect(rest.shadow, tier).not.toBe("none");
          expect(pressed.shadow).toBe(rest.shadow);
          expect(pressed.transform).toBe(rest.transform);
          expect(pressed.scale).toBe(rest.scale);
          expect(rest.cursor).not.toBe("pointer");
          expect(contrastRgb(nums(rest.color), nums(rest.bg)), `${tier} Kbd legend contrast`).toBeGreaterThanOrEqual(
            4.5,
          );
        }
      } finally {
        await page.close();
      }
    },
    60_000,
  );
});
