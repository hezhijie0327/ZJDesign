import { existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { compile } from "tailwindcss";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { Segmented } from "../src/elements/Segmented/Segmented.tsx";
import * as fragments from "../src/styles/fragments.ts";

const ROOT = process.cwd();
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

afterEach(() => {
  cleanup();
});

describe("Segmented concentric radius relationship (unit)", () => {
  it("applies inner radius = outer - inset on selected AND idle options for md & sm, with zero rounded-full on options and unchanged exports", () => {
    const opts = [
      { value: "en", label: "EN" },
      { value: "zh", label: "中文" },
      { value: "ja", label: "日本語" },
    ];
    const { container, rerender } = render(
      <Segmented value="en" options={opts} onChange={() => {}} label="Language" />,
    );
    const group = container.querySelector('[role="radiogroup"]') as HTMLElement;

    // md tray unchanged: rounded-field (10.5px) + p-1 (4px inset)
    expect(group.classList.contains("rounded-field")).toBe(true);
    expect(group.classList.contains("p-1")).toBe(true);
    expect(group.classList.contains("rounded-full")).toBe(false);
    const mdRadios = [...group.querySelectorAll<HTMLElement>('[role="radio"]')];
    expect(mdRadios).toHaveLength(3);
    for (const radio of mdRadios) {
      expect(radio.classList.contains("rounded-md")).toBe(true); // 6.5px = 10.5 - 4
      expect(radio.classList.contains("rounded-full")).toBe(false);
      for (const cls of radio.className.split(/\s+/)) {
        expect(cls).not.toContain("rounded-full"); // also no hover:rounded-full etc.
      }
      expect(radio.classList.contains("h-7")).toBe(true); // hit-area height unchanged
      expect(radio.classList.contains("px-3")).toBe(true);
    }
    const selMd = mdRadios[0]!;
    expect(selMd.classList.contains("ink-stamp")).toBe(true);
    expect(selMd.classList.contains("bg-accent-strong")).toBe(true);
    expect(selMd.classList.contains("text-accent-contrast")).toBe(true);
    expect(selMd.classList.contains("shadow-card")).toBe(true);
    expect(selMd.style.getPropertyValue("--stamp-sheen")).toBe("0");
    expect(selMd.style.getPropertyValue("--sheen-alpha")).toBe("0");
    const idleMd = mdRadios[1]!;
    expect(idleMd.classList.contains("ink-stamp")).toBe(false);

    // Switch selection via click: newly selected & newly idle both keep concentric radius
    fireEvent.click(idleMd);
    rerender(<Segmented value="zh" options={opts} onChange={() => {}} label="Language" />);
    const afterMd = [...group.querySelectorAll<HTMLElement>('[role="radio"]')];
    expect(afterMd[1]!.classList.contains("rounded-md")).toBe(true);
    expect(afterMd[1]!.classList.contains("ink-stamp")).toBe(true);
    expect(afterMd[0]!.classList.contains("rounded-md")).toBe(true);
    expect(afterMd[0]!.classList.contains("ink-stamp")).toBe(false);

    // sm tray unchanged: rounded-md (6.5px) + p-0.5 (2px inset); options exact 4.5px via token calc
    rerender(<Segmented value="en" size="sm" options={opts} onChange={() => {}} label="Language" />);
    const smGroup = container.querySelector('[role="radiogroup"]') as HTMLElement;
    expect(smGroup.classList.contains("rounded-md")).toBe(true);
    expect(smGroup.classList.contains("p-0.5")).toBe(true);
    expect(smGroup.classList.contains("rounded-field")).toBe(false);
    for (const radio of smGroup.querySelectorAll<HTMLElement>('[role="radio"]')) {
      expect(radio.classList.contains("rounded-[calc(var(--radius-md)-2px)]")).toBe(true);
      expect(radio.classList.contains("rounded-full")).toBe(false);
      expect(radio.classList.contains("h-6")).toBe(true);
      expect(radio.classList.contains("px-2.5")).toBe(true);
    }

    // Exported fragments stay untouched (rounded-full removed only by local cn merge)
    expect(fragments.SEGMENT).toContain("rounded-full");
    expect(fragments.SEGMENT_ITEM).toContain("rounded-full");
    expect(fragments.SEGMENT_ITEM_ON).toContain("rounded-full");
    expect(fragments.SEGMENT_ITEM_OFF).toContain("rounded-full");
  });

  it("keeps APG roving Tab / Arrow key selection & focus behavior unchanged", () => {
    const onChange = vi.fn();
    render(
      <Segmented
        value="en"
        options={[
          { value: "en", label: "EN" },
          { value: "zh", label: "中文" },
        ]}
        onChange={onChange}
        label="Language"
      />,
    );
    const en = screen.getByRole("radio", { name: "EN" });
    const zh = screen.getByRole("radio", { name: "中文" });
    expect(en.tabIndex).toBe(0);
    expect(zh.tabIndex).toBe(-1);
    en.focus();
    fireEvent.keyDown(en, { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith("zh");
    expect(document.activeElement).toBe(zh);
  });
});

/* ── Real-browser Chrome geometry + before/after close-up evidence ───────── */

interface ElHandle {
  screenshot(opts: { path: string }): Promise<unknown>;
}
interface PageLike {
  $(selector: string): Promise<ElHandle | null>;
  close(): Promise<void>;
  setViewport(opts: { width: number; height: number; deviceScaleFactor?: number }): Promise<void>;
  setContent(html: string, opts?: { waitUntil?: string }): Promise<void>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  on(event: string, cb: (...args: never[]) => void): void;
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
const EVIDENCE_DIR = process.env.ZJ_SEG_EVIDENCE_DIR ?? join(ROOT, "node_modules/.cache/zj-seg-concentric-evidence");

let sharedBrowser: BrowserLike | null = null;
let cssBundle = "";

const WIDE_LABELS = ["News & sources", "Community discussions", "Academic papers", "Open repositories"];
const TWO_ROW_LABELS = ["News & sources", "Discussions", "Papers", "Repos"];

interface SpecDef {
  key: string;
  size: "md" | "sm";
  labels: string[];
  boxW?: number;
  expectedRows: number;
  expectedTrayH: number;
}

const SPECS: SpecDef[] = [
  { key: "lang-md", size: "md", labels: ["EN", "中文"], expectedRows: 1, expectedTrayH: 36 },
  { key: "lang-sm", size: "sm", labels: ["EN", "中文"], expectedRows: 1, expectedTrayH: 28 },
  { key: "md-1row", size: "md", labels: ["Quick", "Pro"], boxW: 324, expectedRows: 1, expectedTrayH: 36 },
  { key: "md-2row", size: "md", labels: TWO_ROW_LABELS, boxW: 324, expectedRows: 2, expectedTrayH: 66 },
  { key: "md-4row", size: "md", labels: WIDE_LABELS, boxW: 230, expectedRows: 4, expectedTrayH: 126 },
  { key: "sm-1row", size: "sm", labels: ["Quick", "Pro"], boxW: 324, expectedRows: 1, expectedTrayH: 28 },
  { key: "sm-2row", size: "sm", labels: TWO_ROW_LABELS, boxW: 324, expectedRows: 2, expectedTrayH: 54 },
  { key: "sm-4row", size: "sm", labels: WIDE_LABELS, boxW: 230, expectedRows: 4, expectedTrayH: 106 },
];

function specHtml(s: SpecDef): string {
  const html = render(
    <Segmented
      value={s.labels[0]!}
      size={s.size}
      options={s.labels.map((l) => ({ value: l, label: l }))}
      onChange={() => {}}
      label={s.key}
    />,
  ).container.innerHTML;
  cleanup();
  return html;
}

beforeAll(async () => {
  mkdirSync(EVIDENCE_DIR, { recursive: true });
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
  const tokens = new Set<string>([
    "rounded-field",
    "rounded-md",
    "rounded-[calc(var(--radius-md)-2px)]",
    "rounded-full",
    "ink-stamp",
    "bg-surface-2",
    "bg-accent-strong",
  ]);
  for (const s of SPECS) {
    for (const m of specHtml(s).matchAll(/class="([^"]+)"/g)) {
      for (const t of m[1]!.split(/\s+/)) if (t) tokens.add(t);
    }
  }
  for (const f of [fragments.SEGMENT, fragments.SEGMENT_ITEM, fragments.SEGMENT_ITEM_ON, fragments.SEGMENT_ITEM_OFF]) {
    for (const t of f.split(/\s+/)) if (t) tokens.add(t);
  }
  cssBundle = compiler.build([...tokens]);

  const rootRequire = createRequire(join(ROOT, "package.json"));
  const fromLighthouse = createRequire(rootRequire.resolve("lighthouse"));
  const mod = fromLighthouse("puppeteer-core") as {
    default?: { launch(o: Record<string, unknown>): Promise<BrowserLike> };
    launch?: (o: Record<string, unknown>) => Promise<BrowserLike>;
  };
  const launcher = mod.default ?? (mod as { launch(o: Record<string, unknown>): Promise<BrowserLike> });
  sharedBrowser = await launcher.launch({
    executablePath: browserPath,
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 60_000);

afterAll(async () => {
  if (sharedBrowser) await sharedBrowser.close();
}, 30_000);

function pageHtml(tier: "light" | "dark" | "black"): string {
  const cls = tier === "light" ? "" : tier === "dark" ? "dark" : "dark black";
  const cards = SPECS.map((s, i) => {
    const top = i * 230 + 12;
    return `<div data-card="${s.key}" style="position:absolute;left:12px;top:${top}px;width:356px;padding:12px;background:var(--surface);border:1px solid var(--line);border-radius:12px"><div data-box="${s.key}"${s.boxW ? ` style="width:${s.boxW}px"` : ""}>${specHtml(s)}</div></div>`;
  }).join("\n");
  return `<!doctype html><html class="${cls}"><head><meta charset="utf-8"><style>${cssBundle}</style></head><body style="margin:0;background:var(--bg);min-height:1200px">${cards}</body></html>`;
}

interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

async function measureAll(page: PageLike, ellipticalOverride: boolean) {
  return page.evaluate((overrideEllipses) => {
    const out: Array<{
      key: string;
      radius: number;
      pad: number;
      w: number;
      h: number;
      rows: number;
      optionRadii: number[][];
      borderRadiusStrings: string[];
      optHeights: number[];
      optLayoutBoxes: RectBox[];
      trayLayoutBox: RectBox;
      minSdfClearance: number;
      leftInset: number;
      topInset: number;
    }> = [];
    for (const card of document.querySelectorAll<HTMLElement>("[data-card]")) {
      const key = card.getAttribute("data-card")!;
      const tray = card.querySelector('[role="radiogroup"]') as HTMLElement;
      const opts = [...tray.querySelectorAll<HTMLElement>('[role="radio"]')];
      if (overrideEllipses) {
        for (const o of opts) o.style.borderRadius = "9999px";
      } else {
        for (const o of opts) o.style.borderRadius = "";
      }
      const tcs = getComputedStyle(tray);
      const tr = tray.getBoundingClientRect();
      const R = Math.min(Number.parseFloat(tcs.borderTopLeftRadius) || 0, tr.width / 2, tr.height / 2);
      const pad = Number.parseFloat(tcs.paddingLeft) || 0;
      const sdf = (x: number, y: number, w: number, h: number, rad: number) => {
        const qx = Math.abs(x - w / 2) - (w / 2 - rad);
        const qy = Math.abs(y - h / 2) - (h / 2 - rad);
        return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad;
      };
      let minSdfClearance = Infinity;
      const optionRadii: number[][] = [];
      const borderRadiusStrings: string[] = [];
      const optHeights: number[] = [];
      const optLayoutBoxes: RectBox[] = [];
      for (const o of opts) {
        const ocs = getComputedStyle(o);
        const or = o.getBoundingClientRect();
        const rCorners = [
          Number.parseFloat(ocs.borderTopLeftRadius) || 0,
          Number.parseFloat(ocs.borderTopRightRadius) || 0,
          Number.parseFloat(ocs.borderBottomRightRadius) || 0,
          Number.parseFloat(ocs.borderBottomLeftRadius) || 0,
        ];
        optionRadii.push(rCorners);
        borderRadiusStrings.push(ocs.borderRadius);
        optHeights.push(or.height);
        optLayoutBoxes.push({ left: or.left - tr.left, top: or.top - tr.top, width: or.width, height: or.height });
        const ox = or.left - tr.left;
        const oy = or.top - tr.top;
        const w = or.width;
        const h = or.height;
        const rOpt = Math.min(rCorners[0]!, w / 2, h / 2);
        for (let k = 0; k <= 40; k++) {
          const t = k / 40;
          const pts: Array<[number, number]> = [
            [ox + rOpt + (w - 2 * rOpt) * t, oy],
            [ox + w, oy + rOpt + (h - 2 * rOpt) * t],
            [ox + w - rOpt - (w - 2 * rOpt) * t, oy + h],
            [ox, oy + h - rOpt - (h - 2 * rOpt) * t],
          ];
          for (const [px, py] of pts) {
            const c = -sdf(px, py, tr.width, tr.height, R);
            if (c < minSdfClearance) minSdfClearance = c;
          }
        }
        const arcs: Array<[number, number, number, number]> = [
          [ox + rOpt, oy + rOpt, Math.PI, Math.PI * 1.5],
          [ox + w - rOpt, oy + rOpt, Math.PI * 1.5, Math.PI * 2],
          [ox + w - rOpt, oy + h - rOpt, 0, Math.PI * 0.5],
          [ox + rOpt, oy + h - rOpt, Math.PI * 0.5, Math.PI],
        ];
        for (const [cx, cy, a0, a1] of arcs) {
          for (let k = 0; k <= 40; k++) {
            const a = a0 + ((a1 - a0) * k) / 40;
            const c = -sdf(cx + rOpt * Math.cos(a), cy + rOpt * Math.sin(a), tr.width, tr.height, R);
            if (c < minSdfClearance) minSdfClearance = c;
          }
        }
      }
      out.push({
        key,
        radius: R,
        pad,
        w: tr.width,
        h: tr.height,
        rows: new Set(opts.map((o) => Math.round(o.getBoundingClientRect().top))).size,
        optionRadii,
        borderRadiusStrings,
        optHeights,
        optLayoutBoxes,
        trayLayoutBox: { left: 0, top: 0, width: tr.width, height: tr.height },
        minSdfClearance,
        leftInset: Math.min(...opts.map((o) => o.getBoundingClientRect().left)) - tr.left,
        topInset: Math.min(...opts.map((o) => o.getBoundingClientRect().top)) - tr.top,
      });
    }
    return out;
  }, ellipticalOverride);
}

describe("Segmented concentric radii — real Chrome geometry & Language close-ups", () => {
  it.skipIf(!browserPath)(
    "inner radius = outer - inset on selected & idle options, no ellipses, unchanged tray rows/hit-area boxes and >= inset clearance across 1440/390 light/dark/black",
    async () => {
      const page = await sharedBrowser!.newPage();
      const errors: string[] = [];
      page.on("pageerror", (...args: never[]) => errors.push(String(args[0])));
      page.on("console", (...args: never[]) => {
        const m = args[0] as unknown as { type(): string; text(): string };
        if (m.type() === "error") errors.push(m.text());
      });
      try {
        for (const vp of [
          { width: 1440, height: 1000, tag: "1440" },
          { width: 390, height: 844, tag: "390" },
        ]) {
          await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 3 });
          for (const tier of ["light", "dark", "black"] as const) {
            await page.setContent(pageHtml(tier), { waitUntil: "load" });
            await page.evaluate(() => {
              document.documentElement.style.scrollBehavior = "auto";
              window.scrollTo(0, 0);
            });
            await sleep(150);

            // Measure AFTER (concentric) then BEFORE (9999px ellipse override) on identical DOM to compare layout boxes
            const after = await measureAll(page, false);
            const before = await measureAll(page, true);
            await page.evaluate(() => {
              for (const o of document.querySelectorAll<HTMLElement>('[role="radio"]')) o.style.borderRadius = "";
            });

            for (const spec of SPECS) {
              const a = after.find((r) => r.key === spec.key)!;
              const b = before.find((r) => r.key === spec.key)!;
              const label = `${spec.key} [${tier}/${vp.tag}]`;

              // Outer tray geometry, row count & hit-area boxes identical to before (ellipse style)
              expect(a.h, `${label} tray height unchanged`).toBe(spec.expectedTrayH);
              expect(a.rows, `${label} row count unchanged`).toBe(spec.expectedRows);
              expect(a.trayLayoutBox, `${label} tray layout box identical before/after`).toEqual(b.trayLayoutBox);
              expect(a.optLayoutBoxes, `${label} option hit-area layout boxes identical before/after`).toEqual(
                b.optLayoutBoxes,
              );
              for (const oh of a.optHeights) {
                expect(oh, `${label} option height unchanged (h-7=28 md / h-6=24 sm)`).toBe(
                  spec.size === "sm" ? 24 : 28,
                );
              }

              // Outer radius & inset unchanged
              const outerExpected = spec.size === "sm" ? 6.5 : 10.5;
              const padExpected = spec.size === "sm" ? 2 : 4;
              const innerExpected = spec.size === "sm" ? 4.5 : 6.5;
              expect(a.radius, `${label} tray radius`).toBeCloseTo(outerExpected, 2);
              expect(a.pad, `${label} tray padding`).toBeCloseTo(padExpected, 2);

              // Concentric radius relationship & zero ellipses on every option (selected & idle)
              const concentricDelta = a.radius - a.pad - a.optionRadii[0]![0]!; // inner = outer - inset
              expect(Math.abs(concentricDelta), `${label} concentric inner = outer - inset`).toBeLessThanOrEqual(0.01);
              for (let i = 0; i < a.optionRadii.length; i++) {
                for (const r of a.optionRadii[i]!) {
                  expect(r, `${label} option ${i} corner radius`).toBeCloseTo(innerExpected, 2);
                }
                expect(a.borderRadiusStrings[i], `${label} option ${i} non-elliptical borderRadius`).not.toContain("/");
                expect(a.optionRadii[i]![0]!, `${label} not full ellipse`).toBeLessThan(a.optHeights[i]! / 2 - 4);
              }

              // Same inset placement & >= padding clearance
              expect(a.leftInset, `${label} left inset = padding`).toBeCloseTo(padExpected, 1);
              expect(a.topInset, `${label} top inset = padding`).toBeCloseTo(padExpected, 1);
              expect(a.minSdfClearance, `${label} SDF min clearance >= padding`).toBeGreaterThanOrEqual(
                padExpected - 0.1,
              );
            }

            // Overflow check
            expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

            // Close-up evidence (3x device pixels) — Language example BEFORE (ellipse override) & AFTER, plus multi-row AFTER
            for (const key of ["lang-md", "lang-sm", "md-2row", "md-4row", "sm-2row", "sm-4row"]) {
              // BEFORE close-up with elliptical option override
              await page.evaluate((k) => {
                const card = document.querySelector(`[data-card="${k}"]`) as HTMLElement;
                card.scrollIntoView({ block: "center", behavior: "instant" });
                window.scrollBy(0, 0);
                if (k === "lang-md" || k === "lang-sm") {
                  for (const o of card.querySelectorAll<HTMLElement>('[role="radio"]')) o.style.borderRadius = "9999px";
                }
              }, key);
              await sleep(120);
              if (key === "lang-md" || key === "lang-sm") {
                const beforeHandle = await page.$(`[data-card="${key}"]`);
                await beforeHandle!.screenshot({
                  path: join(EVIDENCE_DIR, `before-${key}-elliptical-${tier}-${vp.tag}-closeup.png`),
                });
              }

              // AFTER close-up (committed concentric radii)
              await page.evaluate((k) => {
                const card = document.querySelector(`[data-card="${k}"]`) as HTMLElement;
                for (const o of card.querySelectorAll<HTMLElement>('[role="radio"]')) o.style.borderRadius = "";
              }, key);
              await sleep(80);
              const afterHandle = await page.$(`[data-card="${key}"]`);
              await afterHandle!.screenshot({
                path: join(EVIDENCE_DIR, `after-${key}-concentric-${tier}-${vp.tag}-closeup.png`),
              });
            }
          }
        }
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    120_000,
  );
});
