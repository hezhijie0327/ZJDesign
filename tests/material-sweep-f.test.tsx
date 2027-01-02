import { readFileSync } from "node:fs";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { MultiSteps } from "../src/ai/calls/views/MultiSteps.tsx";
import { AnswerValue } from "../src/ai/cards/AnswerValue.tsx";
import { PageTabs } from "../src/ai/mirror/mirrorParts.tsx";
import { PlanList } from "../src/ai/PlanList.tsx";
import { DecisionsCard } from "../src/ai/rail/DecisionsCard.tsx";
import { ActiveStructureCard } from "../src/ai/rail/structureCards.tsx";
import type { AiSearchCall, AiSearchOutline } from "../src/ai/types.ts";
import { ChatTodoProgress } from "../src/chat/ChatTodoProgress/ChatTodoProgress.tsx";
import { ContextMeter } from "../src/chat/ContextMeter/ContextMeter.tsx";
import { RunStatusStrip } from "../src/chat/RunStatusStrip/RunStatusStrip.tsx";
import { SendButton } from "../src/chat/SendButton/SendButton.tsx";
import { Anchor } from "../src/elements/Anchor/Anchor.tsx";
import { CapChip } from "../src/elements/CapList/CapChip.tsx";
import { CapMoreButton } from "../src/elements/CapList/CapMoreButton.tsx";
import { List } from "../src/elements/List/List.tsx";
import { Rate } from "../src/elements/Rate/Rate.tsx";
import { Tree } from "../src/elements/Tree/Tree.tsx";
import { Upload } from "../src/elements/Upload/Upload.tsx";
import { asAiTranslate, LocaleProvider, translateZj } from "../src/i18n/context.tsx";
import { AgendaCard } from "../src/matter/AgendaCard/AgendaCard.tsx";
import { LineChart } from "../src/matter/Charts/LineChart.tsx";
import { Tracker } from "../src/matter/Charts/Tracker.tsx";
import { StockAnswer } from "../src/results/answers/StockAnswer.tsx";
import { UnitConverterAnswer } from "../src/results/answers/UnitConverterAnswer.tsx";
import { CopyValueRow } from "../src/results/CopyValueRow.tsx";
import { RESULT_CARD } from "../src/results/cardParts.tsx";
import { FoldedChips } from "../src/results/FoldedChips.tsx";
import { PackageGrid } from "../src/results/PackageGrid.tsx";
import { ResultRow } from "../src/results/ResultRow.tsx";
import { TileCell } from "../src/results/tileParts.tsx";
import type { AnswerData, ResultItem } from "../src/results/types.ts";
import { LIST_ROW } from "../src/styles/fragments.ts";

afterEach(() => {
  cleanup();
});

function renderEn(ui: ReactElement) {
  return render(
    <LocaleProvider locale="en" syncDocumentLang={false}>
      {ui}
    </LocaleProvider>,
  );
}

