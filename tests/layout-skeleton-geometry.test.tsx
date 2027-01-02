import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";
import { createServer, type ViteDevServer } from "vite";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { ChassisDemo, FrameDemo } from "../playground/src/demos/layout.tsx";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { AiSearchSources, AiSearchSourcesSkeleton } from "../src/ai/rail/AiSearchSources.tsx";
import { StatTile } from "../src/atoms/StatTile/StatTile.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";
import { AppShell, PageFrame, Reader, TableOfContents } from "../src/layout/index.ts";
import { PageSkeleton } from "../src/matter/PageSkeleton/PageSkeleton.tsx";
import { ResultSkeleton } from "../src/results/cardParts.tsx";
import { RAIL_ASIDE, RAIL_STICKY } from "../src/styles/fragments.ts";
import { GRID_PHI } from "../src/styles/index.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const WIDTHS = [320, 390, 544, 768, 1024, 1440] as const;
const TIERS = ["light", "dark", "black"] as const;

function req<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) throw new Error("expected value present");
  return value;
}

function withProviders(ui: ReactNode, tier?: "light" | "dark" | "black") {
  return (
    <LocaleProvider locale="en">
      <I18nProvider>
        <MotionProvider enabled>
          <div className={tier === "dark" ? "dark" : tier === "black" ? "dark black" : undefined}>{ui}</div>
        </MotionProvider>
      </I18nProvider>
    </LocaleProvider>
  );
}

function withLocale(ui: ReactElement) {
  return <LocaleProvider locale="en">{ui}</LocaleProvider>;
}

const TOC = [
  { id: "s1", text: "First section", depth: 2 as const },
  { id: "s2", text: "Nested detail", depth: 3 as const },
];

const FOUR_SOURCES = [1, 2, 3, 4].map((n) => ({
  n,
  runNo: 1,
  round: 1,
  callId: n,
  favicon: "",
  title: `Paper surface source ${n}`,
  url: `https://example.com/${n}`,
  netloc: "example.com",
  content: "Warm paper typography and layout geometry notes.",
  engines: ["google"],
  score: 0.9,
  category: "general",
  crawled: n % 2 === 1,
}));

afterEach(() => cleanup());

