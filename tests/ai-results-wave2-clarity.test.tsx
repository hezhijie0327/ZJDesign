import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import react from "@vitejs/plugin-react";
import type { ComponentProps, ReactElement } from "react";
import { createServer, type ViteDevServer } from "vite";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { AiOverviewDemo } from "../playground/src/demos/ai.tsx";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { TOOL_VIEWS } from "../src/ai/calls/registry.ts";
import { CallResultGrid, CallResults } from "../src/ai/calls/rowBase.tsx";
import { FactListItem, GapListItem } from "../src/ai/ledgerItems.tsx";
import { DecisionsCard } from "../src/ai/rail/DecisionsCard.tsx";
import { OverviewCard } from "../src/ai/render/OverviewCard.tsx";
import { ReportPaper } from "../src/ai/render/report/ReportPaper.tsx";
import type { AiDecision, AiSearchSource } from "../src/ai/types.ts";
import { Citation } from "../src/elements/Citation/Citation.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";
import { formatMs } from "../src/lib/format.ts";
import { UnitConverterAnswer } from "../src/results/answers/UnitConverterAnswer.tsx";
import { RESULT_CARD } from "../src/results/cardParts.tsx";
import { CARD_FLAT, SURFACE_CELL } from "../src/styles/fragments.ts";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");

afterAll(() => {
  document.documentElement.className = "";
});

function withEn(ui: ReactElement) {
  return <LocaleProvider locale="en">{ui}</LocaleProvider>;
}

function parseCompactDuration(text: string): number {
  if (text.endsWith("ms")) return Number.parseFloat(text.slice(0, -2));
  if (text.endsWith("h") || text.includes("h") || text.includes("m")) {
    let total = 0;
    const re = /(\d+)(h|m|s)/g;
    for (const m of text.matchAll(re)) {
      const n = Number(m[1]);
      total += m[2] === "h" ? n * 3_600_000 : m[2] === "m" ? n * 60_000 : n * 1000;
    }
    return total;
  }
  if (text.endsWith("s")) return Number.parseFloat(text.slice(0, -1)) * 1000;
  throw new Error(`Unrecognized duration: ${text}`);
}

describe("wave 2A: canonical compact formatMs", () => {
  it("formats sub-second as integer ms, seconds with <=2 decimals, minute/hour whole tiers", () => {
    const cases: Array<[number, string]> = [
      [0, "0ms"],
      [1, "1ms"],
      [253, "253ms"],
      [850, "850ms"],
      [999, "999ms"],
      [1000, "1s"],
      [1234, "1.23s"],
      [2395, "2.4s"],
      [10253, "10.25s"],
      [15000, "15s"],
      [59899, "59.9s"],
      [60000, "1m"],
      [90500, "1m30s"],
      [3_660_000, "1h1m"],
      [3_661_000, "1h1m1s"],
    ];
    for (const [input, expected] of cases) {
      expect(formatMs(input), `formatMs(${input})`).toBe(expected);
    }
    expect(formatMs(Number.NaN)).toBe("0ms");
    expect(formatMs(-50)).toBe("0ms");
  });

  it("is monotonic non-decreasing and free of run-together s+ms strings across dense sweeps", () => {
    const samples: number[] = [];
    for (let ms = 0; ms <= 62_000; ms += 3) samples.push(ms);
    for (let ms = 62_000; ms <= 3_700_000; ms += 17_371) samples.push(ms);
    let prev = 0;
    for (const ms of samples) {
      const out = formatMs(ms);
      expect(out).not.toMatch(/\d+s\d+ms/);
      const parsed = parseCompactDuration(out);
      expect(parsed, `monotonic at ${ms} -> ${out}`).toBeGreaterThanOrEqual(prev);
      prev = parsed;
    }
  });

  it("keeps tool adapter registry and runtime inventory intact", () => {
    expect(Object.keys(TOOL_VIEWS)).toEqual([
      "search_web",
      "search_more",
      "browse",
      "calculate",
      "calendar",
      "clock",
      "update_plan",
      "record_findings",
      "ask_user",
      "evaluate",
      "memory",
      "recall_history",
      "list_engines",
      "mcp",
      "build_table",
      "inspect_image",
      "delegate_research",
      "message_subtask",
      "set_deliverable",
      "direct_answer",
    ]);
    expect(TOOL_VIEWS.clock).toBe(TOOL_VIEWS.calendar);
    expect(getPublicComponents()).toHaveLength(389);
    expect(getRegistryRoutes()).toHaveLength(266);
  });
});

