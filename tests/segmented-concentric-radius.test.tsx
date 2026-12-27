import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer as createHttpServer, type Server as HttpServer } from "node:http";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Profiler, type ReactNode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { compile } from "tailwindcss";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { Segmented, type SegmentedProps } from "../src/elements/Segmented/Segmented.tsx";
import * as fragments from "../src/styles/fragments.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";

const ROOT = process.cwd();
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/* ── Controllable ResizeObserver + geometry mocks for jsdom state-machine tests ── */

class MockResizeObserver {
  static instances: MockResizeObserver[] = [];
  observed: Element[] = [];
  disconnected = false;
  private cb: ResizeObserverCallback;
  constructor(cb: ResizeObserverCallback) {
    this.cb = cb;
    MockResizeObserver.instances.push(this);
  }
  observe(el: Element) {
    this.observed.push(el);
  }
  unobserve(el: Element) {
    this.observed = this.observed.filter((x) => x !== el);
  }
  disconnect() {
    this.disconnected = true;
    this.observed = [];
  }
  trigger() {
    this.cb([], this as unknown as ResizeObserver);
  }
}

let origRO: typeof ResizeObserver;
let origGetCS: typeof window.getComputedStyle;
const geomState = { trayH: 36, optH: 28, padPx: "4px" };

beforeEach(() => {
  MockResizeObserver.instances = [];
  geomState.trayH = 36;
  geomState.optH = 28;
  geomState.padPx = "4px";
  origRO = globalThis.ResizeObserver;
  origGetCS = window.getComputedStyle.bind(window);
  vi.stubGlobal("ResizeObserver", MockResizeObserver);
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    const role = this.getAttribute("role");
    if (role === "radiogroup") return new DOMRect(0, 0, 300, geomState.trayH);
    if (role === "radio") return new DOMRect(0, 0, 90, geomState.optH);
    return new DOMRect(0, 0, 0, 0);
  });
  vi.spyOn(window, "getComputedStyle").mockImplementation(((el: Element, pseudo?: string | null) => {
    const base = origGetCS(el, pseudo ?? null);
    if (el.getAttribute?.("role") === "radiogroup") {
      return new Proxy(base, {
        get(target, prop) {
          if (prop === "paddingTop" || prop === "paddingBottom") return geomState.padPx;
          if (prop === "borderTopWidth" || prop === "borderBottomWidth") return "0px";
          const v = Reflect.get(target, prop, target);
          return typeof v === "function" ? v.bind(target) : v;
        },
      }) as CSSStyleDeclaration;
    }
    return base;
  }) as typeof window.getComputedStyle);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  globalThis.ResizeObserver = origRO;
  vi.restoreAllMocks();
});

function fireAllRO() {
  for (const ro of MockResizeObserver.instances) {
    if (!ro.disconnected) ro.trigger();
  }
}

const LANG_OPTS = [
  { value: "en", label: "EN" },
  { value: "zh", label: "中文" },
];

