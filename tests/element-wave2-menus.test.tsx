import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer as createHttpServer, type Server as HttpServer } from "node:http";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { compile } from "tailwindcss";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import * as publicBarrel from "../src/components/index.ts";
import { Drawer } from "../src/elements/Drawer/Drawer.tsx";
import { Dropdown } from "../src/elements/Dropdown/Dropdown.tsx";
import { MobileSheet } from "../src/elements/MobileSheet/MobileSheet.tsx";
import { Modal } from "../src/elements/Modal/Modal.tsx";
import { Popover } from "../src/elements/Popover/Popover.tsx";
import { Select } from "../src/elements/Select/Select.tsx";
import { fixedStyleInContainer, getFixedContainingBlock } from "../src/lib/float.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

const ROOT_DIR = process.cwd();

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

/* ── 1. Pure fixed-containing-block coordinate math & SSR/contract guards ── */

describe("Wave 2 Commit B — fixedStyleInContainer math, SSR & public surface contracts", () => {
  it("is exact identity when fixed containing block is the window (no transform on host chain)", () => {
    const host = document.createElement("div");
    host.style.overflow = "auto"; // clipping container != fixed containing block
    host.style.position = "relative";
    document.body.appendChild(host);
    expect(getFixedContainingBlock(host)).toBeNull();
    const style = { position: "fixed" as const, left: 120, top: 240, minWidth: 176, maxWidth: 1400 };
    expect(fixedStyleInContainer(style, host)).toBe(style); // same object reference
    host.remove();
  });

  it("converts viewport left/top/right/bottom into translated container-local coords", () => {
    const prevW = window.innerWidth;
    const prevH = window.innerHeight;
    window.innerWidth = 1440;
    window.innerHeight = 900;
    try {
      const host = document.createElement("div");
      host.style.transform = "translateX(-40px)";
      host.style.borderStyle = "solid";
      host.style.borderLeftWidth = "2px";
      host.style.borderTopWidth = "3px";
      document.body.appendChild(host);
      // Rendered border box at viewport left=620, top=50, w=768, h=700 -> CB bottom at 750
      host.getBoundingClientRect = () => new DOMRect(620, 50, 768, 700);
      expect(getFixedContainingBlock(host)).toBe(host);

      const below = fixedStyleInContainer(
        { position: "fixed", left: 700, top: 300, minWidth: 180, maxWidth: 1424 },
        host,
      );
      // originX = 620 + 2 = 622 -> local left = 700 - 622 = 78; local top = 300 - (50 + 3) = 247
      expect(below.left).toBe(78);
      expect(below.top).toBe(247);

      const openUp = fixedStyleInContainer({ position: "fixed", bottom: 300, left: 700 }, host);
      // Viewport menu bottom y = 900 - 300 = 600. CB padding-box bottom viewport y = (50 + 700) - 3 = 747.
      // Local bottom above CB bottom = 747 - 600 = 147 -> formula bottomVp - (vh - cbBottomVp) = 300 - (900 - 747) = 147
      expect(openUp.bottom).toBe(147);

      const alignEnd = fixedStyleInContainer({ position: "fixed", right: 560, bottom: 300 }, host);
      // CB right padding-box x = (620 + 768) - 2 = 1386 (no borderRight set -> br=0 so 620+768 = 1388).
      // Formula: rightVp - (vw - cbRightVp) = 560 - (1440 - 1388) = 508 -> local right offset from CB right (1388) = 508
      expect(alignEnd.right).toBe(505);
      host.remove();
    } finally {
      window.innerWidth = prevW;
      window.innerHeight = prevH;
    }
  });

  it("detects scale will-change/filter/contain blocks and divides lengths by scale", () => {
    const host = document.createElement("div");
    host.style.transform = "scale(2)";
    document.body.appendChild(host);
    Object.defineProperty(host, "offsetWidth", { value: 200, configurable: true });
    Object.defineProperty(host, "offsetHeight", { value: 100, configurable: true });
    host.getBoundingClientRect = () => new DOMRect(40, 60, 400, 200); // scale = 400/200 = 2, origin = (40,60)
    const out = fixedStyleInContainer({ left: 100, top: 140, minWidth: 180, maxHeight: 300 }, host);
    expect(out.left).toBe(30); // (100 - 40) / 2
    expect(out.top).toBe(40); // (140 - 60) / 2
    expect(out.minWidth).toBe(90); // rendered 90*2 = 180 viewport px
    expect(out.maxHeight).toBe(150); // rendered 150*2 = 300 viewport px
    host.remove();

    for (const cssProp of [
      "willChange:transform",
      "filter:blur(2px)",
      "contain:paint",
      "perspective:800px",
      "backdropFilter:blur(4px)",
    ]) {
      const el = document.createElement("div");
      const [k, v] = cssProp.split(":") as [string, string];
      (el.style as unknown as Record<string, string>)[k] = v;
      document.body.appendChild(el);
      expect(getFixedContainingBlock(el), cssProp).toBe(el);
      el.remove();
    }
  });

  it("SSR renderToString never crashes on portal fallback and internal helpers stay off public barrels", () => {
    const ddHtml = renderToString(
      <Dropdown label="ssr" value="a" onChange={() => {}} options={[{ value: "a", label: "A" }]} />,
    );
    expect(ddHtml).toContain("ssr");
    const anchor = document.createElement("button");
    const popSsr = renderToString(
      <Popover open={false} anchorRef={{ current: anchor }} onClose={() => {}}>
        pop
      </Popover>,
    );
    expect(popSsr).toBe("");

    for (const key of [
      "fixedStyleInContainer",
      "getFixedContainingBlock",
      "OverlayMenuHostContext",
      "useOverlayMenuHost",
      "getClippingAncestors",
      "isAnchorInView",
    ]) {
      expect(key in publicBarrel, `${key} must NOT become a new public export`).toBe(false);
    }
    expect("useOverlayPanel" in publicBarrel).toBe(true); // pre-existing export unchanged
    expect(getPublicComponents()).toHaveLength(390);
    expect(getRegistryRoutes()).toHaveLength(268);
  });
});

/* ── 2. Real-browser Chrome regressions (Vite IIFE real React bundle) ───── */

