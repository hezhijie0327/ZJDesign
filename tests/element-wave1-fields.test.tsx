import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer as createHttpServer, type Server as HttpServer } from "node:http";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { compile } from "tailwindcss";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { DropdownDemo } from "../playground/src/demos/actions.tsx";
import { GROUPS } from "../playground/src/lib/demos.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { Dropdown } from "../src/elements/Dropdown/Dropdown.tsx";
import { Input } from "../src/elements/Input/Input.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { Select } from "../src/elements/Select/Select.tsx";
import { useHotkeys } from "../src/hooks/useHotkeys.ts";
import { registerOverlayLayer } from "../src/lib/overlayStack.ts";
import * as fragments from "../src/styles/fragments.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

const ROOT = process.cwd();
const readTokenCss = (name: string) =>
  readFileSync(join(ROOT, "src/tokens", name), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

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

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
});

describe("Recessed field shells (Input & Dropdown variants)", () => {
  it("Input stays field-optics + bg-surface with no pointer tracking or hover lift; hover/focus roles distinct", () => {
    const raf = vi.spyOn(window, "requestAnimationFrame");
    const { container, rerender } = render(<Input placeholder="email" />);
    const shell = container.querySelector("span") as HTMLElement;
    const input = container.querySelector("input") as HTMLInputElement;
    expect(shell.className).toContain("field-optics");
    expect(shell.className).toContain("bg-surface");
    expect(shell.className).toContain("focus-within:border-accent");
    expect(shell.className).toContain("focus-within:ring-2");
    expect(shell.className).toContain("hover:border-ink-3/50");
    for (const cls of shell.className.split(" ")) {
      expect(cls).not.toMatch(/^hover:-translate|^hover:shadow|^hover:scale|^card-sheen$|^press-motion$/);
    }
    fireEvent.pointerMove(shell, { clientX: 10, clientY: 10 });
    expect(shell.hasAttribute("data-sheen")).toBe(false);
    expect(raf).not.toHaveBeenCalled();
    input.focus();
    expect(document.activeElement).toBe(input);

    rerender(<Input invalid placeholder="email" />);
    expect((container.querySelector("span") as HTMLElement).className).toContain("border-danger/60");
    rerender(<Input disabled placeholder="email" />);
    expect((container.querySelector("input") as HTMLInputElement).disabled).toBe(true);
  });

  it("Dropdown boxed & field share recessed INPUT field-optics while chip and bare stay non-field; heights/API preserved", () => {
    render(<Dropdown label="b" value="a" onChange={() => {}} options={[{ value: "a", label: "A" }]} />);
    const boxedTrigger = screen.getByRole("combobox") as HTMLButtonElement;
    expect(boxedTrigger.className).toContain("field-optics");
    expect(boxedTrigger.className).toContain("bg-surface");
    expect(boxedTrigger.className).toContain("h-9");
    expect(boxedTrigger.className.split(" ")).not.toContain("h-10");
    expect(boxedTrigger.className).toContain("px-3");
    expect(boxedTrigger.className).toContain("text-control");
    expect(boxedTrigger.className).toContain("focus:ring-2");
    cleanup();

    render(<Dropdown label="f" variant="field" value="a" onChange={() => {}} options={[{ value: "a", label: "A" }]} />);
    const fieldTrigger = screen.getByRole("combobox") as HTMLButtonElement;
    expect(fieldTrigger.className).toContain("field-optics");
    expect(fieldTrigger.className).toContain("bg-surface");
    expect(fieldTrigger.className).toContain("h-10");
    expect(fieldTrigger.className).toContain("text-control");
    cleanup();

    render(<Dropdown label="c" variant="chip" value="a" onChange={() => {}} options={[{ value: "a", label: "A" }]} />);
    const chipTrigger = screen.getByRole("combobox") as HTMLButtonElement;
    expect(chipTrigger.className).not.toContain("field-optics");
    expect(chipTrigger.className).toContain("rounded-full");
    cleanup();

    render(<Dropdown label="r" variant="bare" value="a" onChange={() => {}} options={[{ value: "a", label: "A" }]} />);
    const bareTrigger = screen.getByRole("combobox") as HTMLButtonElement;
    expect(bareTrigger.className).not.toContain("field-optics");
    cleanup();

    render(<Select label="sel" value="a" onValueChange={() => {}} options={[{ value: "a", label: "A" }]} />);
    const selTrigger = screen.getByRole("combobox") as HTMLButtonElement;
    expect(selTrigger.className).toContain("field-optics");
    expect(selTrigger.className).toContain("h-10");
  });

  it("field-optics utility paints locally declared --field-optical-layers without background-color repaint", () => {
    const optics = readTokenCss("optics.css");
    const body = ruleBody(optics, "@utility field-optics {");
    expect(body).toContain("background-image: var(--field-optical-layers)");
    expect(body).not.toContain("background-color");
  });
});

