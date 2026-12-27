import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer, type Server as HttpServer } from "node:http";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { cleanup, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { compile } from "tailwindcss";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { ProjectCardDemo } from "../playground/src/demos/display.tsx";
import { GROUPS } from "../playground/src/lib/demos.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import * as aiBarrel from "../src/ai/index.ts";
import { ReportPaper } from "../src/ai/render/report/ReportPaper.tsx";
import * as mainBarrel from "../src/index.ts";
import * as matterBarrel from "../src/matter/index.ts";
import { ProjectCard, type ProjectCardProps } from "../src/matter/ProjectCard/ProjectCard.tsx";
import * as mediaBarrel from "../src/media/index.ts";
import { MonitorFrame } from "../src/media/MonitorFrame.tsx";
import { RESULT_CARD } from "../src/results/cardParts.tsx";
import * as resultsBarrel from "../src/results/index.ts";
import { CARD_FLAT, PAPER_CARD, SURFACE_CELL } from "../src/styles/fragments.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");

function hasNoVisibleBoxShadow(shadow: string): boolean {
  if (shadow === "none") return true;
  const layers: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of shadow) {
    if (ch === "(") depth++;
    else if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      layers.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) layers.push(cur.trim());
  return layers.length > 0 && layers.every((l) => l.includes("rgba(0, 0, 0, 0)"));
}

function CustomSpaLink({ href, className, children }: { href: string; className?: string; children?: ReactNode }) {
  return (
    <a data-spa="1" href={href} className={className}>
      {children}
    </a>
  );
}

function expectType<T>(_value: T): void {
  void _value;
}

afterEach(() => {
  cleanup();
  document.documentElement.className = "";
  document.documentElement.removeAttribute("data-motion");
});

describe("matter wave 1B: ProjectCard mediaAspect, link/article semantics and paper lift contract", () => {
  it("mediaAspect defaults to 'phi' (including compact), supports only 'phi'|'wide' and never leaks to DOM", () => {
    expectType<"phi" | "wide">({} as NonNullable<ProjectCardProps["mediaAspect"]>);
    expectType<NonNullable<ProjectCardProps["mediaAspect"]>>("phi" as const);
    expectType<NonNullable<ProjectCardProps["mediaAspect"]>>("wide" as const);

    const { container, rerender } = render(<ProjectCard index={0} link="/p/a" title="ZJBlog" />);
    const link = screen.getByRole("link") as HTMLAnchorElement;
    expect(link.tagName).toBe("A");
    expect(link.getAttribute("href")).toBe("/p/a");
    const article = link.querySelector("article") as HTMLElement;
    expect(article).not.toBeNull();
    expect(article.parentElement).toBe(link);
    const cover = article.querySelector(".aspect-phi") as HTMLElement;
    expect(cover).not.toBeNull();
    expect(cover.classList.contains("aspect-[21/9]")).toBe(false);

    rerender(<ProjectCard compact index={0} link="/p/a" title="ZJBlog" />);
    expect(article.querySelector(".aspect-phi")).not.toBeNull();

    rerender(<ProjectCard index={0} link="/p/a" mediaAspect="phi" title="ZJBlog" />);
    expect(article.querySelector(".aspect-phi")).not.toBeNull();
    expect(article.querySelector(".aspect-\\[21\\/9\\]")).toBeNull();

    rerender(<ProjectCard index={0} link="/p/a" mediaAspect="wide" title="ZJBlog" />);
    const wideCover = article.querySelector<HTMLElement>(".aspect-\\[21\\/9\\]");
    expect(wideCover).not.toBeNull();
    expect(wideCover?.classList.contains("aspect-phi")).toBe(false);
    expect(container.innerHTML).not.toContain("mediaAspect");
    expect(container.innerHTML).not.toContain("mediaaspect");
  });

  it("keeps outer Link group-lift unshadowed and inner article PAPER_CARD group-lift-face with concentric cover radius", () => {
    const { container } = render(
      <ProjectCard index={1} link="https://github.com/hezhijie0327/ZJBlog" mediaAspect="wide" title="ZJBlog" />,
    );
    const link = container.firstElementChild as HTMLAnchorElement;
    const article = link.querySelector("article") as HTMLElement;
    const cover = article.querySelector<HTMLElement>(".aspect-\\[21\\/9\\]")!;
    expect(link.classList.contains("group")).toBe(true);
    expect(link.classList.contains("group-lift")).toBe(true);
    expect(link.classList.contains("rounded-card")).toBe(true);
    expect(link.className).not.toContain("shadow-");
    expect(link.className).not.toContain("bg-paper");
    expect(link.className).not.toContain("card-lift");

    expect(article.classList.contains("bg-paper")).toBe(true);
    expect(article.classList.contains("paper-optics")).toBe(true);
    expect(article.classList.contains("shadow-card")).toBe(true);
    expect(article.classList.contains("group-lift-face")).toBe(true);
    expect(article.className).not.toContain("group-hover:shadow-pop");
    expect(article.className).not.toContain("rotate-");
    expect(cover.className).toContain("rounded-[calc(var(--radius-card)-0.5rem)]");
    expect(article.className).toContain("p-2");
    expect(container.querySelector(".paper-tape")).toBeNull();
  });

  it("routes through linkComponent while preserving outer-link/inner-article structure", () => {
    render(<ProjectCard index={0} link="/internal" linkComponent={CustomSpaLink} title="SPA" />);
    const link = screen.getByRole("link");
    expect(link.getAttribute("data-spa")).toBe("1");
    expect(link.getAttribute("href")).toBe("/internal");
    expect(link.querySelector(":scope > article")).not.toBeNull();
  });

  it("ProjectCardDemo renders phi and wide matrices and a canonical mediaAspect='wide' snippet", () => {
    const { container } = render(
      <I18nProvider>
        <ProjectCardDemo />
      </I18nProvider>,
    );
    expect(container.querySelectorAll("[data-project-matrix='phi'] article")).toHaveLength(2);
    expect(container.querySelectorAll("[data-project-matrix='phi'] .aspect-phi")).toHaveLength(2);
    expect(container.querySelectorAll("[data-project-matrix='wide'] article")).toHaveLength(2);
    expect(container.querySelectorAll("[data-project-matrix='wide'] .aspect-\\[21\\/9\\]")).toHaveLength(2);
    const pre = container.querySelector("pre")?.textContent ?? "";
    expect(pre).toContain('mediaAspect="wide"');
    expect(pre).not.toContain("[&_.aspect-phi]");
  });
});

