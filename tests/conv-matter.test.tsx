import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Hotkey } from "../src/elements/Hotkey/Hotkey.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { LocaleProvider } from "../src/i18n/context.tsx";
import { translateZj } from "../src/i18n/index.ts";
import { BarChart } from "../src/matter/Charts/BarChart.tsx";
import { BarList } from "../src/matter/Charts/BarList.tsx";
import { DonutChart } from "../src/matter/Charts/DonutChart.tsx";
import { Sparkline } from "../src/matter/Charts/Sparkline.tsx";
import { StatCard } from "../src/matter/Charts/StatCard.tsx";
import { CommandPalette } from "../src/matter/CommandPalette/CommandPalette.tsx";
import { DossierSheetView } from "../src/matter/DossierSheet/DossierSheetView.tsx";
import type { DossierSheet } from "../src/matter/DossierSheet/dossier.ts";
import { LabelWithKey } from "../src/matter/LabelWithKey/LabelWithKey.tsx";
import { LockScreen } from "../src/matter/LockScreen/LockScreen.tsx";
import { PageSkeleton } from "../src/matter/PageSkeleton/PageSkeleton.tsx";
import { ProfileCard } from "../src/matter/ProfileCard/ProfileCard.tsx";
import { TagGraphCard } from "../src/matter/TagGraphCard/TagGraphCard.tsx";
import { TitleWithTips } from "../src/matter/TitleWithTips/TitleWithTips.tsx";
import { buildTokenUsageView, UsageFooter } from "../src/matter/UsageFooter/UsageFooter.tsx";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const PALETTE_LABELS = {
  title: "Search",
  inputLabel: "Search query",
  placeholder: "Type to search",
  results: "Results",
  loading: "Loading",
  noResults: "No results",
  empty: "Empty",
  hintSelect: "Select",
  hintOpen: "Open",
  hintClose: "Close",
};

function makeDossier(overrides?: Partial<DossierSheet>): DossierSheet {
  return {
    letterhead: {
      name: "Ada Lovelace",
      facts: [{ text: "London" }],
      contacts: [],
      stats: [{ label: "Papers", value: "<strong>12</strong>" }],
    },
    bands: [
      {
        kind: "compact",
        sections: [
          { title: "Notes", en: "NOTES", blocks: [{ kind: "chips", groups: [{ items: ["Math"] }] }], entries: [] },
        ],
      },
    ],
    ...overrides,
  };
}

describe("UsageFooter canonical renderer + buildTokenUsageView", () => {
  it("shares one row/pill/scroller/pinned-outcome anatomy for segment and token-mapped UsageFooter", () => {
    const a = render(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <UsageFooter
          model={{ name: "Paper Pro" }}
          outcome={{ tone: "ok", text: "Completed" }}
          segments={[{ key: "in", icon: null, title: "Input", value: "12k" }]}
        />
      </LocaleProvider>,
    );
    const b = render(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <UsageFooter {...buildTokenUsageView({ inputTokens: 12000, model: "Paper Pro" }, translateZj("en"))} />
      </LocaleProvider>,
    );

    for (const { container } of [a, b]) {
      const scroller = container.querySelector(".overflow-x-auto") as HTMLElement;
      expect(scroller).not.toBeNull();
      expect(scroller.className).toContain("flex-nowrap");
      expect(scroller.className).not.toContain("flex-wrap");
      // Soft bg-surface-2 model pill + lucide BrainCircuit default glyph
      expect(scroller.querySelector(".bg-surface-2")).not.toBeNull();
      expect(scroller.querySelector("svg.lucide-brain-circuit")).not.toBeNull();
      // Pinned outcome stamp lives OUTSIDE the horizontal scroller
      const completed = screen.getAllByText("Completed");
      expect(completed.length).toBeGreaterThan(0);
      expect(scroller.textContent).not.toContain("Completed");
    }
    expect(b.container.textContent).toContain("12k");
  });

  it("uses warning tones (not text-accent), lucide Flag halt, Tooltip labels instead of native title, and collision-free keys", () => {
    vi.useFakeTimers();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = render(
      <UsageFooter
        halt={{ label: "Stopped early", detail: "Budget guard halted the run" }}
        outcome={{ tone: "warn", text: "Length limit" }}
        segments={[
          { icon: null, title: "Tokens", value: "1k" },
          { icon: null, title: "Tokens", value: "2k" },
        ]}
      />,
    );

    expect(container.querySelectorAll("[title]")).toHaveLength(0);
    expect(container.querySelector("svg.lucide-flag")).not.toBeNull();
    const outcomeEl = screen.getByText("Length limit").parentElement as HTMLElement;
    expect(outcomeEl.className).toContain("text-warning");
    expect(outcomeEl.className).not.toContain("text-accent");
    expect(screen.getByText("Stopped early").closest("span")?.parentElement?.className ?? "").toContain("text-warning");
    expect(screen.getByText("1k")).toBeTruthy();
    expect(screen.getByText("2k")).toBeTruthy();

    // Hover/focus opens the glass Tooltip label (one tooltip for the hovered cluster)
    const segSpan = screen.getByText("1k").parentElement as HTMLElement;
    fireEvent.focusIn(segSpan);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.getByRole("tooltip").textContent).toBe("Tokens");
    expect(consoleError.mock.calls.some((args) => String(args[0]).includes("same key"))).toBe(false);
  });
});

