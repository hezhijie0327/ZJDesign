import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { type ReactNode, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Segmented } from "../src/elements/Segmented/Segmented.tsx";
import { Select } from "../src/elements/Select/Select.tsx";
import { type HotkeyBinding, useHotkeys } from "../src/hooks/useHotkeys.ts";

afterEach(() => {
  cleanup();
});

function Host({ bindings, children }: { bindings: HotkeyBinding[]; children?: ReactNode }) {
  useHotkeys(bindings);
  return <>{children}</>;
}

function KeyboardControlHost({
  globalArrowRight,
  globalArrowDown,
}: {
  globalArrowRight: () => void;
  globalArrowDown: () => void;
}) {
  const [value, setValue] = useState<"quick" | "pro">("quick");
  return (
    <Host
      bindings={[
        { key: "ArrowRight", handler: globalArrowRight },
        { key: "ArrowDown", handler: globalArrowDown },
      ]}
    >
      <Segmented
        label="Mode"
        onChange={setValue}
        options={[
          { value: "quick", label: "Quick" },
          { value: "pro", label: "Pro" },
        ]}
        value={value}
      />
      <Select
        label="Choice"
        onValueChange={() => {}}
        options={[
          { value: "a", label: "Alpha" },
          { value: "b", label: "Beta" },
        ]}
        value="a"
      />
    </Host>
  );
}

describe("useHotkeys Inspector keyboard-interference guards", () => {
  it("suppresses non-allowInInput bare shortcuts inside [role=dialog], [role=combobox] and [aria-haspopup] (including descendants)", () => {
    const onLetter = vi.fn();
    const onArrow = vi.fn();
    render(
      <Host
        bindings={[
          { key: "t", handler: onLetter },
          { key: "ArrowRight", handler: onArrow },
        ]}
      >
        <div role="dialog" aria-label="Mobile inspector">
          <button type="button" data-testid="drawer-btn">
            <span data-testid="drawer-inner">Drawer action</span>
          </button>
        </div>
        <Select label="Engine" onValueChange={() => {}} options={[{ value: "ts", label: "TS" }]} value="ts" />
        <button type="button" aria-haspopup="dialog" data-testid="picker-trigger">
          <span data-testid="picker-inner">Color</span>
        </button>
      </Host>,
    );

    const targets = [
      screen.getByTestId("drawer-btn"),
      screen.getByTestId("drawer-inner"),
      screen.getByRole("combobox", { name: "Engine" }),
      screen.getByTestId("picker-trigger"),
      screen.getByTestId("picker-inner"),
    ];
    for (const target of targets) {
      fireEvent.keyDown(target, { key: "t" });
      fireEvent.keyDown(target, { key: "ArrowRight" });
      fireEvent.keyDown(target, { key: "l" });
    }
    expect(onLetter).not.toHaveBeenCalled();
    expect(onArrow).not.toHaveBeenCalled();
  });

  it("preserves the intentional Cmd/Ctrl+K allowInInput exception inside dialogs, comboboxes and inputs", () => {
    const palette = vi.fn();
    render(
      <Host bindings={[{ key: "k", mod: "meta", allowInInput: true, handler: palette }]}>
        <div role="dialog" aria-label="Dialog">
          <input data-testid="inside-dialog-input" />
        </div>
        <Select label="Language" onValueChange={() => {}} options={[{ value: "en", label: "EN" }]} value="en" />
      </Host>,
    );

    const combo = screen.getByRole("combobox", { name: "Language" });
    expect(fireEvent.keyDown(combo, { key: "k", metaKey: true })).toBe(false);
    expect(fireEvent.keyDown(screen.getByTestId("inside-dialog-input"), { key: "k", ctrlKey: true })).toBe(false);
    expect(palette).toHaveBeenCalledTimes(2);
  });

  it("lets normal Segmented and Select keyboard handling run while keeping global hotkeys quiet", () => {
    const globalArrowRight = vi.fn();
    const globalArrowDown = vi.fn();
    render(<KeyboardControlHost globalArrowDown={globalArrowDown} globalArrowRight={globalArrowRight} />);
    const quick = screen.getByRole("radio", { name: "Quick" });
    fireEvent.keyDown(quick, { key: "ArrowRight" });
    expect(screen.getByRole("radio", { name: "Pro" }).getAttribute("aria-checked")).toBe("true");
    expect(globalArrowRight).not.toHaveBeenCalled();

    const combo = screen.getByRole("combobox", { name: "Choice" });
    fireEvent.keyDown(combo, { key: "ArrowDown" });
    expect(combo.getAttribute("aria-expanded")).toBe("true");
    expect(globalArrowDown).not.toHaveBeenCalled();
  });

  it("still fires on plain non-input buttons outside guarded scopes and keeps native input/repeat/IME guards", () => {
    const onT = vi.fn();
    render(
      <Host bindings={[{ key: "t", handler: onT }]}>
        <button type="button" data-testid="plain-btn">
          Plain
        </button>
        <input data-testid="native-input" />
        <textarea data-testid="native-textarea" />
      </Host>,
    );

    fireEvent.keyDown(screen.getByTestId("native-input"), { key: "t" });
    fireEvent.keyDown(screen.getByTestId("native-textarea"), { key: "t" });
    fireEvent.keyDown(screen.getByTestId("plain-btn"), { key: "t", repeat: true });
    fireEvent.keyDown(screen.getByTestId("plain-btn"), { key: "t", isComposing: true });
    expect(onT).not.toHaveBeenCalled();

    fireEvent.keyDown(screen.getByTestId("plain-btn"), { key: "t" });
    expect(onT).toHaveBeenCalledTimes(1);
  });
});