/* ── jsdom unit state-machine tests with deterministic rAF + rect mocks ───── */

function installManualRaf() {
  let id = 1;
  const queue = new Map<number, FrameRequestCallback>();
  vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
    const key = id++;
    queue.set(key, cb);
    return key;
  });
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation((key) => {
    queue.delete(key);
  });
  return {
    size: () => queue.size,
    flush() {
      const batch = [...queue.values()];
      queue.clear();
      for (const cb of batch) cb(performance.now());
    },
  };
}

function HotkeyArrowProbe() {
  useHotkeys([
    {
      key: "ArrowDown",
      handler: () => {
        const w = window as unknown as Record<string, number>;
        w.__fieldHotkeyArrows = (w.__fieldHotkeyArrows ?? 0) + 1;
      },
    },
  ]);
  return null;
}

const OPTS = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
  { value: "c", label: "Gamma" },
];

describe("Dropdown intentional outside-interaction scroll model (unit)", () => {
  it("never closes on inner menu scroll, wheel or touchmove (and keeps scrollTop)", () => {
    render(<Dropdown label="Tier" value="a" onChange={() => {}} options={OPTS} />);
    const trigger = screen.getByRole("combobox") as HTMLButtonElement;
    fireEvent.click(trigger);
    const listbox = screen.getByRole("listbox");
    listbox.scrollTop = 48;
    fireEvent.scroll(listbox);
    fireEvent.wheel(listbox, { deltaY: 120 });
    fireEvent.touchMove(listbox);
    const row = screen.getAllByRole("option")[1] as HTMLElement;
    fireEvent.scroll(row);
    fireEvent.wheel(row, { deltaY: 40 });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("listbox")).toBe(listbox);
    expect(listbox.scrollTop).toBe(48);
  });

  it("stays open during in-flight/programmatic smooth document scroll and repositions to track anchor", () => {
    const raf = installManualRaf();
    const triggerRect = { left: 100, top: 300, width: 200, height: 36 };
    render(<Dropdown label="Tier" value="a" onChange={() => {}} options={OPTS} />);
    const trigger = screen.getByRole("combobox") as HTMLButtonElement;
    trigger.getBoundingClientRect = () =>
      new DOMRect(triggerRect.left, triggerRect.top, triggerRect.width, triggerRect.height);

    fireEvent.click(trigger);
    const listbox = screen.getByRole("listbox");
    expect(listbox.style.top).toBe("342px");

    fireEvent.scroll(document);
    act(() => raf.flush());
    expect(trigger.getAttribute("aria-expanded")).toBe("true");

    for (const nextTop of [285, 250, 215, 180]) {
      triggerRect.top = nextTop;
      fireEvent.scroll(document);
      act(() => raf.flush());
      expect(trigger.getAttribute("aria-expanded")).toBe("true");
      expect(listbox.style.top).toBe(`${nextTop + 42}px`);
    }

    const outer = document.createElement("div");
    document.body.appendChild(outer);
    triggerRect.top = 120;
    fireEvent.scroll(outer);
    act(() => raf.flush());
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(listbox.style.top).toBe("162px");
    outer.remove();
  });

  it("closes on genuine outside wheel / touch pan, anchor leaving viewport, resize and outside pointerdown — not on pinch/zero wheel", () => {
    const raf = installManualRaf();
    const triggerRect = { left: 100, top: 300, width: 200, height: 36 };
    render(<Dropdown label="Tier" value="a" onChange={() => {}} options={OPTS} />);
    const trigger = screen.getByRole("combobox") as HTMLButtonElement;
    trigger.getBoundingClientRect = () =>
      new DOMRect(triggerRect.left, triggerRect.top, triggerRect.width, triggerRect.height);

    const openFresh = () => {
      fireEvent.click(trigger);
      expect(trigger.getAttribute("aria-expanded")).toBe("true");
    };
    const closeClean = () => {
      if (trigger.getAttribute("aria-expanded") === "true") {
        fireEvent.keyDown(window, { key: "Escape" });
        act(() => raf.flush());
      }
    };

    openFresh();
    fireEvent.wheel(document.body, { deltaY: 80, ctrlKey: true });
    fireEvent.wheel(document.body, { deltaY: 0, deltaX: 0 });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    closeClean();

    openFresh();
    fireEvent.wheel(document.body, { deltaY: 120 });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    act(() => raf.flush());

    openFresh();
    fireEvent.touchMove(screen.getByRole("listbox"));
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    fireEvent.touchMove(document.body);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    openFresh();
    triggerRect.top = -80;
    fireEvent.scroll(document);
    act(() => raf.flush());
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    triggerRect.top = 300;
    openFresh();
    fireEvent(window, new Event("resize"));
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    openFresh();
    fireEvent.pointerDown(document.body);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("keyboard active navigation scrolls only menu (no scrollIntoView/page scroll), Escape closes only top layer, hotkeys stay quiet, unmount cancels rAF", () => {
    const raf = installManualRaf();
    const siv = vi.spyOn(HTMLElement.prototype, "scrollIntoView").mockImplementation(() => {});
    const pageScrollSpy = vi.fn();
    window.addEventListener("scroll", pageScrollSpy);
    const outerEsc = vi.fn();
    const outerLayer = registerOverlayLayer({ onEscape: outerEsc });

    try {
      render(
        <>
          <HotkeyArrowProbe />
          <Dropdown
            label="Tier"
            value="0"
            onChange={() => {}}
            options={Array.from({ length: 20 }, (_, i) => ({ value: String(i), label: `Opt ${i}` }))}
          />
        </>,
      );
      const trigger = screen.getByRole("combobox") as HTMLButtonElement;
      const opened = fireEvent.keyDown(trigger, { key: "ArrowDown" });
      expect(opened).toBe(false);
      expect(trigger.getAttribute("aria-expanded")).toBe("true");
      for (let i = 0; i < 22; i++) fireEvent.keyDown(trigger, { key: "ArrowDown" });
      fireEvent.keyDown(trigger, { key: "End" });
      expect(siv).not.toHaveBeenCalled();
      expect(pageScrollSpy).not.toHaveBeenCalled();
      expect((window as unknown as Record<string, number>).__fieldHotkeyArrows ?? 0).toBe(0);
      expect(trigger.getAttribute("aria-expanded")).toBe("true");

      // Escape closes top (menu) layer without closing outer overlay layer or firing outer onEscape
      fireEvent.keyDown(trigger, { key: "Escape" });
      expect(trigger.getAttribute("aria-expanded")).toBe("false");
      expect(outerEsc).not.toHaveBeenCalled();

      // Re-open -> schedule rAF via scroll -> unmount cancels pending frame
      fireEvent.click(trigger);
      fireEvent.scroll(document);
      expect(raf.size()).toBeGreaterThan(0);
      cleanup();
      expect(raf.size()).toBe(0);
      delete (window as unknown as Record<string, number>).__fieldHotkeyArrows;
      window.removeEventListener("scroll", pageScrollSpy);
    } finally {
      outerLayer.unregister();
    }
  });
});

describe("DropdownDemo & inventory contracts", () => {
  it("keeps 266 routes, 389 components and mounts boxed/field/chip/bare + long-list specimens outside chrome", () => {
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(266);
    expect(getRegistryRoutes()).toHaveLength(266);
    expect(getPublicComponents()).toHaveLength(389);
    render(
      <I18nProvider>
        <MotionProvider enabled>
          <DropdownDemo />
        </MotionProvider>
      </I18nProvider>,
    );
    for (const v of ["boxed", "field", "chip", "bare"]) {
      const box = document.querySelector(`[data-dropdown-variant="${v}"]`) as HTMLElement;
      expect(box).not.toBeNull();
      const combo = box.querySelector('[role="combobox"]') as HTMLButtonElement;
      expect(combo.getAttribute("aria-label")).toContain(v);
    }
    expect(document.querySelector("[data-dropdown-long-list] [role='combobox']")).not.toBeNull();
  });
});

/* ── Real-browser tests on REAL React bundle (Vite IIFE in-memory) in Chrome ── */

interface PageLike {
  setViewport(opts: { width: number; height: number; deviceScaleFactor?: number }): Promise<void>;
  setContent(html: string, opts?: { waitUntil?: string }): Promise<void>;
  goto(url: string, opts?: { waitUntil?: string }): Promise<unknown>;
  addScriptTag(opts: { content: string }): Promise<unknown>;
  close(): Promise<void>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  mouse: {
    move(x: number, y: number, opts?: { steps?: number }): Promise<void>;
    wheel(opts: { deltaY: number; deltaX?: number }): Promise<void>;
  };
  keyboard: { press(key: string): Promise<void> };
  on(event: string, cb: (msg: { type(): string; text(): string }) => void): void;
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
let jsBundle = "";
let cssBundle = "";
let httpServer: HttpServer | null = null;
let harnessUrl = "";

declare global {
  interface Window {
    __mountHarness: (el: HTMLElement) => Promise<void>;
    __outerEscCount?: number;
    __globalArrowCount?: number;
  }
}

beforeAll(async () => {
  if (!browserPath) return;
  // 1. Build Tailwind CSS from real rendered classes of open Dropdown + variants + Input
  const longOpts = Array.from({ length: 24 }, (_, i) => ({ value: `v${i}`, label: `Option ${i}` }));
  const rendered: string[] = [];
  const r1 = render(<Dropdown label="b" value="v0" onChange={() => {}} options={longOpts} />);
  fireEvent.click(screen.getByRole("combobox", { name: "b" }));
  rendered.push(document.body.innerHTML);
  r1.unmount();
  for (const v of ["field", "chip", "bare"] as const) {
    rendered.push(
      render(<Dropdown label={v} variant={v} value="v0" onChange={() => {}} options={longOpts} />).container.innerHTML,
    );
    cleanup();
  }
  rendered.push(render(<Input placeholder="in" />).container.innerHTML);
  cleanup();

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
  const tokens = new Set<string>();
  for (const f of [fragments.MENU, fragments.MENU_ROW, fragments.CHIP_OUTLINE, fragments.INPUT, fragments.INPUT_IDLE]) {
    for (const t of f.split(/\s+/)) if (t && !t.includes('"')) tokens.add(t);
  }
  for (const html of rendered) {
    for (const m of html.matchAll(/class="([^"]+)"/g)) {
      for (const t of m[1]!.split(/\s+/)) if (t && !t.includes('"')) tokens.add(t);
    }
  }
  cssBundle = compiler.build([...tokens]);

  // 2. Bundle real React harness into an in-memory IIFE script
  const { build } = await import(pathToFileURL(createRequire(join(ROOT, "package.json")).resolve("vite")).href);
  const cacheDir = join(ROOT, "node_modules/.cache/zj-field-test-bundle");
  mkdirSync(cacheDir, { recursive: true });
  const entryPath = join(cacheDir, "entry.tsx");
  writeFileSync(
    entryPath,
    `
import React from "react";
import { createRoot } from "react-dom/client";
import { Dropdown } from "${join(ROOT, "src/elements/Dropdown/Dropdown.tsx")}";
import { Input } from "${join(ROOT, "src/elements/Input/Input.tsx")}";
import { useOverlayLayer } from "${join(ROOT, "src/lib/overlayStack.ts")}";
import { useHotkeys } from "${join(ROOT, "src/hooks/useHotkeys.ts")}";

function OuterLayer() {
  useOverlayLayer({
    active: true,
    escapeEnabled: true,
    onEscape: () => { window.__outerEscCount = (window.__outerEscCount || 0) + 1; },
  });
  return null;
}

function App() {
  useHotkeys([
    { key: "ArrowDown", handler: () => { window.__globalArrowCount = (window.__globalArrowCount || 0) + 1; } },
  ]);
  const longOpts = Array.from({ length: 24 }, (_, i) => ({ value: "v" + i, label: "Option " + i }));
  return (
    <div>
      <OuterLayer />
      <div id="field-row" style={{ position: "absolute", left: "24px", top: "24px", display: "flex", gap: "12px" }}>
        <div style={{ width: "180px" }}><Input placeholder="type here" /></div>
        <div id="box-wrap" style={{ width: "180px" }}>
          <Dropdown label="Boxed" value="v0" onChange={() => {}} options={longOpts} variant="boxed" />
        </div>
        <div id="field-wrap" style={{ width: "180px" }}>
          <Dropdown label="Field" value="v0" onChange={() => {}} options={longOpts} variant="field" />
        </div>
        <div id="chip-wrap"><Dropdown label="Chip" value="v0" onChange={() => {}} options={longOpts} variant="chip" /></div>
        <div id="bare-wrap"><Dropdown label="Bare" value="v0" onChange={() => {}} options={longOpts} variant="bare" /></div>
      </div>
      <div style={{ position: "absolute", left: "40px", top: "220px", width: "260px" }}>
        <Dropdown label="LongScroll" value="v0" onChange={() => {}} options={longOpts} variant="field" />
      </div>
      <div style={{ position: "absolute", left: "340px", top: "220px", width: "260px" }}>
        <Dropdown label="SmoothTarget" value="v0" onChange={() => {}} options={longOpts} variant="field" />
      </div>
      <div style={{ position: "absolute", left: "40px", top: "320px", width: "320px", height: "180px", overflowY: "auto", background: "var(--surface-2)" }} id="outer-scroller">
        <div style={{ height: "900px", position: "relative" }}>
          <div style={{ position: "absolute", top: "20px", left: "10px", width: "250px" }}>
            <Dropdown label="OuterScrollSelect" value="v0" onChange={() => {}} options={longOpts} variant="field" />
          </div>
        </div>
      </div>
      <div style={{ height: "4000px" }} />
    </div>
  );
}

(window as unknown as Record<string, unknown>).__mountHarness = async (el: HTMLElement) => {
  const root = createRoot(el);
  root.render(<App />);
};
`,
  );
  const out = (await build({
    configFile: false,
    logLevel: "silent",
    root: ROOT,
    define: { "process.env.NODE_ENV": JSON.stringify("development") },
    build: { write: false, lib: { entry: entryPath, formats: ["iife"], name: "FieldHarness" } },
  })) as Array<{ output: Array<{ type: string; code?: string }> }>;
  rmSync(cacheDir, { recursive: true, force: true });
  jsBundle = out[0]!.output.find((o) => o.type === "chunk")?.code ?? "";
  if (!jsBundle) throw new Error("empty harness bundle");

  httpServer = createHttpServer((_req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      `<!doctype html><html><head><meta charset="utf-8"><style>${cssBundle}</style></head><body style="margin:0;background:var(--bg)"><div id="root"></div><div style="height:4200px"></div></body></html>`,
    );
  });
  await new Promise<void>((r) => httpServer!.listen(0, "127.0.0.1", () => r()));
  const addr = httpServer.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  harnessUrl = `http://127.0.0.1:${port}/`;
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

async function mountFreshHarness(page: PageLike) {
  await page.goto(harnessUrl, { waitUntil: "load" });
  const scriptErr = await page.evaluate((code) => {
    const w = window as unknown as Record<string, unknown>;
    w.__scriptErr = null;
    window.addEventListener("error", (e) => {
      w.__scriptErr = `${e.message} @${e.filename}:${e.lineno}`;
    });
    const s = document.createElement("script");
    s.textContent = code;
    document.head.appendChild(s);
    return w.__scriptErr;
  }, jsBundle);
  if (scriptErr) throw new Error(`Harness script error: ${String(scriptErr)}`);
  await page.evaluate(() => window.__mountHarness(document.getElementById("root")!));
  await page.evaluate(() => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))));
  await page.evaluate(() => new Promise<void>((r) => setTimeout(r, 150)));
}