describe("Agent F sweep: fixed-slot crossfades and mechanical/chromatic track separation", () => {
  it("Rate keeps chromatic color/fill tracks on ease-standard and spring scale only on the wrapper", () => {
    const { container } = renderEn(<Rate label="Score" defaultValue={2} />);
    const stars = [...container.querySelectorAll("span[aria-hidden='true']")].filter((el) =>
      el.classList.contains("inline-flex"),
    );
    expect(stars).toHaveLength(5);
    for (const star of stars) {
      const svg = star.querySelector("svg")!;
      expect(svg.getAttribute("class")).toContain("transition-colors");
      expect(svg.getAttribute("class")).toContain("ease-standard");
      expect(svg.getAttribute("class")).not.toContain("ease-spring");
      expect(svg.getAttribute("class")).toContain("size-4");
    }

    fireEvent.pointerEnter(stars[4]!, { clientX: 10, clientY: 10 });
    expect(stars[4]!.className).toContain("scale-110");
    expect(stars[4]!.className).toContain("ease-spring");
    expect(stars[4]!.querySelector("svg")!.getAttribute("class")).not.toContain("ease-spring");

    const ro = renderEn(<Rate label="RO" readOnly defaultValue={1} />);
    const roStar = ro.container.querySelector("span.inline-flex")!;
    fireEvent.pointerEnter(roStar);
    expect(roStar.className).not.toContain("scale-110");
  });

  it("Tree rotates ONE mounted ChevronRight across expand/collapse (RTL mirror + transition classes preserved)", () => {
    const { container } = renderEn(
      <Tree label="Files" nodes={[{ id: "dir", label: "src", children: [{ id: "leaf", label: "index.ts" }] }]} />,
    );
    const row = screen.getByRole("treeitem", { name: "src" });
    expect(row.getAttribute("aria-expanded")).toBe("false");
    expect(row.className).toContain("dur-fast");
    expect(row.className).toContain("ease-standard");
    const chevBefore = row.querySelector("svg.lucide-chevron-right") as SVGElement;
    expect(chevBefore).not.toBeNull();
    expect(chevBefore.getAttribute("class")).not.toContain("rotate-90");
    expect(chevBefore.getAttribute("class")).toContain("rtl:-scale-x-100");
    expect(chevBefore.getAttribute("class")).toContain("transition-transform");
    expect(chevBefore.getAttribute("class")).toContain("dur-base");

    fireEvent.click(row);
    expect(row.getAttribute("aria-expanded")).toBe("true");
    const chevAfter = row.querySelector("svg.lucide-chevron-right") as SVGElement;
    expect(chevAfter).toBe(chevBefore);
    expect(chevAfter.getAttribute("class")).toContain("rotate-90");
    expect(row.querySelector("svg.lucide-chevron-down")).toBeNull();
    expect(container.querySelector('[role="group"]')).not.toBeNull();
  });

  it("ChatTodoProgress crossfades row status glyphs in a fixed slot while header keeps one svg", () => {
    const items = [
      { id: "t1", text: "Collect references", status: "completed" as const },
      { id: "t2", text: "Draft outline", status: "processing" as const },
      { id: "t3", text: "Polish summary", status: "todo" as const },
    ];
    const { container, rerender } = renderEn(<ChatTodoProgress items={items} defaultOpen />);
    const group = container.querySelector('[role="group"]')!;
    expect(group.querySelector("button")!.querySelectorAll("svg")).toHaveLength(1);

    const lis = [...group.querySelectorAll("li")];
    expect(lis).toHaveLength(3);
    for (const li of lis) {
      const slot = li.querySelector("span.relative.size-3\\.5") as HTMLElement;
      expect(slot).not.toBeNull();
      const svgs = [...slot.querySelectorAll("svg")];
      expect(svgs).toHaveLength(3);
      for (const svg of svgs) {
        expect(svg.getAttribute("class")).toContain("transition-[opacity,scale]");
        expect(svg.getAttribute("class")).toContain("ease-standard");
      }
      const visible = svgs.filter((s) => s.getAttribute("class")?.includes("opacity-100"));
      expect(visible).toHaveLength(1);
      expect(visible[0]!.getAttribute("class")).toContain("scale-100");
    }

    const firstCheckBefore = lis[0]!.querySelector("svg.lucide-circle-check")!;
    rerender(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <ChatTodoProgress
          items={items.map((it, i) => (i === 0 ? { ...it, status: "todo" as const } : it))}
          defaultOpen
        />
      </LocaleProvider>,
    );
    const firstSlotAfter = container.querySelectorAll("li")[0]!.querySelector("span.relative.size-3\\.5")!;
    const firstCheckAfter = firstSlotAfter.querySelector("svg.lucide-circle-check")!;
    expect(firstCheckAfter).toBe(firstCheckBefore);
    expect(firstCheckAfter.getAttribute("class")).toContain("opacity-0");
    expect(firstCheckAfter.getAttribute("class")).toContain("scale-50");
  });

  it("ActiveStructureCard crossfades disc states with native status palette and never leaves animate-ping on settled", () => {
    const outline: AiSearchOutline = {
      title: "Outline",
      sections: [{ id: "s1", title: "Sec one", status: "writing" }],
    };
    const settled = renderEn(<ActiveStructureCard deck={false} outline={outline} />);
    expect(settled.container.querySelector(".animate-ping")).toBeNull();
    expect(settled.container.querySelector(".animate-spin")).toBeNull();
    const disc = settled.container.querySelector("li > span")!;
    expect(disc.className).toContain("transition-[background-color,border-color,color]");
    expect(disc.className).toContain("ease-standard");

    settled.rerender(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <ActiveStructureCard deck={false} live outline={outline} />
      </LocaleProvider>,
    );
    expect(settled.container.querySelector(".animate-ping")).not.toBeNull();
    const liveDisc = settled.container.querySelector("li > span")!;
    expect(liveDisc.className).toContain("bg-accent-soft");
    expect(liveDisc.className).toContain("text-accent");
    expect(liveDisc.querySelectorAll("svg.lucide-check")).toHaveLength(1);
  });

  it("PlanList keeps fold active solid-amber DNA with monotonic color fade and fixed rail slot geometry", () => {
    const { container } = renderEn(
      <PlanList
        density="fold"
        items={[
          { title: "A", status: "active" },
          { title: "B", status: "done" },
        ]}
      />,
    );
    const discs = [...container.querySelectorAll("li > div > span.rounded-full")];
    expect(discs[0]!.className).toContain("bg-accent-strong");
    expect(discs[0]!.className).toContain("text-accent-contrast");
    expect(discs[0]!.className).toContain("transition-[background-color,border-color,color]");
    expect(discs[0]!.className).toContain("ease-standard");
    expect(discs[0]!.className).not.toContain("transition-transform");
    expect(discs[1]!.className).toContain("bg-ok-soft");
    expect(discs[1]!.querySelector("svg.lucide-check")!.getAttribute("class")).toContain("opacity-100");

    const rail = renderEn(
      <PlanList density="rail" live={false} items={[{ title: "Subtask", status: "pending" }]} showMeter={false} />,
    );
    const slotBefore = rail.container.querySelector("li span.relative.grid.size-3\\.5") as HTMLElement;
    expect(slotBefore).not.toBeNull();
    expect(slotBefore.getAttribute("class")).toContain("size-3.5");
    rail.rerender(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <PlanList density="rail" live={false} items={[{ title: "Subtask", status: "done" }]} showMeter={false} />
      </LocaleProvider>,
    );
    const slotAfter = rail.container.querySelector("li span.relative.grid.size-3\\.5") as HTMLElement;
    expect(slotAfter.getAttribute("class")).toBe(slotBefore.getAttribute("class"));
    expect(rail.container.querySelector(".animate-ping")).toBeNull();
  });

  it("MultiSteps crossfades step status glyphs in fixed slot without remounting glyph nodes", () => {
    const call = {
      tool: "browse",
      q: "multi",
      status: "ok",
      args: { action: "multi", steps: [{ action: "open", url: "https://a.example" }] },
      steps: [{ url: "https://a.example", title: "A", text: "body", status: "ok" }],
      feed: "1. open: ok",
    } as unknown as AiSearchCall;
    const { container, rerender } = renderEn(<MultiSteps call={call} t={asAiTranslate(translateZj("en"))} />);
    const slot = container.querySelector("ol > li > span.relative.size-3") as HTMLElement;
    expect(slot).not.toBeNull();
    const checkBefore = slot.querySelector("svg.lucide-check")!;
    expect(checkBefore.getAttribute("class")).toContain("opacity-100");
    expect(checkBefore.getAttribute("class")).toContain("transition-[opacity,scale]");

    rerender(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <MultiSteps
          call={
            {
              ...call,
              steps: [{ url: "https://a.example", title: "A", text: "body", status: "error", errors: [] }],
            } as unknown as AiSearchCall
          }
          t={asAiTranslate(translateZj("en"))}
        />
      </LocaleProvider>,
    );
    const checkAfter = container.querySelector("ol > li > span.relative.size-3 svg.lucide-check")!;
    expect(checkAfter).toBe(checkBefore);
    expect(checkAfter.getAttribute("class")).toContain("opacity-0");
  });

  it("AnswerValue choice crossfades fixed leading Check slot and Meter color fill without layout shift", () => {
    const { container } = renderEn(
      <AnswerValue answer={{ type: "choice", choice: "yes", probabilities: { yes: 0.8, no: 0.2 } }} />,
    );
    const rows = [...container.querySelectorAll(".mt-1\\.5.space-y-1 > div")];
    expect(rows).toHaveLength(2);
    const checks = [...container.querySelectorAll("svg.lucide-check")];
    expect(checks).toHaveLength(2);
    for (const c of checks) {
      expect(c.getAttribute("class")).toContain("transition-[opacity,scale]");
      expect(c.getAttribute("class")).toContain("ease-standard");
      expect(c.parentElement!.className).toContain("inline-block");
      expect(c.parentElement!.className).toContain("size-3");
    }
    expect(checks[0]!.getAttribute("class")).toContain("opacity-100");
    expect(checks[1]!.getAttribute("class")).toContain("opacity-0");
    const meterFill = container.querySelector('[role="meter"] > span')!;
    expect(meterFill.className).toContain("transition-[transform,background-color]");
    expect(meterFill.className).toContain("ease-standard");
    expect(meterFill.className).toContain("bg-accent-strong");
  });

  it("DecisionsCard ScoreGauge crossfades fill color with scaleX and StatusGlyph crossfades in fixed slot", () => {
    const decision = {
      purpose: "evidence",
      target: "Source reliability",
      view: {
        version: 1 as const,
        outcome: "pass",
        items: [
          {
            key: "s1",
            label: "Source 1",
            kind: "noul" as const,
            score: 0.88,
            value: 0.88,
            threshold: 0.45,
            polarity: "positive" as const,
            status: "pass" as const,
          },
        ],
      },
    };
    const { container } = renderEn(<DecisionsCard decisions={[decision]} />);
    const gauge = container.querySelector("[data-decision-gauge]")!;
    const fill = gauge.querySelector("span")!;
    expect(fill.className).toContain("bg-ok");
    expect(fill.className).toContain("transition-[transform,background-color]");
    expect(fill.className).toContain("ease-standard");

    const rowButton = [...container.querySelectorAll('button[aria-expanded="false"]')][0]!;
    fireEvent.click(rowButton);
    const itemRoot = container.querySelector("[data-decision-item]")!;
    expect(itemRoot).not.toBeNull();
    const glyphSlot = itemRoot.querySelector("div.flex.items-start > span.relative.grid") as HTMLElement;
    expect(glyphSlot).not.toBeNull();
    const svgs = [...glyphSlot.querySelectorAll("svg")];
    expect(svgs).toHaveLength(3);
    for (const s of svgs) expect(s.getAttribute("class")).toContain("transition-[opacity,scale]");
    expect(svgs.filter((s) => s.getAttribute("class")?.includes("opacity-100"))).toHaveLength(1);
  });
});

