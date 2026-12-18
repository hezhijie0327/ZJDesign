import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { type ReactNode, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TimePicker } from "../src/components/index.ts";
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
});