describe("real-browser recessed field material & intentional scroll behavior", () => {
  it.skipIf(!browserPath)(
    "boxed & field share computed field-optics layers while chip/bare stay plain; Input hover vs focus distinct with zero sheen",
    async () => {
      const page = await sharedBrowser!.newPage();
      const errors: string[] = [];
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      try {
        await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
        await mountFreshHarness(page);
        const materials = await page.evaluate(() => {
          const read = (label: string) => {
            const el = document.querySelector(`[aria-label="${label}"]`) as HTMLElement;
            const cs = getComputedStyle(el);
            return {
              bgImg: cs.backgroundImage,
              layerVar: cs.getPropertyValue("--field-optical-layers").trim(),
              bg: cs.backgroundColor,
              sheen: el.getAttribute("data-sheen"),
            };
          };
          return {
            boxed: read("Boxed"),
            field: read("Field"),
            chip: read("Chip"),
            bare: read("Bare"),
          };
        });
        expect(materials.boxed.bgImg).toContain("linear-gradient");
        expect(materials.field.bgImg).toBe(materials.boxed.bgImg); // identical field-optics layer stack on idle boxed & field
        expect(materials.boxed.layerVar.length).toBeGreaterThan(10);
        expect(materials.field.layerVar.length).toBeGreaterThan(10);
        expect(materials.chip.layerVar).toBe("");
        expect(materials.bare.layerVar).toBe("");

        // Input hover vs focus computed behavior
        const inputBox = await page.evaluate(() => {
          const inp = document.querySelector('input[placeholder="type here"]') as HTMLInputElement;
          const shell = inp.parentElement as HTMLElement;
          inp.scrollIntoView({ block: "center", behavior: "instant" });
          const r = shell.getBoundingClientRect();
          const cs = getComputedStyle(shell);
          return {
            x: r.left,
            y: r.top,
            w: r.width,
            h: r.height,
            border: cs.borderColor,
            shadow: cs.boxShadow,
            bgImg: cs.backgroundImage,
          };
        });
        await page.mouse.move(inputBox.x + 10, inputBox.y + inputBox.h / 2, { steps: 3 });
        await new Promise((r) => setTimeout(r, 500));
        const hoverState = await page.evaluate(() => {
          const shell = (document.querySelector('input[placeholder="type here"]') as HTMLInputElement)
            .parentElement as HTMLElement;
          const cs = getComputedStyle(shell);
          return {
            border: cs.borderColor,
            shadow: cs.boxShadow,
            bgImg: cs.backgroundImage,
            sheen: shell.getAttribute("data-sheen"),
            transform: cs.transform,
          };
        });
        expect(hoverState.border).not.toBe(inputBox.border); // hover lights border
        expect(hoverState.shadow).toBe(inputBox.shadow); // hover does NOT add focus ring
        expect(hoverState.bgImg).toBe(inputBox.bgImg); // field-optics static
        expect(hoverState.sheen).toBeNull();
        expect(hoverState.transform).toBe("none"); // no hover lift

        // Focus inner input -> wrapper focus-within accent border + ring (focus-within applies to any focus)
        await page.evaluate(() =>
          (document.querySelector('input[placeholder="type here"]') as HTMLInputElement).focus(),
        );
        await new Promise((r) => setTimeout(r, 500));
        const focusState = await page.evaluate(() => {
          const shell = (document.querySelector('input[placeholder="type here"]') as HTMLInputElement)
            .parentElement as HTMLElement;
          const cs = getComputedStyle(shell);
          return {
            border: cs.borderColor,
            shadow: cs.boxShadow,
            activeTag: (document.activeElement as HTMLElement).tagName,
          };
        });
        expect(focusState.activeTag).toBe("INPUT");
        expect(focusState.shadow).not.toBe(inputBox.shadow); // focus adds ring shadow
        expect(focusState.border).not.toBe(hoverState.border); // focus accent border differs from hover neutral border
        // Even while pointer hovers focused Input, focus border stays accent (hover does not override focus)
        await page.mouse.move(inputBox.x + 10, inputBox.y + inputBox.h / 2, { steps: 3 });
        await new Promise((r) => setTimeout(r, 500));
        const focusStillHover = await page.evaluate(() => {
          const shell = (document.querySelector('input[placeholder="type here"]') as HTMLInputElement)
            .parentElement as HTMLElement;
          return { border: getComputedStyle(shell).borderColor, shadow: getComputedStyle(shell).boxShadow };
        });
        expect(focusStillHover.border).toBe(focusState.border);
        expect(focusStillHover.shadow).toBe(focusState.shadow);
        expect(errors.filter((e) => !e.includes("Failed to load resource"))).toEqual([]);
      } finally {
        await page.close();
      }
    },
    60_000,
  );

  it.skipIf(!browserPath)(
    "smooth scroll in flight after open never closes Select and tracks anchor; inner wheel scrolls list; outside wheel closes",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
        await mountFreshHarness(page);

        // 1. Open SmoothTarget while page already smooth-scrolling in flight (via DOM click during smooth scroll)
        const smoothResult = await page.evaluate(async () => {
          const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
          // Scroll page down a bit instantly then start smooth scroll back so SmoothTarget stays in view during flight
          window.scrollTo({ top: 260, behavior: "instant" });
          await sleep(100);
          const trig = document.querySelector('[aria-label="SmoothTarget"]') as HTMLButtonElement;
          window.scrollTo({ top: 60, behavior: "smooth" });
          await sleep(40); // mid-flight!
          const yAtOpen = window.scrollY;
          trig.click();
          const samples: Array<{ open: boolean; gap: number | null }> = [];
          for (let i = 0; i < 18; i++) {
            await sleep(40);
            const menu = document.querySelector('[role="listbox"]') as HTMLElement | null;
            const tr = trig.getBoundingClientRect();
            samples.push({
              open: trig.getAttribute("aria-expanded") === "true" && Boolean(menu),
              gap: menu ? menu.getBoundingClientRect().top - tr.bottom : null,
            });
          }
          const endY = window.scrollY;
          // Close via Escape
          trig.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
          await sleep(50);
          return { yAtOpen, endY, samples };
        });
        expect(smoothResult.endY, "smooth scroll actually progressed after open").toBeLessThan(smoothResult.yAtOpen);
        expect(
          smoothResult.samples.every((s) => s.open),
          "menu stayed open on every sample during in-flight smooth scroll",
        ).toBe(true);
        const lastGap = smoothResult.samples[smoothResult.samples.length - 1]!.gap!;
        expect(Math.abs(lastGap - 6), `menu tracks trigger bottom+6 gap (${lastGap}px)`).toBeLessThan(3);

        // 2. Inner menu wheel scrolling with real mouse.wheel over menu scrolls list and keeps menu open
        await page.evaluate(() => {
          const el = document.querySelector('[aria-label="LongScroll"]') as HTMLButtonElement;
          el.click();
        });
        await new Promise((r) => setTimeout(r, 300));
        // Let any smooth scroll-into-view settle so wheel lands on the stationary menu, never stale coordinates.
        await page.evaluate(
          () =>
            new Promise<void>((resolve) => {
              const trig = document.querySelector('[aria-label="LongScroll"]') as HTMLElement;
              let lastTop = trig.getBoundingClientRect().top;
              const timer = window.setTimeout(() => resolve(), 3000);
              const step = () => {
                const top = trig.getBoundingClientRect().top;
                if (Math.abs(top - lastTop) < 0.5) {
                  window.clearTimeout(timer);
                  resolve();
                  return;
                }
                lastTop = top;
                requestAnimationFrame(step);
              };
              requestAnimationFrame(step);
            }),
        );
        const menuGeom = await page.evaluate(() => {
          const menu = document.querySelector('[role="listbox"]') as HTMLElement;
          const r = menu.getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2, scrollBefore: menu.scrollTop };
        });
        await page.mouse.move(menuGeom.x, menuGeom.y);
        await page.mouse.wheel({ deltaY: 160 });
        await new Promise((r) => setTimeout(r, 350));
        const afterInnerWheel = await page.evaluate(() => {
          const menu = document.querySelector('[role="listbox"]') as HTMLElement;
          return {
            scrollTop: menu.scrollTop,
            expanded: (document.querySelector('[aria-label="LongScroll"]') as HTMLButtonElement).getAttribute(
              "aria-expanded",
            ),
          };
        });
        expect(afterInnerWheel.scrollTop, "inner wheel scrolls menu list").toBeGreaterThan(20);
        expect(afterInnerWheel.expanded, "inner wheel keeps menu open").toBe("true");

        // 3. Outer intentional wheel outside menu closes menu
        await page.mouse.move(2, 860);
        await page.mouse.wheel({ deltaY: 120 });
        await new Promise((r) => setTimeout(r, 150));
        const afterOuterWheel = await page.evaluate(() =>
          (document.querySelector('[aria-label="LongScroll"]') as HTMLButtonElement).getAttribute("aria-expanded"),
        );
        expect(afterOuterWheel, "outside wheel closes menu").toBe("false");

        // 4. Outer scroller programmatic scroll (anchor stays in view) repositions without closing; outer wheel over it closes
        await page.evaluate(() => {
          const trig = document.querySelector('[aria-label="OuterScrollSelect"]') as HTMLButtonElement;
          trig.scrollIntoView({ block: "center", behavior: "instant" });
          trig.click();
        });
        await new Promise((r) => setTimeout(r, 250));
        const outerTrack = await page.evaluate(async () => {
          const scroller = document.getElementById("outer-scroller") as HTMLElement;
          const trig = document.querySelector('[aria-label="OuterScrollSelect"]') as HTMLButtonElement;
          scroller.scrollTop += 40;
          scroller.dispatchEvent(new Event("scroll", { bubbles: false }));
          await new Promise<void>((r) => setTimeout(r, 120));
          const menu = document.querySelector('[role="listbox"]') as HTMLElement;
          return {
            expanded: trig.getAttribute("aria-expanded"),
            gap: menu ? menu.getBoundingClientRect().top - trig.getBoundingClientRect().bottom : null,
          };
        });
        expect(outerTrack.expanded).toBe("true");
        expect(Math.abs(outerTrack.gap! - 6)).toBeLessThan(3);
        // Wheel on outer scroller outside menu closes
        const scBox = await page.evaluate(() => {
          const r = document.getElementById("outer-scroller")!.getBoundingClientRect();
          return { x: r.left + 20, y: r.bottom - 10 };
        });
        // Choose point outside menu rect
        const pt = await page.evaluate(() => {
          const menu = document.querySelector('[role="listbox"]') as HTMLElement;
          const r = menu.getBoundingClientRect();
          const sc = document.getElementById("outer-scroller")!.getBoundingClientRect();
          // pick point below menu if available inside outer scroller, else right side of scroller away from menu
          for (let y = sc.top + 10; y < sc.bottom - 10; y += 20) {
            if (y < r.top - 10 || y > r.bottom + 10) return { x: sc.right - 20, y };
          }
          return { x: sc.left + 5, y: sc.top + 5 };
        });
        await page.mouse.move(pt.x, pt.y);
        await page.mouse.wheel({ deltaY: 60 });
        await new Promise((r) => setTimeout(r, 150));
        const afterOuterBoxWheel = await page.evaluate(() =>
          (document.querySelector('[aria-label="OuterScrollSelect"]') as HTMLButtonElement).getAttribute(
            "aria-expanded",
          ),
        );
        expect(afterOuterBoxWheel).toBe("false");
        void scBox;
      } finally {
        await page.close();
      }
    },
    60_000,
  );

  it.skipIf(!browserPath)(
    "keyboard open & Arrow navigation never scroll page or trigger global hotkeys; Escape closes menu not outer layer",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
        await mountFreshHarness(page);
        const res = await page.evaluate(async () => {
          const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
          document.documentElement.style.scrollBehavior = "auto"; // prevent focus() smooth-scroll tail
          window.scrollTo({ top: 0, behavior: "instant" });
          await sleep(100);
          const trig = document.querySelector('[aria-label="LongScroll"]') as HTMLButtonElement;
          trig.focus();
          trig.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
          await sleep(200);
          const scrollAfterOpen = window.scrollY;
          for (let i = 0; i < 25; i++) {
            trig.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
            await sleep(16);
          }
          const menu = document.querySelector('[role="listbox"]') as HTMLElement;
          const activeId = trig.getAttribute("aria-activedescendant");
          const activeOpt = activeId ? document.getElementById(activeId) : null;
          const oRect = activeOpt?.getBoundingClientRect();
          const mRect = menu.getBoundingClientRect();
          const openAfterArrows = trig.getAttribute("aria-expanded");
          const scrollAfterArrows = window.scrollY;
          trig.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
          await sleep(200);
          return {
            openAfterArrows,
            scrollUnchanged: Math.abs(scrollAfterArrows - scrollAfterOpen) < 1,
            activeVisible: Boolean(oRect && oRect.top >= mRect.top - 2 && oRect.bottom <= mRect.bottom + 2),
            closedAfterEscape: trig.getAttribute("aria-expanded") === "false",
            outerEsc: window.__outerEscCount ?? 0,
            globalArrow: window.__globalArrowCount ?? 0,
            focusStaysOnTrigger: document.activeElement === trig,
          };
        });
        expect(res.openAfterArrows).toBe("true");
        expect(res.scrollUnchanged, "Arrow navigation never scrolls page").toBe(true);
        expect(res.activeVisible, "active option revealed inside menu viewport").toBe(true);
        expect(res.globalArrow, "global ArrowDown hotkey not fired from combobox").toBe(0);
        expect(res.closedAfterEscape).toBe(true);
        expect(res.outerEsc, "Escape closed only menu, not outer overlay layer").toBe(0);
        expect(res.focusStaysOnTrigger).toBe(true);
      } finally {
        await page.close();
      }
    },
    60_000,
  );
});