describe("matter wave 1B: ReportPaper, MonitorFrame and flat-surface material boundaries", () => {
  it("ReportPaper owns PAPER_CARD matte paper-optics without hover/sheen classes and honors cn overrides", () => {
    const { container, rerender } = render(
      <ReportPaper settled stampDate="2026-12-27" title="Report">
        <p>Body</p>
      </ReportPaper>,
    );
    const article = container.querySelector("article") as HTMLElement;
    for (const cls of ["rounded-card", "bg-paper", "paper-optics", "shadow-card", "zjs-answer-body", "zjs-prose"]) {
      expect(article.classList.contains(cls), cls).toBe(true);
    }
    for (const cls of [
      "card-lift",
      "group-lift",
      "group-lift-face",
      "card-sheen",
      "glass-optics",
      "backdrop-blur-glass",
    ]) {
      expect(article.classList.contains(cls), cls).toBe(false);
    }
    expect(article.className).not.toContain("rotate-");
    expect(article.querySelector(".zjs-prose")).toBeNull();

    rerender(
      <ReportPaper className="shadow-none bg-surface" title="Custom">
        x
      </ReportPaper>,
    );
    expect(article.classList.contains("shadow-none")).toBe(true);
    expect(article.classList.contains("shadow-card")).toBe(false);
    expect(article.classList.contains("bg-surface")).toBe(true);
    expect(article.classList.contains("bg-paper")).toBe(false);
  });

  it("leaves CARD_FLAT, RESULT_CARD, SURFACE_CELL and dense row shells flat (no paper-optics or lift/sheen)", () => {
    expect(CARD_FLAT).toBe("rounded-card border border-line bg-surface");
    expect(SURFACE_CELL).toBe("rounded-field border border-line bg-surface");
    expect(PAPER_CARD).toBe("rounded-card bg-paper paper-optics shadow-card");
    for (const frag of [CARD_FLAT, SURFACE_CELL, RESULT_CARD]) {
      expect(frag).not.toContain("paper-optics");
      expect(frag).not.toContain("card-sheen");
      expect(frag).not.toContain("group-lift");
      expect(frag).not.toContain("card-lift");
    }
  });

  it("preserves public runtime barrel identities, 266 routes, 389 components and physical import boundaries", () => {
    expect(mainBarrel.ProjectCard).toBe(matterBarrel.ProjectCard);
    expect(mainBarrel.ProjectCard).toBe(ProjectCard);
    expect(mainBarrel.MonitorFrame).toBe(mediaBarrel.MonitorFrame);
    expect(mediaBarrel.MonitorFrame).toBe(MonitorFrame);
    expect(aiBarrel.ReportPaper).toBe(ReportPaper);
    expect(resultsBarrel.RESULT_CARD).toBe(RESULT_CARD);
    expect(getPublicComponents()).toHaveLength(389);
    expect(getRegistryRoutes()).toHaveLength(266);
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(266);

    const checkFile = (rel: string, forbiddenTops: string[]) => {
      const abs = join(ROOT, rel);
      const src = readFileSync(abs, "utf8")
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/\/\/.*$/gm, "");
      for (const m of src.matchAll(/from\s+["']([^"']+)["']/g)) {
        const spec = m[1]!;
        expect(spec.startsWith("@hezhijie0327/zjdesign"), `${rel} self-import ${spec}`).toBe(false);
        if (!spec.startsWith(".")) continue;
        expect(/\/index\.tsx?$/.test(spec), `${rel} barrel import ${spec}`).toBe(false);
        const target = resolve(dirname(abs), spec);
        const targetRel = target.slice(ROOT.length + 1);
        const top = targetRel.startsWith("src/") ? (targetRel.slice(4).split("/")[0] ?? "") : "";
        expect(forbiddenTops.includes(top), `${rel} -> ${targetRel}`).toBe(false);
      }
    };
    checkFile("src/matter/ProjectCard/ProjectCard.tsx", [
      "elements",
      "media",
      "ai",
      "results",
      "chat",
      "markdown",
      "editor",
    ]);
    checkFile("src/media/MonitorFrame.tsx", ["ai", "matter", "results", "chat"]);
    checkFile("src/ai/render/report/ReportPaper.tsx", ["media", "results"]);
  });
});

/* ── Real-browser product-surface verification in Chrome ── */

interface PageLike {
  setViewport(opts: {
    width: number;
    height: number;
    deviceScaleFactor?: number;
    isMobile?: boolean;
    hasTouch?: boolean;
  }): Promise<void>;
  emulateMediaFeatures(features: Array<{ name: string; value: string }>): Promise<void>;
  emulateMediaType(type: string): Promise<void>;
  goto(url: string, opts?: { waitUntil?: string }): Promise<unknown>;
  close(): Promise<void>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  screenshot(opts?: { encoding?: string; path?: string }): Promise<unknown>;
  focus(selector: string): Promise<void>;
  keyboard: { press(key: string): Promise<void> };
  mouse: {
    move(x: number, y: number, opts?: { steps?: number }): Promise<void>;
    click(x: number, y: number): Promise<void>;
  };
  touchscreen: { tap(x: number, y: number): Promise<void> };
  waitForFunction(
    fn: string | ((...args: never[]) => unknown),
    opts?: { timeout?: number },
    ...args: unknown[]
  ): Promise<unknown>;
  $(selector: string): Promise<{ screenshot(opts: { path: string }): Promise<unknown> } | null>;
  createCDPSession(): Promise<{ send(method: string, params?: Record<string, unknown>): Promise<unknown> }>;
  on(event: string, cb: (...args: unknown[]) => void): void;
}

interface BrowserLike {
  newPage(): Promise<PageLike>;
  close(): Promise<void>;
}

function findBrowserExecutable(): string | null {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;

  const cacheRoot = join(homedir(), "Library", "Caches", "ms-playwright");
  if (existsSync(cacheRoot)) {
    for (const entry of readdirSync(cacheRoot)
      .filter((n) => n.startsWith("chromium_headless_shell-"))
      .sort()
      .reverse()) {
      const base = join(cacheRoot, entry);
      if (!existsSync(base)) continue;
      for (const sub of readdirSync(base)) {
        for (const rel of [
          "chrome-headless-shell",
          "chrome-headless-shell-mac-arm64/chrome-headless-shell",
          "chrome-linux/headless_shell",
        ]) {
          const p = join(base, sub, rel);
          if (existsSync(p)) return p;
        }
      }
    }
  }

  for (const p of [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ]) {
    if (existsSync(p)) return p;
  }
  return null;
}

const browserPath = findBrowserExecutable();
const EVIDENCE_DIR = process.env.MATTER_EVIDENCE_DIR;

let sharedBrowser: BrowserLike | null = null;
let browserDisplay: BrowserDisplay | null = null;
let httpServer: HttpServer | null = null;
let harnessUrl = "";
let jsBundle = "";