describe("wave 2A: CallResults grid, unit converter, ledger items and Citation", () => {
  const sources: AiSearchSource[] = [1, 2, 3, 4].map((n) => ({
    n,
    title: `Source ${n}`,
    url: `https://example.com/${n}`,
    netloc: "example.com",
    content: "Summary text",
  })) as unknown as AiSearchSource[];

  it("CallResults balances exactly 4 cells into 2x2 on sm+ and keeps all result shells flat", () => {
    const { container, rerender } = render(withEn(<CallResults results={sources} />));
    const grid = container.firstElementChild as HTMLElement;
    expect(grid.classList.contains("sm:grid-cols-2")).toBe(true);
    expect(grid.classList.contains("grid-cols-1")).toBe(true);
    expect(grid.className).not.toContain("auto-fill");
    for (const cell of Array.from(grid.children) as HTMLElement[]) {
      expect(cell.classList.contains("bg-surface")).toBe(true);
      expect(cell.classList.contains("paper-optics")).toBe(false);
      expect(cell.classList.contains("card-sheen")).toBe(false);
      expect(cell.classList.contains("shadow-card")).toBe(false);
    }

    rerender(withEn(<CallResults results={sources.slice(0, 3)} />));
    expect(grid.className).toContain("auto-fill");

    const direct = render(
      <CallResultGrid>
        {sources.slice(0, 3).map((s) => (
          <div key={s.n}>{s.n}</div>
        ))}
      </CallResultGrid>,
    );
    expect(direct.container.firstElementChild?.className).toContain("auto-fill");
  });

  it("UnitConverterAnswer aligns label and value in one nowrap baseline row and keeps live math", () => {
    const data = {
      kind: "unit_conversion" as const,
      from_value: "10",
      from_unit: "km",
      to_value: "6.21371",
      to_unit: "mi",
      units: [
        { symbol: "km", to_si: 1000 },
        { symbol: "mi", to_si: 1609.34 },
      ],
    };
    const { container } = render(withEn(<UnitConverterAnswer data={data} />));
    const input = container.querySelector('input[inputmode="decimal"]') as HTMLInputElement;
    expect(input).not.toBeNull();
    expect(input.type).toBe("text");
    expect(input.className).not.toContain("mt-2");
    const row = input.parentElement as HTMLElement;
    expect(row.classList.contains("items-baseline")).toBe(true);
    expect(row.classList.contains("flex-nowrap")).toBe(true);
    const combo = row.querySelector('[role="combobox"]') as HTMLElement;
    expect(combo).not.toBeNull();
    expect(row.contains(combo)).toBe(true);

    fireEvent.change(input, { target: { value: "20" } });
    const resultP = Array.from(container.querySelectorAll("p")).find(
      (p) => p.getAttribute("dir") === "ltr" && p.textContent?.includes("12.4"),
    );
    expect(resultP).toBeTruthy();

    const swap = screen.getByRole("button", { name: /swap|Swap/i });
    fireEvent.click(swap);
    expect((row.querySelector('[role="combobox"]') as HTMLElement).textContent).toContain("mi");
  });

  it("FactListItem and GapListItem drop thick amber start bars and differentiate with icons/tones flatly", () => {
    const { container: fc } = render(
      withEn(<FactListItem fact={{ key: "f1", text: "Established fact [1]", status: "active", tags: ["bench"] }} />),
    );
    const factLi = fc.querySelector("li") as HTMLElement;
    expect(factLi.classList.contains("border-s-2")).toBe(false);
    expect(factLi.classList.contains("border-s-accent-strong")).toBe(false);
    expect(factLi.classList.contains("bg-surface")).toBe(true);

    const { container: gc } = render(
      withEn(<GapListItem gap={{ key: "g1", q: "Open question?", why: "Missing data", closed: false }} />),
    );
    const gapLi = gc.querySelector("li") as HTMLElement;
    expect(gapLi.classList.contains("border-s-2")).toBe(false);
    expect(gapLi.classList.contains("border-s-accent-strong")).toBe(false);
    expect(gapLi.querySelector("svg")).not.toBeNull();
    expect(gapLi.textContent).toContain("Open question?");
  });

  it("Citation renders a bare 12px accent chip (no outline border or grey hover ground) and keeps semantics", () => {
    const onClick = vi.fn();
    const { container } = render(withEn(<Citation n={12} onClick={onClick} />));
    const btn = container.querySelector("button") as HTMLButtonElement;
    expect(btn.classList.contains("bg-accent-soft")).toBe(true);
    expect(btn.classList.contains("text-xs")).toBe(true);
    expect(btn.classList.contains("h-4")).toBe(true);
    expect(btn.classList.contains("border-line")).toBe(false);
    expect(btn.classList.contains("press-motion")).toBe(false);
    expect(btn.getAttribute("class")).not.toContain("active:scale");
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);

    const phantom = render(withEn(<Citation n={4} />));
    const span = phantom.container.querySelector("[data-citation-marker]") as HTMLElement;
    expect(span.tagName).toBe("SPAN");
    expect(span.classList.contains("bg-surface-2")).toBe(true);
  });

  it("dense fragments stay flat while ReportPaper keeps standalone matte manuscript paper-optics", () => {
    for (const frag of [RESULT_CARD, CARD_FLAT, SURFACE_CELL]) {
      expect(frag).not.toContain("paper-optics");
      expect(frag).not.toContain("card-sheen");
      expect(frag).not.toContain("card-lift");
      expect(frag).not.toContain("shadow-card");
    }
    const { container } = render(withEn(<ReportPaper title="M">x</ReportPaper>));
    expect(container.querySelector("article")?.classList.contains("paper-optics")).toBe(true);
  });
});

describe("wave 2A: DecisionsCard once-per-role confidence and threshold", () => {
  const decisions: AiDecision[] = [
    {
      id: "pass-1",
      purpose: "plan_review",
      target: "Verify benchmark claim against primary sources",
      ms: 5286,
      answer: { type: "noul", noul: 0.88 },
      view: {
        version: 1,
        items: [
          {
            key: "k1",
            label: "Claim 1",
            kind: "noul",
            value: 0.88,
            threshold: 0.5,
            status: "pass",
            polarity: "positive",
          },
        ],
      },
    } as unknown as AiDecision,
    {
      id: "fail-1",
      purpose: "plan_review",
      target: "Verify weak claim",
      ms: 10253,
      answer: { type: "noul", noul: 0.31 },
      view: {
        version: 1,
        items: [
          {
            key: "k2",
            label: "Claim 2",
            kind: "noul",
            value: 0.31,
            threshold: 0.5,
            status: "fail",
            polarity: "positive",
          },
        ],
      },
    } as unknown as AiDecision,
  ];

  it("collapsed score row expresses score once on gauge, status-matched tone, accessible threshold", () => {
    const { container } = render(withEn(<DecisionsCard decisions={decisions} />));
    const allRows = Array.from(container.querySelectorAll<HTMLElement>(".rounded-field.bg-surface")).filter((r) =>
      r.querySelector("[data-decision-gauge]"),
    );
    expect(allRows.length).toBeGreaterThanOrEqual(2);
    const first = allRows.find((r) => r.textContent?.includes("Verify benchmark claim against primary sources"))!;
    const failRow = allRows.find((r) => r.textContent?.includes("Verify weak claim"))!;
    expect(failRow.textContent?.split("31%").length - 1).toBe(1);
    expect(failRow.querySelector('[role="meter"] span')?.className).toContain("bg-danger");
    expect(failRow.textContent).toContain("10.25s");

    // Expand pass row: body ProbRow shows 88% once, header no duplicate verdict % or polarity badge
    const toggle = first.querySelector("button[aria-expanded]") as HTMLButtonElement;
    fireEvent.click(toggle);
    expect(first.textContent?.split("88%").length - 1).toBe(1);
    expect(first.querySelectorAll("[data-decision-gauge]")).toHaveLength(0); // collapsed gauge replaced by expanded distribution
    const forBadges = Array.from(first.querySelectorAll("span")).filter(
      (el) => el.children.length === 0 && el.textContent?.trim() === "For",
    );
    expect(forBadges).toHaveLength(1);
  });

  it("keeps distinct item confidence once while suppressing exact duplicate with displayed score", () => {
    const mk = (score: number, confidence: number): AiDecision =>
      ({
        purpose: "evaluate",
        target: "Calibrated check",
        answer: { type: "noul", noul: score },
        view: {
          version: 1,
          items: [{ key: "i1", label: "Check item", kind: "noul", value: score, confidence, status: "pass" }],
        },
      }) as unknown as AiDecision;

    const equal = render(withEn(<DecisionsCard decisions={[mk(0.8, 0.8)]} />));
    fireEvent.click(equal.container.querySelector("button[aria-expanded]") as HTMLButtonElement);
    expect(equal.container.textContent).not.toContain("Confidence 80%");

    cleanup();
    const distinct = render(withEn(<DecisionsCard decisions={[mk(0.8, 0.9)]} />));
    fireEvent.click(distinct.container.querySelector("button[aria-expanded]") as HTMLButtonElement);
    expect(distinct.container.textContent?.split("Confidence 90%").length - 1).toBe(1);
    expect(distinct.container.textContent).toContain("80%");
  });
});