describe("layout geometry contracts (unit)", () => {
  it("PageFrame rides MEASURE, docks rails on 4px tracks with one scroll owner, and separates track from cap", () => {
    const { container, rerender } = render(
      <PageFrame aside={<nav aria-label="rail">rail</nav>} width="reading">
        <p>body</p>
      </PageFrame>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("max-w-7xl");
    expect(root.className).toContain("px-4");
    expect(root.className).toContain("lg:flex-row");
    expect(root.className).toContain("[.zj-page-frame-body_>&]:px-0");

    const railOuter = root.firstElementChild as HTMLElement;
    expect(railOuter.className).toContain(RAIL_ASIDE);
    expect(railOuter.className).toContain("lg:w-60");
    expect(railOuter.className).toContain("xl:w-72");
    expect(railOuter.className).toContain(RAIL_STICKY);
    expect(railOuter.firstElementChild?.className).toContain("overflow-y-auto");
    expect(railOuter.firstElementChild?.className).toContain("overscroll-contain");

    // End rail: main track is the second child and is uncapped; inner content carries the width cap.
    rerender(
      <PageFrame aside={<nav>rail</nav>} asideSide="end" width="reading" mainClassName="max-w-[72ch]">
        <p>body</p>
      </PageFrame>,
    );
    const mainTrack = root.firstElementChild as HTMLElement;
    expect(mainTrack.className).toContain("min-w-0");
    expect(mainTrack.className).toContain("flex-1");
    expect(mainTrack.className).not.toContain("max-w");
    const innerCol = mainTrack.firstElementChild as HTMLElement;
    expect(innerCol.classList.contains("zj-page-frame-body")).toBe(true);
    expect(innerCol.classList.contains("ml-auto")).toBe(true);
    expect(innerCol.className).toContain("max-w-[72ch]");
    expect(innerCol.className).not.toContain("max-w-3xl");

    for (const [mode, cap] of [
      ["reading", "max-w-3xl"],
      ["wide", "max-w-6xl"],
      ["full", ""],
    ] as const) {
      rerender(<PageFrame width={mode}>{mode}</PageFrame>);
      const col = req(root.querySelector(".zj-page-frame-body")) as HTMLElement;
      expect(col.classList.contains("mx-auto"), `${mode} centered without rail`).toBe(
        mode === "reading" || mode === "wide",
      );
      if (cap) expect(col.className).toContain(cap);
      else expect(col.className).not.toContain("max-w-");
    }

    rerender(
      <PageFrame aside={<p>r</p>} sticky={false}>
        b
      </PageFrame>,
    );
    const plainRail = root.firstElementChild as HTMLElement;
    expect(plainRail.className).not.toContain("sticky");
    expect(plainRail.firstElementChild?.className).not.toContain("overflow-y-auto");
  });

  it("Reader keeps one outer PageFrame shell with or without toc and bounds text to 72ch", () => {
    const { container, rerender } = render(<Reader>article</Reader>);
    const rootWithout = container.firstElementChild as HTMLElement;
    const classWithout = rootWithout.className;
    expect(rootWithout.className).toContain("max-w-7xl");
    expect(container.querySelector("nav")).toBeNull();
    const bodyWrap = container.querySelector(".zj-page-frame-body > div");
    expect(bodyWrap?.className).toContain("max-w-[72ch]");
    expect(bodyWrap?.className).toContain("min-w-0");

    rerender(
      <Reader toc={TOC} tocLabel="Contents">
        article
      </Reader>,
    );
    const rootWith = container.firstElementChild as HTMLElement;
    expect(rootWith.className).toBe(classWithout);
    expect(container.querySelector('nav[aria-label="Contents"]')).not.toBeNull();
    const dock = document.querySelector("[data-zj-page-nav]") as HTMLElement | null;
    expect(dock).not.toBeNull();
    expect(dock?.querySelector('button[aria-label="Contents"]')).not.toBeNull();
    expect(dock?.querySelectorAll("button")).toHaveLength(3);

    rerender(<Reader toc={[]}>article</Reader>);
    expect(container.querySelector("nav")).toBeNull();
    expect(document.querySelector("[data-zj-page-nav]")).toBeNull();
    expect((container.firstElementChild as HTMLElement).className).toBe(classWithout);
  });

  it("TableOfContents rail avoids nested sticky / scrollbars and AppShell sheet preserves 3.5rem + safe-area coupling", () => {
    const { container } = render(withLocale(<TableOfContents items={TOC} />));
    const nav = container.querySelector("nav") as HTMLElement;
    expect(nav.className).toContain("py-2");
    expect(nav.className).not.toContain("sticky");
    expect(nav.className).not.toContain("overflow-y-auto");
    cleanup();

    const shell = render(
      withLocale(
        <AppShell header={<div data-custom-header="">Custom</div>} menu={<p>Menu item</p>}>
          <p>body</p>
        </AppShell>,
      ),
    );
    const burger = shell.container.querySelector("button[aria-controls]") as HTMLButtonElement;
    const strip = burger.parentElement as HTMLElement;
    expect(strip.className).toContain("lg:hidden");
    expect(strip.className).toContain("px-4");
    fireEvent.click(burger);
    const sheetNav = document.querySelector('nav[id^="zj-sheet-"]') as HTMLElement;
    expect(sheetNav).not.toBeNull();
    expect(sheetNav.className).toContain("mt-[calc(3.5rem+env(safe-area-inset-top))]");
    expect(sheetNav.className).toContain("max-h-[calc(100dvh-3.5rem-env(safe-area-inset-top))]");
    expect(sheetNav.className).not.toContain("mt-14");
    shell.unmount();
  });

  it("prose.css and skeleton.css keep narrow containment, ratio and activity-gate contracts", () => {
    const prose = readFileSync(join(ROOT, "src/tokens/prose.css"), "utf8");
    expect(prose).toMatch(/\.prose\s*\{[^}]*min-width:\s*0;[^}]*max-width:\s*100%;/);
    expect(prose).toMatch(/\.prose img,\s*\.prose video\s*\{[^}]*height:\s*auto;/);
    expect(prose).toContain("overflow-wrap: anywhere");
    expect(prose).not.toMatch(/font-weight:\s*\d/);

    const sk = readFileSync(join(ROOT, "src/tokens/skeleton.css"), "utf8");
    expect(sk).toContain("border-radius: 8px");
    expect(sk).toContain('[aria-busy="false"]');
    expect(sk).toContain("prefers-reduced-motion: reduce");
    expect(sk).toContain('html[data-motion="off"] .zjs-skeleton::after');
  });

  it("PageSkeleton matches StatTile tracks, fixed panel shell and header rhythm without bare gray boxes", () => {
    const { container } = render(<PageSkeleton />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute("aria-busy")).toBe("true");
    expect(root.className).toContain("min-w-0");
    expect(root.className).toContain("space-y-4");
    expect(root.className).not.toContain("space-y-6");

    const header = root.children[0] as HTMLElement;
    expect(header.className).toContain("space-y-1");
    const headerBars = header.querySelectorAll(".zjs-skeleton");
    expect(headerBars).toHaveLength(2);
    expect(headerBars[0]?.className).toContain("h-4");
    expect(headerBars[1]?.className).toContain("h-9");
    expect(headerBars[1]?.className).toContain("max-w-full");

    const statGrid = root.children[1] as HTMLElement;
    expect(statGrid.className).toContain("grid-cols-2");
    expect(statGrid.className).toContain("@sm:grid-cols-4");
    expect(statGrid.children).toHaveLength(4);

    const statRef = render(<StatTile label="L" value="1" />);
    const statClass = (statRef.container.firstElementChild as HTMLElement).className;
    statRef.unmount();
    for (const cell of Array.from(statGrid.children)) {
      expect((cell as HTMLElement).className).toBe(statClass);
      const bars = cell.querySelectorAll(".zjs-skeleton");
      expect(bars).toHaveLength(2);
      expect(bars[0]?.className).toContain("h-4");
      expect(bars[1]?.className).toContain("h-5");
      expect(bars[1]?.className).not.toContain("h-20");
    }

    const panel = root.children[2] as HTMLElement;
    expect(panel.className).toContain("rounded-card");
    expect(panel.className).toContain("h-64");
    expect(panel.className).toContain("p-5");
    expect(panel.querySelectorAll("div .zjs-skeleton").length).toBeGreaterThanOrEqual(10);
    expect(panel.querySelectorAll(".rounded-full").length).toBeGreaterThanOrEqual(4);
  });

  it("ResultSkeleton keeps TextResultCard shell/rhythm with rounded text bars and 20px foot pill", () => {
    const { container } = render(<ResultSkeleton />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute("aria-busy")).toBe("true");
    expect(root.className).toContain("p-3");
    expect(root.className).not.toContain("min-h-");
    expect(root.className).toContain("rounded-card");
    const bars = root.querySelectorAll(".zjs-skeleton");
    for (const bar of Array.from(bars).slice(0, 4)) {
      expect(bar.className).toContain("rounded");
    }
    const pillWrap = root.lastElementChild as HTMLElement;
    expect(pillWrap.className).toContain("mt-auto");
    expect(pillWrap.className).toContain("pt-1.5");
    expect(pillWrap.firstElementChild?.className).toContain("h-5");
    expect(pillWrap.firstElementChild?.className).toContain("rounded-full");
  });

  it("AiSearchSourcesSkeleton matches real section, RunHeader, chip row, CapList tracks and SourceCard shell", () => {
    const { container } = render(
      withLocale(
        <div>
          <div data-sk="">
            <AiSearchSourcesSkeleton />
          </div>
          <div data-real="">
            <AiSearchSources
              cited={new Set([1, 2, 3, 4])}
              expanded={false}
              onToggleExpanded={() => {}}
              sources={FOUR_SOURCES}
            />
          </div>
        </div>,
      ),
    );
    const skSec = container.querySelector("[data-sk] section") as HTMLElement;
    const realSec = container.querySelector("[data-real] section") as HTMLElement;
    expect(skSec.getAttribute("aria-busy")).toBe("true");
    expect(skSec.className).toBe(realSec.className);

    const skHeader = skSec.firstElementChild as HTMLElement;
    const realHeader = realSec.firstElementChild as HTMLElement;
    expect(skHeader.className).toBe(realHeader.className);
    expect(skHeader.querySelector(".zjs-skeleton")?.className).toContain("h-4");

    const skChips = skSec.children[1] as HTMLElement;
    const realChips = realSec.children[1] as HTMLElement;
    expect(skChips.className).toBe(realChips.className);
    expect(skChips.querySelectorAll(".zjs-skeleton")).toHaveLength(3);
    expect(realChips.querySelectorAll("button")).toHaveLength(3);

    const skList = skSec.children[2] as HTMLElement;
    const realList = realSec.children[2] as HTMLElement;
    expect(skList.className).toBe(realList.className);
    expect(skList.className).toContain("mt-2.5");
    expect(skList.className).toContain("gap-3");
    expect(skList.className).toContain("px-1");

    const realCards = realList.querySelectorAll("[data-ai-n]");
    const skCards = skList.children;
    expect(realCards).toHaveLength(4);
    expect(skCards).toHaveLength(4);
    const sharedShell = "flex flex-col rounded-card border border-line bg-surface p-3";
    for (const card of Array.from(skCards)) {
      expect((card as HTMLElement).className).toBe(sharedShell);
      const realArticle = realCards[0]?.firstElementChild as HTMLElement | undefined;
      for (const cls of sharedShell.split(" ")) {
        expect(realArticle?.classList.contains(cls)).toBe(true);
      }
      expect(realArticle?.className).not.toContain("min-h-");
      expect(card.querySelector("div .zjs-skeleton")).not.toBeNull();
    }
  });

  it("layout demos mount the three approved intents with HERO / GRID_PHI / aspect-true compositions and switchable widths", () => {
    const { container, unmount } = render(withProviders(<ChassisDemo />));
    const hero = container.querySelector('[class*="min-h-[var(--band-phi)]"]') as HTMLElement;
    expect(hero).not.toBeNull();
    expect(hero.querySelector("h2")).not.toBeNull();
    expect(hero.querySelectorAll("button").length).toBeGreaterThanOrEqual(2);
    expect(container.querySelector(".border-dashed")).toBeNull();
    expect(container.querySelector(`.${GRID_PHI.split(" ")[0]}`)).not.toBeNull();
    expect(container.querySelector('svg[role="img"]')?.getAttribute("viewBox")).toBe("0 0 1618.034 1000");
    expect(container.querySelector('[class*="aspect-video"]')).not.toBeNull();
    unmount();

    const f = render(withProviders(<FrameDemo />));
    expect(f.container.querySelector("[data-zj-bar]")).not.toBeNull();
    expect(f.container.querySelector(".zj-page-frame-body")).not.toBeNull();
    const inner = f.container.querySelector(".zj-page-frame-body") as HTMLElement;
    fireEvent.click(screen.getByRole("button", { name: "wide" }));
    expect(inner.classList.contains("max-w-6xl")).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "full" }));
    expect(inner.className).not.toContain("max-w-");
    f.unmount();
  });
});

