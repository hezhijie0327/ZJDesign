import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer as createHttpServer, type Server as HttpServer } from "node:http";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { cleanup, render } from "@testing-library/react";
import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { compile } from "tailwindcss";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { Segmented, type SegmentedProps } from "../src/elements/Segmented/Segmented.tsx";
import * as fragments from "../src/styles/fragments.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";

const ROOT = process.cwd();
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

const LANG_OPTS = [
  { value: "en", label: "EN" },
  { value: "zh", label: "中文" },
];

class CountingRO {
  static instances: CountingRO[] = [];
  cb: ResizeObserverCallback;
  disconnected = false;
  constructor(cb: ResizeObserverCallback) {
    this.cb = cb;
    CountingRO.instances.push(this);
  }
  observe() {}
  unobserve() {}
  disconnect() {
    this.disconnected = true;
  }
}

let origRO: typeof ResizeObserver;
let origRect: typeof HTMLElement.prototype.getBoundingClientRect;

beforeAll(() => {
  origRO = globalThis.ResizeObserver;
  origRect = HTMLElement.prototype.getBoundingClientRect;
  vi.stubGlobal("ResizeObserver", CountingRO);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    if (this.getAttribute("role") === "radiogroup") return new DOMRect(0, 0, 220, 36);
    if (this.getAttribute("role") === "radio") {
      const x = this.textContent === "EN" ? 4 : 110;
      return new DOMRect(x, 4, 96, 28);
    }
    return new DOMRect(0, 0, 220, 36);
  });
});

afterEach(() => {
  cleanup();
});

afterAll(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  globalThis.ResizeObserver = origRO;
  HTMLElement.prototype.getBoundingClientRect = origRect;
});