describe("Segmented dual-family radii — single-row pill & multi-row concentric (unit)", () => {
  it("SSR renders single-row full-pill defaults (rounded-full track & options) and hydrates cleanly with or without pre-wrapped initial geometry", async () => {
    const ssrHtml = renderToString(<Segmented value="en" options={LANG_OPTS} onChange={() => {}} label="Language" />);
    expect(ssrHtml).toContain("rounded-full");
    expect(ssrHtml).not.toContain("rounded-field");

    // 1. Zero-layout hydration stays single-row pill with no hydration mismatch
    const host1 = document.createElement("div");
    host1.innerHTML = ssrHtml;
    document.body.appendChild(host1);
    const spy1 = vi.spyOn(console, "error").mockImplementation(() => {});
    let root1: ReturnType<typeof hydrateRoot> | undefined;
    try {
      await act(async () => {
        root1 = hydrateRoot(host1, <Segmented value="en" options={LANG_OPTS} onChange={() => {}} label="Language" />);
      });
      const g1 = host1.querySelector('[role="radiogroup"]') as HTMLElement;
      expect(g1.classList.contains("rounded-full")).toBe(true);
      expect(g1.classList.contains("rounded-field")).toBe(false);
      for (const o of g1.querySelectorAll('[role="radio"]')) expect(o.classList.contains("rounded-full")).toBe(true);
      expect(
        spy1.mock.calls.filter((c) => c.some((a) => /hydrat|did not match|minified react error #418/i.test(String(a)))),
      ).toEqual([]);
    } finally {
      if (root1) await act(async () => root1!.unmount());
      spy1.mockRestore();
      host1.remove();
    }

    // 2. Pre-wrapped geometry before hydration: initial hydrate markup still matches SSR (rounded-full),
    //    then layout effect applies bounded multi-row radii before paint with zero hydration mismatch.
    geomState.trayH = 66;
    geomState.optH = 28;
    geomState.padPx = "4px";
    const host2 = document.createElement("div");
    host2.innerHTML = ssrHtml;
    document.body.appendChild(host2);
    const spy2 = vi.spyOn(console, "error").mockImplementation(() => {});
    let root2: ReturnType<typeof hydrateRoot> | undefined;
    try {
      await act(async () => {
        root2 = hydrateRoot(host2, <Segmented value="en" options={LANG_OPTS} onChange={() => {}} label="Language" />);
      });
      const g2 = host2.querySelector('[role="radiogroup"]') as HTMLElement;
      expect(g2.classList.contains("rounded-field")).toBe(true);
      expect(g2.classList.contains("rounded-full")).toBe(false);
      for (const o of g2.querySelectorAll('[role="radio"]')) {
        expect(o.classList.contains("rounded-md")).toBe(true);
        expect(o.classList.contains("rounded-full")).toBe(false);
      }
      expect(
        spy2.mock.calls.filter((c) => c.some((a) => /hydrat|did not match|minified react error #418/i.test(String(a)))),
      ).toEqual([]);
    } finally {
      if (root2) await act(async () => root2!.unmount());
      spy2.mockRestore();
      host2.remove();
    }
  });

  it("keeps single-row full pills and static amber satin in unmeasured jsdom and preserves APG keyboard & hit-area classes", () => {
    geomState.trayH = 0;
    geomState.optH = 0; // jsdom zero rects -> mode stays default single-row
    const onChange = vi.fn();
    const { container, rerender } = render(
      <Segmented value="en" options={LANG_OPTS} onChange={onChange} label="Language" />,
    );
    const group = container.querySelector('[role="radiogroup"]') as HTMLElement;
    expect(group.classList.contains("rounded-full")).toBe(true);
    expect(group.classList.contains("rounded-field")).toBe(false);
    expect(group.classList.contains("p-1")).toBe(true);
    expect(group.classList.contains("flex-wrap")).toBe(true);
    for (const r of group.querySelectorAll<HTMLElement>('[role="radio"]')) {
      expect(r.classList.contains("rounded-full")).toBe(true);
      expect(r.classList.contains("h-7")).toBe(true);
      expect(r.classList.contains("px-3")).toBe(true);
    }
    const sel = screen.getByRole("radio", { name: "EN" }) as HTMLElement;
    expect(sel.classList.contains("ink-stamp")).toBe(true);
    expect(sel.classList.contains("bg-accent-strong")).toBe(true);
    expect(sel.style.getPropertyValue("--stamp-sheen")).toBe("0");
    expect(sel.style.getPropertyValue("--sheen-alpha")).toBe("0");

    fireEvent.keyDown(sel, { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith("zh");
    expect(document.activeElement).toBe(screen.getByRole("radio", { name: "中文" }));

    rerender(<Segmented value="en" size="sm" options={LANG_OPTS} onChange={() => {}} label="Language" />);
    const smGroup = container.querySelector('[role="radiogroup"]') as HTMLElement;
    expect(smGroup.classList.contains("rounded-full")).toBe(true);
    expect(smGroup.classList.contains("p-0.5")).toBe(true);
    expect(smGroup.classList.contains("rounded-md")).toBe(false);
    for (const r of smGroup.querySelectorAll<HTMLElement>('[role="radio"]')) {
      expect(r.classList.contains("rounded-full")).toBe(true);
      expect(r.classList.contains("h-6")).toBe(true);
    }

    expect(fragments.SEGMENT).toContain("rounded-full");
    expect(fragments.SEGMENT_ITEM).toContain("rounded-full");
  });

  it("switches radii via ResizeObserver only on real row-mode changes (1 -> 2/4 -> 1, md & sm), with zero extra commits/oscillation, re-measures on options/size change and disconnects cleanly", () => {
    let commits = 0;
    const onRender = () => {
      commits++;
    };
    function wrap(node: ReactNode) {
      return (
        <Profiler id="seg" onRender={onRender}>
          {node}
        </Profiler>
      );
    }

    // Start md single-row (tray 36 = option 28 + padY 8)
    const r = render(
      wrap(
        <Segmented
          value="a"
          options={[
            { value: "a", label: "Alpha" },
            { value: "b", label: "Beta" },
          ]}
          onChange={() => {}}
          label="g"
        />,
      ),
    );
    const group = () => r.container.querySelector('[role="radiogroup"]') as HTMLElement;
    expect(group().classList.contains("rounded-full")).toBe(true);
    expect(group().classList.contains("rounded-field")).toBe(false);
    expect(MockResizeObserver.instances.length).toBe(1);
    const afterMountCommits = commits;

    // Repeated identical 1-row RO notifications -> zero extra commits
    act(() => {
      for (let i = 0; i < 10; i++) fireAllRO();
    });
    expect(commits).toBe(afterMountCommits);

    // 2-row height (66px) via ResizeObserver -> 1 bounded commit
    geomState.trayH = 66;
    act(() => {
      fireAllRO();
    });
    expect(commits).toBe(afterMountCommits + 1);
    expect(group().classList.contains("rounded-field")).toBe(true);
    expect(group().classList.contains("rounded-full")).toBe(false);
    for (const o of group().querySelectorAll<HTMLElement>('[role="radio"]')) {
      expect(o.classList.contains("rounded-md")).toBe(true);
      expect(o.classList.contains("rounded-full")).toBe(false);
      expect(o.classList.contains("h-7")).toBe(true); // hit area unchanged
    }

    // Repeated notifications with unchanged 2-row height -> zero oscillation / zero extra renders
    const after2RowCommit = commits;
    act(() => {
      for (let i = 0; i < 25; i++) fireAllRO();
    });
    expect(commits).toBe(after2RowCommit);

    // Back to single row -> 1 commit back to full pills
    geomState.trayH = 36;
    act(() => {
      fireAllRO();
    });
    expect(commits).toBe(after2RowCommit + 1);
    expect(group().classList.contains("rounded-full")).toBe(true);
    expect(group().classList.contains("rounded-field")).toBe(false);
    for (const o of group().querySelectorAll<HTMLElement>('[role="radio"]'))
      expect(o.classList.contains("rounded-full")).toBe(true);

    // Switch to sm size -> effect re-measures with sm option height (24) and pad (2px): 1-row sm height = 28
    geomState.trayH = 28;
    geomState.optH = 24;
    geomState.padPx = "2px";
    r.rerender(
      wrap(
        <Segmented
          value="a"
          size="sm"
          options={[
            { value: "a", label: "Alpha" },
            { value: "b", label: "Beta" },
          ]}
          onChange={() => {}}
          label="g"
        />,
      ),
    );
    expect(group().classList.contains("rounded-full")).toBe(true);
    expect(group().classList.contains("p-0.5")).toBe(true);

    // sm 2-row height 54 -> bounded sm (root rounded-md, options exact 4.5px calc)
    geomState.trayH = 54;
    act(() => {
      fireAllRO();
    });
    expect(group().classList.contains("rounded-md")).toBe(true);
    expect(group().classList.contains("rounded-full")).toBe(false);
    for (const o of group().querySelectorAll<HTMLElement>('[role="radio"]')) {
      expect(o.classList.contains("rounded-[calc(var(--radius-md)-2px)]")).toBe(true);
      expect(o.classList.contains("rounded-full")).toBe(false);
      expect(o.classList.contains("h-6")).toBe(true);
    }

    // Options change re-measures synchronously in layout effect without waiting for RO callback
    geomState.trayH = 28; // 1-row sm height
    r.rerender(
      wrap(
        <Segmented
          value="a"
          size="sm"
          options={[
            { value: "a", label: "Alpha changed" },
            { value: "b", label: "Beta changed" },
          ]}
          onChange={() => {}}
          label="g"
        />,
      ),
    );
    expect(group().classList.contains("rounded-full")).toBe(true);
    expect(group().classList.contains("rounded-md")).toBe(false);

    // Zero-geometry readings never flap mode
    geomState.trayH = 0;
    act(() => {
      fireAllRO();
    });
    expect(group().classList.contains("rounded-full")).toBe(true);

    const instances = [...MockResizeObserver.instances];
    r.unmount();
    expect(instances.every((ro) => ro.disconnected)).toBe(true);
  });

  it("public SegmentedProps signature unchanged (no wrap/radius props added)", () => {
    type ExpectedKeys = "value" | "options" | "onChange" | "label" | "size" | "className";
    type Equal<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
    const _check: Equal<keyof SegmentedProps<string>, ExpectedKeys> = true;
    expect(_check).toBe(true);
  });
});

/* ── Real-browser Chrome geometry, resize transitions & close-up evidence ── */

interface ElHandle {
  screenshot(opts: { path: string }): Promise<unknown>;
}
interface PageLike {
  $(selector: string): Promise<ElHandle | null>;
  screenshot(opts: { path: string }): Promise<unknown>;
  close(): Promise<void>;
  setViewport(opts: { width: number; height: number; deviceScaleFactor?: number }): Promise<void>;
  goto(url: string, opts?: { waitUntil?: string }): Promise<unknown>;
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
const EVIDENCE_DIR = process.env.ZJ_SEG_EVIDENCE_DIR ?? join(ROOT, "node_modules/.cache/zj-seg-wrap-evidence");

let sharedBrowser: BrowserLike | null = null;
let browserDisplay: BrowserDisplay | null = null;
let cssBundle = "";
let jsBundle = "";
let httpServer: HttpServer | null = null;
let baseUrl = "";

declare global {
  interface Window {
    __setWrapWidth?: (id: string, px: number) => void;
  }
}

beforeAll(async () => {
  mkdirSync(EVIDENCE_DIR, { recursive: true });
  if (!browserPath) return;

  const longOpts = [
    { value: "en", label: "EN" },
    { value: "zh", label: "中文" },
  ];
  const htmlSamples: string[] = [];
  for (const size of ["md", "sm"] as const) {
    htmlSamples.push(
      render(<Segmented label="l" size={size} value="en" options={longOpts} onChange={() => {}} />).container.innerHTML,
    );
    cleanup();
  }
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
    "rounded-full",
    "rounded-field",
    "rounded-md",
    "rounded-[calc(var(--radius-md)-2px)]",
    "ink-stamp",
    "bg-surface-2",
    "flex-wrap",
    "max-w-full",
  ]);
  for (const html of htmlSamples) {
    for (const m of html.matchAll(/class="([^"]+)"/g)) {
      for (const t of m[1]!.split(/\s+/)) if (t) tokens.add(t);
    }
  }
  for (const f of [fragments.SEGMENT, fragments.SEGMENT_ITEM, fragments.SEGMENT_ITEM_ON, fragments.SEGMENT_ITEM_OFF]) {
    for (const t of f.split(/\s+/)) if (t) tokens.add(t);
  }
  cssBundle = compiler.build([...tokens]);

  const { build } = await import(pathToFileURL(createRequire(join(ROOT, "package.json")).resolve("vite")).href);
  const cacheDir = join(ROOT, "node_modules/.cache/zj-seg-wrap-harness");
  mkdirSync(cacheDir, { recursive: true });
  const entryPath = join(cacheDir, "entry.tsx");
  writeFileSync(
    entryPath,
    `
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { Segmented } from "${join(ROOT, "src/elements/Segmented/Segmented.tsx")}";

const twoRow = ["News & sources", "Discussions", "Papers", "Repos"];
const wide = ["News & sources", "Community discussions", "Academic papers", "Open repositories"];
const toOpts = (labels: string[]) => labels.map((l) => ({ value: l, label: l }));

function SpecCard({ skey, size, labels, boxW, top }: { skey: string; size: "md" | "sm"; labels: string[]; boxW?: number; top: number }) {
  return (
    <div data-card={skey} style={{ position: "absolute", left: 12, top, width: 356, padding: 12, background: "var(--surface)", border: "1px solid var(--line)", borderRadius: 12 }}>
      <div data-box={skey} style={boxW ? { width: boxW } : undefined}>
        <Segmented label={skey} size={size} value={labels[0]!} options={toOpts(labels)} onChange={() => {}} />
      </div>
    </div>
  );
}

function SpecsApp() {
  const specs: Array<{ key: string; size: "md" | "sm"; labels: string[]; boxW?: number }> = [
    { key: "lang-md", size: "md", labels: ["EN", "中文"] },
    { key: "lang-sm", size: "sm", labels: ["EN", "中文"] },
    { key: "md-1row", size: "md", labels: ["Quick", "Pro"], boxW: 324 },
    { key: "md-2row", size: "md", labels: twoRow, boxW: 324 },
    { key: "md-4row", size: "md", labels: wide, boxW: 230 },
    { key: "sm-1row", size: "sm", labels: ["Quick", "Pro"], boxW: 324 },
    { key: "sm-2row", size: "sm", labels: twoRow, boxW: 324 },
    { key: "sm-4row", size: "sm", labels: wide, boxW: 230 },
  ];
  return (
    <div>
      {specs.map((s, i) => (
        <SpecCard key={s.key} skey={s.key} size={s.size} labels={s.labels} boxW={s.boxW} top={i * 230 + 12} />
      ))}
    </div>
  );
}

function ResizeApp() {
  const [val, setVal] = useState("Overview");
  const labels = ["Overview", "Details", "Notes"];
  const labelsSm = ["Overview", "Details", "Notes"];
  const longLabels = ["Overview", "Analytics", "Discussions", "Community", "Papers", "Repositories"];
  return (
    <div style={{ padding: 16 }}>
      <div id="md-outer" style={{ width: 320, background: "var(--surface)", padding: 8, borderRadius: 12 }}>
        <Segmented label="ResizeMd" size="md" value={val} options={toOpts(labels)} onChange={setVal} />
      </div>
      <div id="sm-outer" style={{ width: 320, background: "var(--surface)", padding: 8, borderRadius: 12, marginTop: 24 }}>
        <Segmented label="ResizeSm" size="sm" value="Overview" options={toOpts(labelsSm)} onChange={() => {}} />
      </div>
      <div id="vw-outer" style={{ width: "80vw", background: "var(--surface)", padding: 8, borderRadius: 12, marginTop: 24 }}>
        <Segmented label="ResizeVw" size="md" value="Overview" options={toOpts(longLabels)} onChange={() => {}} />
      </div>
    </div>
  );
}

(window as unknown as Record<string, unknown>).__setWrapWidth = (id: string, px: number) => {
  const el = document.getElementById(id) as HTMLElement;
  el.style.width = px + "px";
};

const scene = new URLSearchParams(location.search).get("scene") || "specs";
createRoot(document.getElementById("root")!).render(scene === "resize" ? <ResizeApp /> : <SpecsApp />);
`,
  );
  const out = (await build({
    configFile: false,
    logLevel: "silent",
    root: ROOT,
    define: { "process.env.NODE_ENV": JSON.stringify("development") },
    build: { write: false, lib: { entry: entryPath, formats: ["iife"], name: "SegWrapHarness" } },
  })) as Array<{ output: Array<{ type: string; code?: string }> }>;
  rmSync(cacheDir, { recursive: true, force: true });
  jsBundle = out[0]!.output.find((o) => o.type === "chunk")?.code ?? "";
  if (!jsBundle) throw new Error("empty harness bundle");

  httpServer = createHttpServer((req, res) => {
    const u = new URL(req.url ?? "/", "http://127.0.0.1");
    const t = u.searchParams.get("theme") || "light";
    const htmlCls = t === "dark" ? "dark" : t === "black" ? "dark black" : "";
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      `<!doctype html><html class="${htmlCls}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="icon" href="data:,"><style>${cssBundle}</style></head><body style="margin:0;background:var(--bg)"><div id="root"></div><script>${jsBundle.replace(/<\/script/gi, "<\\/script")}</script></body></html>`,
    );
  });
  await new Promise<void>((r) => httpServer!.listen(0, "127.0.0.1", () => r()));
  const addr = httpServer.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  baseUrl = `http://127.0.0.1:${port}/`;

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
}, 120_000);

afterAll(async () => {
  if (sharedBrowser) await sharedBrowser.close();
  if (browserDisplay) await browserDisplay.stop();
  if (httpServer) await new Promise<void>((r) => httpServer!.close(() => r()));
}, 30_000);

function attachSpies(page: PageLike) {
  const pageErrors: string[] = [];
  const roLoopErrors: string[] = [];
  const consoleErrors: string[] = [];
  page.on("pageerror", (...args: never[]) => pageErrors.push(String(args[0])));
  page.on("console", (...args: never[]) => {
    const m = args[0] as unknown as { type(): string; text(): string };
    if (/ResizeObserver loop/i.test(m.text())) roLoopErrors.push(m.text());
    if (m.type() === "error") consoleErrors.push(m.text());
  });
  return { pageErrors, roLoopErrors, consoleErrors };
}

interface MeasuredTray {
  key: string;
  rows: number;
  w: number;
  h: number;
  radiusCssNum: number;
  R: number;
  pad: number;
  optRadiiCssNum: number[];
  optCornerR: number[];
  optH: number[];
  minClearance: number;
}

async function measureTrays(page: PageLike, keys: string[]): Promise<MeasuredTray[]> {
  return page.evaluate((ks) => {
    const out: MeasuredTray[] = [];
    for (const k of ks) {
      const tray = document.querySelector(`[role="radiogroup"][aria-label="${k}"]`) as HTMLElement;
      const opts = [...tray.querySelectorAll<HTMLElement>('[role="radio"]')];
      const tcs = getComputedStyle(tray);
      const tr = tray.getBoundingClientRect();
      const pad = Number.parseFloat(tcs.paddingLeft) || 0;
      const radiusCssNum = Number.parseFloat(tcs.borderTopLeftRadius) || 0;
      const R = Math.min(radiusCssNum, tr.width / 2, tr.height / 2);
      const sdf = (x: number, y: number, w: number, h: number, rad: number) => {
        const qx = Math.abs(x - w / 2) - (w / 2 - rad);
        const qy = Math.abs(y - h / 2) - (h / 2 - rad);
        return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad;
      };
      let minClearance = Infinity;
      const optRadiiCssNum: number[] = [];
      const optCornerR: number[] = [];
      const optH: number[] = [];
      for (const o of opts) {
        const ocs = getComputedStyle(o);
        const r = o.getBoundingClientRect();
        optH.push(r.height);
        optRadiiCssNum.push(Number.parseFloat(ocs.borderTopLeftRadius) || 0);
        optCornerR.push(
          ...[
            Number.parseFloat(ocs.borderTopLeftRadius) || 0,
            Number.parseFloat(ocs.borderTopRightRadius) || 0,
            Number.parseFloat(ocs.borderBottomRightRadius) || 0,
            Number.parseFloat(ocs.borderBottomLeftRadius) || 0,
          ],
        );
        const ox = r.left - tr.left;
        const oy = r.top - tr.top;
        const w = r.width;
        const h = r.height;
        const rOpt = Math.min(Number.parseFloat(ocs.borderTopLeftRadius) || 0, w / 2, h / 2);
        for (let i = 0; i <= 40; i++) {
          const t = i / 40;
          const pts: Array<[number, number]> = [
            [ox + rOpt + (w - 2 * rOpt) * t, oy],
            [ox + w, oy + rOpt + (h - 2 * rOpt) * t],
            [ox + w - rOpt - (w - 2 * rOpt) * t, oy + h],
            [ox, oy + h - rOpt - (h - 2 * rOpt) * t],
          ];
          for (const [px, py] of pts) {
            const c = -sdf(px, py, tr.width, tr.height, R);
            if (c < minClearance) minClearance = c;
          }
        }
        const arcs: Array<[number, number, number, number]> = [
          [ox + rOpt, oy + rOpt, Math.PI, Math.PI * 1.5],
          [ox + w - rOpt, oy + rOpt, Math.PI * 1.5, Math.PI * 2],
          [ox + w - rOpt, oy + h - rOpt, 0, Math.PI * 0.5],
          [ox + rOpt, oy + h - rOpt, Math.PI * 0.5, Math.PI],
        ];
        for (const [cx, cy, a0, a1] of arcs) {
          for (let i = 0; i <= 40; i++) {
            const a = a0 + ((a1 - a0) * i) / 40;
            const c = -sdf(cx + rOpt * Math.cos(a), cy + rOpt * Math.sin(a), tr.width, tr.height, R);
            if (c < minClearance) minClearance = c;
          }
        }
      }
      out.push({
        key: k,
        rows: new Set(opts.map((o) => Math.round(o.getBoundingClientRect().top))).size,
        w: tr.width,
        h: tr.height,
        radiusCssNum,
        R,
        pad,
        optRadiiCssNum,
        optCornerR,
        optH,
        minClearance,
      });
    }
    return out;
  }, keys);
}

describe("Segmented dual-radius real Chrome evidence & resize behavior", () => {
  it.skipIf(!browserPath)(
    "single-row groups render full-pill outer & options; 2/4-row groups render accepted bounded concentric radii with >= inset clearance at 1440/390 across light/dark/black",
    async () => {
      const page = await sharedBrowser!.newPage();
      const spies = attachSpies(page);
      try {
        const specs = [
          { key: "lang-md", size: "md", rows: 1, h: 36, optH: 28, pad: 4 },
          { key: "lang-sm", size: "sm", rows: 1, h: 28, optH: 24, pad: 2 },
          { key: "md-1row", size: "md", rows: 1, h: 36, optH: 28, pad: 4 },
          { key: "md-2row", size: "md", rows: 2, h: 66, optH: 28, pad: 4, outerR: 10.5, innerR: 6.5 },
          { key: "md-4row", size: "md", rows: 4, h: 126, optH: 28, pad: 4, outerR: 10.5, innerR: 6.5 },
          { key: "sm-1row", size: "sm", rows: 1, h: 28, optH: 24, pad: 2 },
          { key: "sm-2row", size: "sm", rows: 2, h: 54, optH: 24, pad: 2, outerR: 6.5, innerR: 4.5 },
          { key: "sm-4row", size: "sm", rows: 4, h: 106, optH: 24, pad: 2, outerR: 6.5, innerR: 4.5 },
        ] as const;
        const keys = specs.map((s) => s.key);

        for (const vp of [
          { width: 1440, height: 1000, tag: "1440" },
          { width: 390, height: 844, tag: "390" },
        ]) {
          await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 3 });
          for (const tier of ["light", "dark", "black"] as const) {
            await page.goto(`${baseUrl}?scene=specs&theme=${tier}`, { waitUntil: "load" });
            await sleep(350);
            const measured = await measureTrays(page, keys);
            for (const s of specs) {
              const m = measured.find((x) => x.key === s.key)!;
              const label = `${s.key} [${tier}/${vp.tag}]`;
              expect(m.rows, `${label} row count`).toBe(s.rows);
              expect(m.h, `${label} tray height`).toBeCloseTo(s.h, 1);
              for (const oh of m.optH) expect(oh, `${label} option hit-area height`).toBeCloseTo(s.optH, 1);
              expect(m.pad, `${label} vertical inset`).toBeCloseTo(s.pad, 1);
              expect(m.minClearance, `${label} SDF min clearance >= inset`).toBeGreaterThanOrEqual(s.pad - 0.1);

              if (m.rows === 1) {
                // Single-row: outer track & every option are full pills (stadium radius = half height)
                expect(m.radiusCssNum, `${label} single-row outer rounded-full`).toBeGreaterThanOrEqual(m.h / 2);
                expect(m.R, `${label} single-row outer stadium R = h/2`).toBeCloseTo(m.h / 2, 1);
                expect(m.optRadiiCssNum.length).toBeGreaterThan(1);
                for (let i = 0; i < m.optRadiiCssNum.length; i++) {
                  expect(m.optRadiiCssNum[i]!, `${label} option ${i} full pill radius`).toBeGreaterThanOrEqual(
                    s.optH / 2 - 0.01,
                  );
                }
              } else {
                const outerExpected = "outerR" in s ? s.outerR! : 0;
                const innerExpected = "innerR" in s ? s.innerR! : 0;
                expect(m.radiusCssNum, `${label} multi-row bounded outer radius`).toBeCloseTo(outerExpected, 2);
                for (const cr of m.optCornerR)
                  expect(cr, `${label} option corner concentric radius`).toBeCloseTo(innerExpected, 2);
                // Concentric inner = outer - inset within exact tolerance
                const minCorner = Math.min(...m.optCornerR);
                expect(Math.abs(m.R - m.pad - minCorner)).toBeLessThanOrEqual(0.02);
              }
            }

            expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

            for (const k of ["lang-md", "lang-sm", "md-2row", "md-4row", "sm-2row", "sm-4row"]) {
              await page.evaluate((key) => {
                const card = document.querySelector(`[data-card="${key}"]`) as HTMLElement;
                card.scrollIntoView({ block: "center", behavior: "instant" });
                window.scrollTo(window.scrollX, window.scrollY);
              }, k);
              await sleep(120);
              const cardHandle = await page.$(`[data-card="${k}"]`);
              const prefix = k.startsWith("lang") || k.endsWith("1row") ? "single-pill" : "multi-bounded";
              await cardHandle!.screenshot({
                path: join(EVIDENCE_DIR, `${prefix}-${k}-${tier}-${vp.tag}-closeup.png`),
              });
            }
          }
        }
        expect(spies.pageErrors).toEqual([]);
        expect(spies.consoleErrors).toEqual([]);
        expect(spies.roLoopErrors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    120_000,
  );

  it.skipIf(!browserPath)(
    "resize from 1 row to multi-row and back via container width and viewport resize switches radii cleanly with zero oscillation, zero RO loops and stable repeats",
    async () => {
      const page = await sharedBrowser!.newPage();
      const spies = attachSpies(page);
      try {
        for (const tier of ["light", "dark", "black"] as const) {
          await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 2 });
          await page.goto(`${baseUrl}?scene=resize&theme=${tier}`, { waitUntil: "load" });
          await sleep(350);

          // Measure natural 1-row tray width of md specimen by widening wrapper to 360 then reading inline-flex tray width
          const natMd = await page.evaluate(() => {
            const box = document.getElementById("md-outer")!;
            box.style.width = "380px";
            const tray = document.querySelector('[aria-label="ResizeMd"]') as HTMLElement;
            return tray.getBoundingClientRect().width;
          });
          await sleep(200);
          const wideMd = Math.ceil(natMd) + 16; // guaranteed single row
          const narrowMd = Math.max(120, Math.round(natMd * 0.55)); // guaranteed >= 2 rows
          expect(wideMd).toBeLessThan(380);
          expect(narrowMd).toBeLessThan(wideMd - 20);

          const readMd = async () => (await measureTrays(page, ["ResizeMd"]))[0]!;
          const setW = async (px: number) => {
            await page.evaluate((w) => window.__setWrapWidth!("md-outer", w), px);
            await sleep(220);
          };

          // Step 1: wide -> 1-row full pill
          await setW(wideMd);
          let m = await readMd();
          expect(m.rows).toBe(1);
          expect(m.radiusCssNum).toBeGreaterThanOrEqual(m.h / 2);
          expect(m.optRadiiCssNum.every((r) => r >= m.optH[0]! / 2 - 0.01)).toBe(true);

          // Step 2: narrow -> multi-row bounded concentric (md 10.5 / 6.5)
          await setW(narrowMd);
          m = await readMd();
          expect(m.rows).toBeGreaterThanOrEqual(2);
          expect(m.radiusCssNum).toBeCloseTo(10.5, 2);
          for (const cr of m.optCornerR) expect(cr).toBeCloseTo(6.5, 2);
          expect(m.minClearance).toBeGreaterThanOrEqual(4 - 0.1);
          if (tier !== "black") {
            await page.screenshot({ path: join(EVIDENCE_DIR, `resize-sequence-md-step2-wrapped-${tier}-1440.png`) });
          }

          // Oscillation check over 600ms: 10 samples must all be identical
          const samplesNarrow: Array<{ rows: number; r: number; ro: number }> = [];
          for (let i = 0; i < 10; i++) {
            const s = await readMd();
            samplesNarrow.push({ rows: s.rows, r: s.radiusCssNum, ro: s.optCornerR[0]! });
            await sleep(60);
          }
          expect(new Set(samplesNarrow.map((s) => JSON.stringify(s))).size).toBe(1);

          // Step 3: back to wide -> 1-row full pill again, stable over 600ms
          await setW(wideMd);
          const samplesWide: Array<{ rows: number; r: number; ro: number }> = [];
          for (let i = 0; i < 10; i++) {
            const s = await readMd();
            samplesWide.push({ rows: s.rows, r: s.radiusCssNum, ro: s.optRadiiCssNum[0]! });
            await sleep(60);
          }
          expect(samplesWide.every((s) => s.rows === 1)).toBe(true);
          expect(new Set(samplesWide.map((s) => JSON.stringify(s))).size).toBe(1);
          expect(samplesWide[0]!.r).toBeGreaterThanOrEqual(18);
          if (tier !== "black") {
            await page.screenshot({
              path: join(EVIDENCE_DIR, `resize-sequence-md-step3-restored-pill-${tier}-1440.png`),
            });
          }

          // Rapid repeated cycles -> never stale
          for (let c = 0; c < 3; c++) {
            await setW(narrowMd);
            expect((await readMd()).radiusCssNum).toBeCloseTo(10.5, 2);
            await setW(wideMd);
            expect((await readMd()).rows).toBe(1);
            expect((await readMd()).radiusCssNum).toBeGreaterThanOrEqual(18);
          }

          // sm specimen: narrow -> sm bounded 6.5/4.5, wide -> full pill
          const natSm = await page.evaluate(() => {
            const box = document.getElementById("sm-outer")!;
            box.style.width = "380px";
            return document.querySelector('[aria-label="ResizeSm"]')!.getBoundingClientRect().width;
          });
          await sleep(180);
          const wideSm = Math.ceil(natSm) + 16;
          const narrowSm = Math.max(100, Math.round(natSm * 0.55));
          await page.evaluate((w) => window.__setWrapWidth!("sm-outer", w), narrowSm);
          await sleep(220);
          const smMulti = (await measureTrays(page, ["ResizeSm"]))[0]!;
          expect(smMulti.rows).toBeGreaterThanOrEqual(2);
          expect(smMulti.radiusCssNum).toBeCloseTo(6.5, 2);
          for (const cr of smMulti.optCornerR) expect(cr).toBeCloseTo(4.5, 2);
          expect(smMulti.minClearance).toBeGreaterThanOrEqual(2 - 0.1);
          await page.evaluate((w) => window.__setWrapWidth!("sm-outer", w), wideSm);
          await sleep(220);
          const smSingle = (await measureTrays(page, ["ResizeSm"]))[0]!;
          expect(smSingle.rows).toBe(1);
          expect(smSingle.radiusCssNum).toBeGreaterThanOrEqual(smSingle.h / 2);

          // Viewport resize on 80vw container -> RO fires on container width change -> switches and back
          await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 2 });
          await sleep(250);
          const vwInitial = (await measureTrays(page, ["ResizeVw"]))[0]!;
          expect(vwInitial.rows).toBe(1);
          // Compute narrow viewport so 80vw inner box is narrower than 1-row natural tray width
          const narrowVw = Math.max(320, Math.floor(((vwInitial.w + 24 - 16) / 0.8) * 0.8) - 40);
          await page.setViewport({ width: narrowVw, height: 1000, deviceScaleFactor: 2 });
          await sleep(300);
          const vwNarrow = (await measureTrays(page, ["ResizeVw"]))[0]!;
          expect(vwNarrow.rows).toBeGreaterThanOrEqual(2);
          expect(vwNarrow.radiusCssNum).toBeCloseTo(10.5, 2);
          for (const cr of vwNarrow.optCornerR) expect(cr).toBeCloseTo(6.5, 2);
          await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 2 });
          await sleep(300);
          const vwWide = (await measureTrays(page, ["ResizeVw"]))[0]!;
          expect(vwWide.rows).toBe(1);
          expect(vwWide.radiusCssNum).toBeGreaterThanOrEqual(vwWide.h / 2);
        }
        expect(spies.pageErrors).toEqual([]);
        expect(spies.consoleErrors).toEqual([]);
        expect(spies.roLoopErrors, "no ResizeObserver loop browser errors/warnings").toEqual([]);
      } finally {
        await page.close();
      }
    },
    120_000,
  );
});
