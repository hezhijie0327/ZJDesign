import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { List, type ListItem } from "../src/elements/List/List.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";

const ROW_H = 40;

function makeItems(n: number, disabledIds: readonly string[] = []): ListItem[] {
  return Array.from({ length: n }, (_, i) => ({
    id: String(i),
    title: String(i).padStart(2, "0"),
    disabled: disabledIds.includes(String(i)),
  }));
}

function renderMotionOff(node: ReactNode) {
  return render(<MotionProvider enabled={false}>{node}</MotionProvider>);
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("List loop wheel", () => {
  it("keeps non-loop List output byte-identical when loop is falsy even with loop-only props set", () => {
    const items: ListItem[] = [
      { id: "a", title: "Alpha", description: "First", onClick: () => {} },
      { id: "b", title: "Beta", description: "Second", disabled: true },
    ];
    const plain = render(<List items={items} />);
    const html = plain.container.innerHTML;
    plain.unmount();

    const explicitOff = render(<List items={items} loop={false} value="b" label="Ignored" visibleRows={7} />);
    expect(explicitOff.container.innerHTML).toBe(html);
    expect(explicitOff.queryByRole("listbox")).toBeNull();
    expect(explicitOff.getAllByRole("button")).toHaveLength(1);
  });

  it("renders 3N rows with N canonical options, hidden clones, shared band, fade mask and normalized row count", () => {
    const items: ListItem[] = [...makeItems(5), { id: "node", title: <span>Node</span> }];
    const n = items.length; // 6
    renderMotionOff(<List items={items} label="Wheel" loop defaultValue="3" />);

    const listbox = screen.getByRole("listbox", { name: "Wheel" }) as HTMLDivElement;
    expect(listbox.style.height).toBe("200px");
    expect(listbox.style.overflowY).toBe("auto");
    expect(listbox.style.overscrollBehavior).toBe("contain");
    expect(listbox.style.touchAction).toBe("pan-y");
    expect(listbox.style.maskImage).toContain("linear-gradient");
    expect(listbox.className).toContain("[scrollbar-width:none]");

    const options = within(listbox).getAllByRole("option");
    expect(options).toHaveLength(n);
    expect(listbox.querySelectorAll("[data-loop-slot]")).toHaveLength(3 * n);
    const clones = listbox.querySelectorAll('[aria-hidden="true"]');
    expect(clones).toHaveLength(2 * n);
    for (const clone of clones) expect(clone.getAttribute("role")).toBeNull();

    // String title uses title in aria-label; non-string title falls back to item.id.
    expect(within(listbox).getByRole("option", { name: "Wheel 03" })).toBeTruthy();
    expect(within(listbox).getByRole("option", { name: "Wheel node" }).getAttribute("aria-selected")).toBe("false");

    const band = listbox.previousElementSibling as HTMLElement;
    expect(band).toBeTruthy();
    expect(band.style.top).toBe("50%");
    expect(band.style.height).toBe("40px");
    expect(band.style.transform).toBe("translateY(-50%)");
    expect(band.className).toContain("bg-accent-soft/80");
    expect(band.className).toContain("rounded-field");

    const selected = within(listbox).getByRole("option", { name: "Wheel 03" });
    expect(selected.getAttribute("aria-selected")).toBe("true");
    expect(selected.className).toContain("text-accent");
    expect(selected.className).toContain("font-semibold");

    // Mount centers middle-copy slot (N + selectedIdx) instantly: scrollTop = (slot - padRows) * 40.
    const padRows = 2;
    const expectedTop = (n + 3 - padRows) * ROW_H;
    expect(listbox.scrollTop).toBe(expectedTop);
  });

  it("normalizes visibleRows to odd >= 3 and adjusts centering padRows and aria-label prefix", () => {
    const { container, rerender } = render(
      <List loop items={makeItems(8)} label="Row" visibleRows={4} defaultValue="2" />,
    );
    const listbox = screen.getByRole("listbox", { name: "Row" });
    // 4 normalizes to 5 -> padRows 2 -> slot 8 + 2 = 10 -> (10 - 2) * 40 = 320
    expect(listbox.style.height).toBe("200px");
    expect((listbox as HTMLDivElement).scrollTop).toBe((8 + 2 - 2) * ROW_H);

    rerender(<List loop items={makeItems(8)} visibleRows={2} defaultValue="0" />);
    // 2 normalizes to 3 -> height 120, padRows 1; uncontrolled defaultValue stays "2" from first mount!
    expect(listbox.style.height).toBe("120px");
    expect(container.querySelectorAll('[role="option"]')).toHaveLength(8);
  });

  it("emits click selection synchronously on canonical and clone rows, skips disabled, and omits label prefix when label absent", () => {
    const onValueChange = vi.fn();
    const items = makeItems(6, ["4"]);
    const { container } = renderMotionOff(<List loop items={items} onValueChange={onValueChange} defaultValue="1" />);
    const listbox = screen.getByRole("listbox");
    expect(listbox.getAttribute("aria-label")).toBeNull();

    // Canonical option 2 has aria-label "02" (no label prefix).
    fireEvent.click(within(listbox).getByRole("option", { name: "02" }));
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenLastCalledWith("2", { source: "click" });
    // Nearest slot to current center (slot 6+1=7) among [2, 8, 14] is 8.
    expect((listbox as HTMLDivElement).scrollTop).toBe((6 + 2 - 2) * ROW_H);
    expect(within(listbox).getByRole("option", { name: "02" }).getAttribute("aria-selected")).toBe("true");

    // Clone row for item 3 in first copy (slot 3, aria-hidden, not a role=option).
    const clone3 = container.querySelector('[data-loop-slot="3"]') as HTMLElement;
    expect(clone3.getAttribute("aria-hidden")).toBe("true");
    fireEvent.click(clone3);
    expect(onValueChange).toHaveBeenCalledTimes(2);
    expect(onValueChange).toHaveBeenLastCalledWith("3", { source: "click" });

    // Disabled item 4 canonical button cannot be clicked into selection.
    const disabledOpt = within(listbox).getByRole("option", { name: "04" }) as HTMLButtonElement;
    expect(disabledOpt.disabled).toBe(true);
    fireEvent.click(disabledOpt);
    fireEvent.click(container.querySelector('[data-loop-slot="4"]') as HTMLElement);
    expect(onValueChange).toHaveBeenCalledTimes(2);
  });

  it("handles ArrowUp/ArrowDown wrap skipping disabled items, Home/End, roving tabindex and Escape bubbling", () => {
    const onValueChange = vi.fn();
    const docKeySpy = vi.fn();
    document.addEventListener("keydown", docKeySpy);
    const items = makeItems(5, ["1"]);
    render(<List loop label="Step" items={items} defaultValue="0" onValueChange={onValueChange} />);
    const listbox = screen.getByRole("listbox", { name: "Step" });
    const opt0 = within(listbox).getByRole("option", { name: "Step 00" });
    opt0.focus();

    fireEvent.keyDown(opt0, { key: "ArrowDown" });
    expect(onValueChange).toHaveBeenLastCalledWith("2", { source: "keyboard" }); // skipped disabled 1
    expect(document.activeElement?.getAttribute("data-loop-option")).toBe("2");
    expect(
      (within(listbox).getByRole("option", { name: "Step 02" }) as HTMLButtonElement).getAttribute("tabindex"),
    ).toBe("0");

    fireEvent.keyDown(listbox, { key: "End" });
    expect(onValueChange).toHaveBeenLastCalledWith("4", { source: "keyboard" });
    fireEvent.keyDown(listbox, { key: "ArrowDown" });
    expect(onValueChange).toHaveBeenLastCalledWith("0", { source: "keyboard" }); // wrapped 4 -> 0
    fireEvent.keyDown(listbox, { key: "ArrowUp" });
    expect(onValueChange).toHaveBeenLastCalledWith("4", { source: "keyboard" }); // wrapped 0 -> 4
    fireEvent.keyDown(listbox, { key: "Home" });
    expect(onValueChange).toHaveBeenLastCalledWith("0", { source: "keyboard" });

    fireEvent.keyDown(listbox, { key: "Escape" });
    expect(docKeySpy.mock.calls.some((call) => (call[0] as KeyboardEvent).key === "Escape")).toBe(true);
    document.removeEventListener("keydown", docKeySpy);
  });

  it("wraps silently by one copy during onScroll and snaps with anime.js spring after 90ms debounce", async () => {
    const onValueChange = vi.fn();
    render(<List loop label="Scroll" items={makeItems(10)} value="4" onValueChange={onValueChange} />);
    const listbox = screen.getByRole("listbox", { name: "Scroll" }) as HTMLDivElement;
    const initialTop = (10 + 4 - 2) * ROW_H; // 480
    expect(listbox.scrollTop).toBe(initialTop);

    // Silent wrap: force row above N (row = 2 < N=10) -> jumps by N*ROW_H (400px) without emitting.
    listbox.scrollTop = 2 * ROW_H;
    fireEvent.scroll(listbox);
    expect(listbox.scrollTop).toBe(2 * ROW_H + 10 * ROW_H);
    expect(onValueChange).not.toHaveBeenCalled();

    // Land 3.4 rows below the item-4 middle slot: nearest integer row is +3 -> item 7.
    listbox.scrollTop = initialTop + 3.4 * ROW_H;
    fireEvent.scroll(listbox);
    // Synchronously right after scroll neither debounce nor spring has committed.
    expect(onValueChange).not.toHaveBeenCalled();

    // Real timers let anime.js run its own rAF clock through spring completion (~380ms after 90ms debounce).
    await waitFor(() => expect(onValueChange).toHaveBeenCalledWith("7", { source: "scroll" }), { timeout: 3000 });

    const expectedTop = initialTop + 3 * ROW_H; // exact multiple of 40 landing on item (4+3)%10 = 7
    expect(listbox.scrollTop).toBe(expectedTop);
    expect(listbox.scrollTop % ROW_H).toBe(0);
    // Deduped commit: exactly one scroll emit for this settle.
    expect(onValueChange.mock.calls.filter((c) => c[1]?.source === "scroll")).toHaveLength(1);
  });

  it("keeps the canonical middle-copy option centered when the browser echoes a mount scroll event with row < N", () => {
    // N=5, selectedIdx=0 -> initial scrollTop = (5 + 0 - 2)*40 = 120 -> row 3 < N (5).
    renderMotionOff(<List loop items={makeItems(5)} label="Edge" defaultValue="0" />);
    const listbox = screen.getByRole("listbox", { name: "Edge" }) as HTMLDivElement;
    const initialTop = (5 + 0 - 2) * ROW_H;
    expect(listbox.scrollTop).toBe(initialTop);
    fireEvent.scroll(listbox); // browser async scroll echo of our own mount write
    expect(listbox.scrollTop).toBe(initialTop);
    const canonical = within(listbox).getAllByRole("option")[0] as HTMLElement;
    const canonicalTop = Number(canonical.getAttribute("data-loop-slot")) * ROW_H - listbox.scrollTop;
    expect(canonicalTop).toBe(2 * ROW_H); // padRows * ROW_H = 80px (center of 5-row viewport)
  });

  it("re-centers on external controlled value changes without emitting onValueChange", () => {
    const onValueChange = vi.fn();
    const ui = (value: string) => (
      <MotionProvider enabled={false}>
        <List loop items={makeItems(12)} label="Ctl" value={value} onValueChange={onValueChange} />
      </MotionProvider>
    );
    const { rerender } = render(ui("2"));
    const listbox = screen.getByRole("listbox", { name: "Ctl" }) as HTMLDivElement;
    expect(listbox.scrollTop).toBe((12 + 2 - 2) * ROW_H);

    rerender(ui("9"));
    expect(listbox.scrollTop).toBe((12 + 9 - 2) * ROW_H);
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