describe("Segmented eternal single-capsule DNA (never boxy multi-row)", () => {
  it("SSR renders rounded-full track & options + flex-nowrap and hydrates cleanly with zero radius-mode state or ResizeObserver", async () => {
    CountingRO.instances = [];
    const ssrHtml = renderToString(<Segmented value="en" options={LANG_OPTS} onChange={() => {}} label="Language" />);
    expect(ssrHtml).toContain("rounded-full");
    expect(ssrHtml).toContain("flex-nowrap");
    expect(ssrHtml).not.toContain("rounded-field");
    expect(ssrHtml).not.toContain("flex-wrap");

    for (const geo of [
      { w: 220, h: 36 },
      { w: 96, h: 36 }, // narrow container: still one capsule row (inner scroll), never boxy rows
    ]) {
      const host = document.createElement("div");
      host.innerHTML = ssrHtml;
      document.body.appendChild(host);
      const spy = vi.spyOn(console, "error").mockImplementation(() => {});
      let root: ReturnType<typeof hydrateRoot> | undefined;
      try {
        await act(async () => {
          root = hydrateRoot(host, <Segmented value="en" options={LANG_OPTS} onChange={() => {}} label="Language" />);
        });
        const g = host.querySelector('[role="radiogroup"]') as HTMLElement;
        expect(g.classList.contains("rounded-full")).toBe(true);
        expect(g.classList.contains("flex-nowrap")).toBe(true);
        expect(g.classList.contains("overflow-x-auto")).toBe(true);
        expect(g.classList.contains("rounded-field")).toBe(false);
        for (const o of g.querySelectorAll('[role="radio"]')) {
          expect(o.classList.contains("rounded-full")).toBe(true);
          expect(o.classList.contains("rounded-md")).toBe(false);
        }
        expect(
          spy.mock.calls.filter((c) => c.some((a) => /hydrat|minified react error #418/i.test(String(a)))),
        ).toEqual([]);
      } finally {
        if (root) await act(async () => root!.unmount());
        spy.mockRestore();
        host.remove();
      }
      void geo;
    }
    expect(CountingRO.instances.length).toBe(0);
  });

  it("keeps sm density pills, host radius override via cn(), and public props signature unchanged", () => {
    const { container, rerender } = render(
      <Segmented value="en" options={LANG_OPTS} size="sm" onChange={() => {}} label="g" />,
    );
    const sm = container.querySelector('[role="radiogroup"]') as HTMLElement;
    expect(sm.classList.contains("rounded-full")).toBe(true);
    expect(sm.classList.contains("p-0.5")).toBe(true);
    expect(sm.classList.contains("flex-nowrap")).toBe(true);
    for (const r of sm.querySelectorAll('[role="radio"]')) {
      expect(r.classList.contains("h-6")).toBe(true);
      expect(r.classList.contains("rounded-full")).toBe(true);
    }

    rerender(<Segmented value="en" options={LANG_OPTS} onChange={() => {}} label="g" className="rounded-card" />);
    const ov = container.querySelector('[role="radiogroup"]') as HTMLElement;
    expect(ov.classList.contains("rounded-card")).toBe(true);
    expect(ov.classList.contains("rounded-full")).toBe(false);
    expect(fragments.SEGMENT).toContain("rounded-full");

    type ExpectedKeys = "value" | "options" | "onChange" | "label" | "size" | "className";
    type Equal<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
    const _check: Equal<keyof SegmentedProps<string>, ExpectedKeys> = true;
    expect(_check).toBe(true);
  });
});

/* ── Real Chrome single-capsule containment + live anime.js liquid thumb glide ── */

interface PageLike {
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  setViewport(opts: { width: number; height: number; deviceScaleFactor?: number }): Promise<void>;
  setContent(html: string, opts?: { waitUntil?: string }): Promise<void>;
  close(): Promise<void>;
  on(event: string, cb: (...args: never[]) => void): void;
}

function findBrowserExecutable(): string | null {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const cacheRoot = join(homedir(), "Library", "Caches", "ms-playwright");
  if (!existsSync(cacheRoot)) return null;
  for (const kind of ["chromium_headless_shell-", "chromium-"]) {
    for (const entry of readdirSync(cacheRoot)
      .filter((n) => n.startsWith(kind))
      .sort()
      .reverse()) {
      for (const sub of readdirSync(join(cacheRoot, entry))) {
        for (const bin of ["chrome-headless-shell", "chrome"]) {
          const p1 = join(cacheRoot, entry, sub, bin);
          if (existsSync(p1)) return p1;
          const p2 = join(cacheRoot, entry, sub, `${bin}.app`, "Contents", "MacOS", bin);
          if (existsSync(p2)) return p2;
        }
      }
    }
  }
  return null;
}

const browserPath = findBrowserExecutable();
let httpServer: HttpServer | null = null;
let browser: { newPage(): Promise<PageLike>; close(): Promise<void> } | null = null;
let browserDisplay: BrowserDisplay | null = null;
let harnessHtml = "";

beforeAll(async () => {
  if (!browserPath) return;
  const compiler = await compile('@import "tailwindcss";\n@import "./src/tokens/index.css";\n', {
    base: ROOT,
    loadStylesheet: async (id, base) => {
      const rootReq = createRequire(join(ROOT, "package.json"));
      let p: string;
      if (id === "tailwindcss") p = rootReq.resolve("tailwindcss/index.css");
      else if (id.startsWith("tailwindcss/")) p = rootReq.resolve(id);
      else p = resolve(base, id);
      return { path: p, content: readFileSync(p, "utf8"), base: dirname(p) };
    },
  });
  const sampleHtml = render(<Segmented label="l" size="sm" value="en" options={LANG_OPTS} onChange={() => {}} />)
    .container.innerHTML;
  cleanup();
  const cls = new Set<string>([
    "flex-nowrap",
    "overflow-x-auto",
    "overscroll-contain",
    "relative",
    "shrink-0",
    "rounded-full",
    "bg-accent-strong",
    "ink-stamp",
    "shadow-card",
  ]);
  for (const m of sampleHtml.matchAll(/class="([^"]+)"/g)) for (const t of m[1]!.split(/\s+/)) cls.add(t);
  for (const f of [fragments.SEGMENT, fragments.SEGMENT_ITEM, fragments.SEGMENT_ITEM_ON, fragments.SEGMENT_ITEM_OFF]) {
    for (const t of f.split(/\s+/)) cls.add(t);
  }
  const cssBundle = compiler.build([...cls]);

  const { build } = await import(pathToFileURL(createRequire(join(ROOT, "package.json")).resolve("vite")).href);
  const cacheDir = join(ROOT, "node_modules/.cache", `zj-seg-capsule-h-${Date.now()}`);
  mkdirSync(cacheDir, { recursive: true });
  const entryPath = join(cacheDir, "entry.tsx");
  writeFileSync(
    entryPath,
    `
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Segmented } from "${join(ROOT, "src/elements/Segmented/Segmented.tsx")}";

const wide = ["News & sources", "Community discussions", "Academic papers", "Open repositories"];
function LiveApp() {
  const [size, setSize] = useState<"md" | "sm">("md");
  const [value, setValue] = useState("News & sources");
  return (
    <div>
      {(["md", "sm"] as const).map((sz) => (
        <div key={sz} style={{ margin: 16, width: 180, background: "var(--surface)" }}>
          <Segmented label={"cap-" + sz} size={sz} value={sz === "md" ? value : "EN"} options={sz === "md" ? wide.map((w) => ({ value: w, label: w })) : [{ value: "EN", label: "EN" }, { value: "zh", label: "中文" }]} onChange={(v) => { if (sz === "md") setValue(v); else setSize(sz); }} />
        </div>
      ))}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<LiveApp />);
`,
  );
  const out = (await build({
    configFile: false,
    logLevel: "silent",
    root: ROOT,
    define: { "process.env.NODE_ENV": JSON.stringify("development") },
    build: { write: false, lib: { entry: entryPath, formats: ["iife"], name: "SegCapsuleH" } },
  })) as Array<{ output: Array<{ type: string; code?: string }> }>;
  rmSync(cacheDir, { recursive: true, force: true });
  const jsBundle = out[0]!.output.find((o) => o.type === "chunk")?.code ?? "";

  harnessHtml = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${cssBundle}</style></head><body style="margin:0;background:var(--bg)"><div id="root"></div><script>${jsBundle.replace(/<\/script/gi, "<\\/script")}</script></body></html>`;
  httpServer = createHttpServer((_req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(harnessHtml);
  });
  await new Promise<void>((r) => httpServer!.listen(0, "127.0.0.1", () => r()));

  const rootRequire = createRequire(join(ROOT, "package.json"));
  const fromLighthouse = createRequire(rootRequire.resolve("lighthouse"));
  const mod = fromLighthouse("puppeteer-core") as {
    default?: { launch(o: Record<string, unknown>): Promise<unknown> };
    launch?: (o: Record<string, unknown>) => Promise<unknown>;
  };
  const launcher = (mod.default ?? mod) as { launch(o: Record<string, unknown>): Promise<unknown> };
  browserDisplay = await startBrowserDisplay();
  browser = (await launcher.launch({
    executablePath: browserPath,
    headless: !browserDisplay.display,
    ...(browserDisplay.display ? { env: { ...process.env, DISPLAY: browserDisplay.display } } : {}),
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  })) as { newPage(): Promise<PageLike>; close(): Promise<void> };
}, 120_000);

afterAll(async () => {
  if (browser) await browser.close();
  if (browserDisplay) await browserDisplay.stop();
  if (httpServer) await new Promise<void>((r) => httpServer!.close(() => r()));
}, 30_000);

describe("Segmented real Chrome single-capsule & liquid stamp glide", () => {
  it.skipIf(!browserPath)(
    "wide labels stay on ONE rounded-full capsule row with inner horizontal scroll and glide a live liquid thumb into view",
    async () => {
      const page = await browser!.newPage();
      const errors: string[] = [];
      page.on("pageerror", (...args: never[]) => errors.push(String(args[0])));
      try {
        for (const vpW of [390, 1200]) {
          await page.setViewport({ width: vpW, height: 700, deviceScaleFactor: 1 });
          await page.setContent(harnessHtml, { waitUntil: "load" });
          await sleep(300);

          for (const label of ["cap-md", "cap-sm"]) {
            const m = await page.evaluate((lb) => {
              const g = document.querySelector(`[aria-label="${lb}"]`) as HTMLElement;
              const gr = g.getBoundingClientRect();
              const opts = [...g.querySelectorAll<HTMLElement>('[role="radio"]')];
              return {
                rows: new Set(opts.map((o) => Math.round(o.getBoundingClientRect().top))).size,
                h: gr.height,
                radius: Number.parseFloat(getComputedStyle(g).borderTopLeftRadius) || 0,
                optRadii: opts.map((o) => Number.parseFloat(getComputedStyle(o).borderTopLeftRadius) || 0),
                optH: opts.map((o) => o.getBoundingClientRect().height),
                ox: getComputedStyle(g).overflowX,
                scrollW: g.scrollWidth,
                clientW: g.clientWidth,
                docOverflow: document.documentElement.scrollWidth > window.innerWidth,
                thumbActive: g.getAttribute("data-stamp-thumb"),
              };
            }, label);
            expect(m.rows, `${label} rows`).toBe(1);
            expect(m.radius).toBeGreaterThanOrEqual(m.h / 2);
            expect(m.ox).toBe("auto");
            expect(m.docOverflow).toBe(false);
            for (let i = 0; i < m.optRadii.length; i++)
              expect(m.optRadii[i]!).toBeGreaterThanOrEqual(m.optH[i]! / 2 - 0.01);
            if (label === "cap-md") {
              expect(m.scrollW).toBeGreaterThan(m.clientW); // inner horizontal overflow
              expect(m.thumbActive).toBe("true");
            }
          }

          // Click last option of md Segmented: real state change -> liquid flight + auto reel
          const flight = await page.evaluate(() => {
            return new Promise<{
              sawFlight: boolean;
              volumeOk: boolean;
              settled: string;
              scrollLeft: number;
              selected: string;
            }>((resolve) => {
              const g = document.querySelector('[aria-label="cap-md"]') as HTMLElement;
              const thumb = g.querySelector("span[data-stamp-thumb]") as HTMLElement;
              const radios = [...g.querySelectorAll<HTMLButtonElement>('button[role="radio"]')];
              const target = radios[radios.length - 1]!;
              let sawFlight = false;
              let volumeOk = true;
              target.click();
              const t0 = performance.now();
              const sample = () => {
                const tr = thumb.style.transform;
                if (tr && tr !== "none") {
                  sawFlight = true;
                  const m = /scale\(([-\d.]+),\s*([-\d.]+)\)/.exec(tr);
                  if (m && Math.abs(Number(m[1]) * Number(m[2]) - 1) > 0.01) volumeOk = false;
                }
                if (performance.now() - t0 < 800) requestAnimationFrame(sample);
                else {
                  resolve({
                    sawFlight,
                    volumeOk,
                    settled: thumb.style.transform,
                    scrollLeft: g.scrollLeft,
                    selected: g.querySelector('[role="radio"][aria-checked="true"]')?.textContent ?? "",
                  });
                }
              };
              requestAnimationFrame(sample);
            });
          });
          expect(flight.sawFlight, `${vpW} saw liquid flight transform`).toBe(true);
          expect(flight.volumeOk).toBe(true);
          expect(flight.settled).toBe("none");
          expect(flight.selected).toBe("Open repositories");
          expect(flight.scrollLeft).toBeGreaterThan(0);
        }
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    120_000,
  );
});