/* ── Real-browser verification (isolated Vite cacheDir — safe under concurrent agents) ── */

interface PageLike {
  setViewport(opts: { width: number; height: number; deviceScaleFactor?: number }): Promise<void>;
  emulateMediaFeatures(features: Array<{ name: string; value: string }>): Promise<void>;
  goto(url: string, opts?: { waitUntil?: string }): Promise<unknown>;
  reload(opts?: { waitUntil?: string }): Promise<unknown>;
  waitForSelector(selector: string, opts?: { timeout?: number }): Promise<unknown>;
  waitForFunction(
    fn: string | ((...args: never[]) => unknown),
    opts?: { timeout?: number },
    ...args: unknown[]
  ): Promise<unknown>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  screenshot(opts: { path: string }): Promise<unknown>;
  mouse: { click(x: number, y: number): Promise<void> };
  keyboard: { type(text: string): Promise<void>; press(key: string): Promise<void> };
  on(event: string, cb: (...args: unknown[]) => void): void;
  close(): Promise<void>;
}

interface BrowserLike {
  newPage(): Promise<PageLike>;
  close(): Promise<void>;
}

function findBrowserExecutable(): string | null {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const cacheRoot = join(homedir(), "Library", "Caches", "ms-playwright");
  if (!existsSync(cacheRoot)) return null;
  for (const entry of readdirSync(cacheRoot)
    .filter((n) => n.startsWith("chromium_headless_shell-"))
    .sort()
    .reverse()) {
    const base = join(cacheRoot, entry);
    if (!existsSync(base)) continue;
    for (const sub of readdirSync(base)) {
      for (const rel of ["chrome-headless-shell", "chrome-headless-shell-mac-arm64/chrome-headless-shell"]) {
        const p = join(base, sub, rel);
        if (existsSync(p)) return p;
      }
    }
  }
  return null;
}

const browserPath = findBrowserExecutable();
const PID_TAG = `${process.pid}-${Date.now().toString(36)}`;
const harnessDir = join(ROOT, "node_modules/.cache", `zj-layout-h-${PID_TAG}`);
const viteCacheDir = join(ROOT, "node_modules/.cache", `zj-layout-vite-${PID_TAG}`);

const HARNESS_ENTRY = `
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { LocaleProvider } from ${JSON.stringify(join(ROOT, "src/i18n/index.ts"))};
import { MotionProvider } from ${JSON.stringify(join(ROOT, "src/elements/MotionProvider/MotionProvider.tsx"))};
import { AppShell, Reader } from ${JSON.stringify(join(ROOT, "src/layout/index.ts"))};
import { PageSkeleton } from ${JSON.stringify(join(ROOT, "src/matter/PageSkeleton/PageSkeleton.tsx"))};
import { StatTile } from ${JSON.stringify(join(ROOT, "src/atoms/StatTile/StatTile.tsx"))};
import { Button } from ${JSON.stringify(join(ROOT, "src/atoms/Button/Button.tsx"))};
import { CARD_FLAT, EYEBROW } from ${JSON.stringify(join(ROOT, "src/styles/fragments.ts"))};
import { cn } from ${JSON.stringify(join(ROOT, "src/styles/cn.ts"))};
import { AiSearchSources, AiSearchSourcesSkeleton } from ${JSON.stringify(join(ROOT, "src/ai/rail/AiSearchSources.tsx"))};

const SOURCES = [1, 2, 3, 4].map((n) => ({
  n,
  title: "Paper source " + n,
  url: "https://example.com/" + n,
  netloc: "example.com",
  content: "Paper typography, optical material and layout geometry notes for source " + n + " with enough body to fill two lines.",
  img: "/icons/icon-192.png",
  engines: ["google"],
  score: 0.9,
  category: "general",
}));
const CITED = new Set([1, 2, 3, 4]);
const TOC = [{ id: "a", text: "Alpha", depth: 2 }, { id: "b", text: "Beta", depth: 2 }];

function DashLoaded() {
  return (
    <div className="@container space-y-4">
      <div className="space-y-1">
        <p className={EYEBROW}>Overview</p>
        <h2 className="font-serif text-2xl font-semibold text-ink">Workspace analytics</h2>
      </div>
      <dl className="grid grid-cols-2 gap-4 @sm:grid-cols-4">
        <StatTile label="Latency" value="118" unit="ms" mono />
        <StatTile label="Success" value="99.8" unit="%" />
        <StatTile label="Tokens" value="52.6k" unit="tokens" mono />
        <StatTile label="Runs" value="1,284" mono />
      </dl>
      <section className={cn(CARD_FLAT, "p-5 h-64 overflow-hidden")}>
        <div className="flex items-center justify-between gap-2">
          <p className="m-0 text-sm font-medium text-ink">Throughput</p>
          <Button variant="outline">Export</Button>
        </div>
        <div className="mt-5 space-y-4">
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <div className="mb-1.5 flex items-center justify-between text-xs text-ink-2"><span>Row {i}</span><span>80%</span></div>
              <div className="h-2 rounded-full bg-surface-2"><div className="h-2 w-3/5 rounded-full bg-accent-strong" /></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Bench() {
  const [dashLoaded, setDashLoaded] = useState(false);
  const [srcLoaded, setSrcLoaded] = useState(false);
  return (
    <LocaleProvider locale="en">
      <MotionProvider enabled>
        <div className="space-y-10 p-6">
          <div>
            <Button onClick={() => setDashLoaded(!dashLoaded)} variant="primary">toggle-dash</Button>
            <div className="mt-3 max-w-3xl" data-bench-dash>{dashLoaded ? <DashLoaded /> : <PageSkeleton />}</div>
          </div>
          <div>
            <Button onClick={() => setSrcLoaded(!srcLoaded)} variant="primary">toggle-sources</Button>
            <div className="mt-3 max-w-sm" data-bench-sources>
              {srcLoaded ? <AiSearchSources cited={CITED} expanded={false} onToggleExpanded={() => {}} sources={SOURCES} /> : <AiSearchSourcesSkeleton />}
            </div>
          </div>
        </div>
      </MotionProvider>
    </LocaleProvider>
  );
}

function StandaloneReader() {
  return (
    <LocaleProvider locale="en">
      <AppShell brand={<span>Brand</span>} footerCopyright="ZJ">
        <Reader toc={TOC} tocLabel="Contents">
          <article className="prose max-w-none">
            <h2 id="a">Alpha</h2>
            <p>Bounded standalone reading column inside plain AppShell without an outer PageFrame.</p>
            <h2 id="b">Beta</h2>
            <p>Second section body copy with enough length to wrap naturally on narrow screens.</p>
          </article>
        </Reader>
      </AppShell>
    </LocaleProvider>
  );
}

function ShellOnly({ custom }: { custom: boolean }) {
  return (
    <LocaleProvider locale="en">
      <AppShell
        brand={<span>Brand</span>}
        {...(custom ? { header: <div className="h-14 border-b border-line bg-surface px-4">Custom header</div> } : {})}
        footerCopyright="ZJ"
        menu={<p>Nav item</p>}
      >
        <div style={{ height: 1400 }}>Body</div>
      </AppShell>
    </LocaleProvider>
  );
}

window.__mount = (el, mode) => {
  const root = createRoot(el);
  root.render(mode === "reader" ? <StandaloneReader /> : mode === "shell" ? <ShellOnly custom={false} /> : mode === "custom" ? <ShellOnly custom /> : <Bench />);
};
`;