describe("wave 2A: Overview heading stack and playground cleanup", () => {
  it("AiOverviewDemo drops outer accent-bar label and groups OverviewTrigger with controls while keeping one card h2", () => {
    const { container } = render(
      <I18nProvider>
        <AiOverviewDemo />
      </I18nProvider>,
    );
    expect(container.textContent).not.toContain(EN["demo.ai.rowOverview"]);
    expect(screen.getByRole("button", { name: "AI Overview" })).not.toBeNull();
    const card = container.querySelector("#ai-answer-card") as HTMLElement;
    expect(card).not.toBeNull();
    const h2s = Array.from(card.querySelectorAll("h2")).map((h) => h.textContent);
    expect(h2s).toEqual(["AI Overview"]);
  });

  it("OverviewCard bounds host rounded-2xl follow-up to semantic rounded-field and quiets process fold label", () => {
    const state = {
      error: null,
      open: true,
      phase: "done",
      query: "Paper",
      steps: [{ id: "s1", tool: "search_web", label: "Search paper", status: "done" }],
      text: "Answer body [1].",
      threadId: "t-1",
      start: () => {},
      toggle: () => {},
      regenerate: () => {},
      reset: () => {},
    } as unknown as ComponentProps<typeof OverviewCard>["state"];
    const { container } = render(
      withEn(
        <OverviewCard
          q="Paper"
          renderFollowup={() => (
            <div data-host-followup="" className="overflow-hidden rounded-2xl border border-line bg-surface p-3">
              host follow-up
            </div>
          )}
          sourceMeta={[{ n: 1, domain: "example.com", t: "Example", u: "https://example.com", favicon: "" }]}
          state={state}
        />,
      ),
    );
    const card = container.querySelector(".rounded-card.bg-paper") as HTMLElement;
    expect(card.classList.contains("rounded-card")).toBe(true);
    const slot = container.querySelector("[data-host-followup]")?.parentElement as HTMLElement;
    expect(slot.className).toContain("[&_.rounded-2xl]:rounded-field");
    expect(slot.className).toContain("[&_.rounded-sheet]:rounded-field");
  });
});

/* ── Real-browser verification on Vite dev server (harness page + live routes) ── */

