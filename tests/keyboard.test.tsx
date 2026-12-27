import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { VirtualKeyboardVariant } from "../src/keyboard/index.ts";
import { VirtualKeyboard } from "../src/keyboard/index.ts";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function installNarrowViewport(): () => void {
  const original = window.matchMedia;
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query === "(max-width: 767px)",
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
  return () => {
    window.matchMedia = original;
  };
}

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

  it("uses the mobile sheet layout on a narrow fine-pointer viewport", () => {
    const restore = installNarrowViewport();
    try {
      render(<VirtualKeyboard onReport={vi.fn()} />);
      expect(screen.getByRole("button", { name: "123" })).toBeTruthy();
      expect(screen.queryByRole("button", { name: "Num" })).toBeNull();
    } finally {
      restore();
    }
  });

  it("lays out the 123 and #+= layers with iOS key positions", () => {
    const restore = installNarrowViewport();
    try {
      render(<VirtualKeyboard onReport={vi.fn()} />);
      fireEvent.click(screen.getByRole("button", { name: "123" }));
      for (const label of ["-", "/", ":", ";", "(", ")", "$", "&", "@", '"']) {
        expect(screen.getByRole("button", { name: label })).toBeTruthy();
      }
      expect(screen.getByRole("button", { name: "ABC" })).toBeTruthy();

      fireEvent.click(screen.getByRole("button", { name: "#+=" }));
      for (const label of ["[", "]", "{", "}", "#", "%", "^", "*", "+", "="]) {
        expect(screen.getByRole("button", { name: label })).toBeTruthy();
      }
      expect(screen.getByRole("button", { name: "ABC" })).toBeTruthy();

      // The in-grid 123 key returns to the number layer.
      fireEvent.click(screen.getByRole("button", { name: "123" }));
      expect(screen.getByRole("button", { name: "#+=" })).toBeTruthy();
    } finally {
      restore();
    }
  });

  it("sends Shift + keycode for mobile shifted symbol keys", async () => {
    const restore = installNarrowViewport();
    const onReport = vi.fn();
    try {
      render(<VirtualKeyboard onReport={onReport} />);
      fireEvent.click(screen.getByRole("button", { name: "123" }));
      await act(async () => {
        fireEvent.pointerDown(screen.getByRole("button", { name: "(" }));
      });
      // Shift down + Digit9 down (0x26) — the US-layout "(" glyph.
      expect(onReport).toHaveBeenCalledWith([2, 0, 0x26, 0, 0, 0, 0, 0]);
      // The number layer drops back to letters after one tap.
      expect(screen.getByRole("button", { name: "123" })).toBeTruthy();
    } finally {
      restore();
    }
  });
});