let viteServer: ViteDevServer | null = null;
let browser: BrowserLike | null = null;
let browserDisplay: BrowserDisplay | null = null;
let baseUrl = "";

beforeAll(async () => {
  if (!browserPath) return;
  mkdirSync(harnessDir, { recursive: true });
  const entryPath = join(harnessDir, "entry.tsx");
  writeFileSync(entryPath, HARNESS_ENTRY);
  const cssPath = join(harnessDir, "harness.css");
  const relGlobal = relative(harnessDir, join(ROOT, "playground/src/global.css")).split("\\").join("/");
  writeFileSync(cssPath, `@import "${relGlobal}";\n@source "./entry.tsx";\n`);

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><link rel="stylesheet" href="/@fs/${cssPath}" /></head><body class="m-0"><div id="root"></div><script type="module" src="/@fs/${entryPath}"></script></body></html>`;

  viteServer = await createServer({
    configFile: join(ROOT, "playground/vite.config.ts"),
    root: join(ROOT, "playground"),
    cacheDir: viteCacheDir,
    plugins: [
      {
        name: "layout-skeleton-harness",
        configureServer(s) {
          s.middlewares.use("/__layout-skeleton-h.html", async (_req, res) => {
            const out = await s.transformIndexHtml("/__layout-skeleton-h.html", html);
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(out);
          });
        },
      },
    ],
    server: { host: "127.0.0.1", port: 0, fs: { allow: [ROOT] } },
  });
  await viteServer.listen();
  const addr = viteServer.httpServer?.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;

  const rootRequire = createRequire(join(ROOT, "package.json"));
  const fromLighthouse = createRequire(rootRequire.resolve("lighthouse"));
  const mod = fromLighthouse("puppeteer-core") as {
    default?: { launch(o: Record<string, unknown>): Promise<BrowserLike> };
    launch?: (o: Record<string, unknown>) => Promise<BrowserLike>;
  };
  const launcher = mod.default ?? (mod as { launch(o: Record<string, unknown>): Promise<BrowserLike> });
  browserDisplay = await startBrowserDisplay();
  browser = await launcher.launch({
    executablePath: browserPath,
    headless: !browserDisplay.display,
    ...(browserDisplay.display ? { env: { ...process.env, DISPLAY: browserDisplay.display } } : {}),
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 120_000);

afterAll(async () => {
  if (browser) await browser.close();
  if (browserDisplay) await browserDisplay.stop();
  if (viteServer) await viteServer.close();
  rmSync(harnessDir, { recursive: true, force: true });
  rmSync(viteCacheDir, { recursive: true, force: true });
}, 60_000);

function trackBrowserErrors(page: PageLike): string[] {
  const errors: string[] = [];
  page.on("pageerror", (e: unknown) => errors.push(`pageerror: ${String(e)}`));
  page.on("console", (m: unknown) => {
    const msg = m as { type(): string; text(): string };
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  return errors;
}

const LIVE_ROUTES = [
  "layout/page-frame",
  "layout/chassis",
  "markdown/reader",
  "markdown/prose",
  "results/answers",
  "ai/chat-kit",
  "data/dashboard-parts",
  "results/card-gallery",
] as const;

describe("real-browser layout & skeleton geometry matrix", () => {
  it.skipIf(!browserPath)(
    "live representative routes pass 320/390/544/768/1024/1440 × light/dark/black with zero overflow, shared edges, reclaimed gutters and zero-jump skeleton swaps",
    async () => {
      const evidenceDir = process.env.LAYOUT_EVIDENCE_DIR;
      if (evidenceDir) mkdirSync(evidenceDir, { recursive: true });
      const tasks: Array<{ width: number; tier: (typeof TIERS)[number] }> = [];
      for (const width of WIDTHS) for (const tier of TIERS) tasks.push({ width, tier });

      let cursor = 0;
      const worker = async () => {
        while (cursor < tasks.length) {
          const task = req(tasks[cursor++]);
          const page = await req(browser).newPage();
          try {
            await page.setViewport({ width: task.width, height: task.width < 500 ? 844 : 960, deviceScaleFactor: 1 });
            await page.goto(`${baseUrl}/#/layout/page-frame`, { waitUntil: "domcontentloaded" });
            await page.evaluate((t) => {
              localStorage.setItem("zj-theme", t);
              localStorage.setItem("zj-design-lang", "en");
            }, task.tier);
            await page.reload({ waitUntil: "networkidle0" });
            await page.waitForSelector("[data-zj-bar]", { timeout: 20_000 });

            for (const route of LIVE_ROUTES) {
              const errors = trackBrowserErrors(page);
              await page.goto(`${baseUrl}/#/${route}`, { waitUntil: "domcontentloaded" });
              await page.reload({ waitUntil: "networkidle0" });
              if (route === "results/answers")
                await page.waitForSelector('input[inputmode="decimal"]', { timeout: 20_000 });
              if (route === "ai/chat-kit")
                await page.waitForSelector("[data-chat-workspace] .zjs-editor", { timeout: 20_000 });
              await page.waitForFunction(
                () => !document.querySelector("[data-demo-loading]") && Boolean(document.querySelector("main h1")),
                { timeout: 20_000 },
              );
              await new Promise((r) => setTimeout(r, 250));

              const m = await page.evaluate((rt: string) => {
                const rectOf = (el: Element | null | undefined) => {
                  if (!el) return null;
                  const b = el.getBoundingClientRect();
                  return {
                    l: +b.left.toFixed(1),
                    r: +b.right.toFixed(1),
                    w: +b.width.toFixed(1),
                    h: +b.height.toFixed(1),
                    t: +b.top.toFixed(1),
                  };
                };
                const base: Record<string, unknown> = {
                  overflow: document.documentElement.scrollWidth > window.innerWidth,
                  docScrollW: document.documentElement.scrollWidth,
                  specimenError: Boolean(document.querySelector("[data-specimen-error]")),
                };
                if (rt === "layout/page-frame") {
                  base.edgeText = Array.from(document.querySelectorAll("main p"))
                    .map((p) => p.textContent ?? "")
                    .find((s) => s.includes("Δedge"));
                }
                if (rt === "layout/chassis") {
                  const heroBox = document.querySelector('main [class*="band-phi"]') as HTMLElement | null;
                  const phiGrid = document.querySelector(
                    "main [class*='grid-cols-\\[var\\(--phi-fr\\)']",
                  ) as HTMLElement | null;
                  const art = document.querySelector("main svg[role='img']") as SVGElement | null;
                  const well = Array.from(document.querySelectorAll("main div")).find(
                    (d) =>
                      d.className.includes("aspect-video") &&
                      d.querySelector("svg") &&
                      getComputedStyle(d).backgroundColor === "rgb(0, 0, 0)",
                  );
                  const ratio = (el: Element | undefined) => {
                    if (!el) return 0;
                    const b = el.getBoundingClientRect();
                    return b.height > 0 ? b.width / b.height : 0;
                  };
                  base.hero = heroBox
                    ? {
                        ...rectOf(heroBox),
                        minH: parseFloat(getComputedStyle(heroBox).minHeight),
                        vh: window.innerHeight,
                      }
                    : null;
                  base.phi = phiGrid
                    ? {
                        template: getComputedStyle(phiGrid).gridTemplateColumns,
                        cols: Array.from(phiGrid.children).map((c) => rectOf(c)),
                      }
                    : null;
                  base.artRatio = ratio(art ?? undefined);
                  base.wellRatio = ratio(well);
                  base.dashedCount = document.querySelectorAll("main .border-dashed").length;
                }
                if (rt === "markdown/reader") {
                  const mainBody = document.querySelector("main .zj-page-frame-body") as HTMLElement | null;
                  const innerPf = mainBody
                    ? (Array.from(mainBody.children).find((c) => c.classList.contains("max-w-7xl")) as
                        | HTMLElement
                        | undefined)
                    : undefined;
                  const innerBody = innerPf
                    ? (innerPf.querySelector(".zj-page-frame-body") as HTMLElement | null)
                    : null;
                  const readerText = innerBody ? (innerBody.firstElementChild as HTMLElement | null) : null;
                  const mainTrack = innerBody?.parentElement ?? null;
                  const rail = innerPf
                    ? (Array.from(innerPf.children).find(
                        (c) => c !== mainTrack && getComputedStyle(c).display !== "none",
                      ) as HTMLElement | undefined)
                    : undefined;
                  base.mainBody = rectOf(mainBody);
                  base.innerPfPL = innerPf ? getComputedStyle(innerPf).paddingLeft : null;
                  base.readerText = readerText
                    ? { ...rectOf(readerText), maxW: parseFloat(getComputedStyle(readerText).maxWidth) }
                    : null;
                  base.rail = rail ? { ...rectOf(rail), w: rail.getBoundingClientRect().width } : null;
                  base.h1L = document.querySelector("main h1")?.getBoundingClientRect().left ?? null;
                }
                if (rt === "markdown/prose") {
                  const prose = document.querySelector("main .prose") as HTMLElement | null;
                  base.prose = prose
                    ? {
                        ...rectOf(prose),
                        bodyW: document.body.getBoundingClientRect().width,
                        fs: getComputedStyle(prose).fontSize,
                        lh: getComputedStyle(prose).lineHeight,
                      }
                    : null;
                  base.navContentL = (() => {
                    const navInner = document.querySelector("header > div");
                    return navInner
                      ? navInner.getBoundingClientRect().left + parseFloat(getComputedStyle(navInner).paddingLeft)
                      : 0;
                  })();
                }
                if (rt === "results/answers") {
                  const navInner = document.querySelector("header > div");
                  base.navContentL = navInner
                    ? navInner.getBoundingClientRect().left + parseFloat(getComputedStyle(navInner).paddingLeft)
                    : 0;
                  const rngW = (el: HTMLElement) => {
                    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                    let n = w.nextNode();
                    while (n && !n.textContent?.trim()) n = w.nextNode();
                    if (!n) return 0;
                    const r = document.createRange();
                    r.selectNodeContents(n);
                    return Math.max(0, ...Array.from(r.getClientRects()).map((x) => x.width));
                  };
                  const cases: unknown[] = [];
                  for (const shell of Array.from(document.querySelectorAll("[data-ai-source], [data-direct-answer]"))) {
                    const inp = shell.querySelector<HTMLInputElement>('input[inputmode="decimal"]');
                    if (!inp) continue;
                    const grid = reqDom(inp.closest(".grid"));
                    const toP = Array.from(grid.querySelectorAll("p")).find((p) =>
                      p.className.includes("text-lg"),
                    ) as HTMLElement;
                    const shellR = shell.getBoundingClientRect();
                    const toPanel = reqDom(toP.parentElement?.parentElement).getBoundingClientRect();
                    cases.push({
                      shellW: +shellR.width.toFixed(1),
                      shellL: +shellR.left.toFixed(1),
                      shellH: +shellR.height.toFixed(1),
                      workW: +grid.getBoundingClientRect().width.toFixed(1),
                      inputClientW: inp.clientWidth,
                      inputScrollW: inp.scrollWidth,
                      toClientW: toP.clientWidth,
                      toScrollW: toP.scrollWidth,
                      rangeTextW: +rngW(toP).toFixed(2),
                      text: toP.textContent,
                      insideY:
                        toP.getBoundingClientRect().bottom <= toPanel.bottom + 0.5 &&
                        toP.getBoundingClientRect().bottom <= shellR.bottom + 0.5,
                    });
                  }
                  base.cases = cases;
                }
                if (rt === "ai/chat-kit") {
                  const ws = document.querySelector("[data-chat-workspace]");
                  const composer = ws ? Array.from(ws.querySelectorAll(".rounded-card.border.bg-surface")).pop() : null;
                  const editor = ws?.querySelector(".zjs-editor");
                  base.ws = rectOf(ws);
                  base.composer = rectOf(composer);
                  base.editor = rectOf(editor);
                }
                return base;

                function reqDom(el: Element | null | undefined): HTMLElement {
                  if (!el) throw new Error("expected element");
                  return el as HTMLElement;
                }
              }, route);
              expect(m.overflow, `${route} ${task.tier}@${task.width} overflow`).toBe(false);
              expect(m.specimenError, `${route} ${task.tier}@${task.width} specimenError`).toBe(false);
              expect(errors, `${route} ${task.tier}@${task.width} browser errors`).toEqual([]);

              if (route === "layout/page-frame") {
                expect(String(m.edgeText), `${route} @${task.width}`).toContain("Δedge 0.0px");
              }
              if (route === "layout/chassis") {
                const hero = m.hero as { minH: number; vh: number };
                expect(hero.minH).toBeCloseTo(hero.vh / 1.61803398875, 0);
                expect(Number(m.artRatio)).toBeCloseTo(1.618034, 2);
                expect(Number(m.wellRatio)).toBeCloseTo(16 / 9, 3);
                expect(m.dashedCount).toBe(0);
                const phi = m.phi as { template: string; cols: Array<{ w: number; t: number; h: number }> };
                if (task.width >= 1024) {
                  const [a, b] = reqPair(phi.cols);
                  expect(a.w / (a.w + b.w)).toBeCloseTo(0.618034, 2);
                } else {
                  const [a, b] = reqPair(phi.cols);
                  expect(b.t).toBeGreaterThanOrEqual(a.t + a.h - 1);
                }
              }
              if (route === "markdown/reader") {
                expect(m.innerPfPL).toBe("0px");
                const mainBody = m.mainBody as { l: number; r: number; w: number };
                const readerText = m.readerText as { l: number; r: number; w: number; maxW: number };
                if (task.width < 1024) {
                  expect(readerText.l).toBeCloseTo(mainBody.l, 0);
                  expect(readerText.w).toBeCloseTo(Math.min(mainBody.w, readerText.maxW), 0);
                  if (task.width <= 544) expect(readerText.w).toBeCloseTo(mainBody.w, 0);
                } else {
                  const rail = m.rail as { r: number; w: number };
                  expect(rail.r).toBeCloseTo(mainBody.r, 0);
                  expect(rail.w).toBeCloseTo(task.width < 1280 ? 240 : 288, 0);
                }
              }
              if (route === "markdown/prose") {
                const prose = m.prose as { w: number; fs: string; lh: string; bodyW: number };
                expect(prose.fs).toBe("16px");
                expect(prose.lh).toBe("28px");
                if (task.width === 320) expect(prose.w).toBeCloseTo(prose.bodyW - 58, 0);
              }
              if (route === "results/answers") {
                const cases = m.cases as Array<{
                  shellW: number;
                  shellL: number;
                  shellH: number;
                  workW: number;
                  inputClientW: number;
                  inputScrollW: number;
                  toClientW: number;
                  toScrollW: number;
                  rangeTextW: number;
                  text: string;
                  insideY: boolean;
                }>;
                const bodyW = await page.evaluate(() => document.body.getBoundingClientRect().width);
                expect(cases.length).toBeGreaterThanOrEqual(3);
                for (const c of cases) {
                  expect(c.inputClientW).toBeGreaterThanOrEqual(50);
                  expect(c.inputScrollW).toBeLessThanOrEqual(c.inputClientW + 1);
                  expect(c.insideY, `rates/value inside shell ${task.tier}@${task.width}`).toBe(true);
                  expect(c.shellW).toBeLessThanOrEqual(bodyW - 32 + 0.5);
                }
                const fullCard = cases[0]!;
                const compactCard = cases[2]!;
                expect(Math.abs(fullCard.shellH - 224)).toBeLessThanOrEqual(0.5);
                expect(Math.abs(compactCard.shellH - 176)).toBeLessThanOrEqual(0.5);
                expect(compactCard.toScrollW).toBeLessThanOrEqual(compactCard.toClientW + 1);
                if (task.width === 320) {
                  expect(fullCard.shellW).toBeCloseTo(bodyW - 32, 0);
                  expect(fullCard.workW).toBeCloseTo(fullCard.shellW - 34, 0);
                  expect(fullCard.inputClientW).toBeGreaterThanOrEqual(74);
                  expect(fullCard.shellL).toBeCloseTo(Number(m.navContentL), 0);
                }
                if (task.width >= 390) {
                  expect(fullCard.toScrollW).toBeLessThanOrEqual(fullCard.toClientW + 1);
                }
                if (task.width === 320) {
                  await page.evaluate(() => {
                    const inp = document.querySelector<HTMLInputElement>('input[inputmode="decimal"]')!;
                    inp.scrollIntoView({ block: "center", behavior: "instant" });
                    inp.focus();
                    inp.select();
                  });
                  await page.keyboard.type("1000");
                  await new Promise((r) => setTimeout(r, 150));
                  const typed = await page.evaluate(() => {
                    const inp = document.activeElement as HTMLInputElement;
                    return {
                      v: inp.value,
                      s: inp.scrollWidth,
                      c: inp.clientWidth,
                      ov: document.documentElement.scrollWidth > window.innerWidth,
                    };
                  });
                  expect(typed).toEqual({ v: "1000", s: typed.s, c: typed.c, ov: false });
                  expect(typed.s).toBeLessThanOrEqual(typed.c + 1);
                }
              }
              if (route === "ai/chat-kit" && task.width === 320) {
                const wsW = (m.ws as { w: number }).w;
                expect((m.composer as { w: number }).w).toBeCloseTo(wsW - 34, 0);
                expect((m.editor as { w: number }).w).toBeCloseTo(wsW - 60, 0);
              }

              // Live skeleton → loaded swap checks (all tiers for loaded-clean check on one pass)
              if (task.tier === "light" && route === "data/dashboard-parts") {
                const before = await page.evaluate(() => {
                  const busy = document.querySelector('main [aria-busy="true"]') as HTMLElement;
                  const kids = Array.from(busy.children) as HTMLElement[];
                  return {
                    rootH: busy.getBoundingClientRect().height,
                    statH: kids[1]!.getBoundingClientRect().height,
                    panelH: kids[2]!.getBoundingClientRect().height,
                  };
                });
                await page.evaluate(() => {
                  const sw = Array.from(document.querySelectorAll('button[role="switch"]')).find((e) =>
                    (e.getAttribute("aria-label") || "").toLowerCase().includes("skeleton"),
                  ) as HTMLButtonElement;
                  sw.click();
                });
                await new Promise((r) => setTimeout(r, 250));
                const after = await page.evaluate(() => {
                  const dl = Array.from(document.querySelectorAll("main dl")).find((d) =>
                    d.parentElement?.querySelector("section.h-64"),
                  ) as HTMLElement;
                  const root = dl.parentElement as HTMLElement;
                  const kids = Array.from(root.children) as HTMLElement[];
                  return {
                    rootH: root.getBoundingClientRect().height,
                    statH: kids[1]!.getBoundingClientRect().height,
                    panelH: kids[2]!.getBoundingClientRect().height,
                    skLeft: document.querySelectorAll("main [data-dashboard-swap] .zjs-skeleton").length,
                    busyLeft: document.querySelectorAll("main [aria-busy='true']").length,
                  };
                });
                expect(after.skLeft).toBe(0);
                expect(after.statH).toBeCloseTo(before.statH, 0);
                expect(after.panelH).toBeCloseTo(before.panelH, 0);
                if (task.width >= 390) expect(after.rootH).toBeCloseTo(before.rootH, 0);
                else expect(after.rootH - before.rootH).toBeLessThanOrEqual(36.5);
              }
              if (task.tier === "light" && route === "results/card-gallery") {
                const beforeH = await page.evaluate(() => {
                  const grid = document.querySelector(".grid.xl\\:grid-cols-2")!;
                  return (grid.firstElementChild!.querySelector(".rounded-card") as HTMLElement).getBoundingClientRect()
                    .height;
                });
                await page.evaluate(() =>
                  (document.querySelector('button[role="switch"]') as HTMLButtonElement).click(),
                );
                await new Promise((r) => setTimeout(r, 250));
                const afterInfo = await page.evaluate(() => {
                  const grid = document.querySelector(".grid.xl\\:grid-cols-2")!;
                  const card = grid.firstElementChild!.querySelector("article") as HTMLElement;
                  return {
                    h: card.getBoundingClientRect().height,
                    skInCell: grid.firstElementChild!.querySelectorAll(".zjs-skeleton").length,
                  };
                });
                expect(afterInfo.skInCell).toBe(0);
                expect(afterInfo.h).toBeCloseTo(beforeH, 0);
              }

              if (
                evidenceDir &&
                task.tier !== "dark" &&
                (task.width === 320 || task.width === 390 || task.width === 1440)
              ) {
                await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
                await page.screenshot({
                  path: join(evidenceDir, `${route.replace("/", "-")}-${task.tier}-${task.width}.png`),
                });
              }
            }
          } finally {
            await page.close();
          }
        }
      };
      await Promise.all(Array.from({ length: 4 }, () => worker()));
    },
    480_000,
  );

  it.skipIf(!browserPath)(
    "App route lazy Suspense fallback mirrors DemoCard shell and SkeletonDemo resolves with no leftover sweep",
    async () => {
      const page = await req(browser).newPage();
      try {
        await page.setViewport({ width: 320, height: 844, deviceScaleFactor: 1 });
        await page.goto(`${baseUrl}/#/feedback/skeleton`, { waitUntil: "networkidle0" });
        await page.evaluate(() => localStorage.setItem("zj-design-lang", "en"));
        await page.goto(`${baseUrl}/#/feedback/skeleton`, { waitUntil: "networkidle0" });
        await page.reload({ waitUntil: "networkidle0" });
        await page.waitForSelector("main .zjs-skeleton", { timeout: 20_000 });
        const loadingSweep = await page.evaluate(() =>
          Array.from(document.querySelectorAll("main .zjs-skeleton"))
            .slice(0, 3)
            .map((s) => getComputedStyle(s, "::after").animationName),
        );
        expect(loadingSweep.every((n) => n === "zjs-skeleton-sweep")).toBe(true);
        // 1800ms timer resolves to settled content and unmounts all skeletons.
        await page.waitForFunction(() => document.querySelectorAll("main .zjs-skeleton").length === 0, {
          timeout: 8000,
        });
        await new Promise((r) => setTimeout(r, 200));
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      } finally {
        await page.close();
      }
    },
    120_000,
  );

  it.skipIf(!browserPath)(
    "package skeletons match final component tracks to 0px, stop sweep on idle/reduced-motion/motion-off, and AppShell/Reader geometry holds",
    async () => {
      for (const width of WIDTHS) {
        const page = await req(browser).newPage();
        const errors = trackBrowserErrors(page);
        try {
          await page.setViewport({ width, height: 960, deviceScaleFactor: 1 });
          await page.goto(`${baseUrl}/__layout-skeleton-h.html`, { waitUntil: "networkidle0" });
          await page.evaluate(() =>
            (window as unknown as { __mount(el: HTMLElement, mode: string): void }).__mount(
              document.getElementById("root")!,
              "bench",
            ),
          );
          await page.waitForSelector("[data-bench-dash] .zjs-skeleton", { timeout: 15_000 });

          const measureDash = () =>
            page.evaluate(() => {
              const root = (document.querySelector("[data-bench-dash]") as HTMLElement)
                .firstElementChild as HTMLElement;
              const kids = Array.from(root.children) as HTMLElement[];
              return {
                rootH: root.getBoundingClientRect().height,
                kids: kids.map((k) => +k.getBoundingClientRect().height.toFixed(1)),
              };
            });
          const d0 = await measureDash();
          const activeAnims = await page.evaluate(() =>
            Array.from(document.querySelectorAll("[data-bench-dash] .zjs-skeleton"))
              .slice(0, 3)
              .map((s) => getComputedStyle(s, "::after").animationName),
          );
          expect(activeAnims.every((n) => n === "zjs-skeleton-sweep")).toBe(true);

          await page.evaluate(() =>
            (
              Array.from(document.querySelectorAll("button")).find(
                (b) => b.textContent === "toggle-dash",
              ) as HTMLButtonElement
            ).click(),
          );
          await new Promise((r) => setTimeout(r, 200));
          const d1 = await measureDash();
          expect(d1.kids[1]).toBeCloseTo(d0.kids[1]!, 1);
          expect(d1.kids[2]).toBeCloseTo(d0.kids[2]!, 1);
          if (width >= 390) {
            expect(d1.kids[0]).toBeCloseTo(d0.kids[0]!, 1);
            expect(d1.rootH).toBeCloseTo(d0.rootH, 0);
          }
          expect(await page.evaluate(() => document.querySelectorAll("[data-bench-dash] .zjs-skeleton").length)).toBe(
            0,
          );

          const measureSrc = () =>
            page.evaluate(() => {
              const sec = document.querySelector("[data-bench-sources] section") as HTMLElement;
              const list = sec.lastElementChild as HTMLElement;
              const cards = Array.from(list.children).filter(
                (c) => c.querySelector("[data-ai-n]") || c.querySelector(".zjs-skeleton"),
              ) as HTMLElement[];
              const realCards = Array.from(sec.querySelectorAll("[data-ai-n]")) as HTMLElement[];
              const allCards = realCards.length ? realCards : cards;
              return {
                secH: sec.getBoundingClientRect().height,
                mb: getComputedStyle(sec).marginBottom,
                listH: list.getBoundingClientRect().height,
                cardHs: allCards.map((c) => +c.getBoundingClientRect().height.toFixed(1)),
                cardWs: allCards.map((c) => +c.getBoundingClientRect().width.toFixed(1)),
              };
            });
          const s0 = await measureSrc();

          await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
          await new Promise((r) => setTimeout(r, 120));
          const rm = await page.evaluate(() =>
            Array.from(document.querySelectorAll("[data-bench-sources] .zjs-skeleton"))
              .slice(0, 3)
              .map((s) => ({
                anim: getComputedStyle(s, "::after").animationName,
                op: getComputedStyle(s, "::after").opacity,
              })),
          );
          for (const r of rm) {
            expect(r.anim).toBe("none");
            expect(r.op).toBe("0");
          }
          await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "no-preference" }]);
          await new Promise((r) => setTimeout(r, 80));
          await page.evaluate(() => document.documentElement.setAttribute("data-motion", "off"));
          const off = await page.evaluate(() =>
            Array.from(document.querySelectorAll("[data-bench-sources] .zjs-skeleton"))
              .slice(0, 3)
              .map((s) => ({
                anim: getComputedStyle(s, "::after").animationName,
                op: getComputedStyle(s, "::after").opacity,
              })),
          );
          for (const r of off) {
            expect(r.anim).toBe("none");
            expect(r.op).toBe("0");
          }
          await page.evaluate(() => document.documentElement.removeAttribute("data-motion"));

          await page.evaluate(() =>
            (
              Array.from(document.querySelectorAll("button")).find(
                (b) => b.textContent === "toggle-sources",
              ) as HTMLButtonElement
            ).click(),
          );
          await new Promise((r) => setTimeout(r, 250));
          const s1 = await measureSrc();
          expect(s1.mb).toBe(s0.mb);
          expect(s1.secH).toBeCloseTo(s0.secH, 0);
          expect(s1.listH).toBeCloseTo(s0.listH, 0);
          expect(s1.cardHs).toEqual(s0.cardHs);
          expect(s1.cardWs).toEqual(s0.cardWs);
          expect(
            await page.evaluate(() => document.querySelectorAll("[data-bench-sources] .zjs-skeleton").length),
          ).toBe(0);

          expect(errors, `harness errors @${width}`).toEqual([]);
        } finally {
          await page.close();
        }
      }

      // Standalone Reader inside plain AppShell (no outer PageFrame): keeps its own px-4 MEASURE and aligns TOC with Footer.
      for (const width of [320, 1024, 1440]) {
        const page = await req(browser).newPage();
        try {
          await page.setViewport({ width, height: 960, deviceScaleFactor: 1 });
          await page.goto(`${baseUrl}/__layout-skeleton-h.html`, { waitUntil: "networkidle0" });
          await page.evaluate(() =>
            (window as unknown as { __mount(el: HTMLElement, mode: string): void }).__mount(
              document.getElementById("root")!,
              "reader",
            ),
          );
          await page.waitForSelector("footer", { timeout: 15_000 });
          await new Promise((r) => setTimeout(r, 200));
          const m = await page.evaluate(() => {
            const prose = document.querySelector(".prose") as HTMLElement;
            const pfRoot = prose.closest(".max-w-7xl") as HTMLElement;
            const innerBody = pfRoot.querySelector(".zj-page-frame-body") as HTMLElement;
            const mainTrack = innerBody.parentElement as HTMLElement;
            const rail = Array.from(pfRoot.children).find(
              (c) => c !== mainTrack && getComputedStyle(c).display !== "none",
            ) as HTMLElement | undefined;
            const footerInner = document.querySelector("footer > div") as HTMLElement;
            const fcs = getComputedStyle(footerInner);
            const fr = footerInner.getBoundingClientRect();
            const pr = prose.getBoundingClientRect();
            return {
              bodyW: document.body.getBoundingClientRect().width,
              proseL: pr.left,
              proseR: pr.right,
              proseW: pr.width,
              footerContentL: fr.left + parseFloat(fcs.paddingLeft),
              footerContentR: fr.right - parseFloat(fcs.paddingRight),
              railL: rail ? rail.getBoundingClientRect().left : null,
              railR: rail ? rail.getBoundingClientRect().right : null,
              pfPL: getComputedStyle(pfRoot).paddingLeft,
              overflow: document.documentElement.scrollWidth > window.innerWidth,
            };
          });
          expect(m.overflow).toBe(false);
          expect(m.pfPL).toBe("16px");
          if (width < 1024) {
            expect(m.proseL).toBeCloseTo(m.footerContentL, 0);
            expect(m.proseW).toBeCloseTo(m.bodyW - 32, 0);
          } else {
            expect(m.railR).toBeCloseTo(m.footerContentR, 0);
            expect(m.railL).not.toBeNull();
            expect(m.railL! - m.proseR).toBeCloseTo(40, 0);
          }
        } finally {
          await page.close();
        }
      }

      // AppShell built-in NavBar + mobile sheet at 3.5rem; custom header trigger strip at px-4.
      for (const mode of ["shell", "custom"] as const) {
        const page = await req(browser).newPage();
        try {
          await page.setViewport({ width: 320, height: 844, deviceScaleFactor: 1 });
          await page.goto(`${baseUrl}/__layout-skeleton-h.html`, { waitUntil: "networkidle0" });
          await page.evaluate(
            (m) =>
              (window as unknown as { __mount(el: HTMLElement, mode: string): void }).__mount(
                document.getElementById("root")!,
                m,
              ),
            mode,
          );
          await page.waitForSelector("button[aria-controls]", { timeout: 15_000 });
          const burger = await page.evaluate(() => {
            const b = document.querySelector("button[aria-controls]") as HTMLElement;
            const r = b.getBoundingClientRect();
            return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
          });
          await page.mouse.click(burger.x, burger.y);
          await new Promise((r) => setTimeout(r, 300));
          const m = await page.evaluate(() => {
            const sheet = document.querySelector('nav[id^="zj-sheet-"]') as HTMLElement;
            const bar = document.querySelector("header[data-zj-bar]") as HTMLElement | null;
            const r = sheet.getBoundingClientRect();
            return {
              sheetTop: r.top,
              sheetBottom: r.bottom,
              sheetMaxH: parseFloat(getComputedStyle(sheet).maxHeight),
              barBottom: bar ? bar.getBoundingClientRect().bottom : null,
              vh: window.innerHeight,
              burgerParentPL: parseFloat(
                getComputedStyle(document.querySelector("button[aria-controls]")!.parentElement!).paddingLeft,
              ),
              overflow: document.documentElement.scrollWidth > window.innerWidth,
            };
          });
          expect(m.overflow).toBe(false);
          expect(m.sheetBottom).toBeLessThanOrEqual(m.vh);
          if (mode === "shell") {
            expect(m.barBottom).not.toBeNull();
            expect(Math.abs(m.sheetTop - req(m.barBottom))).toBeLessThanOrEqual(1.5);
            expect(m.sheetMaxH).toBeCloseTo(m.vh - 56, 0);
          } else {
            expect(m.sheetTop).toBeGreaterThanOrEqual(56);
          }
        } finally {
          await page.close();
        }
      }
    },
    360_000,
  );
});

function reqPair<T>(arr: T[]): [T, T] {
  if (arr.length < 2) throw new Error(`expected >=2 items, got ${arr.length}`);
  return [arr[0] as T, arr[1] as T];
}