interface PageLike {
  setViewport(opts: { width: number; height: number; deviceScaleFactor?: number }): Promise<void>;
  goto(url: string, opts?: { waitUntil?: string }): Promise<unknown>;
  reload(opts?: { waitUntil?: string }): Promise<unknown>;
  waitForSelector(selector: string, opts?: { timeout?: number }): Promise<unknown>;
  close(): Promise<void>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  screenshot(opts?: { path?: string }): Promise<unknown>;
  mouse: {
    move(x: number, y: number, opts?: { steps?: number }): Promise<void>;
    click(x: number, y: number): Promise<void>;
  };
  keyboard: { type(text: string): Promise<void>; press(key: string): Promise<void> };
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
let baseUrl = "";
let cacheDir = "";

const HARNESS_ENTRY = `
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { LocaleProvider } from "${join(ROOT, "src/i18n/index.ts")}";
import { MotionProvider } from "${join(ROOT, "src/elements/MotionProvider/MotionProvider.tsx")}";
import { ToolCallRow } from "${join(ROOT, "src/ai/calls/ToolCallRow.tsx")}";
import { DecisionsCard } from "${join(ROOT, "src/ai/rail/DecisionsCard.tsx")}";
import { FindingsCard, GapsCard } from "${join(ROOT, "src/ai/rail/ledgerCards.tsx")}";
import { OverviewCard } from "${join(ROOT, "src/ai/render/OverviewCard.tsx")}";
import { InlineCiteText } from "${join(ROOT, "src/ai/InlineCiteText.tsx")}";
import { Citation } from "${join(ROOT, "src/elements/Citation/Citation.tsx")}";
import { DirectAnswerCard } from "${join(ROOT, "src/results/answers/DirectAnswerCard.tsx")}";

const FOUR_SOURCES = [1, 2, 3, 4].map((n) => ({
  n, callId: 1, round: 1, runNo: 1,
  title: "Source " + n + " — readable title", url: "https://example.com/s/" + n, netloc: "example.com",
  favicon: "", content: "Concise summary for source " + n + ".", category: "general",
}));

const UNIT_DATA = {
  kind: "unit_conversion", from_value: "10", from_unit: "km", to_value: "6.21371", to_unit: "mi",
  units: [{ symbol: "km", to_si: 1000 }, { symbol: "mi", to_si: 1609.34 }, { symbol: "m", to_si: 1 }, { symbol: "cm", to_si: 0.01 }],
};

const DECISIONS = [
  {
    id: "p1", purpose: "plan_review", target: "Verify benchmark claim against primary sources", ms: 5286,
    answer: { type: "noul", noul: 0.88 },
    view: { version: 1, items: [{ key: "k1", label: "Claim 1", kind: "noul", value: 0.88, threshold: 0.5, status: "pass", polarity: "positive" }] },
  },
  {
    id: "f1", purpose: "plan_review", target: "Verify weak benchmark claim", ms: 10253,
    answer: { type: "noul", noul: 0.31 },
    view: { version: 1, items: [{ key: "k2", label: "Claim 2", kind: "noul", value: 0.31, threshold: 0.5, status: "fail", polarity: "positive" }] },
  },
];

function App({ hostFollowup }: { hostFollowup: boolean }) {
  const [citeHits, setCiteHits] = useState(0);
  return (
    <LocaleProvider locale="en">
      <MotionProvider enabled>
        <div style={{ padding: "24px", width: "100%", boxSizing: "border-box", background: "var(--bg)", color: "var(--ink)" }}>
          <div id="tool-bench" style={{ maxWidth: 880, margin: "0 auto 32px" }}>
            <ToolCallRow
              call={{ id: 1, tool: "search_web", q: "K3.2 Flash latency benchmark", category: "general", status: "ok", ms: 10253, n: 4, args: { query: "latency benchmark" }, results: FOUR_SOURCES }}
              results={FOUR_SOURCES}
            />
            <ToolCallRow call={{ id: 2, tool: "search_web", q: "Sub second readout", category: "general", status: "ok", ms: 253, args: { query: "sub" } }} />
            <ToolCallRow call={{ id: 3, tool: "search_web", q: "Minute readout", category: "general", status: "ok", ms: 90500 }} />
          </div>

          <section id="rail-bench" style={{ maxWidth: 880, margin: "0 auto 32px", display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            <DecisionsCard decisions={DECISIONS} />
            <FindingsCard
              expanded={false}
              findings={[
                { id: 1, text: "Established finding one [1]", status: "active", tags: ["bench"] },
                { id: 2, text: "Superseded older figure", status: "superseded", refs: [2] },
              ]}
              onCiteN={() => {}}
              onToggleExpanded={() => {}}
            />
            <GapsCard
              expanded={false}
              gaps={[
                { id: 1, q: "Open gap question one", status: "open" },
                { id: 2, q: "Closed gap question two", status: "closed" },
              ]}
              onCiteN={() => {}}
              onToggleExpanded={() => {}}
            />
          </section>

          <div id="overview-bench" style={{ maxWidth: 880, margin: "0 auto 32px" }}>
            <OverviewCard
              q="Paper optics"
              onCite={() => setCiteHits((n) => n + 1)}
              sourceMeta={[{ n: 1, domain: "example.com", t: "Paper optics reference", u: "https://example.com/paper", favicon: "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27%3E%3Crect width=%2716%27 height=%2716%27 fill=%27%23e2b13c%27/%3E%3C/svg%3E" }]}
              state={{
                error: null, open: true, phase: "done", query: "Paper optics",
                steps: [{ id: "st1", tool: "search_web", label: "Search paper optics", status: "done" }],
                text: "Paper carries content with a static diffuse field [1]. Glass is only for floating menus.",
                threadId: "t-harness", start: () => {}, toggle: () => {}, regenerate: () => {}, reset: () => {},
              }}
              renderFollowup={hostFollowup ? () => (
                <div data-host-followup="" className="overflow-hidden rounded-2xl border border-line bg-surface p-3 shadow-card">
                  Host follow-up composer box
                </div>
              ) : undefined}
            />
          </div>

          <div id="cite-bench" className="rounded-card bg-paper p-4" style={{ maxWidth: 880, margin: "0 auto 32px", fontSize: 12, lineHeight: "20px" }}>
            <InlineCiteText text="Ledger fact with citation [2] and inline [10] marker." onCiteN={() => setCiteHits((n) => n + 1)} textClassName="text-xs text-ink" />
            <span style={{ marginInlineStart: 8 }}>Phantom source <Citation n={88} /></span>
            <span data-cite-hits={citeHits} />
          </div>

          <div id="unit-bench" style={{ maxWidth: 880, margin: "0 auto", display: "grid", gap: 24 }}>
            <div data-unit-wrap="full" style={{ width: "min(560px, 100%)" }}>
              <DirectAnswerCard compact={false} answer={{ kind: "unit_conversion", text: "10 km = 6.2137 mi", data: UNIT_DATA, engine: "unit_converter" }} />
            </div>
            <div data-unit-wrap="compact" style={{ width: "min(360px, 100%)" }}>
              <DirectAnswerCard compact answer={{ kind: "unit_conversion", text: "10 km = 6.2137 mi", data: UNIT_DATA, engine: "unit_converter" }} />
            </div>
          </div>
        </div>
      </MotionProvider>
    </LocaleProvider>
  );
}

let root = null;
window.__mountHarness = (el) => { root = createRoot(el); root.render(<App hostFollowup={false} />); };
window.__setHostFollowup = (v) => { root.render(<App hostFollowup={v} />); };
`;

beforeAll(async () => {
  if (!browserPath) return;
  cacheDir = join(ROOT, "node_modules/.cache/zj-wave2a-harness");
  mkdirSync(cacheDir, { recursive: true });
  const entryPath = join(cacheDir, "entry.tsx");
  writeFileSync(entryPath, HARNESS_ENTRY);

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><link rel="stylesheet" href="/src/global.css" /><style>html{transition:none!important;scroll-behavior:auto!important}</style></head><body><div id="root"></div><script type="module" src="/@fs/${entryPath}"></script></body></html>`;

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
  viteServer = await createServer({
    configFile: false,
    root: join(ROOT, "playground"),
    logLevel: "error",
    resolve: { alias },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "wave2a-harness",
        configureServer(s) {
          s.middlewares.use("/__wave2a-harness.html", async (_req, res) => {
            const out = await s.transformIndexHtml("/__wave2a-harness.html", html);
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
  sharedBrowser = await launcher.launch({
    executablePath: browserPath,
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 120_000);

afterAll(async () => {
  if (sharedBrowser) await sharedBrowser.close();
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

async function openHarnessPage(tier: "light" | "dark" | "black", width: number) {
  const page = await sharedBrowser!.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e: unknown) => errors.push(String(e)));
  page.on("console", (m: unknown) => {
    const msg = m as { type(): string; text(): string };
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  await page.setViewport({ width, height: width < 500 ? 844 : 960, deviceScaleFactor: 1 });
  await page.goto(`${baseUrl}/__wave2a-harness.html`, { waitUntil: "networkidle0" });
  await page.waitForFunction(
    () => typeof (window as unknown as Record<string, unknown>).__mountHarness === "function",
    {
      timeout: 20000,
    },
  );
  await page.evaluate(async (t) => {
    const html = document.documentElement;
    if (t === "dark") {
      html.classList.add("dark");
      html.setAttribute("data-theme-mode", "dark");
    } else if (t === "black") {
      html.classList.add("dark", "black");
      html.setAttribute("data-theme-mode", "black");
    } else {
      html.classList.remove("dark", "black");
      html.setAttribute("data-theme-mode", "light");
    }
    await (window as unknown as { __mountHarness(el: HTMLElement): void }).__mountHarness(
      document.getElementById("root")!,
    );
  }, tier);
  // Wait for lazy TipTap SearchBox and lazy Streamdown inside OverviewCard to settle
  await page.waitForFunction(
    () =>
      Boolean(document.querySelector("#ai-answer-card .zjs-editor")) &&
      document.querySelectorAll("#ai-answer-card [data-citation-marker]").length > 0,
    { timeout: 20000 },
  );
  await new Promise((r) => setTimeout(r, 350));
  return { page, errors };
}

async function openRoutePage(hash: string, tier: "light" | "dark" | "black", width: number) {
  const page = await sharedBrowser!.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e: unknown) => errors.push(String(e)));
  page.on("console", (m: unknown) => {
    const msg = m as { type(): string; text(): string };
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  await page.setViewport({ width, height: width < 500 ? 844 : 960, deviceScaleFactor: 1 });
  await page.goto(`${baseUrl}/#/`, { waitUntil: "domcontentloaded" });
  await page.evaluate((t) => {
    localStorage.setItem("zj-theme", t);
    localStorage.setItem("zj-design-lang", "en");
  }, tier);
  await page.goto(`${baseUrl}/#/${hash}`, { waitUntil: "domcontentloaded" });
  await page.reload({ waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 650));
  return { page, errors };
}

describe("wave 2A: real-browser AI / results information clarity", () => {
  it.skipIf(!browserPath)(
    "harness: compact durations, CallRow chevron/debug geometry, 2x2 result grid, unit baseline row, ledger bars, decision dedup, Overview radius & 12px citation contrast",
    async () => {
      for (const width of [1440, 390]) {
        for (const tier of ["light", "dark", "black"] as const) {
          const { page, errors } = await openHarnessPage(tier, width);
          try {
            // 1. Durations & CallRow geometry (collapsed)
            const rowInfo = await page.evaluate(() => {
              const bench = document.getElementById("tool-bench")!;
              const rows = Array.from(bench.querySelectorAll<HTMLElement>(".min-h-6.w-full")).map((row) => {
                const chev = row.querySelector("svg.lucide-chevron-down") as SVGElement | null;
                const wrap = chev?.parentElement as HTMLElement | null;
                const bug = row.querySelector<HTMLElement>("button[aria-pressed]");
                const r = row.getBoundingClientRect();
                return {
                  text: row.textContent ?? "",
                  h: r.height,
                  chevIconSize: chev ? chev.getBoundingClientRect().width : null,
                  chevBox: wrap ? wrap.getBoundingClientRect().width : null,
                  bugBox: bug ? bug.getBoundingClientRect().width : null,
                  chevBugGap:
                    chev && bug
                      ? +(bug.getBoundingClientRect().left - wrap!.getBoundingClientRect().right).toFixed(1)
                      : null,
                };
              });
              return {
                texts: rows.map((r) => r.text),
                rows,
                overflowX: document.documentElement.scrollWidth > window.innerWidth,
              };
            });
            expect(rowInfo.overflowX).toBe(false);
            expect(rowInfo.texts.some((t) => t.includes("10.25s"))).toBe(true);
            expect(rowInfo.texts.some((t) => t.includes("253ms"))).toBe(true);
            expect(rowInfo.texts.some((t) => t.includes("1m30s"))).toBe(true);
            for (const r of rowInfo.rows) {
              expect(r.text).not.toMatch(/\d+s\d+ms/);
              expect(r.h).toBeLessThanOrEqual(28);
              if (r.chevIconSize !== null) {
                expect(r.chevIconSize).toBe(14);
                expect(r.chevBox).toBe(24);
              }
              if (r.bugBox !== null) expect(r.bugBox).toBe(24);
              if (r.chevBugGap !== null) expect(r.chevBugGap).toBeGreaterThanOrEqual(6);
            }

            // Expand first ToolCallRow -> 4-cell result grid (wait for visible layout, not mounted-in-Collapse nodes)
            await page.evaluate(() => {
              const row = document.querySelector("#tool-bench button[aria-expanded='false']") as HTMLElement | null;
              row?.click();
            });
            await page.waitForFunction(
              () => {
                const expandedBtn =
                  document.querySelector("#tool-bench > div button[aria-expanded='true']") ||
                  Array.from(document.querySelectorAll("#tool-bench button[aria-expanded='true']"))[0];
                if (!expandedBtn) return false;
                const links = Array.from(document.querySelectorAll("#tool-bench .grid a.line-clamp-2"));
                const cards = links.map((a) => a.closest(".rounded-field") as HTMLElement).filter(Boolean);
                const visibleCards = cards.filter((c) => c.getBoundingClientRect().height > 30);
                return visibleCards.length >= 4;
              },
              { timeout: 10000 },
            );
            await page.evaluate(() => new Promise<void>((r) => requestAnimationFrame(() => r())));
            const gridLayout = await page.evaluate(() => {
              const grids = Array.from(document.querySelectorAll<HTMLElement>("#tool-bench .grid")).filter((g) => {
                const links = Array.from(g.querySelectorAll("a.line-clamp-2"));
                if (links.length !== 4) return false;
                const cards = links.map((a) => a.closest(".rounded-field") as HTMLElement);
                return cards.every((c) => c && c.parentElement === g && c.getBoundingClientRect().height > 30);
              });
              return grids.map((g) => {
                const links = Array.from(g.querySelectorAll("a.line-clamp-2"));
                const cells = links.map((a) => a.closest(".rounded-field") as HTMLElement);
                const tops = [...new Set(cells.map((c) => Math.round(c.getBoundingClientRect().top)))];
                return {
                  colsCss: getComputedStyle(g).gridTemplateColumns,
                  colCount: getComputedStyle(g).gridTemplateColumns.split(" ").filter(Boolean).length,
                  firstRowCount: cells.filter((c) => Math.round(c.getBoundingClientRect().top) === tops[0]).length,
                  total: cells.length,
                };
              });
            });
            expect(gridLayout.length).toBeGreaterThanOrEqual(1);
            for (const g of gridLayout) {
              expect(g.total).toBe(4);
              if (width >= 640) {
                expect(g.colCount).toBe(2);
                expect(g.firstRowCount).toBe(2);
              } else {
                expect(g.colCount).toBe(1);
                expect(g.firstRowCount).toBe(1);
              }
            }

            // Ledger bars
            const ledger = await page.evaluate(() => {
              const items = Array.from(document.querySelectorAll<HTMLElement>("#rail-bench li"));
              return items.map((li) => ({
                bsw: getComputedStyle(li).borderInlineStartWidth,
                cls: li.className,
              }));
            });
            expect(ledger.length).toBeGreaterThanOrEqual(4);
            for (const li of ledger) expect(li.bsw).toBe("1px");

            // Decisions: collapsed 88% once, open 88% once + distinct threshold accessible
            const decCollapsed = await page.evaluate(() => {
              const rows = Array.from(
                document.querySelectorAll<HTMLElement>("#rail-bench .rounded-field.bg-surface"),
              ).filter((r) => r.querySelector("[data-decision-gauge]"));
              const first = rows.find((r) => r.textContent?.includes("88%")) ?? rows[0]!;
              const meter = first.querySelector('[role="meter"]') as HTMLElement;
              const failRow = rows.find((r) => r.textContent?.includes("31%")) ?? rows[1];
              return {
                count88: (first.textContent?.split("88%").length ?? 1) - 1,
                hasThresholdText: first.textContent?.includes("Threshold") ?? true,
                ariaValueText: meter.getAttribute("aria-valuetext"),
                meterFillBgOk: meter.querySelector("span")?.className.includes("bg-ok") ?? false,
                failRowText: failRow?.textContent ?? "",
              };
            });
            expect(decCollapsed.count88).toBe(1);
            expect(decCollapsed.hasThresholdText).toBe(false);
            expect(decCollapsed.ariaValueText).toContain("88%");
            expect(decCollapsed.ariaValueText).toContain("50%");
            expect(decCollapsed.meterFillBgOk).toBe(true);
            expect(decCollapsed.failRowText).toContain("10.25s");

            // Overview card: process subhead subordinate, citation 12px & AA contrast normal + hover
            const overviewRest = await page.evaluate(() => {
              const card = document.getElementById("ai-answer-card") as HTMLElement;
              const h2 = card.querySelector("h2") as HTMLElement;
              const procBtn = card.querySelector("section button") as HTMLElement;
              const chip = card.querySelector<HTMLElement>("[data-citation-marker]")!;
              const cs = getComputedStyle(chip);
              return {
                h2Font: getComputedStyle(h2).fontSize,
                h2Weight: getComputedStyle(h2).fontWeight,
                procFont: getComputedStyle(procBtn).fontSize,
                procWeight: getComputedStyle(procBtn).fontWeight,
                chipTag: chip.tagName,
                chipFont: cs.fontSize,
                chipH: chip.getBoundingClientRect().height,
                chipBorder: cs.borderTopWidth,
                chipFg: cs.color,
                chipBg: cs.backgroundColor,
                outerRadius: parseFloat(getComputedStyle(card.querySelector(".rounded-card")!).borderTopLeftRadius),
                defaultFollowupRadius: parseFloat(
                  getComputedStyle(
                    card.querySelector("form [class*='rounded-field'], form div.bg-surface") as HTMLElement,
                  ).borderTopLeftRadius,
                ),
              };
            });
            expect(overviewRest.h2Font).toBe("14px");
            expect(overviewRest.h2Weight).toBe("600");
            expect(overviewRest.procFont).toBe("12px");
            expect(overviewRest.procWeight).toBe("500");
            expect(overviewRest.chipFont).toBe("12px");
            expect(overviewRest.chipH).toBeLessThanOrEqual(16.5);
            expect(overviewRest.chipBorder).toBe("0px");
            expect(overviewRest.outerRadius).toBe(17);
            expect(contrastRatio(overviewRest.chipFg, overviewRest.chipBg)).toBeGreaterThanOrEqual(4.5);

            // Hover citation -> bg stays accent-soft (no grey hover ground), hover contrast AA
            const chipPt = await page.evaluate(() => {
              const chip = document.querySelector("#ai-answer-card [data-citation-marker]")!;
              chip.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
              const r = chip.getBoundingClientRect();
              return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
            });
            await page.mouse.move(chipPt.x, chipPt.y, { steps: 3 });
            await new Promise((r) => setTimeout(r, 300));
            const hoverColors = await page.evaluate(() => {
              const chip = document.querySelector("#ai-answer-card [data-citation-marker]") as HTMLElement;
              const cs = getComputedStyle(chip);
              return { fg: cs.color, bg: cs.backgroundColor };
            });
            expect(hoverColors.bg).toBe(overviewRest.chipBg);
            expect(contrastRatio(hoverColors.fg, hoverColors.bg)).toBeGreaterThanOrEqual(4.5);

            // Phantom chip contrast >= 4.5 on its bg-surface-2 ground
            const phantomInfo = await page.evaluate(() => {
              const spans = Array.from(
                document.querySelectorAll<HTMLElement>("#cite-bench [data-citation-marker]"),
              ).filter((el) => el.tagName === "SPAN");
              return spans.map((s) => ({
                fg: getComputedStyle(s).color,
                bg: getComputedStyle(s).backgroundColor,
                font: getComputedStyle(s).fontSize,
              }));
            });
            expect(phantomInfo.length).toBeGreaterThanOrEqual(1);
            for (const p of phantomInfo) {
              expect(p.font).toBe("12px");
              expect(contrastRatio(p.fg, p.bg)).toBeGreaterThanOrEqual(4.5);
            }

            // Host rounded-2xl follow-up bounded to semantic rounded-field (10.5px < 17px)
            await page.evaluate(() =>
              (window as unknown as { __setHostFollowup(v: boolean): void }).__setHostFollowup(true),
            );
            await new Promise((r) => setTimeout(r, 150));
            const hostRadius = await page.evaluate(() => {
              const host = document.querySelector("[data-host-followup]") as HTMLElement;
              const slot = host.parentElement as HTMLElement;
              return {
                hostR: getComputedStyle(host).borderTopLeftRadius,
                slotClass: slot.className,
              };
            });
            expect(hostRadius.slotClass).toContain("[&_.rounded-2xl]:rounded-field");
            expect(Number.parseFloat(hostRadius.hostR)).toBeLessThan(17);
            expect(Number.parseFloat(hostRadius.hostR)).toBeCloseTo(10.5, 1);

            // Unit converter: label & value on same row, no clipping of fixed-tier card, typing works
            const unitGeom = await page.evaluate(() => {
              const wraps = Array.from(document.querySelectorAll<HTMLElement>("[data-unit-wrap]"));
              return wraps.map((w) => {
                const shell = w.querySelector("[data-direct-answer]") as HTMLElement;
                const inputs = Array.from(w.querySelectorAll<HTMLInputElement>('input[inputmode="decimal"]'));
                const pairs = inputs.map((inp) => {
                  const row = inp.parentElement as HTMLElement;
                  const combo = row.querySelector<HTMLElement>('[role="combobox"]')!;
                  const cr = combo.getBoundingClientRect();
                  const ir = inp.getBoundingClientRect();
                  const panel = row.parentElement as HTMLElement;
                  const pr = panel.getBoundingClientRect();
                  return {
                    sameRowOverlap: ir.top < cr.bottom - 4 && cr.top < ir.bottom,
                    centerDelta: Math.abs(ir.top + ir.height / 2 - (cr.top + cr.height / 2)),
                    panelInsideShell: pr.bottom <= shell.getBoundingClientRect().bottom + 0.5,
                    labelX: cr.left,
                    valueRight: ir.right,
                  };
                });
                return { shellH: shell.getBoundingClientRect().height, pairs };
              });
            });
            for (const g of unitGeom) {
              for (const p of g.pairs) {
                expect(p.sameRowOverlap, `${tier}@${width} unit same row`).toBe(true);
                expect(p.centerDelta).toBeLessThanOrEqual(4);
                expect(p.panelInsideShell).toBe(true);
              }
            }
            expect(unitGeom[0]!.shellH).toBeCloseTo(224, 0); // h-56 unchanged fixed tier
            expect(unitGeom[1]!.shellH).toBeCloseTo(176, 0); // h-44 compact unchanged

            // Real keyboard typing into converter recomputes live value
            await page.evaluate(() => {
              document
                .querySelector('[data-unit-wrap="full"] input[inputmode="decimal"]')!
                .scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
            });
            const inRect = await page.evaluate(() => {
              const r = document
                .querySelector('[data-unit-wrap="full"] input[inputmode="decimal"]')!
                .getBoundingClientRect();
              return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
            });
            await page.mouse.click(inRect.x, inRect.y);
            await page.keyboard.press("End");
            await page.keyboard.type("5");
            await new Promise((r) => setTimeout(r, 120));
            const typedState = await page.evaluate(() => {
              const wrap = document.querySelector('[data-unit-wrap="full"]')!;
              const inp = wrap.querySelector('input[inputmode="decimal"]') as HTMLInputElement;
              return {
                value: inp.value,
                text: Array.from(wrap.querySelectorAll("p"))
                  .map((p) => p.textContent)
                  .join("|"),
              };
            });
            expect(typedState.value).toBe("105");
            expect(typedState.text).toContain("65");

            if (EVIDENCE_DIR) {
              mkdirSync(EVIDENCE_DIR, { recursive: true });
              await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }));
              await page.screenshot({ path: join(EVIDENCE_DIR, `harness-${tier}-${width}-top.png`) });
            }
            expect(errors, `${tier}@${width} harness errors`).toEqual([]);
          } finally {
            await page.close();
          }
        }
      }
    },
    180_000,
  );

