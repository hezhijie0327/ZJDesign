import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import react from "@vitejs/plugin-react";
import type { ReactElement } from "react";
import { createServer, type ViteDevServer } from "vite";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { ChatList } from "../src/chat/ChatList.tsx";
import { ChatTodoProgress } from "../src/chat/ChatTodoProgress/ChatTodoProgress.tsx";
import { ComposerShell } from "../src/chat/ComposerShell.tsx";
import * as chatBarrel from "../src/chat/index.ts";
import { ChatConversation, Composer } from "../src/chat/index.ts";
import { SendButton } from "../src/chat/SendButton/SendButton.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";
import { MarkdownTable } from "../src/markdown/MarkdownTable/MarkdownTable.tsx";
import { cn } from "../src/styles/cn.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");

function withEn(ui: ReactElement) {
  return <LocaleProvider locale="en">{ui}</LocaleProvider>;
}

afterAll(() => {
  document.documentElement.className = "";
});

describe("wave 2B unit: narrow layout floors and composer group structure", () => {
  it("ChatList outer keeps a min-h-56 floor while inner scroller owns min-h-0 overflow-y-auto", () => {
    const { container } = render(
      withEn(<ChatList entries={[{ id: "1" }]} renderEntry={() => <p>msg</p>} className="flex-1" />),
    );
    const outer = container.firstElementChild as HTMLElement;
    expect(outer.classList.contains("min-h-56")).toBe(true);
    expect(outer.classList.contains("min-h-0")).toBe(false);
    const inner = outer.firstElementChild as HTMLElement;
    expect(inner.classList.contains("min-h-0")).toBe(true);
    expect(inner.classList.contains("overflow-y-auto")).toBe(true);
  });

  it("ComposerShell groups status + actions in ONE cluster so they never split across footer wraps", () => {
    const { container } = render(
      withEn(
        <ComposerShell
          toolbar={<button type="button">plus</button>}
          status={<span data-status-slot="">meter</span>}
          actions={<button type="button">send</button>}
        >
          <textarea aria-label="ed" />
        </ComposerShell>,
      ),
    );
    const outer = container.querySelector(".mt-2.flex.flex-wrap") as HTMLElement;
    expect(outer).not.toBeNull();
    const statusNode = container.querySelector("[data-status-slot]")!.parentElement as HTMLElement;
    const sendBtn = screen.getByRole("button", { name: "send" });
    const actionsWrap = sendBtn.parentElement as HTMLElement;
    expect(statusNode.parentElement).toBe(actionsWrap.parentElement);
    expect(statusNode.parentElement?.classList.contains("ms-auto")).toBe(true);
    expect(actionsWrap.parentElement?.classList.contains("shrink-0")).toBe(true);
    expect(outer.className).toContain("gap-y-2");
  });

  it("ChatConversation keeps ChatList min-h-60 floor and caps intervention tray max-height", () => {
    const { container } = render(
      withEn(
        <ChatConversation
          messages={[{ id: "m1", role: "assistant", content: "hello" }]}
          renderMarkdown={(text) => <p>{text}</p>}
          interventions={[
            { id: "i1", toolCallId: "t1", title: "Run A" },
            { id: "i2", toolCallId: "t2", title: "Run B" },
          ]}
          onInterventionSubmit={() => {}}
        />,
      ),
    );
    const chatList = container.querySelector(".min-h-60.overflow-hidden, .min-h-60") as HTMLElement;
    expect(container.querySelector(".min-h-60.flex-1")).not.toBeNull();
    expect(chatList).not.toBeNull();
    const group = container.querySelector('[role="group"][aria-label]') as HTMLElement;
    expect(group.classList.contains("max-h-60")).toBe(true);
    expect(group.className).not.toContain("max-h-[50vh]");
  });
});

describe("wave 2B unit: disabled Send contrast tokens and preserved semantics", () => {
  it("split disabled Send drops compounded opacity and gold-on-gold ground, keeps native disabled + key menu", () => {
    const onSend = vi.fn();
    render(withEn(<SendButton disabled onSend={onSend} />));
    const send = screen.getByRole("button", { name: "Send" }) as HTMLButtonElement;
    const capsule = send.parentElement as HTMLElement;
    expect(send.disabled).toBe(true);
    expect(capsule.classList.contains("bg-surface-2")).toBe(true);
    expect(capsule.classList.contains("bg-accent-strong")).toBe(false);
    expect(capsule.classList.contains("opacity-50")).toBe(false);
    expect(send.classList.contains("disabled:opacity-100")).toBe(true);
    expect(send.classList.contains("disabled:opacity-40")).toBe(false);
    expect(send.classList.contains("text-ink-2")).toBe(true);

    fireEvent.click(send);
    expect(onSend).not.toHaveBeenCalled();

    const chevron = screen.getByRole("button", { name: "Enter key behavior" });
    fireEvent.click(chevron);
    expect(chevron.getAttribute("aria-expanded")).toBe("true");
  });

  it("non-split disabled Send uses recessed surface + full-opacity ink icon and no press action", () => {
    const onSend = vi.fn();
    render(withEn(<SendButton disabled split={false} onSend={onSend} />));
    const send = screen.getByRole("button", { name: "Send" }) as HTMLButtonElement;
    expect(send.disabled).toBe(true);
    expect(send.classList.contains("disabled:bg-surface-2")).toBe(true);
    expect(send.classList.contains("disabled:text-ink-2")).toBe(true);
    expect(send.classList.contains("disabled:opacity-100")).toBe(true);
    expect(send.classList.contains("bg-none!")).toBe(true);
    fireEvent.click(send);
    expect(onSend).not.toHaveBeenCalled();

    cleanup();
    const enabled = render(withEn(<SendButton split={false} onSend={onSend} />));
    const enabledBtn = within(enabled.container).getByRole("button", { name: "Send" });
    expect(enabledBtn.className).toContain("bg-accent-strong");
    fireEvent.click(enabledBtn);
    expect(onSend).toHaveBeenCalledTimes(1);
  });
});