describe("ProfileCard start-aligned entity anatomy", () => {
  it("renders headline, bio, chips and actions on the start-aligned ProfileCard", () => {
    const { container } = render(
      <ProfileCard
        actions={<span>Act</span>}
        align="start"
        bio="Summary"
        chips={["AI", "Cloud"]}
        headline="Company"
        name="Acme"
      />,
    );
    expect(screen.getByText("Acme")).toBeTruthy();
    expect(screen.getByText("Company")).toBeTruthy();
    expect(screen.getByText("Summary")).toBeTruthy();
    expect(screen.getByText("AI")).toBeTruthy();
    expect(screen.getByText("Cloud")).toBeTruthy();
    expect(screen.getByText("Act")).toBeTruthy();
    expect(container.firstElementChild).not.toBeNull();
  });
});

describe("CommandPalette on TipTap SearchBox + shared overlay stack", () => {
  it("mounts a contenteditable combobox, wires ARIA on the combobox wrapper, and selects via keyboard", async () => {
    Element.prototype.scrollIntoView = vi.fn();
    const onSelect = vi.fn();
    const onOpenChange = vi.fn();
    const items = [
      { id: "a", title: "Alpha" },
      { id: "b", title: "Beta" },
    ];
    render(
      <CommandPalette items={items} labels={PALETTE_LABELS} onOpenChange={onOpenChange} onSelect={onSelect} open />,
    );

    const combobox = await screen.findByRole("combobox");
    expect(combobox.getAttribute("aria-autocomplete")).toBe("list");
    expect(combobox.getAttribute("aria-expanded")).toBe("true");
    const listId = combobox.getAttribute("aria-controls");
    expect(listId).toBeTruthy();
    expect(document.getElementById(listId!)?.getAttribute("role")).toBe("listbox");

    const editable = combobox.querySelector('[contenteditable="true"]') as HTMLElement;
    expect(editable).not.toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(editable));

    fireEvent.keyDown(combobox, { key: "ArrowDown" });
    const options = screen.getAllByRole("option");
    expect(options[1]?.getAttribute("aria-selected")).toBe("true");
    expect(combobox.getAttribute("aria-activedescendant")).toBe(options[1]?.id);

    fireEvent.keyDown(combobox, { key: "Enter" });
    expect(onSelect).toHaveBeenCalledWith(items[1]);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("ranks query results from TipTap paste input and selects ranked items", async () => {
    Element.prototype.scrollIntoView = vi.fn();
    const onSelect = vi.fn();
    const items = [
      { id: "desc", title: "Alpha", description: "mentions rust here" },
      { id: "tag", title: "Beta", tags: ["rust"] },
      { id: "title", title: "Rust Guide" },
    ];
    render(<CommandPalette items={items} labels={PALETTE_LABELS} onSelect={onSelect} open />);

    const combobox = await screen.findByRole("combobox");
    const editable = combobox.querySelector('[contenteditable="true"]') as HTMLElement;
    await waitFor(() => expect(document.activeElement).toBe(editable));

    fireEvent.paste(editable, {
      clipboardData: {
        getData: (type: string) => (type === "text/plain" || type === "text" ? "rust" : ""),
        types: ["text/plain"],
      },
    });

    await waitFor(() => {
      const options = screen.getAllByRole("option");
      expect(options).toHaveLength(3);
      expect(options[0]?.textContent).toContain("Rust Guide");
      expect(options[1]?.textContent).toContain("Beta");
      expect(options[2]?.textContent).toContain("Alpha");
    });

    fireEvent.keyDown(combobox, { key: "ArrowDown" });
    fireEvent.keyDown(combobox, { key: "Enter" });
    expect(onSelect).toHaveBeenCalledWith(items[1]);
  });

  it("guards IME Enter (229) and routes Escape through the overlay stack without reaching window listeners", async () => {
    Element.prototype.scrollIntoView = vi.fn();
    const onSelect = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <CommandPalette
        items={[{ id: "a", title: "Alpha" }]}
        labels={PALETTE_LABELS}
        onOpenChange={onOpenChange}
        onSelect={onSelect}
        open
      />,
    );
    const combobox = await screen.findByRole("combobox");
    const editable = combobox.querySelector('[contenteditable="true"]') as HTMLElement;

    const imeNotPrevented = fireEvent.keyDown(combobox, { key: "Enter", keyCode: 229 });
    expect(imeNotPrevented).toBe(true);
    expect(onSelect).not.toHaveBeenCalled();

    const windowSpy = vi.fn();
    window.addEventListener("keydown", windowSpy);
    try {
      fireEvent.keyDown(editable, { key: "Escape" });
      expect(onOpenChange).toHaveBeenCalledWith(false);
      expect(windowSpy).not.toHaveBeenCalled();
    } finally {
      window.removeEventListener("keydown", windowSpy);
    }
  });
});