  it.skipIf(!browserPath)(
    "live routes #/ai/tool-views, #/ai/overview, #/results/answers and #/results/row pass 1440/390 × light/dark/black",
    async () => {
      for (const width of [1440, 390]) {
        for (const tier of ["light", "dark", "black"] as const) {
          // 1. ai/tool-views collapsed + expanded + rail
          {
            const { page, errors } = await openRoutePage("ai/tool-views", tier, width);
            await page.waitForSelector("main .min-h-6.w-full", { timeout: 20000 });
            const collapsed = await page.evaluate(() => {
              const main = document.querySelector("main")!;
              const mono = Array.from(main.querySelectorAll("span.font-mono")).map((s) => s.textContent?.trim() ?? "");
              return {
                joined: mono.filter((t) => /\d+s\d+ms/.test(t)),
                has10_25: mono.some((t) => t.includes("10.25s")),
                has253: mono.some((t) => t.includes("253ms") || t.includes("812ms")),
                overflowX: document.documentElement.scrollWidth > window.innerWidth,
              };
            });
            expect(collapsed.joined).toEqual([]);
            expect(collapsed.has10_25).toBe(true);
            expect(collapsed.has253).toBe(true);
            expect(collapsed.overflowX).toBe(false);

            await page.evaluate(() => {
              const btn = Array.from(document.querySelectorAll("button")).find((b) =>
                b.textContent?.includes("Expand all tool bodies"),
              );
              btn?.click();
            });
            await new Promise((r) => setTimeout(r, 500));
            const expanded = await page.evaluate(() => {
              const orphan = Array.from(document.querySelectorAll<HTMLElement>("main .grid")).filter((g) => {
                const kids = Array.from(g.children).filter((k) => k.getBoundingClientRect().height > 20);
                if (kids.length !== 4) return false;
                const tops = [...new Set(kids.map((k) => Math.round(k.getBoundingClientRect().top)))];
                if (tops.length !== 2) return false;
                return kids.filter((k) => Math.round(k.getBoundingClientRect().top) === tops[0]).length === 3;
              });
              const thickBars = Array.from(document.querySelectorAll<HTMLElement>("main li")).filter(
                (li) => parseFloat(getComputedStyle(li).borderInlineStartWidth) >= 2,
              );
              const decRows = Array.from(document.querySelectorAll<HTMLElement>("[data-decision-gauge]"))
                .map((m) => m.parentElement as HTMLElement)
                .filter((p) => p.querySelector(".mt-1.flex"));
              return {
                orphanCount: orphan.length,
                thickBarCount: thickBars.length,
                overflowX: document.documentElement.scrollWidth > window.innerWidth,
                decScoreOnce: decRows.every((r) => {
                  const text = r.textContent ?? "";
                  return !text.includes("Threshold") && (text.match(/\d+%/g) ?? []).length === 1;
                }),
              };
            });
            expect(expanded.orphanCount).toBe(0);
            expect(expanded.thickBarCount).toBe(0);
            expect(expanded.overflowX).toBe(false);
            expect(expanded.decScoreOnce).toBe(true);

            if (EVIDENCE_DIR) {
              mkdirSync(EVIDENCE_DIR, { recursive: true });
              await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
              await page.screenshot({ path: join(EVIDENCE_DIR, `route-tool-views-expanded-${tier}-${width}.png`) });
              await page.evaluate(() => {
                const sec = document.querySelector("[data-decision-gauge]");
                sec?.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
              });
              await page.screenshot({ path: join(EVIDENCE_DIR, `route-tool-views-rail-${tier}-${width}.png`) });
            }
            expect(errors, `tool-views ${tier}@${width}`).toEqual([]);
            await page.close();
          }

          // 2. ai/overview
          {
            const { page, errors } = await openRoutePage("ai/overview", tier, width);
            await page.waitForSelector("#ai-answer-card h2", { timeout: 20000 });
            await page.waitForSelector("#ai-answer-card [data-citation-marker]", { timeout: 20000 });
            const info = await page.evaluate(() => {
              const card = document.getElementById("ai-answer-card")!;
              const chips = Array.from(card.querySelectorAll<HTMLElement>("[data-citation-marker]"));
              return {
                outerLabelPresent:
                  document.body.textContent?.includes("OverviewCard + OverviewTrigger — replay") ?? false,
                h2Count: card.querySelectorAll("h2").length,
                h2Text: card.querySelector("h2")?.textContent,
                overflowX: document.documentElement.scrollWidth > window.innerWidth,
                chipFonts: chips.map((c) => getComputedStyle(c).fontSize),
              };
            });
            expect(info.outerLabelPresent).toBe(false);
            expect(info.h2Count).toBe(1);
            expect(info.h2Text).toBe("AI Overview");
            expect(info.overflowX).toBe(false);
            for (const f of info.chipFonts) expect(f).toBe("12px");

            if (EVIDENCE_DIR) {
              mkdirSync(EVIDENCE_DIR, { recursive: true });
              await page.evaluate(() =>
                document
                  .getElementById("ai-answer-card")!
                  .scrollIntoView({ block: "start", behavior: "instant" as ScrollBehavior }),
              );
              await page.screenshot({ path: join(EVIDENCE_DIR, `route-overview-${tier}-${width}.png`) });
            }
            expect(errors, `overview ${tier}@${width}`).toEqual([]);
            await page.close();
          }

          // 3. results/answers (unit converter on live route)
          {
            const { page, errors } = await openRoutePage("results/answers", tier, width);
            await page.waitForSelector('input[inputmode="decimal"]', { timeout: 20000 });
            const unitLive = await page.evaluate(() => {
              const inputs = Array.from(document.querySelectorAll<HTMLInputElement>('input[inputmode="decimal"]'));
              return {
                allSameRow: inputs.every((inp) => {
                  const row = inp.parentElement as HTMLElement;
                  const combo = row.querySelector<HTMLElement>('[role="combobox"]')!;
                  const cr = combo.getBoundingClientRect();
                  const ir = inp.getBoundingClientRect();
                  return ir.top < cr.bottom - 4 && cr.top < ir.bottom;
                }),
                overflowX: document.documentElement.scrollWidth > window.innerWidth,
              };
            });
            expect(unitLive.allSameRow).toBe(true);
            expect(unitLive.overflowX).toBe(false);

            if (EVIDENCE_DIR) {
              mkdirSync(EVIDENCE_DIR, { recursive: true });
              await page.evaluate(() =>
                document
                  .querySelector('input[inputmode="decimal"]')!
                  .scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior }),
              );
              await page.screenshot({ path: join(EVIDENCE_DIR, `route-results-answers-unit-${tier}-${width}.png`) });
            }
            expect(errors, `results/answers ${tier}@${width}`).toEqual([]);
            await page.close();
          }
        }
      }

      // Representative results row route stays flat (no optical backgrounds)
      {
        const { page, errors } = await openRoutePage("results/row", "light", 1440);
        const flat = await page.evaluate(() => {
          const cards = Array.from(document.querySelectorAll<HTMLElement>("main .scroll-mt-32"));
          return {
            count: cards.length,
            nonFlat: cards.filter(
              (c) => getComputedStyle(c).backgroundImage !== "none" || c.classList.contains("paper-optics"),
            ).length,
          };
        });
        expect(flat.count).toBeGreaterThan(0);
        expect(flat.nonFlat).toBe(0);
        expect(errors).toEqual([]);
        await page.close();
      }
    },
    240_000,
  );
});
