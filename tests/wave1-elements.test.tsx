import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useRef, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Alert } from "../src/elements/Alert/Alert.tsx";
import { Checkbox } from "../src/elements/Checkbox/Checkbox.tsx";
import { Combobox } from "../src/elements/Combobox/Combobox.tsx";
import { ContextMenu } from "../src/elements/ContextMenu/ContextMenu.tsx";
import { Dropdown } from "../src/elements/Dropdown/Dropdown.tsx";
import { EmptyState } from "../src/elements/EmptyState/EmptyState.tsx";
import { Popover } from "../src/elements/Popover/Popover.tsx";
import { Segmented } from "../src/elements/Segmented/Segmented.tsx";
import { Slider } from "../src/elements/Slider/Slider.tsx";
import { Tabs } from "../src/elements/Tabs/Tabs.tsx";
import { Toaster } from "../src/elements/Toast/Toaster.tsx";
import { toast } from "../src/elements/Toast/toast.ts";
import { Tooltip } from "../src/elements/Tooltip/Tooltip.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

function PopoverHarness({
  open,
  container,
  matchAnchorWidth,
}: {
  open: boolean;
  container?: HTMLElement | null;
  matchAnchorWidth?: boolean;
}) {
  const anchorRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button ref={anchorRef} type="button">
        anchor
      </button>
      <Popover
        open={open}
        anchorRef={anchorRef}
        onClose={() => {}}
        container={container}
        matchAnchorWidth={matchAnchorWidth}
      >
        panel content
      </Popover>
    </>
  );
}

function GlassHarness() {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button ref={ref} type="button">
        a
      </button>
      <Popover open anchorRef={ref} onClose={() => {}} variant="glass" id="pop-glass">
        glass body
      </Popover>
    </>
  );
}

function DropdownHarness() {
  const [v, setV] = useState("a");
  return <Dropdown label="Tier" value={v} onChange={setV} options={[{ value: "a", label: "Alpha" }]} variant="field" />;
}

describe("Slider progress track", () => {
  it("drives --range-progress from min/max/value and renders a mono tabular readout", () => {
    const { container, rerender } = render(
      <Slider min={0} max={200} value={50} onChange={() => {}} label="Volume" display="25%" />,
    );
    const input = container.querySelector('input[type="range"]') as HTMLInputElement;
    expect(input).not.toBeNull();
    expect(input.classList.contains("zj-range")).toBe(true);
    expect(input.style.getPropertyValue("--range-progress")).toBe("25%");
    const readout = screen.getByText("25%");
    expect(readout.className).toContain("font-mono");
    expect(readout.className).toContain("tabular-nums");

    rerender(<Slider min={0} max={200} value={150} onChange={() => {}} label="Volume" display="75%" />);
    expect(input.style.getPropertyValue("--range-progress")).toBe("75%");
  });
});

describe("Popover glass portal and props", () => {
  it("portals into `container` when given and falls back to document.body otherwise", () => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    try {
      const { rerender } = render(<PopoverHarness open container={host} />);
      const shell = screen.getByText("panel content").closest(".fixed") as HTMLElement;
      expect(shell.parentElement).toBe(host);

      rerender(<PopoverHarness open={false} container={host} />);
      // exit presence keeps it mounted for the 150ms --dur-fast window
      expect(shell.parentElement).toBe(host);
      expect(shell.className).toContain("animate-glass-out");
      expect(shell.className).toContain("pointer-events-none");
      cleanup();
    } finally {
      host.remove();
    }

    render(<PopoverHarness open />);
    expect(screen.getByText("panel content").closest(".fixed")?.parentElement).toBe(document.body);
  });

  it("applies matchAnchorWidth width style and strong glass by default", () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      if (this.tagName === "BUTTON") return new DOMRect(40, 100, 240, 36);
      return new DOMRect(0, 0, 320, 160);
    });
    render(<PopoverHarness open matchAnchorWidth />);
    const panel = screen.getByText("panel content").closest(".fixed") as HTMLElement;
    expect(panel.style.width).toBe("240px");
    expect(panel.className).toContain("bg-glass-strong");
    expect(panel.className).toContain("animate-glass-in");
    expect(panel.className).not.toContain("w-76");
  });

  it("supports variant='glass' optical glass shells", () => {
    render(<GlassHarness />);
    const panel = screen.getByText("glass body").closest(".fixed") as HTMLElement;
    expect(panel.id).toBe("pop-glass");
    expect(panel.className).toContain("bg-glass");
    expect(panel.className).not.toContain("bg-glass-strong");
  });
});

