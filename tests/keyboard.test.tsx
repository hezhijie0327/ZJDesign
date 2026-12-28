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
    expect(screen.getByRole("button", { name: "num" })).toBeTruthy();

    rerender(<VirtualKeyboard onReport={onReport} variant="numpad" />);
    expect(screen.queryByRole("button", { name: "q" })).toBeNull();
    expect(screen.getByRole("button", { name: "num" })).toBeTruthy();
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

  it("desktop Windows uses MX Keys sync (lowercase letters, left-center words, dual modifier legends with Win icon first)", () => {
    render(<VirtualKeyboard isMac={false} onReport={vi.fn()} />);
    const win = screen.getByRole("button", { name: "Win" });
    expect(win.querySelector("svg")).not.toBeNull();
    expect(win.textContent).toContain("opt");
    for (const shift of screen.getAllByRole("button", { name: "Shift" })) {
      expect(shift.textContent).toBe("shift");
      expect(shift.querySelector("svg")).toBeNull();
    }
    expect(screen.getByRole("button", { name: "Backspace" }).textContent).toBe("backspace");
    for (const enter of screen.getAllByRole("button", { name: "Enter" })) {
      expect(enter.textContent).toBe("enter");
    }
    for (const ctrl of screen.getAllByRole("button", { name: "Ctrl" })) expect(ctrl.textContent).toContain("ctrl");
    for (const alt of screen.getAllByRole("button", { name: "Alt" })) expect(alt.textContent).toContain("alt");
    const q = screen.getByRole("button", { name: "q" });
    expect(q.textContent).toBe("q");
    expect(q.getAttribute("aria-label")).toBe("q");
  });

  it("desktop Mac uses MX Keys dual modifier legends with Mac piece first and lowercase left-center letters/words", () => {
    render(<VirtualKeyboard isMac onReport={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Ctrl" }).textContent).toBe("ctrl");
    for (const btn of screen.getAllByRole("button", { name: "⌥ Opt" })) {
      expect(btn.textContent).toContain("opt");
      expect(btn.querySelector("svg")).not.toBeNull();
    }
    for (const btn of screen.getAllByRole("button", { name: "⌘ Cmd" })) expect(btn.textContent).toContain("cmd");
    for (const shift of screen.getAllByRole("button", { name: "Shift" })) expect(shift.textContent).toBe("shift");
    expect(screen.getByRole("button", { name: "Backspace" }).textContent).toBe("backspace");
    for (const enter of screen.getAllByRole("button", { name: "Enter" })) expect(enter.textContent).toBe("enter");
    expect(screen.getByRole("button", { name: "q" }).textContent).toBe("q");
  });

  it("prints desktop letters lowercase by default and uppercase only on Shift latch or CapsLock", async () => {
    const onReport = vi.fn();
    render(<VirtualKeyboard mobile={false} isMac onReport={onReport} />);
    const q = () => screen.getByRole("button", { name: "q" });
    expect(q().textContent).toBe("q");
    expect(screen.getByRole("button", { name: "a" }).textContent).toBe("a");
    expect(q().querySelector("span")!.className).toContain("text-sm");

    // Tap Shift: latches down -> letters flip to uppercase at the same text-sm size.
    const shift = screen.getAllByRole("button", { name: "Shift" })[0]!;
    await act(async () => {
      fireEvent.pointerDown(shift);
      fireEvent.pointerUp(shift);
    });
    expect(q().textContent).toBe("Q");
    expect(screen.getByRole("button", { name: "a" }).textContent).toBe("A");
    expect(q().querySelector("span")!.className).toContain("text-sm");

    // Typing a letter completes and releases the Shift latch -> back to lowercase.
    await act(async () => {
      fireEvent.pointerDown(q());
      fireEvent.pointerUp(q());
    });
    expect(onReport).toHaveBeenCalledWith([2, 0, 0x14, 0, 0, 0, 0, 0]);
    expect(q().textContent).toBe("q");

    // CapsLock toggles capsOn -> uppercase until toggled off again.
    const caps = screen.getByRole("button", { name: "Caps" });
    await act(async () => {
      fireEvent.pointerDown(caps);
      fireEvent.pointerUp(caps);
    });
    expect(q().textContent).toBe("Q");
    await act(async () => {
      fireEvent.pointerDown(caps);
      fireEvent.pointerUp(caps);
    });
    expect(q().textContent).toBe("q");
  });

  it("pins the held modifier fill on hover so hover:bg-paper never darkens a latched cap", async () => {
    render(<VirtualKeyboard mobile={false} isMac onReport={vi.fn()} />);
    const caps = screen.getByRole("button", { name: "Caps" });
    await act(async () => {
      fireEvent.pointerDown(caps);
      fireEvent.pointerUp(caps);
    });
    expect(caps.getAttribute("data-pressed")).toBe("true");
    expect(caps.className).toContain("bg-accent-strong");
    expect(caps.className).toContain("hover:bg-accent-strong");
    expect(caps.className).toContain("hover:text-accent-contrast");
    expect(caps.className).not.toContain("hover:bg-paper");
    for (const sh of screen.getAllByRole("button", { name: "Shift" })) {
      await act(async () => {
        fireEvent.pointerDown(sh);
        fireEvent.pointerUp(sh);
      });
      expect(sh.getAttribute("data-pressed")).toBe("true");
      expect(sh.className).toContain("hover:bg-accent-strong");
      await act(async () => {
        fireEvent.pointerDown(sh);
        fireEvent.pointerUp(sh);
      });
    }
  });

  it("unifies desktop font sizes by key role (F-keys match A–Z, all word legends match enter/backspace)", () => {
    render(<VirtualKeyboard mobile={false} isMac onReport={vi.fn()} />);
    const spanClass = (btn: HTMLElement) => {
      const span = btn.querySelector(":scope > span");
      expect(span).not.toBeNull();
      return span!.className;
    };

    // F1–F12 use the exact same text-sm face as A–Z letters (including F10–F12).
    const letterClass = spanClass(screen.getByRole("button", { name: "q" }));
    expect(letterClass).toContain("text-sm");
    for (let f = 1; f <= 12; f++) {
      expect(spanClass(screen.getByRole("button", { name: `F${f}` }))).toBe(letterClass);
    }

    // enter (main and numpad), backspace, caps lock, esc, tab, shift and control words all share text-chip.
    const backspaceBtn = screen.getByRole("button", { name: "Backspace" });
    const backspaceClass = spanClass(backspaceBtn);
    expect(backspaceClass).toContain("text-chip");
    // MX Keys centers `backspace` horizontally on its cap (never left-aligned cramping the right lip).
    expect(backspaceBtn.className).not.toContain("justify-start");
    expect(backspaceBtn.className).toContain("justify-center");
    for (const enter of screen.getAllByRole("button", { name: "Enter" })) {
      expect(spanClass(enter)).toBe(backspaceClass);
    }
    for (const label of ["esc", "tab", "Caps", "Shift", "ctrl", "prtsc", "home", "num", "fn"]) {
      for (const b of screen.queryAllByRole("button", { name: label })) {
        expect(spanClass(b)).toBe(backspaceClass);
      }
    }
  });

  it("lays out desktop main block and numpad on one shared MX Keys unit grid", () => {
    render(<VirtualKeyboard mobile={false} isMac onReport={vi.fn()} />);
    const boxOf = (btn: HTMLElement) => {
      const box = btn.parentElement as HTMLElement;
      const left = Number.parseFloat(box.style.left);
      const top = Number.parseFloat(box.style.top);
      const width = Number.parseFloat(box.style.width);
      const height = Number.parseFloat(box.style.height);
      return { left, top, width, height, right: left + width };
    };
    const allGeo = (label: string) =>
      screen
        .getAllByRole("button", { name: label })
        .map(boxOf)
        .sort((a, b) => a.top - b.top || a.left - b.left);

    // Square 40px 1u letter caps (never squished portrait keys).
    for (const label of ["q", "w", "a", "s", "z", "x"]) {
      const g = allGeo(label)[0]!;
      expect(g.width).toBeCloseTo(40, 5);
      expect(g.height).toBeCloseTo(40, 5);
    }

    // Control and NumLock legends print lowercase words on desktop.
    for (const label of ["prtsc", "scrlk", "pause", "ins", "home", "pgup", "del", "end", "pgdn", "num"]) {
      expect(screen.getByRole("button", { name: label }).textContent).toBe(label);
    }

    // Exact MX Keys / ANSI left stagger and backspace slot from `` ` `` left slot.
    const grave = allGeo("`")[0]!;
    expect(allGeo("q")[0]!.left - grave.left).toBeCloseTo(1.5 * 46, 5);
    expect(allGeo("a")[0]!.left - grave.left).toBeCloseTo(1.75 * 46, 5);
    expect(allGeo("z")[0]!.left - grave.left).toBeCloseTo(2.25 * 46, 5);
    const backspace = allGeo("Backspace")[0]!;
    expect(backspace.left - grave.left).toBeCloseTo(13 * 46, 5);

    // backspace, \\, main enter and right shift share one main-block right edge.
    const mainEnter = screen
      .getAllByRole("button", { name: "Enter" })
      .map(boxOf)
      .sort((a, b) => a.top - b.top)[0]!;
    expect(allGeo("\\")[0]!.right).toBeCloseTo(backspace.right, 5);
    expect(mainEnter.right).toBeCloseTo(backspace.right, 5);
    const shifts = screen.getAllByRole("button", { name: "Shift" }).map(boxOf);
    expect(shifts[1]!.right).toBeCloseTo(backspace.right, 5);

    // Bottom row asymmetric MX Keys positions: opt|start at 1.5u, Space left aligned with C (4.3u).
    const optLeft = screen.getAllByRole("button", { name: "⌥ Opt" }).map(boxOf)[0]!;
    expect(optLeft.left - grave.left).toBeCloseTo(1.5 * 46, 5);
    const space = allGeo("Space")[0]!;
    expect(space.left - grave.left).toBeCloseTo(4.3 * 46, 5);

    // fn sits between right cmd|alt and right opt|ctrl on the bottom row.
    const fn = boxOf(screen.getByRole("button", { name: "fn" }));
    expect(fn.top).toBeCloseTo(space.top, 5);
    const opts = screen
      .getAllByRole("button", { name: "⌥ Opt" })
      .map(boxOf)
      .sort((a, b) => a.left - b.left);
    const cmds = screen
      .getAllByRole("button", { name: "⌘ Cmd" })
      .map(boxOf)
      .sort((a, b) => a.left - b.left);
    expect(fn.left).toBeGreaterThan(cmds[1]!.left);
    expect(fn.left).toBeLessThan(opts[1]!.left);

    // Main-block right edge is one straight line including bottom opt|ctrl;
    // nav/arrow left edges (prtsc/ins/del/←) share one straight column line.
    expect(opts[1]!.right).toBeCloseTo(backspace.right, 5);
    const navLeft = allGeo("prtsc")[0]!.left;
    expect(allGeo("ins")[0]!.left).toBeCloseTo(navLeft, 5);
    expect(allGeo("del")[0]!.left).toBeCloseTo(navLeft, 5);
    expect(allGeo("←")[0]!.left).toBeCloseTo(navLeft, 5);

    // Numpad: shared 4-column grid aligned with main rows; + and enter span 2 rows, 0 spans 2 cols.
    const num = boxOf(screen.getByRole("button", { name: "num" }));
    expect(num.top).toBeCloseTo(grave.top, 5);
    for (const label of ["7", "4", "1"]) {
      const numpadDigit = allGeo(label)[1]!; // second is numpad (lower row than top digit row)
      expect(numpadDigit.left).toBeCloseTo(num.left, 5);
    }
    const plus = boxOf(screen.getByRole("button", { name: "+" }));
    const npEnter = screen.getAllByRole("button", { name: "Enter" }).map(boxOf)[1]!;
    expect(npEnter.left).toBeCloseTo(plus.left, 5);
    expect(npEnter.height).toBeCloseTo(86, 5);
    expect(npEnter.top).toBeCloseTo(allGeo("1")[1]!.top, 5);
    const npZero = allGeo("0")[1]!;
    const npDot = allGeo(".")[1]!;
    expect(npZero.left).toBeCloseTo(num.left, 5);
    expect(npDot.left).toBeCloseTo(npZero.right + 6, 5);
    expect(npZero.right).toBeCloseTo(npDot.left - 6, 5);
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
      expect(screen.queryByRole("button", { name: "num" })).toBeNull();
      const group = screen.getByRole("group");
      expect(group.classList.contains("fixed")).toBe(true);
      expect(group.classList.contains("inset-x-0")).toBe(true);
    } finally {
      restore();
    }
  });

  it("renders explicit mobile={true} as a contained inline preview instead of viewport-fixed full-width SHEET", () => {
    render(<VirtualKeyboard mobile isMac={false} onReport={vi.fn()} />);
    const group = screen.getByRole("group");
    expect(group.classList.contains("relative")).toBe(true);
    expect(group.classList.contains("max-w-[24rem]")).toBe(true);
    expect(group.classList.contains("fixed")).toBe(false);
    expect(group.classList.contains("inset-x-0")).toBe(false);
    // Full mobile layer switching still works inside the inline preview.
    expect(screen.getByRole("button", { name: "123" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "123" }));
    expect(screen.getByRole("button", { name: "#+=" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "ABC" })).toBeTruthy();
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