describe("Agent F sweep: capillary connectors, progress fills and smooth selection continuity", () => {
  it("Anchor keeps accent hue constant and glides active bar via scale-y instead of color swap", () => {
    const { container } = renderEn(
      <Anchor
        items={[
          { id: "a", label: "First" },
          { id: "b", label: "Second" },
        ]}
        label="Sections"
      />,
    );
    const links = [...container.querySelectorAll("a")];
    expect(links[0]!.getAttribute("aria-current")).toBe("location");
    const bars = links.map((a) => a.querySelector("span[aria-hidden='true']") as HTMLElement);
    for (const bar of bars) {
      expect(bar.className).toContain("bg-accent-strong");
      expect(bar.className).toContain("transition-[scale,opacity]");
      expect(bar.className).not.toContain("bg-transparent");
    }
    expect(bars[0]!.className).toContain("scale-y-100");
    expect(bars[1]!.className).toContain("scale-y-0");
  });

  it("AgendaCard keeps left accent bar mounted and crossfades soft accent ground + scale-y bar", () => {
    const { container, rerender } = renderEn(
      <AgendaCard
        slots={[
          { time: "09:00", title: "Talk", active: true },
          { time: "10:00", title: "Break" },
        ]}
      />,
    );
    const items = [...container.querySelectorAll("li")];
    const activeBar = items[0]!.querySelector("span[aria-hidden='true']")!;
    const idleBar = items[1]!.querySelector("span[aria-hidden='true']")!;
    expect(activeBar.getAttribute("class")).toContain("scale-y-100");
    expect(idleBar.getAttribute("class")).toContain("scale-y-0");
    expect(idleBar.getAttribute("class")).toContain("transition-[scale,opacity]");
    expect(items[0]!.className).toContain("bg-accent-soft");
    expect(items[0]!.className).toContain("relative");

    rerender(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <AgendaCard
          slots={[
            { time: "09:00", title: "Talk" },
            { time: "10:00", title: "Break", active: true },
          ]}
        />
      </LocaleProvider>,
    );
    const itemsAfter = [...container.querySelectorAll("li")];
    expect(itemsAfter[1]!.querySelector("span[aria-hidden='true']")).toBe(idleBar);
    expect(idleBar.getAttribute("class")).toContain("scale-y-100");
  });

  it("ContextMeter single-ratio bar fills with compositor scaleX (never width animation) and ring stroke crossfades", () => {
    const { container, rerender } = renderEn(<ContextMeter used={50} max={100} />);
    const strip = container.querySelector('div[aria-hidden="true"]')!;
    const fill = strip.firstElementChild as HTMLElement;
    expect(fill.style.width).toBe("");
    expect(fill.style.transform).toBe("scaleX(0.5)");
    expect(fill.className).toContain("origin-left");
    expect(fill.className).toContain("transition-transform");
    expect(fill.className).toContain("ease-standard");

    const ringArc = [...container.querySelectorAll("circle")].find((c) =>
      c.getAttribute("class")?.includes("stroke-accent-strong"),
    )!;
    expect(ringArc.getAttribute("class")).toContain("transition-[stroke-dashoffset,stroke]");
    expect(ringArc.getAttribute("class")).toContain("ease-standard");

    rerender(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <ContextMeter used={92} max={100} />
      </LocaleProvider>,
    );
    expect(strip.firstElementChild).toBe(fill);
    expect(fill.style.transform).toBe("scaleX(0.92)");
    expect(fill.className).toContain("bg-danger");
  });

  it("ResultRow and TileCell crossfade hotkey selection ring + surface over constant 1px ring geometry", () => {
    const rr = render(
      <ResultRow index={0} selected={false}>
        <span>Row</span>
      </ResultRow>,
    );
    const rrBox = rr.container.firstElementChild as HTMLElement;
    expect(rrBox.dataset.hotkeyIndex).toBe("0");
    expect(rrBox.className).toContain("ring-1");
    expect(rrBox.className).toContain("ring-accent-strong/0");
    expect(rrBox.className).toContain("transition-[background-color,box-shadow]");
    rr.rerender(
      <ResultRow index={0} selected>
        <span>Row</span>
      </ResultRow>,
    );
    expect(rr.container.firstElementChild).toBe(rrBox);
    expect(rrBox.className).toContain("ring-accent-strong");
    expect(rrBox.className).not.toContain("ring-accent-strong/0");

    const tc = render(
      <TileCell hotkeyIndex={2} selected={1}>
        <span>Tile</span>
      </TileCell>,
    );
    const article = tc.container.querySelector("article")!;
    expect(article.className).toContain("ring-1");
    expect(article.className).toContain("ring-accent-strong/0");
    expect(article.className).toContain("transition-[background-color,box-shadow]");
    expect(article.className).not.toContain("shadow-card");
  });

  it("RESULT_CARD stays flat (no optics/shadow/lift) with token hover wash track", () => {
    expect(RESULT_CARD).toContain("bg-surface");
    expect(RESULT_CARD).toContain("transition-colors");
    expect(RESULT_CARD).toContain("dur-fast");
    expect(RESULT_CARD).toContain("ease-standard");
    for (const banned of ["paper-optics", "shadow-card", "card-lift", "card-sheen", "transition-all"]) {
      expect(RESULT_CARD).not.toContain(banned);
    }
  });
});

