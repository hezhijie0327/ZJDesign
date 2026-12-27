import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { render, screen } from "@testing-library/react";
import react from "@vitejs/plugin-react";
import type { ReactElement } from "react";
import { createServer, type ViteDevServer } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { Composer } from "../src/chat/Composer.tsx";
import { ComposerShell } from "../src/chat/ComposerShell.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");

function withEn(ui: ReactElement) {
  return <LocaleProvider locale="en">{ui}</LocaleProvider>;
}

describe("unit: ComposerShell toolbar wraps as a horizontal group container", () => {
  it("toolbar slot wrapper is a flex-row items-center flex-wrap flex container, never block/flex-col", () => {
    const { container } = render(
      withEn(
        <ComposerShell
          toolbar={
            <>
              <button type="button">attach</button>
              <button type="button">emoji</button>
              <button type="button">mic</button>
            </>
          }
          status={<span data-slot="status">9%</span>}
          actions={<button type="button">send</button>}
        >
          <textarea aria-label="ed" />
        </ComposerShell>,
      ),
    );
    const attach = screen.getByRole("button", { name: "attach" });
    const toolbarWrap = attach.parentElement as HTMLElement;
    expect(toolbarWrap.classList.contains("flex")).toBe(true);
    expect(toolbarWrap.classList.contains("flex-row")).toBe(true);
    expect(toolbarWrap.classList.contains("flex-wrap")).toBe(true);
    expect(toolbarWrap.classList.contains("items-center")).toBe(true);
    expect(toolbarWrap.classList.contains("gap-1.5")).toBe(true);
    expect(toolbarWrap.classList.contains("flex-col")).toBe(false);
    expect(toolbarWrap.classList.contains("min-w-0")).toBe(true);
    expect(toolbarWrap.classList.contains("basis-56")).toBe(true);

    const footer = toolbarWrap.parentElement as HTMLElement;
    expect(footer.classList.contains("flex")).toBe(true);
    expect(footer.classList.contains("flex-wrap")).toBe(true);
    expect(footer.classList.contains("justify-between")).toBe(true);
    const statusWrap = (container.querySelector("[data-slot='status']") as HTMLElement).parentElement!;
    expect(statusWrap.parentElement?.classList.contains("ms-auto")).toBe(true);
  });

  it("Composer keeps paperclip in leading toolbar before Model and Model truncation classes", () => {
    const { container } = render(
      withEn(
        <Composer
          value=""
          onValueChange={() => {}}
          onSend={() => {}}
          onAttach={() => {}}
          model={{ value: "m1", options: [{ value: "m1", label: "Paper Pro" }], onChange: () => {} }}
          plusMenuItems={[{ key: "tpl", label: "Template", onClick: () => {} }]}
          toolbar
        />,
      ),
    );
    const paperclip = container.querySelector('button[aria-label="Attach files"]') as HTMLElement;
    const model = container.querySelector('button[aria-label="Model"]') as HTMLElement;
    expect(paperclip).not.toBeNull();
    expect(model).not.toBeNull();
    expect(paperclip.compareDocumentPosition(model) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const labelSpan = Array.from(model.querySelectorAll("span")).find((s) => s.textContent === "Paper Pro")!;
    expect(labelSpan.classList.contains("max-w-28")).toBe(true);
    expect(labelSpan.classList.contains("sm:max-w-40")).toBe(true);
  });
});

/* ── Real browser verification (Vite dev server -> ./src + chrome-headless-shell) ── */

interface ElementHandleLike {
  evaluate<R>(fn: (el: Element) => R): Promise<R>;
  screenshot(opts?: { path?: string }): Promise<unknown>;
  dispose(): Promise<void>;
}

interface PageLike {
  setViewport(opts: { width: number; height: number; deviceScaleFactor?: number }): Promise<void>;
  goto(url: string, opts?: { waitUntil?: string }): Promise<unknown>;
  reload(opts?: { waitUntil?: string }): Promise<unknown>;
  waitForSelector(selector: string, opts?: { timeout?: number }): Promise<unknown>;
  waitForFunction(fn: string | ((...args: never[]) => unknown), opts?: { timeout?: number }): Promise<unknown>;
  close(): Promise<void>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  mouse: { click(x: number, y: number): Promise<void>; move(x: number, y: number): Promise<void> };
  $(selector: string): Promise<ElementHandleLike | null>;
  on(event: string, cb: (...args: unknown[]) => void): void;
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
const EVIDENCE_DIR = process.env.COMPOSER_EVIDENCE_DIR;

let viteServer: ViteDevServer | null = null;
let sharedBrowser: BrowserLike | null = null;
let browserDisplay: BrowserDisplay | null = null;
let baseUrl = "";
let cacheDir = "";

const HARNESS_ENTRY = `
import React from "react";
import { createRoot } from "react-dom/client";
import { Paperclip, Smile, Mic } from "lucide-react";
import { LocaleProvider } from "${join(ROOT, "src/i18n/index.ts")}";
import { MotionProvider } from "${join(ROOT, "src/elements/MotionProvider/MotionProvider.tsx")}";
import { IconButton } from "${join(ROOT, "src/atoms/IconButton/IconButton.tsx")}";
import { SendButton } from "${join(ROOT, "src/chat/SendButton/SendButton.tsx")}";
import { ComposerShell } from "${join(ROOT, "src/chat/ComposerShell.tsx")}";

function BareIcons() {
  return (
    <>
      <IconButton label="Attach files" size="sm"><Paperclip aria-hidden="true" className="size-4" /></IconButton>
      <IconButton label="Emoji" size="sm"><Smile aria-hidden="true" className="size-4" /></IconButton>
      <IconButton label="Mic" size="sm"><Mic aria-hidden="true" className="size-4" /></IconButton>
    </>
  );
}

function Bench() {
  return (
    <LocaleProvider locale="en">
      <MotionProvider enabled>
        <div style={{ padding: 16, background: "var(--bg)", color: "var(--ink)" }}>
          <div id="bare-wide" style={{ width: "min(100%, 960px)", marginBottom: 20 }}>
            <ComposerShell toolbar={<BareIcons />} actions={<SendButton onSend={() => {}} />}>
              <textarea aria-label="bench ed" className="min-w-0 flex-1" placeholder="Message..." />
            </ComposerShell>
          </div>
          <div id="bare-240" style={{ width: 240, maxWidth: "100%", marginBottom: 20 }}>
            <ComposerShell toolbar={<BareIcons />} actions={<SendButton onSend={() => {}} />}>
              <textarea aria-label="squeeze ed" className="min-w-0 flex-1" placeholder="Narrow..." />
            </ComposerShell>
          </div>
          <div id="bare-200" style={{ width: 200, maxWidth: "100%", marginBottom: 20 }}>
            <ComposerShell toolbar={<BareIcons />} actions={<SendButton onSend={() => {}} />}>
              <textarea aria-label="squeeze200 ed" className="min-w-0 flex-1" placeholder="Tiny..." />
            </ComposerShell>
          </div>
        </div>
      </MotionProvider>
    </LocaleProvider>
  );
}

window.__mountTb = (el) => { createRoot(el).render(<Bench />); };
`;

beforeAll(async () => {
  if (!browserPath) return;
  cacheDir = join(ROOT, "node_modules/.cache/zj-tb-row-harness");
  mkdirSync(cacheDir, { recursive: true });
  const entryPath = join(cacheDir, "entry.tsx");
  writeFileSync(entryPath, HARNESS_ENTRY);

  const subpathAliases: Array<[string, string]> = [
    ["crypto/node", "crypto/node.ts"],
    ["results/map", "results/map/index.ts"],
    ["brand", "brand/index.ts"],
    ["comments", "comments/index.ts"],
    ["chat", "chat/index.ts"],
    ["i18n", "i18n/index.ts"],
    ["paper", "paper/index.ts"],
    ["styles", "styles/index.ts"],
    ["hooks", "hooks/index.ts"],
    ["layout", "layout/index.ts"],
    ["media", "media/index.ts"],
    ["markdown", "markdown/index.ts"],
    ["editor", "editor/index.ts"],
    ["deck", "deck/index.ts"],
    ["crypto", "crypto/index.ts"],
    ["print", "print/index.ts"],
    ["keyboard", "keyboard/index.ts"],
    ["touchpad", "touchpad/index.ts"],
    ["results", "results/index.ts"],
    ["ai", "ai/index.ts"],
  ];
  const toSrc = (rel: string) => join(ROOT, "src", rel);
  const alias = [
    { find: /^@hezhijie0327\/zjdesign\/tokens\/([^/]+\.css)$/, replacement: toSrc("tokens/$1") },
    { find: /^@hezhijie0327\/zjdesign\/tokens$/, replacement: toSrc("tokens/index.css") },
    ...subpathAliases.map(([sub, rel]) => ({
      find: new RegExp(`^@hezhijie0327/zjdesign/${sub}$`),
      replacement: toSrc(rel),
    })),
    { find: /^@hezhijie0327\/zjdesign$/, replacement: toSrc("index.ts") },
  ];

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><link rel="stylesheet" href="/src/global.css" /><style>html{transition:none!important;scroll-behavior:auto!important}body{margin:0}</style></head><body><div id="root"></div><script type="module" src="/@fs/${entryPath}"></script></body></html>`;

  viteServer = await createServer({
    configFile: false,
    root: join(ROOT, "playground"),
    logLevel: "error",
    resolve: { alias },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "tb-row-harness",
        configureServer(s) {
          s.middlewares.use("/__tb-row.html", async (_req, res) => {
            const out = await s.transformIndexHtml("/__tb-row.html", html);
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
  if (viteServer) await viteServer.close();
  if (cacheDir) rmSync(cacheDir, { recursive: true, force: true });
}, 30_000);

type Tier = "light" | "dark" | "black";

interface IconBox {
  label: string;
  left: number;
  right: number;
  top: number;
  bottom: number;
  w: number;
  h: number;
  centerY: number;
}

interface ToolbarMeasure {
  display: string;
  flexDirection: string;
  alignItems: string;
  toolbarH: number;
  icons: IconBox[];
  iconSpreadY: number;
  horizontalOrder: boolean;
  anyOverlap: boolean;
  sendCenterY: number | null;
  leftRightClusterOverlap: boolean | null;
  pageOverflowX: boolean;
}

function summarizeRects(
  toolbarWrap: HTMLElement,
  iconBtns: HTMLElement[],
  form: HTMLFormElement | null,
): ToolbarMeasure {
  const cs = getComputedStyle(toolbarWrap);
  const tr = toolbarWrap.getBoundingClientRect();
  const icons: IconBox[] = iconBtns.map((btn) => {
    const r = btn.getBoundingClientRect();
    return {
      label: btn.getAttribute("aria-label") ?? "",
      left: +r.left.toFixed(1),
      right: +r.right.toFixed(1),
      top: +r.top.toFixed(1),
      bottom: +r.bottom.toFixed(1),
      w: +r.width.toFixed(1),
      h: +r.height.toFixed(1),
      centerY: +(r.top + r.height / 2).toFixed(1),
    };
  });
  const overlaps = (
    a: { left: number; right: number; top: number; bottom: number },
    b: { left: number; right: number; top: number; bottom: number },
  ) => !(a.right <= b.left + 0.5 || a.left >= b.right - 0.5 || a.bottom <= b.top + 0.5 || a.top >= b.bottom - 0.5);
  let anyOverlap = false;
  for (let i = 0; i < icons.length; i++) {
    for (let j = i + 1; j < icons.length; j++) {
      if (overlaps(icons[i]!, icons[j]!)) anyOverlap = true;
    }
  }
  const centerYs = icons.map((i) => i.centerY);
  const sendBtn = form ? form.querySelector<HTMLButtonElement>('button[aria-label="Send"]') : null;
  let sendCenterY: number | null = null;
  let leftRightClusterOverlap: boolean | null = null;
  if (sendBtn && icons.length > 0) {
    const sr = (sendBtn.parentElement as HTMLElement).getBoundingClientRect();
    sendCenterY = +(sr.top + sr.height / 2).toFixed(1);
    const leftRect = {
      left: Math.min(...icons.map((i) => i.left)),
      right: Math.max(...icons.map((i) => i.right)),
      top: Math.min(...icons.map((i) => i.top)),
      bottom: Math.max(...icons.map((i) => i.bottom)),
    };
    leftRightClusterOverlap = overlaps(leftRect, sr);
  }
  return {
    display: cs.display,
    flexDirection: cs.flexDirection,
    alignItems: cs.alignItems,
    toolbarH: +tr.height.toFixed(1),
    icons,
    iconSpreadY: centerYs.length ? +(Math.max(...centerYs) - Math.min(...centerYs)).toFixed(1) : 0,
    horizontalOrder: icons.every((ic, idx) => idx === 0 || ic.left >= icons[idx - 1]!.right - 0.5),
    anyOverlap,
    sendCenterY,
    leftRightClusterOverlap,
    pageOverflowX: document.documentElement.scrollWidth > window.innerWidth,
  };
}

function measureBench(selector: string, labels: string[]): ToolbarMeasure {
  const rootEl = document.querySelector<HTMLElement>(selector)!;
  const iconBtns = labels.map((l) => rootEl.querySelector<HTMLButtonElement>(`button[aria-label="${l}"]`)!);
  return (
    window as unknown as { __sumT(w: HTMLElement, b: HTMLElement[], f: HTMLElement | null): ToolbarMeasure }
  ).__sumT(
    iconBtns[0]!.parentElement as HTMLElement,
    iconBtns,
    (rootEl.querySelector("form") as HTMLElement | null) ?? rootEl,
  );
}

async function openBenchPage(tier: Tier, width: number) {
  const page = await sharedBrowser!.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e: unknown) => errors.push(String(e)));
  page.on("console", (m: unknown) => {
    const msg = m as { type(): string; text(): string };
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  await page.setViewport({ width, height: 980, deviceScaleFactor: 1 });
  await page.goto(`${baseUrl}/__tb-row.html`, { waitUntil: "networkidle0" });
  await page.waitForFunction(() => typeof (window as unknown as Record<string, unknown>).__mountTb === "function", {
    timeout: 20000,
  });
  await page.evaluate(
    async (t, sumSrc) => {
      const html = document.documentElement;
      html.classList.remove("dark", "black");
      if (t === "dark") html.classList.add("dark");
      if (t === "black") html.classList.add("dark", "black");
      html.setAttribute("data-theme-mode", t);
      (window as unknown as Record<string, unknown>).__sumT = new Function(`return (${sumSrc})`)();
      await (window as unknown as { __mountTb(el: HTMLElement): void }).__mountTb(document.getElementById("root")!);
    },
    tier,
    summarizeRects.toString(),
  );
  await page.waitForSelector('#bare-wide button[aria-label="Mic"]');
  await new Promise((r) => setTimeout(r, 200));
  return { page, errors };
}

function measureLiveParts(): ToolbarMeasure {
  const form = Array.from(document.querySelectorAll("form")).find(
    (f) =>
      f.querySelector("svg.lucide-paperclip") &&
      f.querySelector("svg.lucide-smile") &&
      f.querySelector("svg.lucide-mic"),
  ) as HTMLFormElement;
  const paperBtn = form.querySelector("svg.lucide-paperclip")!.closest("button") as HTMLButtonElement;
  const smileBtn = form.querySelector("svg.lucide-smile")!.closest("button") as HTMLButtonElement;
  const micBtn = form.querySelector("svg.lucide-mic")!.closest("button") as HTMLButtonElement;
  return (
    window as unknown as { __sumT(w: HTMLElement, b: HTMLElement[], f: HTMLElement | null): ToolbarMeasure }
  ).__sumT(paperBtn.parentElement as HTMLElement, [paperBtn, smileBtn, micBtn], form);
}

async function openLivePartsPage(tier: Tier, width: number) {
  const page = await sharedBrowser!.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e: unknown) => errors.push(String(e)));
  page.on("console", (m: unknown) => {
    const msg = m as { type(): string; text(): string };
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  await page.setViewport({ width, height: width < 500 ? 900 : 1000, deviceScaleFactor: 1 });
  await page.goto(`${baseUrl}/#/`, { waitUntil: "domcontentloaded" });
  await page.evaluate((t) => {
    localStorage.setItem("zj-theme", t);
    localStorage.setItem("zj-design-lang", "en");
  }, tier);
  await page.goto(`${baseUrl}/#/ai/chat-parts`, { waitUntil: "domcontentloaded" });
  await page.reload({ waitUntil: "networkidle0" });
  await page.waitForSelector("form svg.lucide-paperclip", { timeout: 30000 });
  await new Promise((r) => setTimeout(r, 400));
  await page.evaluate((sumSrc) => {
    (window as unknown as Record<string, unknown>).__sumT = new Function(`return (${sumSrc})`)();
  }, summarizeRects.toString());
  return { page, errors };
}

async function clickLiveIcon(page: PageLike, svgCls: string) {
  const pt = await page.evaluate((cls) => {
    const form = Array.from(document.querySelectorAll("form")).find(
      (f) =>
        f.querySelector("svg.lucide-paperclip") &&
        f.querySelector("svg.lucide-smile") &&
        f.querySelector("svg.lucide-mic"),
    )!;
    const b = form.querySelector(cls)!.closest("button") as HTMLButtonElement;
    b.scrollIntoView({ block: "center", behavior: "instant" });
    const r = b.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }, svgCls);
  await page.mouse.click(pt.x, pt.y);
  await new Promise((r) => setTimeout(r, 150));
}

async function readLiveState(page: PageLike) {
  return page.evaluate(() => {
    const form = Array.from(document.querySelectorAll("form")).find(
      (f) =>
        f.querySelector("svg.lucide-paperclip") &&
        f.querySelector("svg.lucide-smile") &&
        f.querySelector("svg.lucide-mic"),
    )!;
    const card = form.parentElement as HTMLElement;
    const ta = form.querySelector("textarea") as HTMLTextAreaElement | null;
    return {
      text: ta ? ta.value : "",
      micPressed: (form.querySelector("svg.lucide-mic")!.closest("button") as HTMLButtonElement).getAttribute(
        "aria-pressed",
      ),
      headerChipButtons: Array.from(card.querySelectorAll("button")).filter(
        (b) => b.getAttribute("aria-label")?.startsWith("Remove") || b.title.toLowerCase().startsWith("remove"),
      ).length,
      cardH: +card.getBoundingClientRect().height.toFixed(1),
    };
  });
}

describe("real browser: ComposerShell left icons stay horizontal rows across widths and themes", () => {
  it.skipIf(!browserPath)(
    "harness 1440/2000/390/320 × light/dark/black incl. squeezed 240/200px containers: display=flex, flexDirection=row, shared centerY, clusters wrap without overlap",
    async () => {
      const labels = ["Attach files", "Emoji", "Mic"];
      const metrics: Record<string, unknown> = {};
      for (const width of [1440, 2000, 390, 320]) {
        for (const tier of ["light", "dark", "black"] as const) {
          const { page, errors } = await openBenchPage(tier, width);
          try {
            for (const sel of ["#bare-wide", "#bare-240", "#bare-200"]) {
              const m = await page.evaluate(measureBench, sel, labels);
              const label = `${sel} ${tier}@${width}`;
              expect(["flex", "inline-flex"], `${label} display`).toContain(m.display);
              expect(m.flexDirection, `${label} flexDirection`).toBe("row");
              expect(m.alignItems, `${label} alignItems`).toBe("center");
              expect(m.anyOverlap, `${label} icons overlap`).toBe(false);
              expect(m.horizontalOrder, `${label} horizontal order`).toBe(true);
              expect(m.iconSpreadY, `${label} icon centerY spread`).toBeLessThanOrEqual(1);
              expect(m.toolbarH, `${label} single-row toolbar height`).toBeLessThanOrEqual(30);
              expect(m.leftRightClusterOverlap, `${label} left/right overlap`).toBe(false);
              expect(m.pageOverflowX, `${label} page overflow`).toBe(false);
            }
            const mWide = await page.evaluate(measureBench, "#bare-wide", labels);
            if (width >= 1440) {
              expect(
                Math.abs(mWide.sendCenterY! - mWide.icons[0]!.centerY),
                `${tier}@${width} Send aligned`,
              ).toBeLessThanOrEqual(4);
            }
            metrics[`${tier}@${width}`] = mWide;

            if (EVIDENCE_DIR) {
              mkdirSync(EVIDENCE_DIR, { recursive: true });
              await page.evaluate(() => {
                const card = document.querySelector("#bare-wide")!.firstElementChild as HTMLElement;
                card.setAttribute("data-tb-shot", "1");
              });
              const h = await page.$("[data-tb-shot]");
              if (h) {
                await h.evaluate((el) => (el as HTMLElement).scrollIntoView({ block: "center", behavior: "instant" }));
                await new Promise((r) => setTimeout(r, 60));
                await h.screenshot({ path: join(EVIDENCE_DIR, `harness-bare-${tier}-${width}.png`) });
                await h.dispose();
              }
            }
            expect(errors, `bench errors ${tier}@${width}`).toEqual([]);
          } finally {
            await page.close();
          }
        }
      }
      if (EVIDENCE_DIR) writeFileSync(join(EVIDENCE_DIR, "harness-metrics.json"), JSON.stringify(metrics, null, 2));
    },
    180_000,
  );

  it.skipIf(!browserPath)(
    "live #/ai/chat-parts 1440/2000/390/320 × light/dark/black: no vertical stack at desktop, group wrap at narrow, icon behaviors intact",
    async () => {
      const metrics: Record<string, unknown> = {};
      for (const width of [1440, 2000, 390, 320]) {
        for (const tier of ["light", "dark", "black"] as const) {
          const { page, errors } = await openLivePartsPage(tier, width);
          try {
            const m = await page.evaluate(measureLiveParts);
            const label = `live ${tier}@${width}`;
            expect(["flex", "inline-flex"], `${label} display`).toContain(m.display);
            expect(m.flexDirection, `${label} flexDirection`).toBe("row");
            expect(m.alignItems, `${label} alignItems`).toBe("center");
            expect(m.anyOverlap, `${label} icon overlap`).toBe(false);
            expect(m.horizontalOrder, `${label} horizontal order`).toBe(true);
            expect(m.iconSpreadY, `${label} iconSpreadY`).toBeLessThanOrEqual(1);
            expect(m.leftRightClusterOverlap, `${label} cluster overlap`).toBe(false);
            expect(m.pageOverflowX, `${label} page overflow`).toBe(false);
            if (width >= 1440) {
              expect(m.toolbarH, `${label} desktop single-row toolbar`).toBeLessThanOrEqual(30);
              expect(
                Math.abs(m.sendCenterY! - m.icons[1]!.centerY),
                `${label} Send balanced with icons`,
              ).toBeLessThanOrEqual(4);
            }

            if (EVIDENCE_DIR) {
              mkdirSync(EVIDENCE_DIR, { recursive: true });
              await page.evaluate(() => {
                const form = Array.from(document.querySelectorAll("form")).find(
                  (f) =>
                    f.querySelector("svg.lucide-paperclip") &&
                    f.querySelector("svg.lucide-smile") &&
                    f.querySelector("svg.lucide-mic"),
                )!;
                form.parentElement!.setAttribute("data-tb-live-shot", "1");
              });
              const h = await page.$("[data-tb-live-shot]");
              if (h) {
                await h.evaluate((el) => (el as HTMLElement).scrollIntoView({ block: "center", behavior: "instant" }));
                await new Promise((r) => setTimeout(r, 80));
                await h.screenshot({ path: join(EVIDENCE_DIR, `chat-parts-composer-${tier}-${width}.png`) });
                await h.dispose();
              }
            }

            const before = await readLiveState(page);
            await clickLiveIcon(page, "svg.lucide-smile");
            await clickLiveIcon(page, "svg.lucide-mic");
            await clickLiveIcon(page, "svg.lucide-paperclip");
            const after = await readLiveState(page);
            expect(after.text.length, `${label} emoji inserts text`).toBeGreaterThan(before.text.length);
            expect(after.micPressed, `${label} mic toggles aria-pressed`).not.toBe(before.micPressed);
            expect(after.headerChipButtons, `${label} paperclip adds attachment chip`).toBeGreaterThan(
              before.headerChipButtons,
            );
            metrics[`${tier}@${width}`] = { ...m, cardHBefore: before.cardH };
            expect(errors, `live ${tier}@${width} errors`).toEqual([]);
          } finally {
            await page.close();
          }
        }
      }
      if (EVIDENCE_DIR) writeFileSync(join(EVIDENCE_DIR, "live-metrics.json"), JSON.stringify(metrics, null, 2));
    },
    180_000,
  );
});