describe("wave 2B unit: ChatTodoProgress single count and parent/child label dedup", () => {
  const items = [
    { id: "t1", text: "Collect references", status: "completed" as const },
    { id: "t2", text: "Draft the outline", status: "processing" as const },
    { id: "t3", text: "Polish the summary", status: "todo" as const },
  ];

  it("collapsed header shows active task once, one count badge and zero duplicate progress rings/loops", () => {
    const { container } = render(withEn(<ChatTodoProgress items={items} generating />));
    const group = container.querySelector('[role="group"]') as HTMLElement;
    expect(group.textContent).toContain("Draft the outline");
    expect(group.textContent).toContain("1/3");
    const headerBtn = group.querySelector("button") as HTMLElement;
    expect(headerBtn.querySelectorAll("svg")).toHaveLength(1); // only ChevronDown (ring removed)
    expect(group.querySelector(".animate-pulse")).toBeNull();
  });

  it("expanded header uses group label so parent header never duplicates a child task label", () => {
    const { container } = render(withEn(<ChatTodoProgress items={items} defaultOpen />));
    const group = container.querySelector('[role="group"]') as HTMLElement;
    const headerBtn = group.querySelector("button") as HTMLElement;
    const headerLabel = headerBtn.querySelector("span")?.textContent;
    expect(headerLabel).toBe("Task progress");
    const lis = Array.from(group.querySelectorAll("li"));
    expect(lis).toHaveLength(3);
    for (const item of items) {
      const occurrences = Array.from(group.querySelectorAll("span")).filter(
        (s) => s.children.length === 0 && s.textContent === item.text,
      );
      expect(occurrences, item.text).toHaveLength(1);
    }
    expect(lis.map((li) => li.textContent)).not.toContain(headerLabel);
  });
});

describe("wave 2B unit: chat static barrel graph, MarkdownTable cue base and inventory contracts", () => {
  it("introduces no new TipTap/markdown static imports into ./chat and keeps ChatFieldEditor lazy", () => {
    // Direct static imports across src/chat (excluding dynamic import(...) calls) never name editor/tiptap/markdown renderers
    const chatDir = join(ROOT, "src/chat");
    const chatFiles: string[] = [];
    const walkDir = (d: string) => {
      for (const entry of readdirSync(d, { withFileTypes: true })) {
        const full = join(d, entry.name);
        if (entry.isDirectory()) walkDir(full);
        else if (/\.tsx?$/.test(entry.name)) chatFiles.push(full);
      }
    };
    walkDir(chatDir);
    expect(chatFiles.length).toBeGreaterThan(20);
    for (const file of chatFiles) {
      const text = readFileSync(file, "utf8")
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/\/\/.*$/gm, "");
      for (const m of text.matchAll(/(?:^|\n)\s*import\s+(?!\()(?:[\s\S]*?\sfrom\s+)?["']([^"']+)["']/g)) {
        const spec = m[1] ?? "";
        expect(spec, `${file} static import ${spec}`).not.toMatch(
          /tiptap|editor\/|markdown\/Streamdown|markdown\/Markdown/,
        );
        expect(spec.startsWith("react-markdown")).toBe(false);
      }
    }

    const fieldSrc = readFileSync(join(ROOT, "src/chat/ChatFieldEditor.tsx"), "utf8");
    expect(fieldSrc).toContain("lazy(() =>");
    expect(fieldSrc).toContain('import("../editor/tiptap/TipTapEditor.tsx")');
    expect(fieldSrc).toContain("rows={singleLine ? 1 : 2}");

    const convSrc = readFileSync(join(ROOT, "src/chat/ChatConversation.tsx"), "utf8");
    expect(convSrc).toContain('import("../markdown/Streamdown.tsx")');
  });

  it("MarkdownTable renders a scrollable wrapper with token thin scrollbar and optional mask cue", () => {
    const { container } = render(
      withEn(
        <MarkdownTable>
          <tbody>
            <tr>
              <td>cell</td>
            </tr>
          </tbody>
        </MarkdownTable>,
      ),
    );
    const scroller = container.querySelector(".table-scroll") as HTMLElement;
    expect(scroller).not.toBeNull();
    expect(scroller.className).toContain("[scrollbar-color:var(--line)_transparent]");
    expect(scroller.querySelector("table")).not.toBeNull();
    expect(scroller.getAttribute("style")?.includes("mask-image") || scroller.style.maskImage !== undefined).toBe(true);
  });

  it("preserves ./chat runtime exports, 389 components and 267 routes", () => {
    expect(chatBarrel.ChatConversation).toBe(ChatConversation);
    expect(chatBarrel.Composer).toBe(Composer);
    expect(chatBarrel.SendButton).toBe(SendButton);
    expect(getPublicComponents()).toHaveLength(389);
    expect(getRegistryRoutes()).toHaveLength(267);
    expect(cn("max-h-[50vh]", "max-h-60")).toBe("max-h-60");
  });
});

/* ── Real-browser verification over Vite dev server (src aliases) ── */

