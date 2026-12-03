import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { VirtualKeyboard, type VirtualKeyboardVariant } from "../src/keyboard/index.ts";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

// The unmount release of one keyboard can land (deferred) inside the next
// test's act flush, so assertions match the characteristic report payloads
// rather than call positions.
describe("VirtualKeyboard", () => {
  it("renders the full clusters by default and only the numpad for the numpad variant", () => {
    const onReport = vi.fn();
    const { rerender } = render(<VirtualKeyboard onReport={onReport} />);

    // full: a main-block key and a numpad key both exist
    expect(screen.getByRole("button", { name: "q" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Num" })).toBeTruthy();

    rerender(<VirtualKeyboard onReport={onReport} variant="numpad" />);
    expect(screen.queryByRole("button", { name: "q" })).toBeNull();
    expect(screen.getByRole("button", { name: "Num" })).toBeTruthy();
  });

  it.each<[VirtualKeyboardVariant]>([["full"], ["compact"], ["numpad"]])(
    "renders the %s variant without crashing",
    (variant) => {
      render(<VirtualKeyboard onReport={vi.fn()} variant={variant} />);
      expect(document.querySelector('[role="group"]')).toBeTruthy();
    },
  );

  it("sends an 8-byte keyDown report when a keycap is pressed", () => {
    const onReport = vi.fn();
    render(<VirtualKeyboard onReport={onReport} />);

    fireEvent.pointerDown(screen.getByRole("button", { name: "q" }));
    // HID usage 0x14 = q
    expect(onReport).toHaveBeenCalledWith([0, 0, 0x14, 0, 0, 0, 0, 0]);
  });

  it("latches Shift, applies it to the next key, then releases everything", async () => {
    const onReport = vi.fn();
    render(<VirtualKeyboard onReport={onReport} />);

    const shifts = screen.getAllByRole("button", { name: "Shift" });
    fireEvent.pointerDown(shifts[0]!);
    expect(onReport).toHaveBeenCalledWith([2, 0, 0, 0, 0, 0, 0, 0]);

    fireEvent.pointerDown(screen.getByRole("button", { name: "q" }));
    console.log("CALLS:", JSON.stringify(onReport.mock.calls));
    expect(onReport).toHaveBeenCalledWith([2, 0, 0x14, 0, 0, 0, 0, 0]);

    // shift+q up, shift up — back to idle
    fireEvent.pointerUp(screen.getByRole("button", { name: "q" }));
    await act(async () => {});
    expect(onReport).toHaveBeenCalledWith([2, 0, 0, 0, 0, 0, 0, 0]);
    expect(onReport).toHaveBeenCalledWith([0, 0, 0, 0, 0, 0, 0, 0]);
  });

  it("uses the provided labels for the title and close affordance", () => {
    render(<VirtualKeyboard onReport={vi.fn()} labels={{ title: "Clavier", close: "Fermer" }} onClose={vi.fn()} />);
    expect(screen.getByRole("group", { name: "Clavier" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Fermer" })).toBeTruthy();
  });
});