interface CdpLike {
  send(method: string, params?: Record<string, unknown>): Promise<unknown>;
  detach(): Promise<void>;
}
interface ElementHandleLike {
  screenshot(opts: { encoding: string; path?: string }): Promise<string>;
}
interface PageLike {
  $(selector: string): Promise<ElementHandleLike | null>;
  close(): Promise<void>;
  createCDPSession(): Promise<CdpLike>;
  setViewport(opts: {
    width: number;
    height: number;
    deviceScaleFactor?: number;
    isMobile?: boolean;
    hasTouch?: boolean;
  }): Promise<void>;
  goto(url: string, opts?: { waitUntil?: string }): Promise<unknown>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  screenshot(opts: { path?: string; encoding?: string }): Promise<string | Uint8Array>;
  mouse: {
    move(x: number, y: number, opts?: { steps?: number }): Promise<void>;
    click(x: number, y: number): Promise<void>;
    wheel(opts: { deltaY: number; deltaX?: number }): Promise<void>;
  };
  keyboard: { press(key: string): Promise<void> };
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
const EVIDENCE_DIR =
  process.env.ZJ_MENUS_EVIDENCE_DIR ?? join(process.cwd(), "node_modules/.cache/zj-element-wave2-menus-evidence");

let sharedBrowser: BrowserLike | null = null;
let browserDisplay: BrowserDisplay | null = null;
let jsBundle = "";
let cssBundle = "";
let httpServer: HttpServer | null = null;
let harnessUrl = "";

declare global {
  interface Window {
    __mountMenus?: (el: HTMLElement) => Promise<void>;
  }
}

beforeAll(async () => {
  mkdirSync(EVIDENCE_DIR, { recursive: true });
  if (!browserPath) return;

  // Harvest classes from all menus/dropdowns/selects/popovers rendered open
  const longOpts = Array.from({ length: 24 }, (_, i) => ({
    value: `v${i}`,
    label: `Option ${i}`,
    hint: i % 3 === 0 ? `Hint ${i}` : undefined,
  }));
  const htmlParts: string[] = [];
  for (const variant of ["boxed", "field", "chip", "bare"] as const) {
    const r = render(<Dropdown label="h" variant={variant} value="v0" onChange={() => {}} options={longOpts} />);
    fireEvent.click(r.getByRole("combobox"));
    htmlParts.push(document.body.innerHTML);
    r.unmount();
    cleanup();
  }
  cleanup();
  render(
    <Modal label="m" open showClose>
      <div className="p-4">m</div>
    </Modal>,
  );
  htmlParts.push(document.body.innerHTML);
  cleanup();
  render(
    <Popover open title="P" anchorRef={{ current: document.createElement("button") }} onClose={() => {}}>
      <div className="p-4">body</div>
    </Popover>,
  );
  htmlParts.push(document.body.innerHTML);
  cleanup();
  render(
    <Drawer title="dr" open onClose={() => {}}>
      <div>body</div>
    </Drawer>,
  );
  htmlParts.push(document.body.innerHTML);
  cleanup();
  render(
    <MobileSheet label="ms" open onClose={() => {}} title="T">
      <div>sheet body</div>
    </MobileSheet>,
  );
  htmlParts.push(document.body.innerHTML);
  cleanup();
  const rSel = render(<Select label="sl" value="v0" onValueChange={() => {}} options={longOpts} />);
  fireEvent.click(rSel.getByRole("combobox"));
  htmlParts.push(document.body.innerHTML);
  cleanup();

  const compiler = await compile('@import "tailwindcss";\n@import "./src/tokens/index.css";\n', {
    base: ROOT_DIR,
    loadStylesheet: async (id, base) => {
      let p: string;
      const rootReq = createRequire(join(ROOT_DIR, "package.json"));
      if (id === "tailwindcss") p = rootReq.resolve("tailwindcss/index.css");
      else if (id.startsWith("tailwindcss/")) p = rootReq.resolve(id);
      else p = resolve(base, id);
      return { path: p, content: readFileSync(p, "utf8"), base: dirname(p) };
    },
  });
  const tokens = new Set<string>(["overscroll-contain", "z-110", "z-90", "bg-surface-2/60"]);
  for (const html of htmlParts) {
    for (const m of html.matchAll(/class="([^"]+)"/g)) {
      for (const t of m[1]!.split(/\s+/)) if (t) tokens.add(t);
    }
  }
  cssBundle = compiler.build([...tokens]);

  const { build } = await import(pathToFileURL(createRequire(join(ROOT_DIR, "package.json")).resolve("vite")).href);
  const cacheDir = join(ROOT_DIR, "node_modules/.cache/zj-menus-wave2-test");
  mkdirSync(cacheDir, { recursive: true });
  const entryPath = join(cacheDir, "entry.tsx");
  writeFileSync(
    entryPath,
    `
import React, { useCallback, useState } from "react";
import { createRoot } from "react-dom/client";
import { Dropdown } from "${join(ROOT_DIR, "src/elements/Dropdown/Dropdown.tsx")}";
import { Drawer } from "${join(ROOT_DIR, "src/elements/Drawer/Drawer.tsx")}";
import { Modal } from "${join(ROOT_DIR, "src/elements/Modal/Modal.tsx")}";
import { MobileSheet } from "${join(ROOT_DIR, "src/elements/MobileSheet/MobileSheet.tsx")}";
import { Popover } from "${join(ROOT_DIR, "src/elements/Popover/Popover.tsx")}";
import { Select } from "${join(ROOT_DIR, "src/elements/Select/Select.tsx")}";
import { LocaleProvider } from "${join(ROOT_DIR, "src/i18n/context.tsx")}";

const opts = Array.from({ length: 24 }, (_, i) => ({ value: "v" + i, label: "Choice " + i }));

function DrawerCbFixture() {
  const [ddVal, setDdVal] = useState("v0");
  const setPanelTransform = useCallback((el: HTMLDivElement | null) => {
    if (el) el.style.transform = "translateX(-40px)";
  }, []);
  return (
    <Drawer ref={setPanelTransform} open title="Transformed drawer" onClose={() => {}}>
      <div style={{ height: 200 }} />
      <div id="nested-clip" style={{ height: 170, overflowY: "auto", border: "1px solid var(--line)", background: "var(--surface)", marginBottom: 24 }}>
        <div style={{ height: "900px", position: "relative" }}>
          <div id="dd-nested-wrap" style={{ position: "absolute", left: 8, top: 60, width: 240 }}>
            <Dropdown label="NestedClipDd" value={ddVal} options={opts} onChange={setDdVal} />
          </div>
        </div>
      </div>
      <div style={{ width: 260, marginBottom: 24 }}>
        <Dropdown label="DrawerEndDd" align="end" value={ddVal} options={opts} onChange={setDdVal} />
      </div>
      <div style={{ height: 600 }} />
    </Drawer>
  );
}

function ModalStackMenuFixture() {
  const [open, setOpen] = useState(true);
  const [val, setVal] = useState("v0");
  const [sel, setSel] = useState("v0");
  const [popOpen, setPopOpen] = useState(false);
  const popAnchor = React.useRef<HTMLButtonElement>(null);
  const transformModal = new URLSearchParams(location.search).get("transformModal") === "1";
  const setModalRef = useCallback((el: HTMLDivElement | null) => {
    if (el && transformModal) el.style.transform = "translate(18px, 24px)";
  }, [transformModal]);
  return (
    <div>
      <button id="reopen-modal" type="button" onClick={() => setOpen(true)}>Reopen modal</button>
      <Modal label="Menu host modal" open={open} onClose={() => setOpen(false)} showClose>
        <div className="p-5" ref={undefined}>
          <div style={{ height: 180 }} />
          <div style={{ width: 280, marginBottom: 16 }} id="modal-dd-wrap">
            <Dropdown label="ModalDd" value={val} options={opts} onChange={setVal} />
          </div>
          <div style={{ width: 280, marginBottom: 16 }}>
            <Select label="PlainSel" value={sel} options={opts.map(o => ({ value: o.value, label: o.label }))} onValueChange={setSel} />
          </div>
          <div style={{ width: 280, marginBottom: 16 }}>
            <Select label="Z110Sel" menuClassName="z-110" value={sel} options={opts.map(o => ({ value: o.value, label: o.label }))} onValueChange={setSel} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <button ref={popAnchor} id="popover-in-modal-btn" type="button" onClick={() => setPopOpen((v) => !v)}>Open titled popover</button>
            <Popover id="modal-titled-pop" title="Filters" anchorRef={popAnchor} open={popOpen} onClose={() => setPopOpen(false)} align="start">
              <div className="p-3 space-y-2">
                <p className="text-sm">Popover settings row</p>
                <button id="pop-action-btn" type="button" onClick={() => setPopOpen(false)}>Apply filters</button>
              </div>
            </Popover>
          </div>
          <div style={{ height: 700 }} />
        </div>
      </Modal>
      {transformModal ? <TransformDialogApplier /> : null}
    </div>
  );
}

function TransformDialogApplier() {
  React.useEffect(() => {
    const apply = () => {
      const d = document.querySelector('[aria-label="Menu host modal"]') as HTMLDivElement | null;
      if (d) d.style.transform = "translate(18px, 24px)";
    };
    apply();
    const id = window.setInterval(apply, 60);
    return () => window.clearInterval(id);
  }, []);
  return null;
}

function ModalInDrawerFixture() {
  const setPanelTransform = useCallback((el: HTMLDivElement | null) => {
    if (el) el.style.transform = "translateX(-40px)";
  }, []);
  return (
    <Drawer ref={setPanelTransform} open title="Outer rail" onClose={() => {}}>
      <Modal label="Inner modal in drawer" open onClose={() => {}} dismissible={false}>
        <div className="p-4">
          <div style={{ height: 120 }} />
          <div style={{ width: 240 }}>
            <Dropdown label="NestedModalDd" value="v0" options={opts} onChange={() => {}} />
          </div>
          <div style={{ height: 700 }} />
        </div>
      </Modal>
    </Drawer>
  );
}

function CustomContainerFixture() {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  return (
    <div>
      <div id="custom-cb" ref={setHost} style={{ position: "fixed", left: 80, top: 110, width: 520, height: 560, transform: "translate(36px, 28px)", background: "var(--surface)", border: "1px solid var(--line)" }}>
        <div style={{ height: 220 }} />
        <div style={{ width: 240, marginLeft: 30 }}>
          <Dropdown label="CustomDd" container={host} value="v0" options={opts} onChange={() => {}} />
        </div>
      </div>
      <div style={{ height: 2500 }} />
    </div>
  );
}

function MobileSheetFixture() {
  const [sheetOpen, setSheetOpen] = useState(true);
  return (
    <div>
      <MobileSheet label="Mobile menu sheet" title="Choose filter" open={sheetOpen} onClose={() => setSheetOpen(false)} showClose={false}>
        <div style={{ padding: "0 16px" }}>
          <div style={{ height: 300 }} />
          <div style={{ width: "100%" }}>
            <Dropdown label="SheetDd" variant="field" value="v0" options={opts} onChange={() => {}} />
          </div>
          <div style={{ height: 260 }} />
        </div>
      </MobileSheet>
      <div style={{ height: 1800 }} />
    </div>
  );
}

function App() {
  const s = new URLSearchParams(location.search).get("s") || "drawer-cb";
  return (
    <LocaleProvider locale="en">
      {s === "drawer-cb"
        ? <DrawerCbFixture />
        : s === "modal-menus"
          ? <ModalStackMenuFixture />
          : s === "modal-in-drawer"
            ? <ModalInDrawerFixture />
            : s === "custom-cb"
              ? <CustomContainerFixture />
              : s === "mobile-sheet"
                ? <MobileSheetFixture />
                : <ModalStackMenuFixture />}
    </LocaleProvider>
  );
}

(window as unknown as Record<string, unknown>).__mountMenus = async (el: HTMLElement) => {
  createRoot(el).render(<App />);
};
`,
  );
  const out = (await build({
    configFile: false,
    logLevel: "silent",
    root: ROOT_DIR,
    define: { "process.env.NODE_ENV": JSON.stringify("development") },
    build: { write: false, lib: { entry: entryPath, formats: ["iife"], name: "MenusWave2" } },
  })) as Array<{ output: Array<{ type: string; code?: string }> }>;
  rmSync(cacheDir, { recursive: true, force: true });
  jsBundle = out[0]!.output.find((o) => o.type === "chunk")?.code ?? "";
  if (!jsBundle) throw new Error("empty harness bundle");

  httpServer = createHttpServer((_req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="icon" href="data:,"><style>${cssBundle}</style></head><body style="margin:0;background:var(--bg)"><div id="root"></div></body></html>`,
    );
  });
  await new Promise<void>((r) => httpServer!.listen(0, "127.0.0.1", () => r()));
  const addr = httpServer.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  harnessUrl = `http://127.0.0.1:${port}/`;
  const rootRequire = createRequire(join(ROOT_DIR, "package.json"));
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

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Floating placement settles asynchronously; a single sample can race slow CI
 *  machines. Poll the measured geometry briefly until it holds the expectation. */
async function settleGeometry<R>(page: PageLike, measure: () => R, ok: (value: R) => boolean): Promise<R> {
  let value = await page.evaluate(measure);
  for (let attempts = 0; attempts < 20 && !ok(value); attempts += 1) {
    await sleep(100);
    value = await page.evaluate(measure);
  }
  return value;
}

async function mountMenus(
  page: PageLike,
  scenario: string,
  tier: "light" | "dark" | "black",
  viewport: { width: number; height: number; deviceScaleFactor?: number; isMobile?: boolean; hasTouch?: boolean },
  extraQuery = "",
) {
  await page.setViewport(viewport);
  await page.goto(`${harnessUrl}?s=${scenario}${extraQuery}`, { waitUntil: "load" });
  await page.evaluate(
    (t, code) => {
      document.documentElement.className = t === "light" ? "" : t === "dark" ? "dark" : "dark black";
      document.documentElement.style.scrollBehavior = "auto";
      const s = document.createElement("script");
      s.textContent = code;
      document.head.appendChild(s);
    },
    tier,
    jsBundle,
  );
  await page.evaluate(() => window.__mountMenus!(document.getElementById("root")!));
  await sleep(600); // entry animations settle
}

function attachErrorSpies(page: PageLike) {
  const errors: string[] = [];
  page.on("pageerror", (...args: never[]) => errors.push(String(args[0])));
  page.on("console", (...args: never[]) => {
    const m = args[0] as unknown as { type(): string; text(): string };
    if (m.type() === "error") errors.push(m.text());
  });
  return errors;
}

describe("Wave 2 Commit B — real Chrome transformed/clipped overlay menu placement", () => {
  it.skipIf(!browserPath)(
    "Dropdown inside transformed Drawer scroll body: exact viewport placement at open & after inner/outer scroll, align=end right math, nearest clipping ancestor close",
    async () => {
      const page = await sharedBrowser!.newPage();
      const errors = attachErrorSpies(page);
      try {
        for (const vp of [
          { width: 1440, height: 900, deviceScaleFactor: 1 },
          { width: 390, height: 844, deviceScaleFactor: 2 },
        ]) {
          await mountMenus(page, "drawer-cb", "light", vp);
          // Confirm Drawer panel really is a transformed containing block
          const drawerTf = await page.evaluate(() => {
            const p = document.querySelector("[data-zjs-overlay-panel]") as HTMLElement;
            return getComputedStyle(p).transform;
          });
          expect(drawerTf).not.toBe("none");

          // Open NestedClipDd (inside #nested-clip overflow container)
          await page.evaluate(() => {
            (document.querySelector('[aria-label="NestedClipDd"]') as HTMLButtonElement).click();
          });
          // Poll until the glass-in entry animation has landed — mid-flight
          // rects carry the animation's -4px translate and skew the math.
          const openGeo = await settleGeometry(
            page,
            () => {
              const menu = document.querySelector('[role="listbox"]') as HTMLElement;
              const trig = document.querySelector('[aria-label="NestedClipDd"]') as HTMLElement;
              const panel = document.querySelector("[data-zjs-overlay-panel]") as HTMLElement;
              const mr = menu.getBoundingClientRect();
              const tr = trig.getBoundingClientRect();
              return {
                parentIsDrawerPanel: menu.parentElement === panel,
                gap: mr.top - tr.bottom,
                left: mr.left,
                right: mr.right,
                expectedLeft: Math.min(Math.max(tr.left, 8), window.innerWidth - 8 - Math.max(tr.width, 176)),
                widthMatchesTrigger: Math.abs(mr.width - tr.width) < 2 || mr.width >= 176,
                zIndex: getComputedStyle(menu).zIndex,
                overscrollY: getComputedStyle(menu).overscrollBehaviorY,
              };
            },
            (g) => Math.abs(g.gap - 6) < 2 && Math.abs(g.left - g.expectedLeft) < 2,
          );
          expect(openGeo.parentIsDrawerPanel).toBe(true); // default container ?? overlayPanel preserved
          expect(Math.abs(openGeo.gap - 6)).toBeLessThan(2);
          expect(Math.abs(openGeo.left - openGeo.expectedLeft)).toBeLessThan(2);
          expect(openGeo.zIndex).toBe("90");
          expect(openGeo.overscrollY).toBe("contain");

          // Programmatic outer Drawer body scroll while trigger stays inside #nested-clip: menu tracks trigger without closing
          const trackOuter = await page.evaluate(async () => {
            const s = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
            const drawerScroller = document.querySelector("[data-zjs-overlay-panel] .overflow-y-auto") as HTMLElement;
            drawerScroller.scrollTop += 30;
            await s(150);
            const menu = document.querySelector('[role="listbox"]') as HTMLElement | null;
            const trig = document.querySelector('[aria-label="NestedClipDd"]') as HTMLElement;
            return {
              open: Boolean(menu),
              gap: menu ? menu.getBoundingClientRect().top - trig.getBoundingClientRect().bottom : null,
            };
          });
          expect(trackOuter.open).toBe(true);
          expect(Math.abs(trackOuter.gap! - 6)).toBeLessThan(2.5);

          // Programmatic inner #nested-clip scroll that pushes trigger above #nested-clip's clip top while still in window viewport -> closes
          const leaveNearest = await page.evaluate(async () => {
            const s = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
            const clip = document.getElementById("nested-clip") as HTMLElement;
            const trig = document.querySelector('[aria-label="NestedClipDd"]') as HTMLElement;
            // Current offset of trigger within clip content
            const offsetInClip = trig.getBoundingClientRect().top - clip.getBoundingClientRect().top + clip.scrollTop;
            clip.scrollTop = offsetInClip + trig.getBoundingClientRect().height + 4; // clip bottom above trigger bottom
            await s(200);
            const cr = clip.getBoundingClientRect();
            const r = trig.getBoundingClientRect();
            return {
              bottomAboveClipTop: r.bottom <= cr.top,
              stillInWindow: r.bottom > 8 && r.bottom < window.innerHeight,
              expanded: trig.getAttribute("aria-expanded"),
            };
          });
          expect(leaveNearest.bottomAboveClipTop).toBe(true);
          expect(leaveNearest.stillInWindow).toBe(true);
          expect(leaveNearest.expanded).toBe("false");

          // align="end" inside transformed Drawer: menu right edge tracks trigger right edge
          await page.evaluate(() => {
            const dd = document.querySelector('[aria-label="DrawerEndDd"]') as HTMLButtonElement;
            dd.scrollIntoView({ block: "center", behavior: "instant" });
            dd.click();
          });
          // Poll until the glass-in entrance flight settles at its resting anchor
          // geometry (never measure a fixed 250ms frame under CI CPU load).
          const readEndAlign = () => {
            const menu = document.querySelector('[role="listbox"]') as HTMLElement | null;
            const trig = document.querySelector('[aria-label="DrawerEndDd"]') as HTMLElement | null;
            if (!menu || !trig) return null;
            return {
              rightDiff: Math.abs(menu.getBoundingClientRect().right - trig.getBoundingClientRect().right),
              gapTop: menu.getBoundingClientRect().top - trig.getBoundingClientRect().bottom,
              openUpGap: trig.getBoundingClientRect().top - menu.getBoundingClientRect().bottom,
              styleBottomUsed: Boolean(menu.style.bottom),
            };
          };
          await page.evaluate(async () => {
            const start = performance.now();
            while (performance.now() - start < 5000) {
              const menu = document.querySelector('[role="listbox"]') as HTMLElement | null;
              const trig = document.querySelector('[aria-label="DrawerEndDd"]') as HTMLElement | null;
              if (menu && trig) {
                const rightDiff = Math.abs(menu.getBoundingClientRect().right - trig.getBoundingClientRect().right);
                const gapTop = menu.getBoundingClientRect().top - trig.getBoundingClientRect().bottom;
                const openUpGap = trig.getBoundingClientRect().top - menu.getBoundingClientRect().bottom;
                const gapOk = menu.style.bottom ? Math.abs(openUpGap - 6) < 2 : Math.abs(gapTop - 6) < 2;
                if (rightDiff < 2 && gapOk) return;
              }
              await new Promise((r) => requestAnimationFrame(() => r(null)));
            }
          });
          const endAlign = (await page.evaluate(readEndAlign))!;
          expect(endAlign.rightDiff, `align=end right edge match (${JSON.stringify(endAlign)})`).toBeLessThan(2);
          if (endAlign.styleBottomUsed) {
            expect(Math.abs(endAlign.openUpGap - 6)).toBeLessThan(2);
          } else {
            expect(Math.abs(endAlign.gapTop - 6)).toBeLessThan(2);
          }

          expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
        }
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    120_000,
  );

  it.skipIf(!browserPath)(
    "explicit custom container portal target preserved while placing fixed menu correctly inside transformed container",
    async () => {
      const page = await sharedBrowser!.newPage();
      const errors = attachErrorSpies(page);
      try {
        await mountMenus(page, "custom-cb", "dark", { width: 1440, height: 900, deviceScaleFactor: 1 });
        await page.evaluate(() => {
          (document.querySelector('[aria-label="CustomDd"]') as HTMLButtonElement).click();
        });
        await sleep(250);
        const res = await page.evaluate(() => {
          const menu = document.querySelector('[role="listbox"]') as HTMLElement;
          const trig = document.querySelector('[aria-label="CustomDd"]') as HTMLElement;
          return {
            parentId: menu.parentElement?.id,
            gap: menu.getBoundingClientRect().top - trig.getBoundingClientRect().bottom,
            leftDiff: Math.abs(menu.getBoundingClientRect().left - trig.getBoundingClientRect().left),
          };
        });
        expect(res.parentId).toBe("custom-cb");
        expect(Math.abs(res.gap - 6)).toBeLessThan(2);
        expect(res.leftDiff).toBeLessThan(2);
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60_000,
  );

  it.skipIf(!browserPath)(
    "Dropdown & Select inside Modal (and Modal inside transformed Drawer): above scrim via hit-test, inner scroll open, clip close, Escape/focus stack across 3 themes at 1440/390",
    async () => {
      const page = await sharedBrowser!.newPage();
      const errors = attachErrorSpies(page);
      try {
        for (const vp of [
          { width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false },
          { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true },
        ]) {
          for (const tier of ["light", "dark", "black"] as const) {
            await mountMenus(page, "modal-menus", tier, vp);
            // Scroll trigger inside Modal's inner scroller so plenty of room below
            await page.evaluate(() => {
              const d = document.querySelector('[aria-label="Menu host modal"]') as HTMLElement;
              const scroller = d.querySelector(".overflow-y-auto") as HTMLElement;
              scroller.scrollTop = 60;
            });
            await sleep(100);

            // 1. Default Dropdown (no menuClassName override) inside Modal: above scrim & clickable by REAL mouse
            await page.evaluate(() => {
              (document.querySelector('[aria-label="ModalDd"]') as HTMLButtonElement).click();
            });
            const menuState = await settleGeometry(
              page,
              () => {
                const menu = document.querySelector('[role="listbox"]') as HTMLElement;
                const trig = document.querySelector('[aria-label="ModalDd"]') as HTMLElement;
                const dialog = document.querySelector('[aria-label="Menu host modal"]') as HTMLElement;
                const opt = menu.querySelector('[role="option"]') as HTMLElement;
                const r = opt.getBoundingClientRect();
                const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
                return {
                  insideDialogSubtree: dialog.contains(menu),
                  gap: menu.getBoundingClientRect().top - trig.getBoundingClientRect().bottom,
                  hitInsideMenu: menu.contains(hit),
                  bodyLocked: document.body.style.overflow === "hidden",
                };
              },
              (m) => Math.abs(m.gap - 6) < 2 && m.hitInsideMenu,
            );
            expect(menuState.insideDialogSubtree).toBe(true);
            expect(Math.abs(menuState.gap - 6)).toBeLessThan(2);
            expect(menuState.hitInsideMenu, "menu option hit-tests above Modal scrim").toBe(true);
            expect(menuState.bodyLocked).toBe(true);

            // Inner list wheel scroll -> menu stays open & scrolls
            const menuCenter = await page.evaluate(() => {
              const r = document.querySelector('[role="listbox"]')!.getBoundingClientRect();
              return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
            });
            await page.mouse.move(menuCenter.x, menuCenter.y);
            await page.mouse.wheel({ deltaY: 140 });
            await sleep(250);
            const innerWheel = await page.evaluate(() => {
              const menu = document.querySelector('[role="listbox"]') as HTMLElement | null;
              const hit = menu
                ? document.elementFromPoint(
                    menu.getBoundingClientRect().left + 20,
                    menu.getBoundingClientRect().top + menu.getBoundingClientRect().height / 2,
                  )
                : null;
              return {
                open: Boolean(menu),
                top: menu?.scrollTop ?? 0,
                sh: menu?.scrollHeight ?? 0,
                ch: menu?.clientHeight ?? 0,
                oy: menu ? getComputedStyle(menu).overflowY : null,
                rect: menu ? { t: menu.getBoundingClientRect().top, h: menu.getBoundingClientRect().height } : null,
                hitInside: Boolean(menu && hit && menu.contains(hit)),
                hitTag: hit?.tagName,
                modalOpen: Boolean(document.querySelector('[aria-label="Menu host modal"]')),
              };
            });
            expect(innerWheel.open).toBe(true);
            expect(innerWheel.top, JSON.stringify(innerWheel)).toBeGreaterThan(10);
            expect(innerWheel.modalOpen).toBe(true);

            // Click option "Choice 2" via REAL page.mouse.click at its visible coordinates -> Modal stays open, value updates
            const optBox = await page.evaluate(() => {
              const menu = document.querySelector('[role="listbox"]') as HTMLElement;
              const opt = [...menu.querySelectorAll('[role="option"]')].find((o) =>
                o.textContent?.includes("Choice 2"),
              ) as HTMLElement;
              opt.scrollIntoView({ block: "nearest", behavior: "instant" });
              // Direct manual scroll adjustment inside menu only
              const mr = menu.getBoundingClientRect();
              const or = opt.getBoundingClientRect();
              if (or.bottom > mr.bottom) menu.scrollTop += or.bottom - mr.bottom;
              const r = opt.getBoundingClientRect();
              const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
              return {
                x: r.left + r.width / 2,
                y: r.top + r.height / 2,
                hitOk: menu.contains(hit),
                visible: r.top >= mr.top - 2 && r.bottom <= mr.bottom + 2,
              };
            });
            expect(optBox.hitOk).toBe(true);
            await page.mouse.click(optBox.x, optBox.y);
            await sleep(250);
            const afterPick = await page.evaluate(() => ({
              menuGone: !document.querySelector('[role="listbox"]'),
              trigText: document.querySelector('[aria-label="ModalDd"]')?.textContent,
              modalStillOpen: Boolean(document.querySelector('[aria-label="Menu host modal"]')),
            }));
            expect(afterPick.menuGone).toBe(true);
            expect(afterPick.trigText).toContain("Choice 2");
            expect(afterPick.modalStillOpen).toBe(true);

            // Escape stack + focus trap: open menu via keyboard Enter, Escape closes ONLY menu, focus on trigger, Tab cycles inside Modal
            await page.evaluate(() => {
              (document.querySelector('[aria-label="ModalDd"]') as HTMLButtonElement).focus();
            });
            await page.keyboard.press("Enter");
            await sleep(200);
            expect(
              await page.evaluate(() => document.querySelector('[aria-expanded="true"][role="combobox"]') !== null),
            ).toBe(true);
            await page.keyboard.press("Escape");
            await sleep(250);
            const afterMenuEsc = await page.evaluate(() => {
              const modal = document.querySelector('[aria-label="Menu host modal"]') as HTMLElement;
              const trig = document.querySelector('[aria-label="ModalDd"]') as HTMLElement;
              return {
                menuOpen: trig.getAttribute("aria-expanded"),
                modalOpen: Boolean(modal),
                focusIsTrigger: document.activeElement === trig,
              };
            });
            expect(afterMenuEsc.menuOpen).toBe("false");
            expect(afterMenuEsc.modalOpen).toBe(true);
            expect(afterMenuEsc.focusIsTrigger).toBe(true);
            // Tab several times -> focus never escapes parent Modal dialog
            for (let t = 0; t < 8; t++) {
              await page.keyboard.press("Tab");
            }
            expect(
              await page.evaluate(() => {
                const modal = document.querySelector('[aria-label="Menu host modal"]') as HTMLElement;
                return modal.contains(document.activeElement);
              }),
              "parent Modal focus trap still valid after menu Escape",
            ).toBe(true);

            // Select default & Select menuClassName="z-110" both hit-testable above Modal scrim
            for (const selLabel of ["PlainSel", "Z110Sel"]) {
              await page.evaluate((l) => {
                (document.querySelector(`[aria-label="${l}"]`) as HTMLButtonElement).click();
              }, selLabel);
              await sleep(220);
              const selInfo = await page.evaluate((l) => {
                const listboxes = [...document.querySelectorAll('[role="listbox"]')] as HTMLElement[];
                const lb = listboxes.find((x) => x.getAttribute("aria-label") === l) ?? listboxes[listboxes.length - 1];
                if (!lb) throw new Error("missing listbox");
                const opt = lb.querySelector('[role="option"]') as HTMLElement;
                const r = opt.getBoundingClientRect();
                const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
                return {
                  z: getComputedStyle(lb).zIndex,
                  hit: lb.contains(hit),
                  overflowX: document.documentElement.scrollWidth > window.innerWidth,
                };
              }, selLabel);
              expect(selInfo.hit, `${selLabel} hit-test above Modal scrim`).toBe(true);
              if (selLabel === "Z110Sel") expect(selInfo.z).toBe("110");
              expect(selInfo.overflowX).toBe(false);
              await page.keyboard.press("Escape");
              await sleep(200);
            }

            // Titled Popover inside Modal (no explicit container): above Modal scrim hit-testable, opaque bg-surface, Escape closes popover first
            await page.evaluate(() => {
              const b = document.getElementById("popover-in-modal-btn") as HTMLElement;
              b.scrollIntoView({ block: "center", behavior: "instant" });
              b.click();
            });
            await sleep(250);
            const popInfo = await page.evaluate(() => {
              const pop = document.getElementById("modal-titled-pop") as HTMLElement;
              const btn = document.getElementById("pop-action-btn") as HTMLElement;
              const r = btn.getBoundingClientRect();
              const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
              return {
                exists: Boolean(pop),
                hit: Boolean(pop?.contains(hit)),
                bg: getComputedStyle(pop).backgroundColor,
                classes: pop.className,
              };
            });
            expect(popInfo.exists).toBe(true);
            expect(popInfo.hit, "Popover action button inside Modal hit-tests above Modal scrim").toBe(true);
            expect(popInfo.classes).toContain("bg-surface");
            expect(popInfo.classes).not.toContain("glass-optics");
            // Real click on Popover's own button closes Popover via handler (not scrim), Modal stays open
            const pb = await page.evaluate(() => {
              const r = document.getElementById("pop-action-btn")!.getBoundingClientRect();
              return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
            });
            await page.mouse.click(pb.x, pb.y);
            await sleep(250);
            expect(await page.evaluate(() => document.getElementById("modal-titled-pop"))).toBeNull();
            expect(await page.evaluate(() => Boolean(document.querySelector('[aria-label="Menu host modal"]')))).toBe(
              true,
            );

            if (tier === "dark") {
              await page.screenshot({ path: join(EVIDENCE_DIR, `commit-b-modal-menus-dark-${vp.width}.png`) });
            }
          }
        }

        // Modal inside transformed Drawer panel (with non-dismissible inner Modal that never closes accidentally via menu clicks)
        await mountMenus(page, "modal-in-drawer", "black", { width: 1440, height: 900, deviceScaleFactor: 1 });
        await page.evaluate(() => {
          (document.querySelector('[aria-label="NestedModalDd"]') as HTMLButtonElement).scrollIntoView({
            block: "center",
            behavior: "instant",
          });
          (document.querySelector('[aria-label="NestedModalDd"]') as HTMLButtonElement).click();
        });
        await sleep(250);
        const midInfo = await settleGeometry(
          page,
          () => {
            const menu = document.querySelector('[role="listbox"]') as HTMLElement;
            const trig = document.querySelector('[aria-label="NestedModalDd"]') as HTMLElement;
            const drawer = document.querySelector('[aria-label="Outer rail"]') as HTMLElement;
            const modal = document.querySelector('[aria-label="Inner modal in drawer"]') as HTMLElement;
            const mr = menu.getBoundingClientRect();
            const tr = trig.getBoundingClientRect();
            const opt = menu.querySelector('[role="option"]') as HTMLElement;
            const or = opt.getBoundingClientRect();
            return {
              insideDrawer: drawer.contains(menu),
              insideModal: modal.contains(menu),
              gap: mr.top - tr.bottom,
              hit: menu.contains(document.elementFromPoint(or.left + or.width / 2, or.top + or.height / 2)),
            };
          },
          (info) => info.insideDrawer && info.insideModal && Math.abs(info.gap - 6) < 2 && info.hit,
        );
        expect(midInfo.insideDrawer).toBe(true);
        expect(midInfo.insideModal).toBe(true);
        expect(Math.abs(midInfo.gap - 6)).toBeLessThan(2);
        expect(midInfo.hit).toBe(true);
        await page.keyboard.press("Escape");
        await sleep(250);
        expect(await page.evaluate(() => Boolean(document.querySelector('[aria-label="Inner modal in drawer"]')))).toBe(
          true,
        );
        expect(await page.evaluate(() => Boolean(document.querySelector('[aria-label="Outer rail"]')))).toBe(true);

        // Transformed Modal dialog panel itself (translate(18px, 24px)): Dropdown + Popover placement still exact in viewport coords
        await mountMenus(
          page,
          "modal-menus",
          "dark",
          { width: 1440, height: 900, deviceScaleFactor: 1 },
          "&transformModal=1",
        );
        await page.evaluate(() => {
          const d = document.querySelector('[aria-label="Menu host modal"]') as HTMLElement;
          (d.querySelector(".overflow-y-auto") as HTMLElement).scrollTop = 60;
        });
        await sleep(150);
        await page.evaluate(() => {
          (document.querySelector('[aria-label="ModalDd"]') as HTMLButtonElement).click();
        });
        await sleep(250);
        const tmGap = await settleGeometry(
          page,
          () => {
            const menu = document.querySelector('[role="listbox"]') as HTMLElement;
            const trig = document.querySelector('[aria-label="ModalDd"]') as HTMLElement;
            return menu.getBoundingClientRect().top - trig.getBoundingClientRect().bottom;
          },
          (gap) => Math.abs(gap - 6) < 2,
        );
        expect(Math.abs(tmGap - 6)).toBeLessThan(2);

        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    180_000,
  );

  it.skipIf(!browserPath)(
    "390px mobile sheets: Dropdown flips/clamps inside viewport above sheet, Escape closes only menu, overscroll-contain + touch/wheel at list bottom never chain background scroll",
    async () => {
      const page = await sharedBrowser!.newPage();
      const errors = attachErrorSpies(page);
      try {
        for (const tier of ["light", "dark", "black"] as const) {
          await mountMenus(page, "mobile-sheet", tier, {
            width: 390,
            height: 844,
            deviceScaleFactor: 2,
            isMobile: true,
            hasTouch: true,
          });
          await page.evaluate(() => {
            const sheet = document.querySelector('[aria-label="Mobile menu sheet"]') as HTMLElement;
            const scroller = sheet.querySelector(".overflow-y-auto") as HTMLElement;
            const trig = document.querySelector('[aria-label="SheetDd"]') as HTMLElement;
            const sr = sheet.getBoundingClientRect();
            const tr = trig.getBoundingClientRect();
            // Place trigger ~140px above the sheet's bottom edge so menu flips up inside viewport
            scroller.scrollTop += tr.top - (sr.bottom - 140);
          });
          await sleep(100);
          await page.evaluate(() => {
            (document.querySelector('[aria-label="SheetDd"]') as HTMLButtonElement).click();
          });
          await sleep(250);

          const openInfo = await page.evaluate(() => {
            const menu = document.querySelector('[role="listbox"]') as HTMLElement;
            const trig = document.querySelector('[aria-label="SheetDd"]') as HTMLElement;
            const sheet = document.querySelector('[aria-label="Mobile menu sheet"]') as HTMLElement;
            const mr = menu.getBoundingClientRect();
            const tr = trig.getBoundingClientRect();
            const mcs = getComputedStyle(menu);
            const opt = menu.querySelector('[role="option"]') as HTMLElement;
            const or = opt.getBoundingClientRect();
            return {
              inViewportTop: mr.top >= 8 - 1,
              inViewportBottom: mr.bottom <= window.innerHeight - 8 + 1,
              inViewportLeft: mr.left >= 8 - 1,
              inViewportRight: mr.right <= window.innerWidth - 8 + 1,
              mr: { top: mr.top, bottom: mr.bottom, h: mr.height, left: mr.left, right: mr.right },
              tr: { top: tr.top, bottom: tr.bottom },
              vh: window.innerHeight,
              gapDown: mr.top - tr.bottom,
              gapUp: tr.top - mr.bottom,
              usesBottom: Boolean(menu.style.bottom),
              overscrollY: mcs.overscrollBehaviorY,
              aboveSheetHit: menu.contains(document.elementFromPoint(or.left + or.width / 2, or.top + or.height / 2)),
              sheetOpen: sheet.isConnected,
              overflowX: document.documentElement.scrollWidth <= window.innerWidth,
            };
          });
          expect(openInfo.inViewportTop && openInfo.inViewportBottom, JSON.stringify(openInfo)).toBe(true);
          expect(openInfo.inViewportLeft && openInfo.inViewportRight).toBe(true);
          expect(openInfo.overscrollY).toBe("contain");
          expect(openInfo.aboveSheetHit, `${tier} mobile menu above sheet`).toBe(true);
          expect(openInfo.overflowX).toBe(true);
          if (openInfo.usesBottom) {
            expect(Math.abs(openInfo.gapUp - 6), `${tier} openUp gap (${openInfo.gapUp}px)`).toBeLessThan(2);
          } else {
            expect(Math.abs(openInfo.gapDown - 6)).toBeLessThan(2);
          }

          // Wheel at bottom of menu: menu list can scroll to end and NEVER chains background window/sheet scroll
          const beforeWheel = await page.evaluate(() => {
            const sheet = document.querySelector('[aria-label="Mobile menu sheet"]') as HTMLElement;
            const scroller = sheet.querySelector(".overflow-y-auto") as HTMLElement;
            const menu = document.querySelector('[role="listbox"]') as HTMLElement;
            menu.scrollTop = menu.scrollHeight; // jump to very bottom of menu list
            const r = menu.getBoundingClientRect();
            return {
              winY: window.scrollY,
              sheetScrollTop: scroller.scrollTop,
              menuY: r.top + r.height / 2,
              menuX: r.left + r.width / 2,
            };
          });
          await page.mouse.move(beforeWheel.menuX, beforeWheel.menuY);
          await page.mouse.wheel({ deltaY: 500 });
          await sleep(350);
          const afterWheel = await page.evaluate(() => {
            const sheet = document.querySelector('[aria-label="Mobile menu sheet"]') as HTMLElement;
            const scroller = sheet.querySelector(".overflow-y-auto") as HTMLElement;
            return {
              menuStillOpen: Boolean(document.querySelector('[role="listbox"]')),
              sheetOpen: Boolean(sheet.isConnected && document.querySelector('[aria-label="Mobile menu sheet"]')),
              winY: window.scrollY,
              sheetScrollTop: scroller.scrollTop,
            };
          });
          expect(afterWheel.menuStillOpen).toBe(true);
          expect(afterWheel.sheetOpen).toBe(true);
          expect(afterWheel.winY).toBe(beforeWheel.winY);
          expect(afterWheel.sheetScrollTop).toBe(beforeWheel.sheetScrollTop);

          // Real touch drag over menu past its bottom edge via CDP: menu stays open, no chaining to window
          const cdp = await page.createCDPSession();
          try {
            const x = beforeWheel.menuX;
            const yStart = beforeWheel.menuY + 40;
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y: yStart }] });
            for (let step = 1; step <= 8; step++) {
              await cdp.send("Input.dispatchTouchEvent", {
                type: "touchMove",
                touchPoints: [{ x, y: yStart - step * 28 }],
              });
              await sleep(16);
            }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
          } finally {
            await cdp.detach();
          }
          await sleep(350);
          const afterTouch = await page.evaluate(() => ({
            menuOpen: Boolean(document.querySelector('[role="listbox"]')),
            winY: window.scrollY,
            sheetScrollTop: (document.querySelector('[aria-label="Mobile menu sheet"] .overflow-y-auto') as HTMLElement)
              .scrollTop,
          }));
          expect(afterTouch.menuOpen).toBe(true);
          expect(afterTouch.winY).toBe(beforeWheel.winY);
          expect(afterTouch.sheetScrollTop).toBe(beforeWheel.sheetScrollTop);

          await page.screenshot({ path: join(EVIDENCE_DIR, `commit-b-mobile-sheet-menu-${tier}-390.png`) });

          // Escape closes ONLY menu, focus returns to trigger inside sheet, sheet trap stays valid; next Escape closes sheet
          await page.keyboard.press("Escape");
          await sleep(250);
          const escState = await page.evaluate(() => {
            const sheet = document.querySelector('[aria-label="Mobile menu sheet"]') as HTMLElement;
            const trig = document.querySelector('[aria-label="SheetDd"]') as HTMLElement;
            return {
              menuGone: !document.querySelector('[role="listbox"]'),
              sheetOpen: Boolean(sheet),
              focusInsideSheet: sheet.contains(document.activeElement),
              focusIsTrigger: document.activeElement === trig,
              bodyOverflowLocked: document.body.style.overflow === "hidden",
            };
          });
          expect(escState.menuGone).toBe(true);
          expect(escState.sheetOpen).toBe(true);
          expect(escState.focusInsideSheet).toBe(true);
          expect(escState.focusIsTrigger).toBe(true);
          expect(escState.bodyOverflowLocked).toBe(true);

          await page.keyboard.press("Escape");
          await sleep(350);
          expect(await page.evaluate(() => document.querySelector('[aria-label="Mobile menu sheet"]'))).toBeNull();
        }
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    120_000,
  );
});