interface PageLike {
  setViewport(opts: {
    width: number;
    height: number;
    deviceScaleFactor?: number;
    isMobile?: boolean;
    hasTouch?: boolean;
  }): Promise<void>;
  goto(url: string, opts?: { waitUntil?: string }): Promise<unknown>;
  reload(opts?: { waitUntil?: string }): Promise<unknown>;
  waitForSelector(selector: string, opts?: { timeout?: number }): Promise<unknown>;
  close(): Promise<void>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  screenshot(opts?: { path?: string }): Promise<unknown>;
  mouse: {
    move(x: number, y: number, opts?: { steps?: number }): Promise<void>;
    click(x: number, y: number): Promise<void>;
    wheel(opts: { deltaX?: number; deltaY?: number }): Promise<void>;
  };
  keyboard: {
    type(text: string): Promise<void>;
    press(key: string): Promise<void>;
    down(key: string): Promise<void>;
    up(key: string): Promise<void>;
  };
  touchscreen: { tap(x: number, y: number): Promise<void> };
  createCDPSession(): Promise<{ send(method: string, params?: Record<string, unknown>): Promise<unknown> }>;
  waitForFunction(
    fn: string | ((...args: never[]) => unknown),
    opts?: { timeout?: number },
    ...args: unknown[]
  ): Promise<unknown>;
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
const EVIDENCE_DIR = process.env.MATTER2_EVIDENCE_DIR;

let viteServer: ViteDevServer | null = null;
let sharedBrowser: BrowserLike | null = null;
let browserDisplay: BrowserDisplay | null = null;
let baseUrl = "";
let cacheDir = "";

const HARNESS_ENTRY = `
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { LocaleProvider } from "${join(ROOT, "src/i18n/index.ts")}";
import { MotionProvider } from "${join(ROOT, "src/elements/MotionProvider/MotionProvider.tsx")}";
import { Composer } from "${join(ROOT, "src/chat/Composer.tsx")}";
import { SendButton } from "${join(ROOT, "src/chat/SendButton/SendButton.tsx")}";
import { ContextMeterButton } from "${join(ROOT, "src/chat/ContextMeterButton/ContextMeterButton.tsx")}";
import { Markdown } from "${join(ROOT, "src/markdown/Markdown.tsx")}";

const LONG_MODELS = [
  { value: "m1", label: "Claude Sonnet Ultra Extended", onChange: null },
  { value: "m2", label: "Ink Think Pro" },
];

const WIDE_MD = [
  "| Column A | Column B | Column C | Column D | Column E | Column F | Column G | Column H |",
  "|---|---|---|---|---|---|---|---|",
  "| alpha one | beta two | gamma three | delta four | epsilon five | zeta six | eta seven | theta eight |",
  "| second alpha | second beta | second gamma | second delta | second epsilon | second zeta | second eta | second theta |",
].join("\\n");

let patchState = (p) => {};
window.__sendCalls = 0;
window.__stopCalls = 0;

function Harness() {
  const [mode, setMode] = useState({ busy: false, richText: true, value: "" });
  patchState = (patch) => setMode((prev) => ({ ...prev, ...patch }));
  const [model, setModel] = useState("m1");
  const [attachments, setAttachments] = useState([]);

  return (
    <LocaleProvider locale="en">
      <MotionProvider enabled>
        <div style={{ padding: "20px", width: "100%", boxSizing: "border-box", background: "var(--bg)", color: "var(--ink)" }}>
          <div id="composer-bench" style={{ width: "min(340px, 100%)", margin: "0 auto 32px" }}>
            <Composer
              placeholder="Ask about paper materials, glass optics and ink stamps"
              value={mode.value}
              onValueChange={(v) => setMode((prev) => ({ ...prev, value: v }))}
              onSend={() => {
                (window as unknown as Record<string, number>).__sendCalls += 1;
                setMode((prev) => ({ ...prev, value: "" }));
              }}
              busy={mode.busy}
              onStop={() => { (window as unknown as Record<string, number>).__stopCalls += 1; }}
              allowSendWhileBusy
              richText={mode.richText}
              toolbar
              model={{ value: model, options: LONG_MODELS.map(({ value, label }) => ({ value, label })), onChange: setModel }}
              plusMenuItems={[{ key: "tpl", label: "Insert template", onClick: () => {} }]}
              onAttach={() => {}}
              status={<ContextMeterButton meter={{ used: 11520, max: 128000 }} />}
            />
          </div>

          <div id="send-bench" className="rounded-card bg-paper p-4" style={{ width: "min(340px, 100%)", margin: "0 auto 32px", display: "flex", gap: 16, alignItems: "center" }}>
            <SendButton disabled onSend={() => { (window as unknown as Record<string, number>).__sendCalls += 1; }} />
            <SendButton disabled split={false} onSend={() => { (window as unknown as Record<string, number>).__sendCalls += 1; }} />
          </div>

          <div id="table-bench" style={{ width: "min(340px, 100%)", margin: "0 auto" }}>
            <Markdown>{WIDE_MD}</Markdown>
          </div>
        </div>
      </MotionProvider>
    </LocaleProvider>
  );
}

let root = null;
window.__mountHarness = (el) => { root = createRoot(el); root.render(<Harness />); };
window.__patchComposer = (patch) => patchState(patch);
`;

beforeAll(async () => {
  if (!browserPath) return;
  cacheDir = join(ROOT, "node_modules/.cache/zj-wave2b-harness");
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

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><link rel="stylesheet" href="/src/global.css" /><style>html{transition:none!important;scroll-behavior:auto!important}</style></head><body><div id="root"></div><script type="module" src="/@fs/${entryPath}"></script></body></html>`;

  viteServer = await createServer({
    configFile: false,
    root: join(ROOT, "playground"),
    logLevel: "error",
    resolve: { alias },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "wave2b-harness",
        configureServer(s) {
          s.middlewares.use("/__wave2b-harness.html", async (_req, res) => {
            const out = await s.transformIndexHtml("/__wave2b-harness.html", html);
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

function contrastRatio(fg: string, bg: string): number {
  const toRgb = (s: string) => (s.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const lum = (rgb: number[]) => 0.2126 * lin(rgb[0]!) + 0.7152 * lin(rgb[1]!) + 0.0722 * lin(rgb[2]!);
  const l1 = lum(toRgb(fg));
  const l2 = lum(toRgb(bg));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

type Tier = "light" | "dark" | "black";

async function openHarness(tier: Tier, width: number, touch = false) {
  const page = await sharedBrowser!.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e: unknown) => errors.push(String(e)));
  page.on("console", (m: unknown) => {
    const msg = m as { type(): string; text(): string };
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  await page.setViewport({
    width,
    height: width < 500 ? 844 : 960,
    deviceScaleFactor: 1,
    isMobile: touch,
    hasTouch: touch,
  });
  await page.goto(`${baseUrl}/__wave2b-harness.html`, { waitUntil: "networkidle0" });
  if (touch) {
    const cdp = await page.createCDPSession();
    await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await page.setViewport({ width, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  }
  await page.waitForFunction(
    () => typeof (window as unknown as Record<string, unknown>).__mountHarness === "function",
    {
      timeout: 20000,
    },
  );
  await page.evaluate(async (t) => {
    const html = document.documentElement;
    html.classList.remove("dark", "black");
    if (t === "dark") html.classList.add("dark");
    if (t === "black") html.classList.add("dark", "black");
    html.setAttribute("data-theme-mode", t);
    await (window as unknown as { __mountHarness(el: HTMLElement): void }).__mountHarness(
      document.getElementById("root")!,
    );
  }, tier);
  await page.waitForSelector("#composer-bench .zjs-editor");
  await new Promise((r) => setTimeout(r, 250));
  return { page, errors };
}

async function openChatRoute(tier: Tier, width: number, touch = false) {
  const page = await sharedBrowser!.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e: unknown) => errors.push(String(e)));
  page.on("console", (m: unknown) => {
    const msg = m as { type(): string; text(): string };
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  await page.setViewport({
    width,
    height: width < 500 ? 844 : 960,
    deviceScaleFactor: 1,
    isMobile: touch,
    hasTouch: touch,
  });
  await page.goto(`${baseUrl}/#/`, { waitUntil: "domcontentloaded" });
  await page.evaluate((t) => {
    localStorage.setItem("zj-theme", t);
    localStorage.setItem("zj-design-lang", "en");
  }, tier);
  await page.goto(`${baseUrl}/#/ai/chat-kit`, { waitUntil: "domcontentloaded" });
  await page.reload({ waitUntil: "networkidle0" });
  await page.waitForSelector("[data-chat-workspace] .zjs-editor", { timeout: 30000 });
  if (touch) {
    const cdp = await page.createCDPSession();
    await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await page.setViewport({ width, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  }
  await new Promise((r) => setTimeout(r, 500));
  return { page, errors };
}

/** Measures composer footer button groups inside the live chat workspace. */
async function measureLiveComposer(page: PageLike) {
  return page.evaluate(() => {
    const ws = document.querySelector("[data-chat-workspace]") as HTMLElement;
    const scroller = ws.querySelector<HTMLElement>('div.overflow-y-auto[tabindex="-1"]')!;
    const allSendStop = Array.from(
      ws.querySelectorAll<HTMLElement>('button[aria-label="Send"], button[aria-label="Stop"]'),
    );
    const anchorBtn = allSendStop.find((b) => b.getBoundingClientRect().width > 0) ?? allSendStop[0];
    const composerCard = (anchorBtn?.closest(".rounded-card") as HTMLElement | null) ?? ws;
    const sr = scroller.getBoundingClientRect();
    const wr = ws.getBoundingClientRect();
    const cr = composerCard.getBoundingClientRect();

    const byAria = (sel: string) => composerCard.querySelector<HTMLElement>(sel);
    const controls = [
      { key: "plus", el: byAria('button[aria-label="Tools & skills"]') },
      { key: "paperclip", el: byAria('button[aria-label="Attach files"]') },
      { key: "model", el: byAria('button[aria-label="Model"]') },
      { key: "ctx", el: byAria('button[aria-label^="Context"]') },
      { key: "send", el: byAria('button[aria-label="Send"]') || byAria('button[aria-label="Stop"]') },
    ].filter((x): x is { key: string; el: HTMLElement } => Boolean(x.el && x.el.getBoundingClientRect().width > 0));

    const rects = controls.map(({ key, el }) => {
      const r = el.getBoundingClientRect();
      return {
        key,
        top: +r.top.toFixed(1),
        centerY: +(r.top + r.height / 2).toFixed(1),
        left: +r.left.toFixed(1),
        right: +r.right.toFixed(1),
        h: +r.height.toFixed(1),
        w: +r.width.toFixed(1),
      };
    });
    const leftRects = rects.filter((r) => ["plus", "paperclip", "model"].includes(r.key));
    const ctxRect = rects.find((r) => r.key === "ctx");
    const sendRect = rects.find((r) => r.key === "send");
    const rowCenters = [...new Set(rects.map((r) => Math.round(r.centerY / 6)))];

    // Disabled send opacity chain and colors
    const sendBtn = composerCard.querySelector<HTMLButtonElement>('button[aria-label="Send"]:disabled');
    let effectiveOpacity: number | null = null;
    if (sendBtn) {
      let node: HTMLElement | null = sendBtn;
      let op = 1;
      while (node && node !== composerCard) {
        op *= Number.parseFloat(getComputedStyle(node).opacity);
        node = node.parentElement;
      }
      effectiveOpacity = op;
      let bgHost: HTMLElement | null = sendBtn;
      while (bgHost && getComputedStyle(bgHost).backgroundColor === "rgba(0, 0, 0, 0)") {
        bgHost = bgHost.parentElement;
      }
      const sendBgImage = bgHost ? getComputedStyle(bgHost).backgroundImage : null;
      (window as unknown as Record<string, unknown>).__lastSendColors = {
        fg: getComputedStyle(sendBtn).color,
        bg: bgHost ? getComputedStyle(bgHost).backgroundColor : "",
        bgImage: sendBgImage,
      };
    }

    const tables = Array.from(scroller.querySelectorAll<HTMLElement>(".table-scroll")).map((t) => ({
      scrollW: t.scrollWidth,
      clientW: t.clientWidth,
      scrollH: t.scrollHeight,
      clientH: t.clientHeight,
      overflowX: getComputedStyle(t).overflowX,
      backdropFilter: getComputedStyle(t).backdropFilter,
      edgeCue: t.getAttribute("data-edge-cue"),
      maskImage: getComputedStyle(t).maskImage || getComputedStyle(t).getPropertyValue("-webkit-mask-image"),
      overlayDivSiblings: Array.from(t.parentElement!.children).filter(
        (c) => c !== t && (c as HTMLElement).tagName === "DIV" && getComputedStyle(c).position === "absolute",
      ).length,
      rectW: t.getBoundingClientRect().width,
    }));

    return {
      scrollerH: sr.height,
      scrollerScrollH: scroller.scrollHeight,
      workspaceH: wr.height,
      composerBottomVsWorkspaceBottom: +(cr.bottom - wr.bottom).toFixed(1),
      rects,
      leftRowSpread: leftRects.length
        ? Math.max(...leftRects.map((r) => r.top)) - Math.min(...leftRects.map((r) => r.top))
        : 0,
      ctxSendCenterDelta: ctxRect && sendRect ? Math.abs(ctxRect.centerY - sendRect.centerY) : null,
      rowCount: rowCenters.length,
      minControlH: rects.length ? Math.min(...rects.map((r) => r.h)) : null,
      sendColors: sendBtn
        ? (window as unknown as Record<string, { fg: string; bg: string; bgImage: string }>).__lastSendColors
        : null,
      effectiveOpacity,
      tables,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
    };
  });
}

describe("wave 2B real-browser: harness composer, disabled Send, IME/keyboard and table edge cues", () => {
  it.skipIf(!browserPath)(
    "390/320/1440 × light/dark/black: placeholder never half-clipped, Send contrast AA, keyboard + IME, table scroll cue",
    async () => {
      const contrastLog: Record<string, number> = {};
      for (const width of [1440, 390, 320]) {
        for (const tier of ["light", "dark", "black"] as const) {
          const { page, errors } = await openHarness(tier, width);
          try {
            // Editor placeholder never half-clipped (rich + plain)
            for (const richText of [true, false]) {
              if (!richText) {
                await page.evaluate(() =>
                  (window as unknown as { __patchComposer(p: Record<string, unknown>): void }).__patchComposer({
                    richText: false,
                  }),
                );
                await page.waitForFunction(
                  () =>
                    Boolean(document.querySelector("#composer-bench .zjs-editor")) &&
                    !document.querySelector("#composer-bench [role='toolbar']"),
                  { timeout: 10000 },
                );
                await new Promise((r) => setTimeout(r, 250));
              }
              const ed = await page.evaluate(() => {
                const el = document.querySelector("#composer-bench .zjs-editor") as HTMLElement;
                const p = el.querySelector("p")!;
                return {
                  scrollH: el.scrollHeight,
                  clientH: el.clientHeight,
                  beforeFloat: getComputedStyle(p, "::before").float,
                  beforeH: getComputedStyle(p, "::before").height,
                };
              });
              expect(ed.scrollH, `editor ${richText} ${width}@${tier} clipped`).toBeLessThanOrEqual(ed.clientH + 1);
              expect(ed.beforeFloat, `editor ${richText} ${width}@${tier} float`).toBe("none");
              if (width < 640)
                expect(ed.clientH, `editor ${richText} ${width}@${tier} 2-line height`).toBeGreaterThanOrEqual(56);
            }
            await page.evaluate(() =>
              (window as unknown as { __patchComposer(p: Record<string, unknown>): void }).__patchComposer({
                richText: true,
              }),
            );
            await page.waitForFunction(() => Boolean(document.querySelector("#composer-bench .zjs-editor")), {
              timeout: 10000,
            });
            await new Promise((r) => setTimeout(r, 200));

            // Disabled Send contrast on split + non-split in all tiers
            const sendInfo = await page.evaluate(() => {
              const wrap = document.getElementById("send-bench")!;
              const btns = Array.from(wrap.querySelectorAll<HTMLButtonElement>('button[aria-label="Send"]'));
              return btns.map((b) => {
                let bgHost: HTMLElement | null = b;
                while (bgHost && getComputedStyle(bgHost).backgroundColor === "rgba(0, 0, 0, 0)")
                  bgHost = bgHost.parentElement;
                let op = 1;
                let n: HTMLElement | null = b;
                while (n && n !== wrap) {
                  op *= Number.parseFloat(getComputedStyle(n).opacity);
                  n = n.parentElement;
                }
                return {
                  disabled: b.disabled,
                  opacity: op,
                  fg: getComputedStyle(b).color,
                  bg: bgHost ? getComputedStyle(bgHost).backgroundColor : "",
                  bgImage: bgHost ? getComputedStyle(bgHost).backgroundImage : "",
                };
              });
            });
            expect(sendInfo).toHaveLength(2);
            for (const s of sendInfo) {
              expect(s.disabled).toBe(true);
              expect(s.opacity).toBeCloseTo(1, 2);
              const ratio = contrastRatio(s.fg, s.bg);
              contrastLog[`${tier}@${width}`] = Number(ratio.toFixed(2));
              expect(ratio).toBeGreaterThanOrEqual(4.5);
            }
            // Real click on disabled Send never fires
            const sendRect = await page.evaluate(() => {
              const b = document.querySelector('#send-bench button[aria-label="Send"]')!;
              b.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
              const r = b.getBoundingClientRect();
              return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
            });
            await page.mouse.click(sendRect.x, sendRect.y);
            expect(await page.evaluate(() => (window as unknown as Record<string, number>).__sendCalls)).toBe(0);

            // Wide table edge cue + horizontal scroll on desktop too
            const t0 = await page.evaluate(() => {
              const t = document.querySelector<HTMLElement>("#table-bench .table-scroll")!;
              t.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
              const r = t.getBoundingClientRect();
              return {
                edgeCue: t.getAttribute("data-edge-cue"),
                mask: getComputedStyle(t).maskImage,
                scrollW: t.scrollWidth,
                clientW: t.clientWidth,
                scrollH: t.scrollHeight,
                clientH: t.clientHeight,
                backdrop: getComputedStyle(t).backdropFilter,
                cx: r.left + r.width / 2,
                cy: r.top + r.height / 2,
              };
            });
            expect(t0.scrollW).toBeGreaterThan(t0.clientW);
            expect(t0.edgeCue).toBe("end");
            expect(t0.mask).toContain("linear-gradient");
            expect(t0.scrollH).toBeLessThanOrEqual(t0.clientH + 1);
            expect(t0.backdrop).toBe("none");

            await page.mouse.move(t0.cx, t0.cy);
            await page.mouse.wheel({ deltaX: 220, deltaY: 0 });
            await new Promise((r) => setTimeout(r, 250));
            const afterWheel = await page.evaluate(() => {
              const t = document.querySelector<HTMLElement>("#table-bench .table-scroll")!;
              return { left: t.scrollLeft, edgeCue: t.getAttribute("data-edge-cue"), windowX: window.scrollX };
            });
            expect(afterWheel.left).toBeGreaterThan(0);
            expect(afterWheel.windowX).toBe(0);
            expect(afterWheel.edgeCue).not.toBe("end");

            // Keyboard: type & Enter sends once; Shift+Enter does not send; IME keyCode 229 does not send
            const edPt = await page.evaluate(() => {
              const el = document.querySelector("#composer-bench .zjs-editor")!;
              el.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
              const r = el.getBoundingClientRect();
              return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
            });
            await page.mouse.click(edPt.x, edPt.y);
            await page.keyboard.type("Hello chat");
            await new Promise((r) => setTimeout(r, 150));
            await page.keyboard.press("Enter");
            await new Promise((r) => setTimeout(r, 200));
            expect(await page.evaluate(() => (window as unknown as Record<string, number>).__sendCalls)).toBe(1);

            // Focus is back or click editor again for Shift+Enter
            await page.mouse.click(edPt.x, edPt.y);
            await page.keyboard.type("Line two");
            await new Promise((r) => setTimeout(r, 120));
            await page.keyboard.down("Shift");
            await page.keyboard.press("Enter");
            await page.keyboard.up("Shift");
            await new Promise((r) => setTimeout(r, 120));
            expect(await page.evaluate(() => (window as unknown as Record<string, number>).__sendCalls)).toBe(1);

            // IME composition Enter (keyCode 229) never sends
            await page.evaluate(() => {
              const ed = document.querySelector("#composer-bench .zjs-editor") as HTMLElement;
              ed.dispatchEvent(
                new KeyboardEvent("keydown", { key: "Enter", keyCode: 229, bubbles: true, cancelable: true }),
              );
            });
            await new Promise((r) => setTimeout(r, 120));
            expect(await page.evaluate(() => (window as unknown as Record<string, number>).__sendCalls)).toBe(1);

            // Busy state shows Stop, clicking Stop fires onStop, Escape on editor stops too
            await page.evaluate(() =>
              (window as unknown as { __patchComposer(p: Record<string, unknown>): void }).__patchComposer({
                busy: true,
                value: "draft while busy",
              }),
            );
            await page.waitForFunction(
              () => Boolean(document.querySelector('#composer-bench button[aria-label="Stop"]')),
              { timeout: 5000 },
            );
            await page.evaluate(() => {
              const ed = document.querySelector("#composer-bench .zjs-editor") as HTMLElement;
              ed.focus();
              ed.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
            });
            await new Promise((r) => setTimeout(r, 120));
            expect(await page.evaluate(() => (window as unknown as Record<string, number>).__stopCalls)).toBe(1);

            expect(errors, `harness ${tier}@${width} errors`).toEqual([]);
          } finally {
            await page.close();
          }
        }
      }

      // Touch interaction on harness (390 & 320): tap + menu opens/closes with Escape; tap model opens listbox
      for (const width of [390, 320]) {
        const { page, errors } = await openHarness("dark", width, true);
        try {
          await page.evaluate(() => {
            document
              .querySelector("#composer-bench")!
              .scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
          });
          const tapBtn = async (sel: string) => {
            const r = await page.evaluate((s) => {
              const b = document.querySelector(s)!.getBoundingClientRect();
              return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
            }, sel);
            await page.touchscreen.tap(r.x, r.y);
            await new Promise((r) => setTimeout(r, 300));
          };
          await tapBtn('#composer-bench button[aria-label="Tools & skills"]');
          const menuOpen = await page.evaluate(() => Boolean(document.querySelector('[role="menu"]')));
          expect(menuOpen).toBe(true);
          await page.keyboard.press("Escape");
          await new Promise((r) => setTimeout(r, 250));

          await tapBtn('#composer-bench button[aria-label="Model"]');
          const listOpen = await page.evaluate(() => Boolean(document.querySelector('[role="listbox"]')));
          expect(listOpen).toBe(true);
          await page.keyboard.press("Escape");
          await new Promise((r) => setTimeout(r, 250));
          expect(errors).toEqual([]);
        } finally {
          await page.close();
        }
      }
      if (EVIDENCE_DIR) {
        mkdirSync(EVIDENCE_DIR, { recursive: true });
        writeFileSync(join(EVIDENCE_DIR, "send-disabled-contrast.json"), JSON.stringify(contrastLog, null, 2));
      }
    },
    240_000,
  );
});

describe("wave 2B real-browser: live #/ai/chat-kit narrow workspace, tables, composer and density", () => {
  it.skipIf(!browserPath)(
    "1440/390/320 × light/dark/black: message area >=240px in idle/intervention/queue run, coherent composer rows, table cue & no overflow",
    async () => {
      const metricsLog: Record<string, unknown> = {};
      for (const width of [1440, 390, 320]) {
        for (const tier of ["light", "dark", "black"] as const) {
          const { page, errors } = await openChatRoute(tier, width);
          try {
            const idle = await measureLiveComposer(page);
            expect(idle.overflowX).toBe(false);
            expect(idle.scrollerH).toBeGreaterThanOrEqual(240);
            expect(idle.composerBottomVsWorkspaceBottom).toBeLessThanOrEqual(1);
            expect(idle.ctxSendCenterDelta).not.toBeNull();
            expect(idle.ctxSendCenterDelta!).toBeLessThanOrEqual(4);
            if (width < 640) {
              expect(idle.leftRowSpread).toBeLessThanOrEqual(4);
              expect(idle.rowCount).toBeLessThanOrEqual(2);
            } else {
              expect(idle.rowCount).toBe(1);
            }
            if (idle.minControlH !== null) expect(idle.minControlH).toBeGreaterThanOrEqual(28);
            expect(idle.effectiveOpacity).toBeCloseTo(1, 2);
            expect(idle.sendColors!.bgImage).toBe("none");
            expect(contrastRatio(idle.sendColors!.fg, idle.sendColors!.bg)).toBeGreaterThanOrEqual(4.5);
            expect(idle.tables.length).toBeGreaterThanOrEqual(1);
            for (const t of idle.tables) {
              expect(t.overflowX).toBe("auto");
              expect(t.backdropFilter).toBe("none");
              expect(t.overlayDivSiblings).toBe(0);
              expect(t.scrollH).toBeLessThanOrEqual(t.clientH + 1);
              if (width < 640) {
                expect(t.scrollW).toBeGreaterThan(t.clientW);
                expect(t.edgeCue).toBe("end");
                expect(t.maskImage).toContain("linear-gradient");
              }
            }

            // Table horizontal wheel scroll & edge-cue switch on narrow (and where overflowing)
            const tablePt = await page.evaluate(() => {
              const t = document.querySelector<HTMLElement>("[data-chat-workspace] .table-scroll")!;
              t.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
              const r = t.getBoundingClientRect();
              return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
            });
            await page.mouse.move(tablePt.x, tablePt.y);
            await page.mouse.wheel({ deltaX: 200, deltaY: 0 });
            await new Promise((r) => setTimeout(r, 300));
            const tableAfter = await page.evaluate(() => {
              const t = document.querySelector<HTMLElement>("[data-chat-workspace] .table-scroll")!;
              return {
                left: t.scrollLeft,
                cue: t.getAttribute("data-edge-cue"),
                winX: window.scrollX,
                overflowX: document.documentElement.scrollWidth > window.innerWidth,
              };
            });
            if (width < 640) expect(tableAfter.left).toBeGreaterThan(0);
            expect(tableAfter.winX).toBe(0);
            expect(tableAfter.overflowX).toBe(false);

            // Intervention state: approval bar capped and message viewport stays >=240px
            await page.evaluate(() => {
              const btn = Array.from(document.querySelectorAll("button")).find(
                (b) => b.textContent?.trim() === "Simulate approval",
              );
              btn?.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
              btn?.click();
            });
            await page.waitForFunction(
              () => {
                const ws = document.querySelector("[data-chat-workspace]")!;
                return Array.from(ws.querySelectorAll('[role="group"]')).some((g) => g.classList.contains("max-h-60"));
              },
              { timeout: 5000 },
            );
            await new Promise((r) => setTimeout(r, 300));
            const intervention = await measureLiveComposer(page);
            expect(intervention.scrollerH).toBeGreaterThanOrEqual(240);
            expect(intervention.overflowX).toBe(false);
            const ivBox = await page.evaluate(() => {
              const ws = document.querySelector("[data-chat-workspace]")!;
              const iv = Array.from(ws.querySelectorAll<HTMLElement>('[role="group"]')).find((g) =>
                g.classList.contains("max-h-60"),
              )!;
              return {
                h: iv.getBoundingClientRect().height,
                bottomVsWs: +(iv.getBoundingClientRect().bottom - ws.getBoundingClientRect().bottom).toFixed(1),
              };
            });
            expect(ivBox.h).toBeLessThanOrEqual(242);
            expect(ivBox.bottomVsWs).toBeLessThanOrEqual(1);

            if (EVIDENCE_DIR) {
              mkdirSync(EVIDENCE_DIR, { recursive: true });
              await page.evaluate(() => {
                const ws = document.querySelector("[data-chat-workspace]")!;
                window.scrollTo({
                  top: Math.max(0, window.scrollY + ws.getBoundingClientRect().top - 70),
                  left: 0,
                  behavior: "instant",
                });
              });
              await page.screenshot({ path: join(EVIDENCE_DIR, `chat-intervention-${tier}-${width}.png`) });
            }

            // Reset streams clears interventions; start a real run by typing + Enter in composer
            await page.evaluate(() => {
              const btn = Array.from(document.querySelectorAll("button")).find(
                (b) => b.textContent?.trim() === "Reset streams",
              );
              btn?.click();
            });
            await page.waitForFunction(
              () => Boolean(document.querySelector('[data-chat-workspace] button[aria-label="Send"]')),
              { timeout: 5000 },
            );
            await page.evaluate(() => {
              const ws = document.querySelector("[data-chat-workspace]")!;
              const ed = ws.querySelector(".zjs-editor") as HTMLElement;
              ed.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
            });
            const edBox = await page.evaluate(() => {
              const r = document.querySelector("[data-chat-workspace] .zjs-editor")!.getBoundingClientRect();
              return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
            });
            await page.mouse.click(edBox.x, edBox.y);
            await page.keyboard.type("Narrow layout probe");
            await new Promise((r) => setTimeout(r, 150));
            await page.keyboard.press("Enter");
            await page.waitForFunction(
              () => Boolean(document.querySelector('[data-chat-workspace] button[aria-label="Stop"]')),
              { timeout: 5000 },
            );
            await page.waitForFunction(
              () => Boolean(document.querySelector('[role="group"][aria-label="Task progress"]')),
              { timeout: 5000 },
            );

            // Queue a follow-up while busy -> queue tray + todo tray + runStatus + composer all live
            await page.mouse.click(edBox.x, edBox.y);
            await page.keyboard.type("Queued follow-up probe");
            await new Promise((r) => setTimeout(r, 150));
            await page.keyboard.press("Enter");
            await new Promise((r) => setTimeout(r, 400));

            const running = await measureLiveComposer(page);
            expect(running.overflowX).toBe(false);
            expect(running.scrollerH).toBeGreaterThanOrEqual(240);
            expect(running.composerBottomVsWorkspaceBottom).toBeLessThanOrEqual(1);
            expect(running.ctxSendCenterDelta).toBeLessThanOrEqual(4);

            // Open Todo checklist -> no duplicate task labels, header is group label
            await page.evaluate(() => {
              const g = document.querySelector('[role="group"][aria-label="Task progress"]')!;
              const btn = g.querySelector("button") as HTMLElement;
              if (btn.getAttribute("aria-expanded") !== "true") btn.click();
            });
            await new Promise((r) => setTimeout(r, 350));
            const todoInfo = await page.evaluate(() => {
              const g = document.querySelector('[role="group"][aria-label="Task progress"]') as HTMLElement;
              const headerText = g.querySelector("button span")?.textContent?.trim();
              const lis = Array.from(g.querySelectorAll("li")).map((li) => li.textContent?.trim());
              return { headerText, lis, uniqueLis: new Set(lis).size === lis.length };
            });
            expect(todoInfo.lis.length).toBe(3);
            expect(todoInfo.uniqueLis).toBe(true);
            expect(todoInfo.lis).not.toContain(todoInfo.headerText);

            // User messages actually appended to ChatList via real keyboard Enter
            const listText = await page.evaluate(
              () => document.querySelector('[data-chat-workspace] div.overflow-y-auto[tabindex="-1"]')!.textContent,
            );
            expect(listText).toContain("Narrow layout probe");
            const wsText = await page.evaluate(
              () => document.querySelector("[data-chat-workspace]")!.textContent ?? "",
            );
            expect(wsText).toContain("Queued follow-up probe");

            if (EVIDENCE_DIR) {
              mkdirSync(EVIDENCE_DIR, { recursive: true });
              await page.evaluate(() => {
                const ws = document.querySelector("[data-chat-workspace]")!;
                window.scrollTo({
                  top: Math.max(0, window.scrollY + ws.getBoundingClientRect().top - 70),
                  left: 0,
                  behavior: "instant",
                });
              });
              await page.screenshot({ path: join(EVIDENCE_DIR, `chat-running-${tier}-${width}.png`) });
            }
            metricsLog[`${tier}@${width}`] = {
              idle: { scrollerH: idle.scrollerH, rowCount: idle.rowCount },
              intervention: { scrollerH: intervention.scrollerH },
              running: { scrollerH: running.scrollerH, rowCount: running.rowCount },
            };
            expect(errors, `live chat-kit ${tier}@${width} errors`).toEqual([]);
          } finally {
            await page.close();
          }
        }
      }

      // Density gallery check + touch gestures on live route
      for (const tier of ["light", "dark", "black"] as const) {
        const { page, errors } = await openChatRoute(tier, 390, true);
        try {
          // Bottom primitives gallery: zero accent-bar labels, distinct todo items, group header unique
          const gallery = await page.evaluate(() => {
            const g = document.querySelector("[data-chat-primitives-gallery]") as HTMLElement;
            const accentBars = Array.from(g.querySelectorAll("span")).filter(
              (s) => s.classList.contains("bg-accent-strong") && s.getBoundingClientRect().width <= 4,
            );
            return { accentBars: accentBars.length, present: Boolean(g) };
          });
          expect(gallery.present).toBe(true);
          expect(gallery.accentBars).toBe(0);

          // Touch: open + menu, Escape closes; open Context popover, Escape closes; touch horizontal pan on table
          await page.evaluate(() => {
            document
              .querySelector('[data-chat-workspace] button[aria-label="Tools & skills"]')!
              .scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
          });
          const tapEl = async (selector: string) => {
            const r = await page.evaluate((s) => {
              const el = document.querySelector(s)!.getBoundingClientRect();
              return { x: el.left + el.width / 2, y: el.top + el.height / 2 };
            }, selector);
            await page.touchscreen.tap(r.x, r.y);
            await new Promise((r) => setTimeout(r, 300));
          };
          await tapEl('[data-chat-workspace] button[aria-label="Tools & skills"]');
          expect(await page.evaluate(() => Boolean(document.querySelector('[role="menu"]')))).toBe(true);
          await page.keyboard.press("Escape");
          await new Promise((r) => setTimeout(r, 250));

          await tapEl('[data-chat-workspace] button[aria-label^="Context"]');
          expect(await page.evaluate(() => Boolean(document.querySelector('[role="dialog"]')))).toBe(true);
          await page.keyboard.press("Escape");
          await new Promise((r) => setTimeout(r, 250));

          // Touch horizontal drag on wide table via CDP touch events
          const tRect = await page.evaluate(() => {
            const t = document.querySelector<HTMLElement>("[data-chat-workspace] .table-scroll")!;
            t.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
            const r = t.getBoundingClientRect();
            return { x0: r.right - 24, x1: r.left + 40, y: r.top + r.height / 2, leftBefore: t.scrollLeft };
          });
          const cdp = await page.createCDPSession();
          await cdp.send("Input.dispatchTouchEvent", {
            type: "touchStart",
            touchPoints: [{ x: tRect.x0, y: tRect.y }],
          });
          for (let i = 1; i <= 6; i++) {
            const x = tRect.x0 + ((tRect.x1 - tRect.x0) * i) / 6;
            await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: tRect.y }] });
            await new Promise((r) => setTimeout(r, 30));
          }
          await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
          await new Promise((r) => setTimeout(r, 350));
          const afterPan = await page.evaluate(() => {
            const t = document.querySelector<HTMLElement>("[data-chat-workspace] .table-scroll")!;
            return {
              left: t.scrollLeft,
              winX: window.scrollX,
              overflowX: document.documentElement.scrollWidth > window.innerWidth,
              fine: matchMedia("(hover: hover) and (pointer: fine)").matches,
            };
          });
          expect(afterPan.fine).toBe(false);
          expect(afterPan.left).toBeGreaterThan(tRect.leftBefore);
          expect(afterPan.winX).toBe(0);
          expect(afterPan.overflowX).toBe(false);
          expect(errors).toEqual([]);
        } finally {
          await page.close();
        }
      }

      // Smoke check standalone composer/send chat-parts route
      {
        const page = await sharedBrowser!.newPage();
        await page.setViewport({ width: 390, height: 844 });
        await page.goto(`${baseUrl}/#/ai/chat-parts`, { waitUntil: "networkidle0" });
        await new Promise((r) => setTimeout(r, 600));
        const overflowX = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
        expect(overflowX).toBe(false);
        await page.close();
      }

      if (EVIDENCE_DIR)
        writeFileSync(join(EVIDENCE_DIR, "chat-live-metrics.json"), JSON.stringify(metricsLog, null, 2));
    },
    300_000,
  );
});