beforeAll(async () => {
  if (!browserPath) return;
  const rootRequire = createRequire(join(ROOT, "package.json"));
  const compiler = await compile('@import "tailwindcss";\n@import "./src/tokens/index.css";\n', {
    base: ROOT,
    loadStylesheet: async (id, base) => {
      let p: string;
      if (id === "tailwindcss") p = rootRequire.resolve("tailwindcss/index.css");
      else if (id.startsWith("tailwindcss/")) p = rootRequire.resolve(id);
      else p = resolve(base, id);
      return { path: p, content: readFileSync(p, "utf8"), base: dirname(p) };
    },
  });
  const fromVite = createRequire(rootRequire.resolve("@tailwindcss/vite"));
  const { Scanner } = fromVite("@tailwindcss/oxide") as {
    Scanner: new (opts: {
      sources: Array<{ base: string; pattern: string; negated: boolean }>;
    }) => { scan(): string[] };
  };
  const scanner = new Scanner({
    sources: [
      { base: ROOT, pattern: "src", negated: false },
      { base: ROOT, pattern: "playground/src", negated: false },
    ],
  });
  const cssBundle = compiler.build(scanner.scan());

  const cacheDir = join(ROOT, "node_modules/.cache/zj-matter-b-bundle");
  mkdirSync(cacheDir, { recursive: true });
  const entryPath = join(cacheDir, "entry.tsx");
  writeFileSync(
    entryPath,
    `
import React, { useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { LocaleProvider } from "${join(ROOT, "src/i18n/index.ts")}";
import { PAPER_CARD } from "${join(ROOT, "src/styles/fragments.ts")}";
import { ProjectCard } from "${join(ROOT, "src/matter/ProjectCard/ProjectCard.tsx")}";
import { MonitorFrame } from "${join(ROOT, "src/media/MonitorFrame.tsx")}";
import { ReportPaper } from "${join(ROOT, "src/ai/render/report/ReportPaper.tsx")}";
import { printDocument } from "${join(ROOT, "src/print/print.ts")}";

let root: Root | null = null;
const bump = (k: string) => { (window as unknown as Record<string, number>)[k] = ((window as unknown as Record<string, number>)[k] || 0) + 1; };

function App() {
  const [monMode, setMonMode] = useState<"default" | "fullscreen" | "immersive">("default");
  (window as unknown as Record<string, unknown>).__setMonitorMode = (m: "default" | "fullscreen" | "immersive") => setMonMode(m);
  return (
    <LocaleProvider locale="en">
      <div style={{ padding: "32px 0 80px", width: "100%", boxSizing: "border-box" }}>
        <section style={{ width: "min(360px, calc(100vw - 32px))", margin: "0 auto 40px", display: "grid", gap: 32 }}>
          <div id="pc-phi-wrap">
            <ProjectCard
              title="ZJBlog Paper"
              description="Default phi cover with load-aware image."
              domain="blog.example.org"
              index={0}
              link="/projects/zjblog"
              image="/media/paper-photo.webp"
            />
          </div>
          <div id="pc-wide-wrap">
            <ProjectCard
              title="Wide Studio"
              description="Canonical 21:9 cover with group-lift."
              domain="studio.example.org"
              index={1}
              link="https://example.org/studio"
              image="/media/paper-photo.webp"
              mediaAspect="wide"
            />
          </div>
          <div id="pc-mono-wide-wrap">
            <ProjectCard
              compact
              mediaAspect="wide"
              title="ZJSearch"
              description="Compact monogram banner."
              domain="search.example.org"
              index={2}
              link="/projects/zjsearch"
            />
          </div>
        </section>

        <section style={{ width: "min(840px, calc(100vw - 24px))", height: 600, margin: "0 auto 56px", display: "flex", flexDirection: "column" }}>
          <MonitorFrame
            aspectRatio={16 / 9}
            data-monitor-test=""
            fullscreen={monMode !== "default"}
            immersive={monMode === "immersive"}
            status={<span>HID Live</span>}
            statusActions={<span>1920×1080</span>}
            tabs={<div style={{ height: 32, padding: "6px 10px", fontSize: 12 }}>Page 1</div>}
            controls={
              <button id="mon-ctrl-btn" type="button" onClick={() => bump("__monCtrlClicks")} style={{ height: 32, padding: "0 10px" }}>
                Settings
              </button>
            }
            controlActions={<span style={{ fontSize: 11 }}>NUM</span>}
            dock={
              <div style={{ padding: "8px 12px", fontSize: 12 }}>
                <button id="mon-dock-btn" type="button" onClick={() => bump("__monDockClicks")} style={{ height: 28 }}>Dock action</button>
              </div>
            }
            overlay={
              <div id="overlay-shell-inner" style={{ position: "relative", width: "100%", height: "100%" }}>
                <button
                  id="overlay-hit-btn"
                  className="pointer-events-auto"
                  type="button"
                  onClick={() => bump("__overlayBtnClicks")}
                  style={{ position: "absolute", right: "10%", top: "18%", width: 104, height: 38 }}
                >
                  Overlay target
                </button>
              </div>
            }
          >
            <div
              id="well-inner"
              onClick={() => bump("__wellInnerClicks")}
              style={{ position: "relative", width: "100%", height: "100%" }}
            >
              <button
                id="well-hit-btn"
                type="button"
                onClick={() => bump("__wellBtnClicks")}
                style={{ position: "absolute", left: "10%", top: "18%", width: 120, height: 38 }}
              >
                Media target
              </button>
            </div>
          </MonitorFrame>
        </section>

        <section style={{ width: "min(560px, calc(100vw - 24px))", height: 360, margin: "0 auto 56px", display: "flex", flexDirection: "column" }}>
          <MonitorFrame
            density="compact"
            status={<span>Compact</span>}
            controls={<button type="button" style={{ height: 26 }}>Compact action</button>}
          >
            <div style={{ width: "100%", height: "100%", background: "black" }} />
          </MonitorFrame>
        </section>

        <section id="report-wrap" style={{ width: "min(680px, calc(100vw - 32px))", margin: "0 auto" }}>
          <ReportPaper
            eyebrow="RESEARCH REPORT"
            metaLine="2026-12-27 · ZJDesign matter study"
            settled
            stampDate="2026-12-27"
            stampLabel="FILED"
            subtitle="Matte cotton paper report shell"
            title="Cotton Research Report"
          >
            <h2>Findings on diffuse paper light</h2>
            <p>
              Static paper carries a broad matte diffuse wash in background-image, never an overlay above reading text and
              never a pointer-tracked hotspot across dense report prose. Print and screen preview clear to white paper.
            </p>
            <h3>Verification matrix</h3>
            <p>Screen optical layers, print media and the real printDocument preview pipeline all share one stylesheet.</p>
          </ReportPaper>
        </section>

        <div id="paper-card-ref" className={PAPER_CARD} style={{ width: 200, height: 120, margin: "24px auto" }} />
      </div>
    </LocaleProvider>
  );
}

(window as unknown as Record<string, unknown>).__mountSurfaceHarness = async (el: HTMLElement) => {
  if (root) root.unmount();
  root = createRoot(el);
  root.render(<App />);
};

(window as unknown as Record<string, unknown>).__openReportPrint = () => {
  (window as unknown as Record<string, number>).__printCalls = 0;
  window.print = () => {
    (window as unknown as Record<string, number>).__printCalls += 1;
  };
  const source = document.querySelector("#report-wrap article") as HTMLElement;
  const dispose = printDocument({
    brand: "ZJDesign",
    title: "Cotton Research Report",
    source,
    sources: [],
    closeLabel: "Close preview",
  });
  (window as unknown as Record<string, unknown>).__disposeReportPrint = dispose;
};
`,
  );

  const { build } = await import(pathToFileURL(rootRequire.resolve("vite")).href);
  let out: Array<{ output: Array<{ type: string; code?: string }> }>;
  try {
    out = (await build({
      configFile: false,
      logLevel: "silent",
      root: ROOT,
      define: { "process.env.NODE_ENV": JSON.stringify("development") },
      build: {
        write: false,
        rollupOptions: { external: ["mermaid"] },
        lib: { entry: entryPath, formats: ["iife"], name: "SurfaceHarness" },
      },
    })) as Array<{ output: Array<{ type: string; code?: string }> }>;
  } finally {
    rmSync(cacheDir, { recursive: true, force: true });
  }
  jsBundle = out[0]!.output.find((o) => o.type === "chunk")?.code ?? "";
  if (!jsBundle) throw new Error("empty surface harness bundle");

  const photoBytes = readFileSync(join(ROOT, "playground/public/media/paper-photo.webp"));
  httpServer = createServer((req, res) => {
    if (req.url?.startsWith("/media/paper-photo.webp")) {
      res.writeHead(200, { "Content-Type": "image/webp", "Cache-Control": "public, max-age=3600" });
      res.end(photoBytes);
      return;
    }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Surface audit</title><style>${cssBundle}\nhtml{transition:none!important;scroll-behavior:auto!important}</style></head><body style="margin:0;background:var(--bg);color:var(--ink)"><div id="root"></div></body></html>`,
    );
  });
  await new Promise<void>((r) => httpServer!.listen(0, "127.0.0.1", () => r()));
  const addr = httpServer.address();
  harnessUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}/`;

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

type Tier = "light" | "dark" | "black";

async function mountSurfacePage(opts: {
  width: number;
  tier?: Tier;
  reducedMotion?: "reduce" | "no-preference";
  touch?: boolean;
}): Promise<{ page: PageLike; errors: string[] }> {
  const page = await sharedBrowser!.newPage();
  const errors: string[] = [];
  page.on("pageerror", (err: unknown) => errors.push(String(err)));
  const height = opts.width < 500 ? 844 : 960;
  await page.setViewport({
    width: opts.width,
    height,
    deviceScaleFactor: 1,
    isMobile: Boolean(opts.touch),
    hasTouch: Boolean(opts.touch),
  });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: opts.reducedMotion ?? "no-preference" }]);
  await page.goto(harnessUrl, { waitUntil: "load" });
  if (opts.tier === "dark") {
    await page.evaluate(() => document.documentElement.classList.add("dark"));
  } else if (opts.tier === "black") {
    await page.evaluate(() => document.documentElement.classList.add("dark", "black"));
  }
  if (opts.touch) {
    const cdp = await page.createCDPSession();
    await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await page.setViewport({ width: opts.width, height, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  }
  await page.evaluate((code) => {
    const s = document.createElement("script");
    s.textContent = code as string;
    document.head.appendChild(s);
  }, jsBundle);
  await page.evaluate(async () => {
    await (window as unknown as { __mountSurfaceHarness(el: HTMLElement): Promise<void> }).__mountSurfaceHarness(
      document.getElementById("root") as HTMLElement,
    );
  });
  await page.evaluate(async () => {
    await Promise.all(Array.from(document.images).map((img) => (img.complete ? null : img.decode().catch(() => null))));
    await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
  });
  return { page, errors };
}

async function centerOnScreen(page: PageLike, selector: string): Promise<{ x: number; y: number }> {
  return page.evaluate((sel) => {
    const el = document.querySelector(sel as string) as HTMLElement;
    const initial = el.getBoundingClientRect();
    window.scrollTo({
      top: Math.max(0, window.scrollY + initial.top - (window.innerHeight - initial.height) / 2),
      left: 0,
      behavior: "instant",
    });
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }, selector);
}

async function saveElementShot(page: PageLike, selector: string, name: string) {
  if (!EVIDENCE_DIR) return;
  mkdirSync(EVIDENCE_DIR, { recursive: true });
  const handle = await page.$(selector);
  if (handle) await handle.screenshot({ path: join(EVIDENCE_DIR, name) });
}

/** Decodes a full-viewport screenshot in-page and samples CSS-pixel coordinates. */
async function samplePixels(page: PageLike, points: Array<{ x: number; y: number }>): Promise<number[][]> {
  const yBefore = await page.evaluate(() => window.scrollY);
  const shot = (await page.screenshot({ encoding: "base64" })) as string;
  const yAfter = await page.evaluate(() => window.scrollY);
  expect(Math.abs(yAfter - yBefore)).toBeLessThan(0.5);
  return page.evaluate(
    async (b64, pts) => {
      const blob = await (await fetch(`data:image/png;base64,${b64}`)).blob();
      const bmp = await createImageBitmap(blob);
      const cv = document.createElement("canvas");
      cv.width = bmp.width;
      cv.height = bmp.height;
      const ctx = cv.getContext("2d")!;
      ctx.drawImage(bmp, 0, 0);
      const sx = bmp.width / window.innerWidth;
      const sy = bmp.height / window.innerHeight;
      return pts.map((p) => {
        const d = ctx.getImageData(Math.round(p.x * sx), Math.round(p.y * sy), 1, 1).data;
        return [d[0]!, d[1]!, d[2]!];
      });
    },
    shot,
    points,
  );
}

describe("matter wave 1B: real-browser ProjectCard phi/wide, lift, gates and semantics", () => {
  it.skipIf(!browserPath)(
    "ProjectCard phi vs wide geometry, concentric radii, Link/article lift+shadow coherence and touch/reduced-motion/focus gates",
    async () => {
      for (const width of [1440, 390]) {
        for (const tier of ["light", "dark", "black"] as const) {
          const { page, errors } = await mountSurfacePage({ width, tier });
          try {
            const geom = await page.evaluate(() => {
              const read = (wrapSel: string) => {
                const wrap = document.querySelector(wrapSel) as HTMLElement;
                const link = wrap.querySelector("a") as HTMLElement;
                const article = link.querySelector("article") as HTMLElement;
                const slot = article.firstElementChild as HTMLElement;
                const img = slot.querySelector("img");
                const csSlot = getComputedStyle(slot);
                return {
                  linkTag: link.tagName,
                  articleParentIsLink: article.parentElement === link,
                  linkRadius: getComputedStyle(link).borderTopLeftRadius,
                  articleRadius: getComputedStyle(article).borderTopLeftRadius,
                  coverRadius: csSlot.borderTopLeftRadius,
                  slotClass: slot.className,
                  slotAspectCss: csSlot.aspectRatio,
                  slotRatio: slot.getBoundingClientRect().width / slot.getBoundingClientRect().height,
                  imgFills: img
                    ? Math.abs(img.getBoundingClientRect().width - slot.getBoundingClientRect().width) < 0.5 &&
                      Math.abs(img.getBoundingClientRect().height - slot.getBoundingClientRect().height) < 0.5
                    : null,
                  linkBoxShadow: getComputedStyle(link).boxShadow,
                  articleBoxShadow: getComputedStyle(article).boxShadow,
                  articleBg: getComputedStyle(article).backgroundImage,
                  tapeCount: wrap.querySelectorAll(".paper-tape").length,
                };
              };
              return {
                phi: read("#pc-phi-wrap"),
                wide: read("#pc-wide-wrap"),
                monoWide: read("#pc-mono-wide-wrap"),
                overflowX: document.documentElement.scrollWidth > window.innerWidth,
              };
            });

            expect(geom.overflowX).toBe(false);
            for (const g of [geom.phi, geom.wide, geom.monoWide]) {
              expect(g.linkTag).toBe("A");
              expect(g.articleParentIsLink).toBe(true);
              expect(g.tapeCount).toBe(0);
              expect(Number.parseFloat(g.articleRadius)).toBeCloseTo(17, 0);
              expect(Number.parseFloat(g.coverRadius)).toBeCloseTo(9, 0);
              expect(g.linkBoxShadow).toBe("none");
              expect(g.articleBoxShadow).not.toBe("none");
            }
            expect(geom.phi.slotClass).toContain("aspect-phi");
            expect(Math.abs(geom.phi.slotRatio - 1.618034)).toBeLessThan(0.005);
            expect(geom.phi.imgFills).toBe(true);
            expect(geom.wide.slotClass).toContain("aspect-[21/9]");
            expect(Math.abs(geom.wide.slotRatio - 21 / 9)).toBeLessThan(0.005);
            expect(geom.wide.imgFills).toBe(true);
            expect(geom.monoWide.slotClass).toContain("aspect-[21/9]");
            expect(Math.abs(geom.monoWide.slotRatio - 21 / 9)).toBeLessThan(0.005);
            expect(geom.monoWide.imgFills).toBeNull();

            // Fine-pointer hover lifts Link and expands article shadow together; no wrapper shadow
            const pt = await page.evaluate(() => {
              const el = document.querySelector("#pc-wide-wrap article") as HTMLElement;
              const init = el.getBoundingClientRect();
              window.scrollTo({
                top: Math.max(0, window.scrollY + init.top - (window.innerHeight - init.height) / 2),
                behavior: "instant",
              });
              const slot = el.firstElementChild!.getBoundingClientRect();
              return { x: slot.left + slot.width / 2, y: slot.top + slot.height / 2 };
            });
            await page.mouse.move(3, 3);
            await new Promise((r) => setTimeout(r, 300));
            await page.mouse.move(pt.x, pt.y, { steps: 3 });
            await page.waitForFunction(
              () => getComputedStyle(document.querySelector("#pc-wide-wrap a")!).translate === "0px -2px",
              { timeout: 3000 },
            );
            const hov = await page.evaluate(() => {
              const link = document.querySelector("#pc-wide-wrap a") as HTMLElement;
              const article = link.querySelector("article") as HTMLElement;
              const img = article.querySelector("img") as HTMLElement;
              return {
                linkTranslate: getComputedStyle(link).translate,
                linkBoxShadow: getComputedStyle(link).boxShadow,
                articleBoxShadow: getComputedStyle(article).boxShadow,
                articleBg: getComputedStyle(article).backgroundImage,
                linkY: link.getBoundingClientRect().y,
                articleY: article.getBoundingClientRect().y,
                imgY: img.getBoundingClientRect().y,
              };
            });
            expect(hov.linkBoxShadow).toBe("none");
            expect(hov.articleBoxShadow).not.toBe(geom.wide.articleBoxShadow);
            expect(hov.articleBg).toBe(geom.wide.articleBg);

            // Measure exact dy deltas via fresh rest vs hover pair on the cover slot
            await page.mouse.move(3, 3);
            await page.waitForFunction(
              () => getComputedStyle(document.querySelector("#pc-wide-wrap a")!).translate === "none",
              { timeout: 3000 },
            );
            const restY = await page.evaluate(() => {
              const a = document.querySelector("#pc-wide-wrap article")!;
              const s = a.firstElementChild!;
              const im = s.querySelector("img")!;
              return {
                article: a.getBoundingClientRect().y,
                slot: s.getBoundingClientRect().y,
                img: im.getBoundingClientRect().y,
              };
            });
            await page.mouse.move(pt.x, pt.y, { steps: 3 });
            await page.waitForFunction(
              () => getComputedStyle(document.querySelector("#pc-wide-wrap a")!).translate === "0px -2px",
              { timeout: 3000 },
            );
            const hovY = await page.evaluate(() => {
              const a = document.querySelector("#pc-wide-wrap article")!;
              const s = a.firstElementChild!;
              const im = s.querySelector("img")!;
              return {
                article: a.getBoundingClientRect().y,
                slot: s.getBoundingClientRect().y,
                img: im.getBoundingClientRect().y,
              };
            });
            expect(hovY.article - restY.article).toBeCloseTo(-2, 1);
            expect(hovY.slot - restY.slot).toBeCloseTo(-2, 1);
            expect(hovY.img - restY.img).toBeCloseTo(-2, 1);

            // Keyboard focus on the Link itself suppresses focus-within lift
            await page.focus("#pc-wide-wrap a");
            await page.mouse.move(3, 3);
            await page.waitForFunction(
              () => getComputedStyle(document.querySelector("#pc-wide-wrap a")!).translate === "none",
              { timeout: 3000 },
            );
            await page.mouse.move(pt.x, pt.y, { steps: 3 });
            await new Promise((r) => setTimeout(r, 320));
            expect(
              await page.evaluate(() => getComputedStyle(document.querySelector("#pc-wide-wrap a")!).translate),
            ).toBe("none");
            await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());

            await saveElementShot(page, "#pc-phi-wrap", `project-phi-${tier}-${width}.png`);
            await saveElementShot(page, "#pc-wide-wrap", `project-wide-${tier}-${width}.png`);
            expect(errors).toEqual([]);
          } finally {
            await page.close();
          }
        }
      }

      // Reduced motion + touch gates on ProjectCard
      {
        const { page } = await mountSurfacePage({ width: 1440, tier: "dark", reducedMotion: "reduce" });
        try {
          const pt = await centerOnScreen(page, "#pc-wide-wrap article");
          await page.mouse.move(pt.x, pt.y, { steps: 3 });
          await new Promise((r) => setTimeout(r, 350));
          expect(
            await page.evaluate(() => getComputedStyle(document.querySelector("#pc-wide-wrap a")!).translate),
          ).toBe("none");
        } finally {
          await page.close();
        }
      }
      {
        const { page } = await mountSurfacePage({ width: 390, tier: "light", touch: true });
        try {
          const pt = await centerOnScreen(page, "#pc-wide-wrap article");
          await page.evaluate(() => {
            document.querySelector("#pc-wide-wrap a")!.addEventListener("click", (e) => e.preventDefault());
          });
          await page.touchscreen.tap(pt.x, pt.y);
          await new Promise((r) => setTimeout(r, 350));
          const st = await page.evaluate(() => ({
            fine: matchMedia("(hover: hover) and (pointer: fine)").matches,
            translate: getComputedStyle(document.querySelector("#pc-wide-wrap a")!).translate,
          }));
          expect(st.fine).toBe(false);
          expect(st.translate).toBe("none");
        } finally {
          await page.close();
        }
      }
    },
    120_000,
  );
});

describe("matter wave 1B: real-browser MonitorFrame matte housing, pure-black well and unchanged geometry", () => {
  it.skipIf(!browserPath)(
    "single matte field on housing, transparent seams, pure black optical-free well, exact fit/bar heights, hit-testing and fullscreen",
    async () => {
      const stripMetrics: Record<string, unknown> = {};

      for (const width of [1440, 390]) {
        for (const tier of ["light", "dark", "black"] as const) {
          const { page, errors } = await mountSurfacePage({ width, tier });
          try {
            await centerOnScreen(page, "#mon-ctrl-btn");
            await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }));
            await page.mouse.move(2, 2);
            await page.waitForFunction(
              () => {
                const frame = document.querySelector("[data-aspect-box] [data-frame-aspect]") as HTMLElement | null;
                const well = frame?.querySelector(".bg-black") as HTMLElement | null;
                return Boolean(well?.style.height);
              },
              { timeout: 5000 },
            );
            await new Promise((r) => setTimeout(r, 200));

            const base = await page.evaluate(() => {
              // Locate main aspect-fit MonitorFrame (skip compact)
              const fitFrame = document.querySelector("[data-frame-aspect]") as HTMLElement;
              const box = fitFrame.parentElement as HTMLElement;
              const cs = (el: Element) => getComputedStyle(el);
              const well = fitFrame.querySelector(".bg-black") as HTMLElement;
              const surfaceProbe = document.createElement("div");
              surfaceProbe.className = "bg-surface";
              surfaceProbe.style.cssText = "position:fixed;left:-10px;top:-10px;width:4px;height:4px";
              document.body.appendChild(surfaceProbe);
              const surfaceColor = cs(surfaceProbe).backgroundColor;
              surfaceProbe.remove();

              const stripEls = Array.from(fitFrame.children).filter(
                (el) => !el.classList.contains("bg-black"),
              ) as HTMLElement[];
              const statusBar = fitFrame.querySelector(".min-h-9") as HTMLElement;
              const ctrlBar = fitFrame.querySelector(".min-h-12") as HTMLElement;
              const dockWrap = stripEls[stripEls.length - 1]!;
              const wellRect = well.getBoundingClientRect();
              const statusRect = statusBar.getBoundingClientRect();
              const ctrlRect = ctrlBar.getBoundingClientRect();
              const dockRect = dockWrap.getBoundingClientRect();
              const sampleX = fitFrame.getBoundingClientRect().left + fitFrame.getBoundingClientRect().width * 0.72;

              return {
                boxFlex: getComputedStyle(box).display === "flex",
                frameBgImage: cs(fitFrame).backgroundImage,
                frameBgColor: cs(fitFrame).backgroundColor,
                surfaceColor,
                frameHasShadow: cs(fitFrame).boxShadow !== "none",
                frameHasGlass: fitFrame.className.includes("glass") || fitFrame.className.includes("backdrop-blur"),
                stripComputed: stripEls.map((el) => ({
                  bgImage: cs(el).backgroundImage,
                  bgColor: cs(el).backgroundColor,
                })),
                stripClasses: stripEls.map((el) => el.className),
                statusHeight: statusBar.offsetHeight,
                ctrlHeight: ctrlBar.offsetHeight,
                wellBgColor: cs(well).backgroundColor,
                wellBgImage: cs(well).backgroundImage,
                wellRect: { x: wellRect.left, y: wellRect.top, w: wellRect.width, h: wellRect.height },
                wellStyleHeight: Number.parseFloat(well.style.height),
                wellOffsetHeight: well.offsetHeight,
                wellRatio: wellRect.width / wellRect.height,
                sampleStripPoints: {
                  x: sampleX,
                  statusY: statusRect.top + statusRect.height / 2,
                  ctrlY: ctrlRect.top + ctrlRect.height / 2,
                  dockY: dockRect.top + dockRect.height / 2,
                },
                wellBlackSamplePoints: [
                  { x: wellRect.left + 10, y: wellRect.top + 10 },
                  { x: wellRect.left + wellRect.width * 0.5, y: wellRect.bottom - 10 },
                  { x: wellRect.left + wellRect.width - 10, y: wellRect.bottom - 10 },
                  { x: wellRect.left + wellRect.width * 0.45, y: wellRect.top + 12 },
                ],
                overflowX: document.documentElement.scrollWidth > window.innerWidth,
              };
            });

            expect(base.overflowX).toBe(false);
            expect(base.frameBgImage).toContain("gradient");
            expect(base.frameBgImage).not.toBe(base.wellBgImage);
            expect(base.frameBgColor).toBe(base.surfaceColor);
            expect(base.frameHasShadow).toBe(true);
            expect(base.frameHasGlass).toBe(false);
            expect(base.stripComputed.length).toBe(4); // status, tabs, controls, dock
            for (const s of base.stripComputed) {
              expect(s.bgImage).toBe("none");
              expect(s.bgColor).toBe("rgba(0, 0, 0, 0)");
            }
            expect(base.wellBgColor).toBe("rgb(0, 0, 0)");
            expect(base.wellBgImage).toBe("none");
            expect(Math.abs(base.wellRatio - 16 / 9)).toBeLessThan(0.005);
            expect(Math.abs(base.wellStyleHeight - base.wellOffsetHeight)).toBeLessThan(1);
            expect(base.statusHeight).toBeGreaterThanOrEqual(36); // min-h-9
            expect(base.ctrlHeight).toBeGreaterThanOrEqual(48); // min-h-12

            // Pure black well pixel patches and smooth matte seam strip pixels
            await page.evaluate(() => {
              const fitFrame = document.querySelector("[data-frame-aspect]")!;
              const r = fitFrame.getBoundingClientRect();
              window.scrollTo({ top: Math.max(0, window.scrollY + r.top - 40), left: 0, behavior: "instant" });
            });
            // Recompute viewport sample coordinates after scroll
            const ptsNow = await page.evaluate(() => {
              const fitFrame = document.querySelector("[data-frame-aspect]") as HTMLElement;
              const stripEls = Array.from(fitFrame.children).filter(
                (el) => !el.classList.contains("bg-black"),
              ) as HTMLElement[];
              const s0 = stripEls[0]!.getBoundingClientRect();
              const s1 = stripEls[1]!.getBoundingClientRect();
              const s2 = stripEls[2]!.getBoundingClientRect();
              const s3 = stripEls[3]!.getBoundingClientRect();
              const well = fitFrame.querySelector(".bg-black")!.getBoundingClientRect();
              const x = fitFrame.getBoundingClientRect().left + fitFrame.getBoundingClientRect().width * 0.5;
              return {
                strips: [
                  { x, y: s0.top + s0.height / 2 },
                  { x, y: s1.top + s1.height / 2 },
                  { x, y: s2.top + s2.height / 2 },
                  { x, y: s3.top + s3.height / 2 },
                ],
                blacks: [
                  { x: well.left + 10, y: well.top + 10 },
                  { x: well.left + well.width * 0.5, y: well.bottom - 10 },
                  { x: well.left + well.width - 10, y: well.bottom - 10 },
                  { x: well.left + well.width * 0.45, y: well.top + 12 },
                ],
              };
            });
            const sampled = await samplePixels(page, [...ptsNow.strips, ...ptsNow.blacks]);
            const stripPx = sampled.slice(0, 4);
            const blackPx = sampled.slice(4);
            for (const b of blackPx) expect(b).toEqual([0, 0, 0]);
            // Single matte field continuity: adjacent strip pixel deltas stay small, no per-bar hotspot reset
            const maxStripDelta = (a: number[], b: number[]) =>
              Math.max(...[0, 1, 2].map((c) => Math.abs(a[c]! - b[c]!)));
            const adj0 = maxStripDelta(stripPx[0]!, stripPx[1]!);
            const adj1 = maxStripDelta(stripPx[1]!, stripPx[2]!);
            const topToBottom = maxStripDelta(stripPx[0]!, stripPx[3]!);
            const dockVsStatusLum = (p: number[]) => p[0]! + p[1]! + p[2]!;
            const dockLumDelta = dockVsStatusLum(stripPx[3]!) - dockVsStatusLum(stripPx[0]!);
            stripMetrics[`${tier}@${width}`] = { stripPx, adj0, adj1, topToBottom, dockLumDelta };
            if (tier === "dark" || tier === "black") {
              expect(topToBottom).toBeLessThanOrEqual(8);
              expect(adj0).toBeLessThanOrEqual(4);
              expect(adj1).toBeLessThanOrEqual(4);
              expect(dockLumDelta).toBeLessThanOrEqual(12); // bottom never brighter than top hotspot
            } else {
              expect(topToBottom).toBeLessThanOrEqual(18);
              expect(dockLumDelta).toBeLessThanOrEqual(10);
            }

            // Pointer hit-testing: well button, pass-through overlay shell, overlay button, control button, dock button
            const hitPoints = await page.evaluate(() => {
              const center = (sel: string) => {
                const r = document.querySelector(sel)!.getBoundingClientRect();
                return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
              };
              const well = document.querySelector(".bg-black")!.getBoundingClientRect();
              return {
                wellBtn: center("#well-hit-btn"),
                passThrough: { x: well.left + well.width * 0.5, y: well.top + well.height * 0.78 },
                overlayBtn: center("#overlay-hit-btn"),
                ctrlBtn: center("#mon-ctrl-btn"),
                dockBtn: center("#mon-dock-btn"),
              };
            });
            const elementHitCheck = await page.evaluate((pts) => {
              const at = (p: { x: number; y: number }) => {
                const el = document.elementFromPoint(p.x, p.y) as HTMLElement | null;
                return el
                  ? {
                      id: el.id,
                      tag: el.tagName,
                      inWellInner: Boolean(el.closest("#well-inner")),
                      inOverlayShell: Boolean(el.closest("#overlay-shell-inner")),
                    }
                  : null;
              };
              return {
                wellBtn: at(pts.wellBtn),
                passThrough: at(pts.passThrough),
                overlayBtn: at(pts.overlayBtn),
                ctrlBtn: at(pts.ctrlBtn),
              };
            }, hitPoints);
            expect(elementHitCheck.wellBtn?.id).toBe("well-hit-btn");
            expect(elementHitCheck.passThrough?.inWellInner).toBe(true);
            expect(elementHitCheck.passThrough?.inOverlayShell).toBe(false);
            expect(elementHitCheck.overlayBtn?.id).toBe("overlay-hit-btn");
            expect(elementHitCheck.ctrlBtn?.id).toBe("mon-ctrl-btn");

            const clickCounter = async (key: string) =>
              page.evaluate((k) => (window as unknown as Record<string, number>)[k] || 0, key);
            await page.mouse.click(hitPoints.wellBtn.x, hitPoints.wellBtn.y);
            expect(await clickCounter("__wellBtnClicks")).toBe(1);
            await page.mouse.click(hitPoints.passThrough.x, hitPoints.passThrough.y);
            expect(await clickCounter("__wellInnerClicks")).toBeGreaterThanOrEqual(1);
            const wellInnerBeforeOverlay = await clickCounter("__wellInnerClicks");
            await page.mouse.click(hitPoints.overlayBtn.x, hitPoints.overlayBtn.y);
            expect(await clickCounter("__overlayBtnClicks")).toBe(1);
            expect(await clickCounter("__wellInnerClicks")).toBe(wellInnerBeforeOverlay);
            await page.mouse.click(hitPoints.ctrlBtn.x, hitPoints.ctrlBtn.y);
            expect(await clickCounter("__monCtrlClicks")).toBe(1);
            await page.mouse.click(hitPoints.dockBtn.x, hitPoints.dockBtn.y);
            expect(await clickCounter("__monDockClicks")).toBe(1);

            // Compact density bar heights unchanged (status min-h-8=32, controls min-h-10=40)
            const compactHeights = await page.evaluate(() => {
              const frames = Array.from(document.querySelectorAll(".paper-optics")).filter((el) =>
                el.classList.contains("data-[fullscreen]:rounded-none"),
              ) as HTMLElement[];
              const compact = frames.find(
                (f) => !f.hasAttribute("data-frame-aspect") && f.querySelector(".min-h-8"),
              ) as HTMLElement;
              return {
                status: compact.querySelector(".min-h-8")?.getBoundingClientRect().height ?? 0,
                controls: compact.querySelector(".min-h-10")?.getBoundingClientRect().height ?? 0,
                frameBg: getComputedStyle(compact).backgroundImage,
              };
            });
            expect(compactHeights.status).toBeGreaterThanOrEqual(32);
            expect(compactHeights.controls).toBeGreaterThanOrEqual(40);
            expect(compactHeights.frameBg).toContain("gradient");

            await saveElementShot(page, "[data-aspect-box]", `monitor-frame-${tier}-${width}.png`);

            // Fullscreen windowed (bars visible, flush frame) and immersive (all bars gone, well fills frame)
            await page.evaluate(() =>
              (window as unknown as { __setMonitorMode(m: string): void }).__setMonitorMode("fullscreen"),
            );
            await new Promise((r) => setTimeout(r, 200));
            const fs = await page.evaluate(() => {
              const frames = Array.from(document.querySelectorAll("[data-fullscreen='true']")) as HTMLElement[];
              const f = frames[0]!;
              const well = f.querySelector(".bg-black") as HTMLElement;
              return {
                count: frames.length,
                radius: getComputedStyle(f).borderTopLeftRadius,
                shadow: getComputedStyle(f).boxShadow,
                borderW: getComputedStyle(f).borderTopWidth,
                barsPresent: Boolean(f.querySelector(".min-h-12")),
                wellBg: getComputedStyle(well).backgroundColor,
                wellBgImg: getComputedStyle(well).backgroundImage,
              };
            });
            expect(fs.count).toBe(1);
            expect(fs.radius).toBe("0px");
            expect(hasNoVisibleBoxShadow(fs.shadow)).toBe(true);
            expect(fs.borderW).toBe("0px");
            expect(fs.barsPresent).toBe(true);
            expect(fs.wellBg).toBe("rgb(0, 0, 0)");
            expect(fs.wellBgImg).toBe("none");

            await page.evaluate(() =>
              (window as unknown as { __setMonitorMode(m: string): void }).__setMonitorMode("immersive"),
            );
            await new Promise((r) => setTimeout(r, 200));
            const im = await page.evaluate(() => {
              const f = document.querySelector("[data-fullscreen='true']") as HTMLElement;
              const well = f.querySelector(".bg-black") as HTMLElement;
              const wr = well.getBoundingClientRect();
              const fr = f.getBoundingClientRect();
              return {
                barsGone: !f.querySelector(".min-h-12") && !f.querySelector("[data-monitor-tabs]"),
                overlayPresent: Boolean(f.querySelector("#overlay-hit-btn")),
                wellCoversFrame: Math.abs(wr.width - fr.width) < 0.5 && Math.abs(wr.height - fr.height) < 0.5,
                wellBg: getComputedStyle(well).backgroundColor,
                wellBgImg: getComputedStyle(well).backgroundImage,
              };
            });
            expect(im.barsGone).toBe(true);
            expect(im.overlayPresent).toBe(true);
            expect(im.wellCoversFrame).toBe(true);
            expect(im.wellBg).toBe("rgb(0, 0, 0)");
            expect(im.wellBgImg).toBe("none");

            expect(errors).toEqual([]);
          } finally {
            await page.close();
          }
        }
      }
      if (EVIDENCE_DIR)
        writeFileSync(join(EVIDENCE_DIR, "monitor-strip-metrics.json"), JSON.stringify(stripMetrics, null, 2));
    },
    120_000,
  );
});