describe("Alert soft tones", () => {
  it("maps each tone to a solid soft ground + solid tone text without /10 alpha grounds", () => {
    const { container } = render(
      <>
        <Alert tone="danger">danger body</Alert>
        <Alert tone="warning">warning body</Alert>
        <Alert tone="ok">ok body</Alert>
        <Alert tone="info">info body</Alert>
      </>,
    );
    const [danger, warning, ok, info] = Array.from(container.children) as HTMLElement[];
    expect(danger?.className).toContain("bg-danger-soft");
    expect(danger?.className).toContain("text-danger");
    expect(danger?.className).toContain("rounded-field");
    expect(danger?.className).toContain("text-sm");
    expect(danger?.getAttribute("role")).toBe("alert");
    expect(warning?.className).toContain("bg-warning-soft");
    expect(warning?.className).toContain("text-warning");
    expect(ok?.className).toContain("bg-ok-soft");
    expect(ok?.className).toContain("text-ok");
    expect(info?.className).toContain("bg-accent-soft");
    expect(info?.className).toContain("text-accent");
    for (const el of [danger, warning, ok, info]) {
      expect(el?.className).not.toMatch(/bg-(danger|warning|ok)\/\d/);
    }
  });
});

describe("EmptyState", () => {
  it("renders no heading element at all when title is omitted, and no tape chrome", () => {
    const { container } = render(<EmptyState icon={<svg data-testid="glyph" />} line="Nothing here yet" />);
    expect(container.querySelector("h1, h2, h3")).toBeNull();
    expect(container.querySelector(".paper-tape")).toBeNull();
    expect(container.querySelector(".paper-note")).toBeNull();
    expect(screen.getByText("Nothing here yet").className).toContain("text-ink-2");
  });

  it("renders the serif heading when a title is present", () => {
    render(<EmptyState title="Empty inbox" heading="h1" />);
    const heading = screen.getByRole("heading", { level: 1, name: "Empty inbox" });
    expect(heading.className).toContain("font-serif");
  });
});

describe("Tooltip accessibility and glass portal", () => {
  it("links aria-describedby to the portaled tooltip id while open and drops it on close", () => {
    vi.useFakeTimers();
    render(
      <Tooltip content="Helpful hint" side="top">
        <button type="button">Hover me</button>
      </Tooltip>,
    );
    const trigger = screen.getByRole("button", { name: "Hover me" });
    expect(trigger.getAttribute("aria-describedby")).toBeNull();
    expect(screen.queryByRole("tooltip")).toBeNull();

    fireEvent.focusIn(trigger);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    const tip = screen.getByRole("tooltip");
    expect(tip.id).toBeTruthy();
    expect(tip.parentElement).toBe(document.body);
    expect(tip.className).toContain("bg-glass-strong");
    expect(tip.className).toContain("text-xs");
    expect(trigger.getAttribute("aria-describedby")).toBe(tip.id);

    fireEvent.focusOut(trigger);
    expect(trigger.getAttribute("aria-describedby") ?? "").not.toContain(tip.id);
    // exit window keeps the tip mounted with glass-out, then unmounts it
    expect(screen.getByRole("tooltip").className).toContain("animate-glass-out");
    act(() => {
      vi.advanceTimersByTime(160);
    });
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
});

describe("Segmented selected state", () => {
  it("uses bg-accent-strong + text-accent-contrast on the selected option with no duration-N classes", () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Segmented
        value="a"
        options={[
          { value: "a", label: "First" },
          { value: "b", label: "Second" },
        ]}
        onChange={onChange}
        label="Choice"
      />,
    );
    const first = screen.getByRole("radio", { name: "First" });
    expect(first.className).toContain("bg-accent-strong");
    expect(first.className).toContain("text-accent-contrast");
    expect(first.className).not.toContain("transition-colors");
    expect(first.getAttribute("aria-checked")).toBe("true");

    rerender(
      <Segmented
        value="b"
        size="sm"
        options={[
          { value: "a", label: "First" },
          { value: "b", label: "Second" },
        ]}
        onChange={onChange}
        label="Choice"
      />,
    );
    const second = screen.getByRole("radio", { name: "Second" });
    expect(second.className).toContain("bg-accent-strong");
    expect(second.className).toContain("h-6");
    for (const button of screen.getAllByRole("radio")) {
      expect(button.className).not.toMatch(/duration-\d+/);
    }
    fireEvent.click(screen.getByRole("radio", { name: "First" }));
    expect(onChange).toHaveBeenCalledWith("a");
  });
});