describe("Agent F sweep: press-motion integrity, variant DNA and contrast-safe hover families", () => {
  it("CopyValueRow keeps hover reveal on wrapper so inner CopyButton retains press-motion, and root has group", () => {
    const { container } = renderEn(
      <CopyValueRow value="abc">
        <span>Content</span>
      </CopyValueRow>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.classList.contains("group")).toBe(true);
    expect(root.classList.contains("group/copy")).toBe(true);
    const btn = root.querySelector("button")!;
    const wrapper = btn.parentElement as HTMLElement;
    expect(wrapper).not.toBe(root);
    expect(wrapper.className).toContain("transition-opacity");
    expect(wrapper.className).toContain("ease-standard");
    expect(btn.className).toContain("press-motion");
    expect(btn.className).not.toContain("transition-opacity");
  });

  it("UnitConverterAnswer keeps CopyButton as direct row child (pinned by wave2 clarity geometry) and smooth input ring", () => {
    const data = {
      kind: "unit_conversion" as const,
      from_unit: "m",
      to_unit: "cm",
      from_value: "1",
      to_value: "100",
      units: [
        { symbol: "m", to_si: 1 },
        { symbol: "cm", to_si: 0.01 },
      ],
    };
    const { container } = renderEn(<UnitConverterAnswer data={data} />);
    const copyBtn = container.querySelector('button[aria-label="Copy"]') as HTMLButtonElement;
    expect(copyBtn).not.toBeNull();
    const toRow = copyBtn.parentElement as HTMLElement;
    expect(toRow.querySelector('p[dir="ltr"].font-semibold')).not.toBeNull();
    expect(toRow.querySelector('[role="combobox"]')).not.toBeNull();
    expect(
      [...toRow.children].filter((el) => el.tagName === "BUTTON" && el.getAttribute("role") !== "combobox"),
    ).toEqual([copyBtn]);
    expect(copyBtn.className).toContain("transition-opacity");
    expect(copyBtn.className).toContain("ease-standard");
    expect(copyBtn.className).not.toContain("transition-all");
    const input = container.querySelector("input")!;
    expect(input.className).toContain("transition-[box-shadow]");
    expect(input.className).toContain("ease-standard");
  });

  it("StockAnswer glides crosshair overlays on token tracks and keeps solid amber range pill DNA", () => {
    const answer: Extract<AnswerData, { template: "answer/stock.html" }> = {
      template: "answer/stock.html",
      answer: "",
      engine: "stock_quote",
      url: "",
      data: {
        kind: "stock",
        symbol: "TEST",
        name: "Test Corp",
        market: "US",
        exchange: "NASDAQ",
        currency: "USD",
        price: 101,
        previous_close: 100,
        change: 1,
        change_percent: 1,
        open: 100,
        high: 102,
        low: 99,
        pe: null,
        market_cap: null,
        week52_high: null,
        week52_low: null,
        avg_volume: null,
        as_of_date: "",
        as_of_time: "",
        ranges: {
          "1D": {
            labels: ["t1", "t2", "t3", "t4"],
            candles: [
              [100, 101, 99, 100, 10],
              [100, 102, 99, 101, 12],
              [101, 103, 100, 102, 14],
              [102, 104, 101, 103, 16],
            ],
          },
        },
        range_bounds: {},
      },
    };
    const { container } = renderEn(<StockAnswer answer={answer} />);
    const activeRange = screen.getByText("1D").closest("button")!;
    expect(activeRange.getAttribute("aria-pressed")).toBe("true");
    expect(activeRange.className).toContain("bg-accent-strong");
    expect(activeRange.className).toContain("text-accent-contrast");
    expect(activeRange.className).toContain("press-motion");

    const slider = screen.getByRole("slider");
    Object.defineProperty(slider, "getBoundingClientRect", {
      configurable: true,
      value: () => ({ left: 0, top: 0, width: 300, height: 100, right: 300, bottom: 100 }),
    });
    fireEvent.pointerMove(slider, { clientX: 10 });
    const crossLine = container.querySelector('div.border-dashed.border-ink-3\\/60[class*="inset-y-0"]') as HTMLElement;
    expect(crossLine).not.toBeNull();
    expect(crossLine.className).toContain("transition-[left]");
    const leftBefore = crossLine.style.left;

    fireEvent.pointerMove(slider, { clientX: 290 });
    const crossLineAfter = container.querySelector(
      'div.border-dashed.border-ink-3\\/60[class*="inset-y-0"]',
    ) as HTMLElement;
    expect(crossLineAfter).toBe(crossLine);
    expect(crossLineAfter.style.left).not.toBe(leftBefore);

    const copyBtn = container.querySelector('button[aria-label="Copy"]') as HTMLButtonElement;
    expect(copyBtn.className).toContain("press-motion");
    expect(copyBtn.className).not.toContain("transition-opacity");
  });

  it("PackageGrid homepage circle keeps accent-soft DNA with AA-safe tonal hover + press-motion (no contrast inversion)", () => {
    const result = {
      template: "packages",
      url: "https://example.com/pkg",
      title_html: "Pkg",
      title_text: "Pkg",
      content_html: "",
      content_text: "",
      engines: ["pypi"],
      category: "packages",
      priority: "",
      homepage: "https://example.com",
      source_code_url: "https://github.com/example/pkg",
    } as unknown as ResultItem;
    renderEn(<PackageGrid results={[result]} globals={{ results_on_new_tab: true } as never} />);
    const home = screen.getByRole("link", { name: /homepage/i }) as HTMLAnchorElement;
    const repo = screen.getByRole("link", { name: /repository/i }) as HTMLAnchorElement;
    expect(home.className).toContain("bg-accent-soft");
    expect(home.className).toContain("text-accent");
    expect(home.className).toContain("hover:text-accent-hover");
    expect(home.className).not.toContain("hover:bg-accent-strong");
    expect(home.className).not.toContain("text-accent-contrast");
    expect(home.className).toContain("press-motion");
    expect(home.className).not.toContain("transition-colors");
    expect(repo.className).toContain("bg-surface-2");
    expect(repo.className).toContain("press-motion");
  });

  it("CapList chips carry press-motion and FoldedChips keeps ONE button node across expand/collapse", () => {
    render(<CapChip expanded={false} hidden={3} onToggle={() => {}} />);
    render(<CapMoreButton expanded={false} hidden={3} onToggle={() => {}} />);
    for (const b of screen.getAllByRole("button")) {
      expect(b.className).toContain("press-motion");
    }
    cleanup();

    const origClientWidth = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "clientWidth");
    const origRect = HTMLElement.prototype.getBoundingClientRect;
    Object.defineProperty(HTMLElement.prototype, "clientWidth", { configurable: true, get: () => 100 });
    HTMLElement.prototype.getBoundingClientRect = () =>
      ({ width: 48, height: 20, left: 0, top: 0, right: 48, bottom: 20, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
    try {
      const chips = ["t0", "t1", "t2", "t3", "t4", "t5", "t6", "t7"].map((label) => <span key={label}>{label}</span>);
      render(<FoldedChips>{chips}</FoldedChips>);
      const toggleBefore = screen.getAllByRole("button").at(-1) as HTMLButtonElement;
      expect(toggleBefore.getAttribute("aria-expanded")).toBe("false");
      expect(toggleBefore.className).toContain("press-motion");
      toggleBefore.focus();
      fireEvent.click(toggleBefore);

      const expandedBtn = document.querySelector('button[aria-expanded="true"]') as HTMLButtonElement;
      expect(expandedBtn).not.toBeNull();
      expect(expandedBtn).toBe(toggleBefore);
      expect(document.activeElement).toBe(toggleBefore);
    } finally {
      if (origClientWidth) Object.defineProperty(HTMLElement.prototype, "clientWidth", origClientWidth);
      HTMLElement.prototype.getBoundingClientRect = origRect;
    }
  });

  it("List keeps hover wash on interactive rows only while passive rows opt out", () => {
    const { container } = render(
      <List
        items={[
          { id: "1", title: "Interactive", onClick: () => {} },
          { id: "2", title: "Passive" },
        ]}
      />,
    );
    const btn = screen.getByRole("button", { name: "Interactive" });
    const passiveDiv = screen.getByText("Passive").closest("div")!;
    expect(btn.className).toContain("hover:bg-surface-2");
    expect(btn.className).toContain("dur-fast");
    expect(btn.className).toContain("ease-standard");
    expect(LIST_ROW).toContain("transition-colors");
    expect(passiveDiv.className).toContain("hover:bg-transparent");
    expect(passiveDiv.getAttribute("role")).toBeNull();
    void container;
  });

  it("Upload crossfades dropzone ground/border and lifts cloud icon in active accent-soft DNA", () => {
    render(<Upload label="Drop files" onFiles={() => {}} hint="Drop here" />);
    const zone = screen.getByRole("button", { name: "Drop files" });
    expect(zone.className).toContain("transition-[background-color,border-color,box-shadow]");
    expect(zone.className).not.toContain("transition-all");
    expect(zone.className).toContain("ease-standard");
    const icon = zone.querySelector("svg")!;
    expect(icon.getAttribute("class")).toContain("text-ink-3");

    fireEvent.dragOver(zone);
    expect(zone.className).toContain("border-accent");
    expect(zone.className).toContain("bg-accent-soft");
    expect(icon.getAttribute("class")).toContain("text-accent");
    expect(icon.getAttribute("class")).toContain("scale-110");

    fireEvent.dragLeave(zone);
    expect(zone.className).toContain("border-line");
    expect(icon.getAttribute("class")).toContain("text-ink-3");
  });

  it("SendButton danger stop restores press-motion detent and split capsule crossfades ground/box-shadow", () => {
    const { container, unmount } = renderEn(<SendButton busy stopTone="danger" />);
    const stopBtn = screen.getByRole("button");
    expect(stopBtn.className).toContain("bg-danger");
    expect(stopBtn.className).toContain("text-on-danger");
    expect(stopBtn.className).toContain("press-motion");
    expect(stopBtn.className).toContain("active:dur-press");
    expect(stopBtn.className).not.toContain("transition-transform");
    unmount();

    renderEn(<SendButton onSend={() => {}} />);
    const sendBtn = screen.getByRole("button", { name: "Send" });
    const capsule = sendBtn.parentElement as HTMLElement;
    expect(capsule.className).toContain("bg-accent-strong");
    expect(capsule.className).toContain("transition-[box-shadow,background-color]");
    expect(sendBtn.className).not.toContain("active:scale");

    const menuTrigger = screen.getByRole("button", { expanded: false });
    const chevBefore = menuTrigger.querySelector("svg")!;
    expect(chevBefore.getAttribute("class")).toContain("transition-transform");
    fireEvent.click(menuTrigger);
    const chevAfter = menuTrigger.querySelector("svg")!;
    expect(chevAfter).toBe(chevBefore);
    expect(chevAfter.getAttribute("class")).toContain("rotate-180");
    void container;
  });

  it("RunStatusStrip interactive variant stays optical glass with press-motion press detent", () => {
    render(<RunStatusStrip onClick={() => {}} phaseLabel="Running tools" />);
    const btn = screen.getByRole("button");
    expect(btn.className).toContain("bg-glass-strong");
    expect(btn.className).toContain("backdrop-blur-glass");
    expect(btn.className).toContain("press-motion");
    expect(btn.className).not.toContain("transition-colors");
  });
});

describe("Agent F sweep: shared navigation rails, PageTabs and chart hover/readout continuity", () => {
  it("PageTabs reveals close action on wrapper opacity track while IconButton keeps press-motion", () => {
    const { container } = renderEn(
      <PageTabs
        onClose={() => {}}
        onPick={() => {}}
        tabs={[
          { active: true, index: 0, title: "First", url: "https://a.example" },
          { active: false, index: 1, title: "Second", url: "https://b.example" },
        ]}
      />,
    );
    const tablist = container.querySelector('[role="tablist"]')!;
    const tabs = tablist.querySelectorAll('button[role="tab"]');
    expect(tabs).toHaveLength(2);
    expect(tabs[0]!.getAttribute("aria-selected")).toBe("true");
    expect(tabs[1]!.getAttribute("aria-selected")).toBe("false");

    const closeButtons = [...tablist.querySelectorAll("button")].filter((b) => b.getAttribute("role") !== "tab");
    expect(closeButtons).toHaveLength(2);
    for (const cb of closeButtons) {
      expect(cb.className).toContain("press-motion");
      expect(cb.className).not.toContain("transition-opacity");
      expect(cb.parentElement!.className).toContain("transition-opacity");
      expect(cb.parentElement!.className).toContain("ease-standard");
    }
    expect(closeButtons[1]!.parentElement!.className).toContain("opacity-0");
    expect(closeButtons[0]!.parentElement!.className).toContain("opacity-100");
  });

  it("LineChart crosshair group and tooltip glide between data indices without remounting", () => {
    const { container } = render(
      <LineChart
        label="Traffic"
        labels={["l0", "l1", "l2", "l3", "l4"]}
        series={[{ name: "Q", values: [10, 20, 15, 30, 25] }]}
      />,
    );
    const svg = container.querySelector("svg")!;
    Object.defineProperty(svg, "getBoundingClientRect", {
      configurable: true,
      value: () => ({ left: 0, top: 0, width: 200, height: 224, right: 200, bottom: 224 }),
    });
    fireEvent.pointerMove(svg, { clientX: 10 });
    const gBefore = svg.querySelector("g.transition-transform") as SVGGElement;
    expect(gBefore).not.toBeNull();
    expect(gBefore.getAttribute("class")).toContain("dur-fast");
    expect(gBefore.getAttribute("class")).toContain("ease-standard");
    expect(gBefore.style.transform).toBe("translateX(0px)");
    const tipBefore = container.querySelector(".shadow-pop.transition-\\[left\\]") as HTMLElement;
    expect(tipBefore).not.toBeNull();
    expect(tipBefore.style.left).toBe("0%");

    fireEvent.pointerMove(svg, { clientX: 180 });
    const gAfter = svg.querySelector("g.transition-transform") as SVGGElement;
    expect(gAfter).toBe(gBefore);
    expect(gAfter.style.transform).toBe("translateX(100px)");
    const tipAfter = container.querySelector(".shadow-pop.transition-\\[left\\]") as HTMLElement;
    expect(tipAfter).toBe(tipBefore);
    expect(tipAfter.style.left).toBe("100%");
  });

  it("Tracker heat cells transition background-color on token dur/ease tracks (never background shorthand)", () => {
    const { container, rerender } = render(<Tracker label="Streak" values={[0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7]} />);
    const grid = container.querySelector(".grid-flow-col.grid-rows-7")!;
    const cellBefore = grid.children[1] as HTMLElement;
    expect(cellBefore.className).toContain("transition-[background-color]");
    expect(cellBefore.className).toContain("dur-base");
    expect(cellBefore.className).toContain("ease-standard");
    const styleBefore = cellBefore.getAttribute("style") ?? "";
    expect(styleBefore).toContain("background-color");
    expect(styleBefore).not.toContain("background:");

    rerender(<Tracker label="Streak" values={[1, 1, 1, 1, 1, 1, 1]} />);
    expect((grid.children[1] as HTMLElement).getAttribute("style")).not.toBe(styleBefore);
  });
});

describe("Agent F sweep: static source hygiene over all touched modules", () => {
  const TOUCHED = [
    "src/elements/Rate/Rate.tsx",
    "src/elements/Tree/Tree.tsx",
    "src/elements/Anchor/Anchor.tsx",
    "src/elements/SideNav/SideNav.tsx",
    "src/elements/Breadcrumb/Breadcrumb.tsx",
    "src/elements/List/List.tsx",
    "src/elements/Upload/Upload.tsx",
    "src/elements/SortableList/SortableList.tsx",
    "src/elements/Table/TableBase.tsx",
    "src/elements/FollowUp/FollowUp.tsx",
    "src/elements/CapList/CapChip.tsx",
    "src/elements/CapList/CapMoreButton.tsx",
    "src/elements/SettingParts/SettingParts.tsx",
    "src/results/cardParts.tsx",
    "src/results/ResultRow.tsx",
    "src/results/tileParts.tsx",
    "src/results/PackageGrid.tsx",
    "src/results/FoldedChips.tsx",
    "src/results/InlineCapChips.tsx",
    "src/results/CopyValueRow.tsx",
    "src/results/answers/UnitConverterAnswer.tsx",
    "src/results/answers/StockAnswer.tsx",
    "src/results/image/ImageResultsGrid.tsx",
    "src/results/image/ImageLightbox.tsx",
    "src/results/Infobox.tsx",
    "src/results/Sidebar.tsx",
    "src/results/answers/WeatherAnswer.tsx",
    "src/results/answers/TranslationsAnswer.tsx",
    "src/results/GroupHeader.tsx",
    "src/results/MixedFlow.tsx",
    "src/results/answers/TimeAnswer.tsx",
    "src/results/cards/VideoCard.tsx",
    "src/chat/ChatTodoProgress/ChatTodoProgress.tsx",
    "src/chat/SendButton/SendButton.tsx",
    "src/chat/RunStatusStrip/RunStatusStrip.tsx",
    "src/chat/ChatToolList.tsx",
    "src/chat/ChatAttachments.tsx",
    "src/chat/ChatSources/ChatSources.tsx",
    "src/chat/ContextMeter/ContextMeter.tsx",
    "src/ai/PlanList.tsx",
    "src/ai/rail/structureCards.tsx",
    "src/ai/rail/DecisionsCard.tsx",
    "src/ai/cards/AnswerValue.tsx",
    "src/ai/render/OverviewTrigger.tsx",
    "src/ai/render/OverviewCard.tsx",
    "src/ai/render/report/DocumentView.tsx",
    "src/ai/calls/rowBase.tsx",
    "src/ai/calls/views/MultiSteps.tsx",
    "src/ai/calls/views/browseParts.tsx",
    "src/ai/calls/views/recallHistory.tsx",
    "src/ai/calls/views/inspectImage.tsx",
    "src/ai/ImagePreviewCard.tsx",
    "src/ai/mirror/SelectableRow.tsx",
    "src/ai/mirror/BrowserTabsPanel.tsx",
    "src/ai/mirror/mirrorParts.tsx",
    "src/ai/mirror/BrowserMirrorSection.tsx",
    "src/ai/ledgerItems.tsx",
    "src/ai/render/AnswerGallery.tsx",
    "src/matter/AgendaCard/AgendaCard.tsx",
    "src/matter/PostList/PostList.tsx",
    "src/matter/PostNav/PostNav.tsx",
    "src/matter/ProjectCard/ProjectCard.tsx",
    "src/matter/RecipeCard/RecipeCard.tsx",
    "src/matter/AgentSkillCard/AgentSkillCard.tsx",
    "src/matter/Charts/Tracker.tsx",
    "src/matter/Charts/LineChart.tsx",
    "src/matter/CommandPalette/CommandPalette.tsx",
    "src/matter/TagGraphCard/TagGraphCard.tsx",
  ];

  it("uses zero transition-all, bare numeric durations, or chromatic ease-spring in touched string literals", () => {
    expect(TOUCHED).toHaveLength(68);
    for (const rel of TOUCHED) {
      const raw = readFileSync(rel, "utf8");
      const stripped = raw.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
      const strings = stripped.match(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`/g) ?? [];
      for (const s of strings) {
        expect(s, `${rel} transition-all`).not.toMatch(/\btransition-all\b/);
        expect(s, `${rel} bare duration`).not.toMatch(/(?<![\w-])duration-\d+(?![\w-])/);
        expect(s, `${rel} dark color fork`).not.toMatch(/\bdark:(bg|text|border|ring)-/);
        expect(s, `${rel} arbitrary shadow`).not.toContain("shadow-[");
        if (s.includes("ease-spring")) {
          expect(s, `${rel} spring must be transform-only track: ${s}`).toContain("transition-transform");
          expect(s, `${rel} spring on color: ${s}`).not.toContain("color");
        }
      }
    }
  });
});