describe("LockScreen native password FieldShell + IconButton suffix", () => {
  it("toggles native password <-> text input via type=button IconButton without submitting the form", () => {
    const onSubmit = vi.fn(async () => true);
    render(<LockScreen onSubmit={onSubmit} seed="seed" />);
    const input = screen.getByLabelText("Passphrase") as HTMLInputElement;
    expect(input.tagName).toBe("INPUT");
    expect(input.type).toBe("password");

    const showBtn = screen.getByRole("button", { name: "Show passphrase" });
    expect(showBtn.getAttribute("type")).toBe("button");
    fireEvent.click(showBtn);
    expect(input.type).toBe("text");
    expect(screen.getByRole("button", { name: "Hide passphrase" }).getAttribute("aria-pressed")).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: "Hide passphrase" }));
    expect(input.type).toBe("password");
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

describe("DossierSheetView h1 / Statistic / Tag / en label + StatCard contract", () => {
  it("renders a real h1 without section rule margin, Statistic readouts, Tag chips and en labels", () => {
    const { container } = render(<DossierSheetView fallbackName="Ada" sheet={makeDossier()} />);
    const h1 = screen.getByRole("heading", { level: 1, name: "Ada Lovelace" });
    expect(h1.tagName).toBe("H1");
    expect(h1.className).not.toContain("mt-[var(--section-gap)]");
    expect(h1.querySelector(".h-px")).toBeNull();

    // Statistic atom renders serif text-3xl value + muted xs label
    const statValue = screen.getByText("12");
    expect(statValue.closest("p")?.className).toContain("text-3xl");
    expect(screen.getByText("Papers")).toBeTruthy();

    // Chip block is Tag chips on clean container, not li.CHIP
    const mathTag = screen.getByText("Math").parentElement as HTMLElement;
    expect(mathTag.parentElement?.tagName).toBe("DIV");
    expect(screen.getByText("NOTES")).toBeTruthy();
    expect(container.querySelector("article")?.className).toContain("bg-paper");
  });

  it("keeps StatCard's ZJStudio layout/className contract and composes Sparkline", () => {
    const { container } = render(
      <StatCard className="p-4 bg-surface" delta="+8%" label="Queries" trend={[1, 3, 2]} value="99" />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("p-4");
    expect(root.className).toContain("bg-surface");
    expect(screen.getByText("99")).toBeTruthy();
    expect(container.querySelector('svg[role="img"]')).not.toBeNull();
  });
});

describe("Sparkline variants, AreaChart/DataBars delegates and BarList zero rows", () => {
  it("renders area polygon and micro bars via Sparkline variants with AreaChart/DataBars delegating", () => {
    const area = render(<Sparkline data={[1, 3, 2]} label="Trend" variant="area" />);
    expect(area.container.querySelector("polygon")).not.toBeNull();
    expect(area.container.querySelector("polyline")).not.toBeNull();

    const bars = render(<Sparkline data={[1, 3, 2]} label="Bars" variant="bars" />);
    expect(bars.container.querySelectorAll("rect")).toHaveLength(3);

    const legacyArea = render(<Sparkline data={[1, 2]} label="Area" variant="area" />);
    expect(legacyArea.container.querySelector("polygon")).not.toBeNull();

    const legacyBars = render(<Sparkline data={[0.2, 0.8]} label="DB" variant="bars" />);
    expect(legacyBars.container.querySelectorAll("rect")).toHaveLength(2);
    const dbRoot = legacyBars.container.querySelector('[role="img"]') as HTMLElement;
    expect(dbRoot.getAttribute("aria-label")).toBe("DB");
    expect(dbRoot.getAttribute("aria-hidden")).toBeNull();
  });

  it("keeps all-zero BarList rows visible with 0 readouts and Meter tracks, and supports valueLabel", () => {
    const { container } = render(
      <BarList
        items={[
          { label: "zero-a", weight: 0 },
          { label: "zero-b", weight: 0, valueLabel: "0 ms" },
        ]}
      />,
    );
    expect(screen.getByText("zero-a")).toBeTruthy();
    expect(screen.getByText("zero-b")).toBeTruthy();
    expect(screen.getByText("0 ms")).toBeTruthy();
    const meters = container.querySelectorAll('[role="meter"]');
    expect(meters).toHaveLength(2);
    for (const meter of meters) {
      const fill = meter.firstElementChild as HTMLElement;
      expect(fill.style.transform).toContain("scaleX(0)");
    }
  });

  it("BarChart renders benchmark suites with visible HTML labels", () => {
    const { container } = render(
      <BarChart labels={["MMLU", "GSM"]} series={[{ name: "m1", values: [80, 90] }]} label="Bench" />,
    );
    expect(screen.getByText("MMLU")).toBeTruthy();
    expect(container.querySelectorAll("rect").length).toBe(2);
  });

  it("DonutChart keeps centerValue/centerLabel and renders arc paths + Legend list", () => {
    const { container } = render(
      <DonutChart centerLabel="Total" centerValue="100" data={[{ label: "A", value: 100 }]} label="Mix" />,
    );
    expect(screen.getAllByText("100").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Total")).toBeTruthy();
    expect(container.querySelector("path")).not.toBeNull();
    // Full-circle 100% slice path is non-degenerate
    expect(container.querySelector("path")?.getAttribute("d")?.length ?? 0).toBeGreaterThan(40);
  });
});

describe("Dashboard parts on atoms + TagGraphCard atom controls and motion/camera laws", () => {
  it("Hotkey renders adjacent Kbd keycaps with no '+' separator, merges className and keys duplicate labels safely", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = render(<Hotkey className="mt-1 gap-1" keys={["Ctrl", "Ctrl"]} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("inline-flex");
    expect(root.className).toContain("mt-1");
    expect(root.className).toContain("gap-1");
    expect(root.className).not.toContain("gap-1.5");
    expect(root.textContent).toBe("CtrlCtrl");
    expect(root.querySelectorAll("kbd, span.border")).toHaveLength(2);
    expect(errorSpy).not.toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it("Hotkey auto-converts canonical Ctrl/Shift/Alt names to platform legends without caller isMac ternaries", () => {
    vi.spyOn(navigator, "platform", "get").mockReturnValue("MacIntel");
    const mac = render(<Hotkey keys={["Ctrl", "Shift", "Alt", "Enter"]} />);
    const macCaps = [...mac.container.querySelectorAll(".font-mono")].map((el) => el.textContent);
    expect(macCaps).toEqual(["⌘", "⇧", "⌥", "Enter"]);
    mac.unmount();

    vi.spyOn(navigator, "platform", "get").mockReturnValue("Win32");
    const win = render(<Hotkey keys={["Ctrl", "Shift", "Alt", "Enter"]} />);
    const winCaps = [...win.container.querySelectorAll(".font-mono")].map((el) => el.textContent);
    expect(winCaps).toEqual(["Ctrl", "Shift", "Alt", "Enter"]);
    win.unmount();
    vi.restoreAllMocks();
  });

  it("LabelWithKey renders Kbd atoms, PageSkeleton uses Skeleton atoms, TitleWithTips supports ReactNode tips", () => {
    vi.useFakeTimers();
    const { container } = render(
      <div>
        <LabelWithKey keys={["Cmd", "K"]} label="Palette" />
        <PageSkeleton />
        <TitleWithTips tips={<span>Rich tip body</span>} title="Density" />
      </div>,
    );
    expect(container.querySelectorAll(".zjs-skeleton").length).toBeGreaterThanOrEqual(6);
    // Two adjacent Kbd caps via Hotkey — spacing only, no '+' separator
    expect(screen.getByText("Cmd")).toBeTruthy();
    expect(screen.getByText("K")).toBeTruthy();
    expect(screen.getByText("Palette").parentElement?.textContent).toBe("PaletteCmdK");
    expect(screen.getByText("Density")).toBeTruthy();
    const trigger = screen.getByText("Density").parentElement as HTMLElement;
    expect(trigger.tabIndex).toBe(0);
    fireEvent.focusIn(trigger);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.getByRole("tooltip").textContent).toBe("Rich tip body");
  });

  it("TagGraphCard collapse toggle is an IconButton (aria-expanded, no aria-pressed) and keeps canvas mounted; reduced motion skips rAF loop", () => {
    const rafSpy = vi.spyOn(window, "requestAnimationFrame");
    const getContextSpy = vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      setTransform: vi.fn(),
      clearRect: vi.fn(),
      translate: vi.fn(),
      scale: vi.fn(),
      beginPath: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      stroke: vi.fn(),
      fillText: vi.fn(),
    } as unknown as CanvasRenderingContext2D);

    const graph = {
      nodes: [
        { tag: "alpha", uses: 4 },
        { tag: "beta", uses: 2 },
      ],
      edges: [{ a: "alpha", b: "beta", w: 2 }],
    };

    const { container } = render(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <MotionProvider enabled={false}>
          <TagGraphCard graph={graph} onSelectTag={vi.fn()} />
        </MotionProvider>
      </LocaleProvider>,
    );

    const toggle = screen.getByRole("button", { name: "Show less" });
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(toggle.hasAttribute("aria-pressed")).toBe(false);
    expect(getContextSpy).toHaveBeenCalled();
    expect(rafSpy).not.toHaveBeenCalled();

    const controlsId = toggle.getAttribute("aria-controls");
    expect(controlsId).toBeTruthy();
    fireEvent.click(toggle);
    const collapsedToggle = screen.getByRole("button", { name: "Show more" });
    expect(collapsedToggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.getElementById(controlsId!)?.getAttribute("data-collapse")).toBe("closed");
    // Canvas stays mounted inside Collapse so node positions/camera survive folding
    expect(container.querySelector("canvas")).not.toBeNull();

    fireEvent.click(collapsedToggle);
    expect(screen.getByRole("button", { name: "Show less" }).getAttribute("aria-expanded")).toBe("true");
  });

  it("TagGraphCard loading, empty, error and populated states share one fixed stage track (0px height jump)", () => {
    const populated = {
      nodes: [{ tag: "alpha", uses: 3 }],
      edges: [],
    };
    const states = [
      <TagGraphCard key="loading" graph={null} onSelectTag={vi.fn()} />,
      <TagGraphCard key="empty" graph={{ nodes: [], edges: [] }} onSelectTag={vi.fn()} />,
      <TagGraphCard key="error" error graph={null} onSelectTag={vi.fn()} />,
      <TagGraphCard key="loaded" graph={populated} onSelectTag={vi.fn()} />,
    ];
    for (const el of states) {
      const { container, unmount } = render(
        <LocaleProvider locale="en" syncDocumentLang={false}>
          <MotionProvider enabled={false}>{el}</MotionProvider>
        </LocaleProvider>,
      );
      // outer CARD shell contains one p-3 track with fixed h-[240px] sm:h-[300px] stage + mt-1.5 hint line
      const track = container.querySelector("section .p-3") as HTMLElement;
      expect(track).not.toBeNull();
      const stage = track.firstElementChild as HTMLElement;
      const heightEl = stage.className.includes("h-[240px]") ? stage : (stage.firstElementChild as HTMLElement);
      expect(stage.className).toContain("overflow-hidden");
      expect(stage.className).toContain("rounded-field");
      expect(heightEl.className).toContain("h-[240px]");
      expect(heightEl.className).toContain("sm:h-[300px]");
      const hint = track.lastElementChild as HTMLElement;
      expect(hint.tagName).toBe("P");
      expect(hint.className).toContain("mt-1.5");
      expect(hint.textContent?.length).toBeGreaterThan(0);
      unmount();
    }
  });
});