describe("Fields and menus regression checks", () => {
  it("Checkbox checked box fills with accent-strong and a contrast check", () => {
    const onCheckedChange = vi.fn();
    const { container } = render(
      <Checkbox defaultChecked onCheckedChange={onCheckedChange}>
        Agree
      </Checkbox>,
    );
    expect(screen.getByRole("checkbox").className).toContain("sr-only");
    const box = container.querySelector('span[aria-hidden="true"]') as HTMLElement;
    expect(box.className).toContain("bg-accent-strong");
    const svg = box.querySelector("svg") as SVGElement;
    expect(svg.getAttribute("class")).toContain("text-accent-contrast");
    expect(svg.getAttribute("class")).toContain("ease-spring");
    expect(screen.getByText("Agree").parentElement?.className).toContain("text-control");

    fireEvent.click(screen.getByRole("checkbox"));
    expect(onCheckedChange).toHaveBeenCalledWith(false);
  });

  it("Combobox gives input and listbox unique ids and resolves aria-activedescendant to a real option", () => {
    render(
      <LocaleProvider locale="en">
        <Combobox
          label="Fruit"
          options={[
            { value: "apple", label: "Apple" },
            { value: "apricot", label: "Apricot" },
          ]}
        />
      </LocaleProvider>,
    );
    const input = screen.getByRole("combobox", { name: "Fruit" }) as HTMLInputElement;
    fireEvent.change(input, { target: { value: "ap" } });
    const listbox = screen.getByRole("listbox", { name: "Fruit" });
    expect(listbox.id).not.toBe(input.id);
    expect(input.getAttribute("aria-controls")).toBe(listbox.id);

    fireEvent.keyDown(input, { key: "ArrowDown" });
    const activeId = input.getAttribute("aria-activedescendant");
    expect(activeId).toBeTruthy();
    const activeEl = activeId ? document.getElementById(activeId) : null;
    expect(activeEl).not.toBeNull();
    expect(activeEl?.getAttribute("role")).toBe("option");
    expect(activeEl?.getAttribute("aria-selected")).toBe("true");
  });

  it("ContextMenu opens a fixed body-portaled MENU and closes on Escape", () => {
    render(
      <ContextMenu
        items={[
          { id: "open", label: "Open file" },
          { id: "del", label: "Delete", danger: true },
        ]}
      >
        <div>Right click surface</div>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByText("Right click surface"), { clientX: 30, clientY: 50 });
    const menu = screen.getByRole("menu");
    expect(menu.parentElement).toBe(document.body);
    expect(menu.className).toContain("fixed");
    expect(menu.className).toContain("bg-glass-strong");
    const dangerItem = screen.getByRole("menuitem", { name: "Delete" });
    expect(dangerItem.className).toContain("hover:bg-danger-soft");
    expect(dangerItem.className).not.toContain("hover:bg-danger/10");

    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(menu.className).toContain("animate-glass-out");
    expect(menu.className).toContain("pointer-events-none");
  });

  it("Dropdown opens a strong glass menu with MENU_ROW options and no duration-N classes", () => {
    render(<DropdownHarness />);
    const trigger = screen.getByRole("combobox", { name: "Tier" });
    expect(trigger.className).toContain("rounded-field");
    fireEvent.click(trigger);
    const listbox = screen.getByRole("listbox", { name: "Tier" });
    expect(listbox.className).toContain("bg-glass-strong");
    expect(listbox.className).toContain("animate-glass-in");
    const option = screen.getByRole("option", { name: "Alpha" });
    expect(option.className).toContain("rounded-field");
    expect(listbox.className).not.toMatch(/duration-\d+/);
    expect(option.className).not.toMatch(/duration-\d+/);
  });

  it("Toaster renders strong glass with solid soft status discs at z-110", () => {
    vi.useFakeTimers();
    render(<Toaster />);
    act(() => {
      toast("Saved changes", "ok");
      toast("Disk full", "danger");
    });
    const statuses = screen.getAllByRole("status");
    expect(statuses).toHaveLength(2);
    expect(statuses[0]?.className).toContain("bg-glass-strong");
    expect(statuses[0]?.parentElement?.className).toContain("z-110");
    const discs = statuses.map((s) => s.querySelector("span[aria-hidden='true']") as HTMLElement);
    expect(discs[0]?.className).toContain("bg-ok-soft");
    expect(discs[0]?.className).toContain("text-ok");
    expect(discs[1]?.className).toContain("bg-danger-soft");
    expect(discs[1]?.className).toContain("text-danger");
    expect(statuses[1]?.className).not.toContain("bg-danger/10");

    // flush the auto-dismiss timers so the global bus is clean for other suites
    act(() => {
      vi.advanceTimersByTime(7000);
    });
  });

  it("Tabs falls back to instant horizontal scrolling when motion is disallowed", () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    try {
      const items = [
        { id: "a", label: "Alpha" },
        { id: "b", label: "Beta" },
      ];
      const ui = (selected: string) => (
        <div style={{ overflowX: "auto" }}>
          <Tabs idPrefix="t" onSelect={() => {}} selected={selected} tabs={items} variant="touch" />
        </div>
      );
      const { rerender } = render(ui("a"));
      const scroller = screen.getByRole("tablist").parentElement as HTMLDivElement;
      const scrollBy = vi.fn();
      scroller.scrollBy = scrollBy;
      Object.defineProperty(scroller, "scrollWidth", { configurable: true, value: 300 });
      Object.defineProperty(scroller, "clientWidth", { configurable: true, value: 200 });
      scroller.getBoundingClientRect = () => new DOMRect(0, 0, 200, 40);
      screen.getByRole("tab", { name: "Beta" }).getBoundingClientRect = () => new DOMRect(180, 0, 80, 32);

      rerender(ui("b"));
      expect(scrollBy).toHaveBeenCalledWith({ behavior: "instant", left: 60 });
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });
});
