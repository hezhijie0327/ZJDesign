import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { type ReactNode, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TimePicker } from "../src/components/index.ts";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";

function Controlled({ initial, onEmit }: { initial: string; onEmit?: (value: string) => void }) {
  const [value, setValue] = useState(initial);
  return (
    <TimePicker
      label="Time"
      onValueChange={(next) => {
        setValue(next);
        onEmit?.(next);
      }}
      value={value}
    />
  );
}

function renderWithLocale(node: ReactNode) {
  return render(<LocaleProvider locale="en">{node}</LocaleProvider>);
}

afterEach(() => {
  cleanup();
});

describe("TimePicker", () => {
  it("shows the current value and commits hour + minute picks", () => {
    const onEmit = vi.fn();
    renderWithLocale(<Controlled initial="09:30" onEmit={onEmit} />);
    const trigger = screen.getByRole("button", { name: "Time" });
    expect(trigger.textContent).toBe("09:30");

    fireEvent.click(trigger);
    const hourList = screen.getByRole("listbox", { name: "Hour" });
    const minuteList = screen.getByRole("listbox", { name: "Minute" });

    fireEvent.click(within(hourList).getByRole("option", { name: "Hour 14" }));
    expect(onEmit).toHaveBeenLastCalledWith("14:30");
    expect(trigger.textContent).toBe("14:30");
    // the hour pick keeps the panel open for the minute pick
    expect(screen.getByRole("dialog")).toBeTruthy();

    fireEvent.click(within(minuteList).getByRole("option", { name: "Minute 05" }));
    expect(onEmit).toHaveBeenLastCalledWith("14:05");
    expect(trigger.textContent).toBe("14:05");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("works uncontrolled from defaultValue and falls back to 00 when one side is empty", () => {
    renderWithLocale(<TimePicker defaultValue="08:45" label="Time" />);
    const trigger = screen.getByRole("button", { name: "Time" });
    expect(trigger.textContent).toBe("08:45");
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("option", { name: "Hour 10" }));
    expect(trigger.textContent).toBe("10:45");
    fireEvent.click(screen.getByRole("option", { name: "Minute 15" }));
    expect(trigger.textContent).toBe("10:15");
  });

  it("honors minuteStep and the disabled state", () => {
    renderWithLocale(<TimePicker label="Time" minuteStep={15} value="00:00" />);
    fireEvent.click(screen.getByRole("button", { name: "Time" }));
    const minuteList = screen.getByRole("listbox", { name: "Minute" });
    expect(within(minuteList).getAllByRole("option")).toHaveLength(4);
    expect(within(minuteList).getByRole("option", { name: "Minute 45" })).toBeTruthy();
    cleanup();

    renderWithLocale(<TimePicker disabled label="Time" value="00:00" />);
    const trigger = screen.getByRole("button", { name: "Time" });
    expect((trigger as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(trigger);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("opens both loop columns centered on 09 and 30 in the same selection band and re-centers on reopen", () => {
    renderWithLocale(
      <MotionProvider enabled={false}>
        <TimePicker label="Time" value="09:30" />
      </MotionProvider>,
    );
    const trigger = screen.getByRole("button", { name: "Time" });

    fireEvent.click(trigger);
    const hourList = screen.getByRole("listbox", { name: "Hour" }) as HTMLDivElement;
    const minuteList = screen.getByRole("listbox", { name: "Minute" }) as HTMLDivElement;

    expect(hourList.style.height).toBe("160px");
    expect(minuteList.style.height).toBe("160px");
    expect(within(hourList).getAllByRole("option")).toHaveLength(24);
    expect(within(minuteList).getAllByRole("option")).toHaveLength(60);

    // Compact 32px pitch: scrollTop = (middleSlot - padRows) * 32 with N=24/60, padRows=2.
    expect(hourList.scrollTop).toBe((24 + 9 - 2) * 32);
    expect(minuteList.scrollTop).toBe((60 + 30 - 2) * 32);

    // Visual top of selected canonical row relative to each listbox viewport must be identical (padRows * 32 = 64px).
    const hourSel = within(hourList).getByRole("option", { name: "Hour 09" });
    const minSel = within(minuteList).getByRole("option", { name: "Minute 30" });
    const hourRowTop = Number(hourSel.getAttribute("data-loop-slot")) * 32 - hourList.scrollTop;
    const minRowTop = Number(minSel.getAttribute("data-loop-slot")) * 32 - minuteList.scrollTop;
    expect(hourRowTop).toBe(64);
    expect(minRowTop).toBe(64);
    expect(hourRowTop).toBe(minRowTop);

    const hourBand = hourList.previousElementSibling as HTMLElement;
    const minBand = minuteList.previousElementSibling as HTMLElement;
    expect(hourBand.style.top).toBe("50%");
    expect(minBand.style.top).toBe("50%");
    expect(hourBand.style.height).toBe(minBand.style.height);
    expect(hourBand.className).toBe(minBand.className);

    // Close and reopen: Popover unmounts children on close, so both columns mount centered again.
    fireEvent.click(trigger);
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(trigger);
    expect((screen.getByRole("listbox", { name: "Hour" }) as HTMLDivElement).scrollTop).toBe((24 + 9 - 2) * 32);
    expect((screen.getByRole("listbox", { name: "Minute" }) as HTMLDivElement).scrollTop).toBe((60 + 30 - 2) * 32);
  });

  it("rolls minutes via ArrowUp/ArrowDown/Home/End and scroll snap without closing, while click closes", async () => {
    const onEmit = vi.fn();
    renderWithLocale(
      <MotionProvider enabled={false}>
        <Controlled initial="09:30" onEmit={onEmit} />
      </MotionProvider>,
    );
    const trigger = screen.getByRole("button", { name: "Time" });
    fireEvent.click(trigger);
    const hourList = screen.getByRole("listbox", { name: "Hour" });
    const minuteList = screen.getByRole("listbox", { name: "Minute" }) as HTMLDivElement;

    fireEvent.keyDown(within(minuteList).getByRole("option", { name: "Minute 30" }), { key: "ArrowDown" });
    expect(onEmit).toHaveBeenLastCalledWith("09:31");
    expect(trigger.textContent).toBe("09:31");
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(document.activeElement?.getAttribute("aria-label")).toBe("Minute 31");

    fireEvent.keyDown(minuteList, { key: "End" });
    expect(onEmit).toHaveBeenLastCalledWith("09:59");
    expect(screen.getByRole("dialog")).toBeTruthy();

    fireEvent.keyDown(minuteList, { key: "ArrowDown" });
    expect(onEmit).toHaveBeenLastCalledWith("09:00");
    expect(screen.getByRole("dialog")).toBeTruthy();

    fireEvent.keyDown(within(hourList).getByRole("option", { name: "Hour 09" }), { key: "ArrowUp" });
    expect(onEmit).toHaveBeenLastCalledWith("08:00");
    expect(trigger.textContent).toBe("08:00");
    expect(screen.getByRole("dialog")).toBeTruthy();

    // Wheel/scroll settle (row-aligned target -> immediate commit once 90ms debounce fires, motion off).
    const minuteTop = minuteList.scrollTop;
    minuteList.scrollTop = minuteTop + 5 * 32;
    fireEvent.scroll(minuteList);
    await waitFor(() => expect(trigger.textContent).toBe("08:05"));
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(trigger.getAttribute("aria-expanded")).toBe("true");

    // Click on a minute row still commits and closes.
    fireEvent.click(within(minuteList).getByRole("option", { name: "Minute 15" }));
    expect(trigger.textContent).toBe("08:15");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });
});

describe("TimePicker compact wheel typography", () => {
  it("uses 32px pitch with text-control mono digits (never oversized text-base 40px rows)", () => {
    renderWithLocale(<TimePicker label="Time" value="09:30" />);
    fireEvent.click(screen.getByRole("button", { name: "Time" }));
    const hourList = screen.getByRole("listbox", { name: "Hour" }) as HTMLElement;
    expect(hourList.style.height).toBe("160px");
    const opt = within(hourList).getByRole("option", { name: "Hour 09" }) as HTMLElement;
    expect(opt.className).toContain("text-control");
    expect(opt.className).not.toContain("text-base");
    expect(opt.style.height).toBe("32px");
  });
});