describe("matter wave 1B: real-browser ReportPaper matte field and clean print / print-preview hygiene", () => {
  it.skipIf(!browserPath)(
    "ReportPaper shares PAPER_CARD matte optical field without hover/sheen and clears to white unshadowed paper in print and real preview",
    async () => {
      const screenMetrics: Record<string, unknown> = {};
      for (const width of [1440, 390]) {
        for (const tier of ["light", "dark", "black"] as const) {
          const { page, errors } = await mountSurfacePage({ width, tier });
          try {
            await centerOnScreen(page, "#report-wrap article");
            await page.mouse.move(3, 3);
            const expectedBg: Record<Tier, string> = {
              light: "rgb(255, 254, 251)",
              dark: "rgb(39, 35, 27)",
              black: "rgb(22, 19, 14)",
            };
            const readScreen = () =>
              page.evaluate(() => {
                const a = document.querySelector("#report-wrap article") as HTMLElement;
                const ref = document.querySelector("#paper-card-ref") as HTMLElement;
                const cs = getComputedStyle(a);
                const r = a.getBoundingClientRect();
                return {
                  bgImage: cs.backgroundImage,
                  refBgImage: getComputedStyle(ref).backgroundImage,
                  bgColor: cs.backgroundColor,
                  boxShadow: cs.boxShadow,
                  transform: cs.transform,
                  translate: cs.translate,
                  radius: cs.borderTopLeftRadius,
                  sheenAlpha: cs.getPropertyValue("--sheen-alpha").trim(),
                  cls: a.className,
                  leftPaddingPoints: [0.2, 0.4, 0.6, 0.8].map((f) => ({
                    x: r.left + 10,
                    y: r.top + r.height * f,
                  })),
                };
              });
            const rest = await readScreen();
            expect(rest.bgImage).not.toBe("none");
            expect(rest.bgImage).toBe(rest.refBgImage);
            expect(rest.bgColor).toBe(expectedBg[tier]);
            expect(rest.boxShadow).not.toBe("none");
            expect(rest.transform).toBe("none");
            expect(rest.radius).toBe("17px");

            const padPixels = await samplePixels(page, rest.leftPaddingPoints);
            let padSpread = 0;
            for (const p of padPixels) {
              for (let c = 0; c < 3; c++) padSpread = Math.max(padSpread, Math.abs(p[c]! - padPixels[0]![c]!));
            }
            screenMetrics[`${tier}@${width}`] = { bgColor: rest.bgColor, padPixels, padSpread };
            if (tier === "dark" || tier === "black") expect(padSpread).toBeLessThanOrEqual(10);

            // Fine pointer hover on body copy never changes transform, shadow or optical wash
            const bodyPt = await page.evaluate(() => {
              const p = document.querySelector("#report-wrap article p")!;
              const b = p.getBoundingClientRect();
              return { x: b.left + Math.min(b.width / 2, 160), y: b.top + b.height / 2 };
            });
            await page.mouse.move(bodyPt.x, bodyPt.y, { steps: 3 });
            await new Promise((r) => setTimeout(r, 350));
            const hov = await readScreen();
            expect(hov.transform).toBe("none");
            expect(hov.translate).toBe("none");
            expect(hov.boxShadow).toBe(rest.boxShadow);
            expect(hov.bgImage).toBe(rest.bgImage);
            expect(Number(hov.sheenAlpha || 0)).toBe(0);

            await saveElementShot(page, "#report-wrap article", `report-paper-screen-${tier}-${width}.png`);

            // @media print clears optical/shadow layers and renders white paper with dark ink
            await page.emulateMediaType("print");
            await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }));
            const printState = await page.evaluate(() => {
              const a = document.querySelector("#report-wrap article") as HTMLElement;
              const cs = getComputedStyle(a);
              return {
                bgImage: cs.backgroundImage,
                boxShadow: cs.boxShadow,
                filter: cs.filter,
                bgColor: cs.backgroundColor,
                color: cs.color,
              };
            });
            expect(printState.bgImage).toBe("none");
            expect(printState.boxShadow).toBe("none");
            expect(printState.filter).toBe("none");
            const rgbNums = (s: string) => (s.match(/\d+/g) ?? []).slice(0, 3).map(Number);
            const printBg = rgbNums(printState.bgColor);
            const printFg = rgbNums(printState.color);
            expect(printBg.every((v) => v >= 250)).toBe(true);
            expect(Math.max(...printBg) - Math.min(...printBg)).toBeLessThanOrEqual(6);
            expect(printFg.every((v) => v < 50)).toBe(true);

            await page.emulateMediaType("screen");
            await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }));

            // Real printDocument pipeline -> screen preview face (.zjs-print-preview)
            await page.evaluate(() => {
              document.title = "BeforePrintTitle";
              (window as unknown as { __openReportPrint(): void }).__openReportPrint();
            });
            await page.waitForFunction(
              () => ((window as unknown as { __printCalls?: number }).__printCalls ?? 0) >= 1,
              {
                timeout: 3000,
              },
            );
            await new Promise((r) => setTimeout(r, 450)); // past the losing fallback timer to prove single-shot
            const preview = await page.evaluate(() => {
              const root = document.getElementById("zjs-print-view-root") as HTMLElement;
              const cloned = root.querySelector("article.zjs-answer-body") as HTMLElement;
              const csRoot = getComputedStyle(root);
              const cs = getComputedStyle(cloned);
              return {
                hasPreviewClass: root.classList.contains("zjs-print-preview"),
                rootDisplay: csRoot.display,
                rootBg: csRoot.backgroundColor,
                bgImage: cs.backgroundImage,
                boxShadow: cs.boxShadow,
                filter: cs.filter,
                bgColor: cs.backgroundColor,
                color: cs.color,
                printCalls: (window as unknown as Record<string, number>).__printCalls,
              };
            });
            expect(preview.hasPreviewClass).toBe(true);
            expect(preview.rootDisplay).toBe("block");
            expect(preview.rootBg).toBe("rgb(255, 255, 255)");
            expect(preview.bgImage).toBe("none");
            expect(preview.boxShadow).toBe("none");
            expect(preview.filter).toBe("none");
            const prevBg = rgbNums(preview.bgColor);
            const prevFg = rgbNums(preview.color);
            expect(prevBg.every((v) => v >= 250)).toBe(true);
            expect(prevFg.every((v) => v < 50)).toBe(true);
            expect(preview.printCalls).toBe(1); // single print invocation over preview, never double

            if (EVIDENCE_DIR) {
              mkdirSync(EVIDENCE_DIR, { recursive: true });
              await page.screenshot({ path: join(EVIDENCE_DIR, `report-print-preview-${tier}-${width}.png`) });
            }

            // Preview under print emulation also keeps optical/shadow layers off
            await page.emulateMediaType("print");
            const previewInPrint = await page.evaluate(() => {
              const cloned = document.querySelector("#zjs-print-view-root article.zjs-answer-body") as HTMLElement;
              return {
                bgImage: getComputedStyle(cloned).backgroundImage,
                boxShadow: getComputedStyle(cloned).boxShadow,
              };
            });
            expect(previewInPrint).toEqual({ bgImage: "none", boxShadow: "none" });
            await page.emulateMediaType("screen");

            // Escape dismisses preview cleanly and restores title/body state
            await page.keyboard.press("Escape");
            await new Promise((r) => setTimeout(r, 50));
            const tornDown = await page.evaluate(() => ({
              rootGone: !document.getElementById("zjs-print-view-root"),
              bodyClassGone: !document.body.classList.contains("zjs-print-view"),
              title: document.title,
            }));
            expect(tornDown).toEqual({ rootGone: true, bodyClassGone: true, title: "BeforePrintTitle" });

            expect(errors).toEqual([]);
          } finally {
            await page.close();
          }
        }
      }
      if (EVIDENCE_DIR)
        writeFileSync(join(EVIDENCE_DIR, "report-screen-metrics.json"), JSON.stringify(screenMetrics, null, 2));
    },
    120_000,
  );
});
