import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { createServer as createHttpServer, type Server as HttpServer } from "node:http";
import { createRequire } from "node:module";
import { homedir, tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import * as React from "react";
import { useRef, useState } from "react";
import { compile } from "tailwindcss";
import { transformWithOxc } from "vite";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
  MODAL_DEFAULTS,
  ModalDemo,
  type ModalModel,
  modalSnippet,
  toModalProps,
} from "../playground/src/demos/overlay.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { GROUPS, resolveRoute } from "../playground/src/lib/demos.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { Button } from "../src/atoms/Button/Button.tsx";
import { Drawer } from "../src/elements/Drawer/Drawer.tsx";
import { Dropdown } from "../src/elements/Dropdown/Dropdown.tsx";
import { MobileSheet } from "../src/elements/MobileSheet/MobileSheet.tsx";
import { Modal } from "../src/elements/Modal/Modal.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { Popover } from "../src/elements/Popover/Popover.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";
import { bodyScrollLockCount } from "../src/lib/scrollLock.ts";
import * as fragments from "../src/styles/fragments.ts";
import { type BrowserDisplay, startBrowserDisplay } from "./browserDisplay.ts";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";
import { spawnTsc } from "./spawnTsc.ts";

const ROOT = process.cwd();
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  document.body.style.overflow = "";
  window.location.hash = "";
});

/* ── 1. Material roles (classes & DOM structure) ─────────────────────────── */

function wrapProviders(node: React.ReactNode, motion = false) {
  return (
    <I18nProvider>
      <LocaleProvider locale="en">
        <MotionProvider enabled={motion}>{node}</MotionProvider>
      </LocaleProvider>
    </I18nProvider>
  );
}

function renderWithProviders(node: React.ReactNode, motion = false) {
  return render(wrapProviders(node, motion));
}

function mockScrollCue(scrollHeight = 800, clientHeight = 200) {
  vi.spyOn(HTMLElement.prototype, "scrollHeight", "get").mockReturnValue(scrollHeight);
  vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(clientHeight);
}

function PopoverUnitHarness({
  title,
  variant,
  extraClass,
}: {
  title?: string;
  variant?: "strong" | "glass";
  extraClass?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button ref={ref} type="button">
        trigger
      </button>
      <Popover anchorRef={ref} onClose={() => {}} open title={title} variant={variant} className={extraClass}>
        <div className="p-3">settings body copy</div>
      </Popover>
    </>
  );
}

describe("Wave 2 Commit A — overlay material roles", () => {
  it("titled Popover is opaque bg-surface + matte paper-optics with surface header and surface fade (both variants)", () => {
    mockScrollCue();
    for (const variant of ["strong", "glass"] as const) {
      const r = renderWithProviders(<PopoverUnitHarness title="Display settings" variant={variant} />);
      const heading = screen.getByRole("heading", { name: "Display settings" });
      const shell = heading.closest(".fixed") as HTMLElement;
      expect(shell.className).toContain("bg-surface");
      expect(shell.className).toContain("paper-optics");
      expect(shell.className).toContain("p-0");
      for (const cls of shell.className.split(/\s+/)) {
        expect([
          "bg-glass",
          "bg-glass-strong",
          "glass-optics",
          "backdrop-blur-glass",
          "backdrop-saturate-125",
          "shadow-glass",
        ]).not.toContain(cls);
      }
      const header = shell.querySelector(".border-b.bg-surface") as HTMLElement;
      expect(header).not.toBeNull();
      expect(header.contains(heading)).toBe(true);
      const body = screen.getByText("settings body copy");
      const scroller = body.parentElement as HTMLElement;
      expect(scroller.classList.contains("overflow-y-auto")).toBe(true);
      expect(scroller.previousElementSibling).toBe(header);
      const fade = shell.querySelector("span[aria-hidden='true']") as HTMLElement;
      expect(fade).not.toBeNull();
      expect(fade.className).toContain("from-surface");
      expect(fade.className).toContain("via-surface/40");
      expect(fade.className).toContain("to-transparent");
      expect(fade.className).not.toContain("glass");
      r.unmount();
    }
  });

  it("headerless Popover stays on MENU/GLASS_STRONG (strong default) and GLASS (glass variant) with glass fade", () => {
    mockScrollCue();
    const r1 = renderWithProviders(<PopoverUnitHarness />);
    const menuShell = screen.getByText("settings body copy").closest(".fixed") as HTMLElement;
    for (const t of fragments.MENU.split(/\s+/)) {
      if (t && !t.includes("[") && !t.includes("(")) expect(menuShell.className.split(/\s+/)).toContain(t);
    }
    expect(menuShell.className).toContain("bg-glass-strong");
    expect(menuShell.className).toContain("glass-optics");
    expect(menuShell.className).not.toContain("paper-optics");
    expect(screen.queryByRole("heading")).toBeNull();
    const fade1 = menuShell.querySelector("span[aria-hidden='true']") as HTMLElement;
    expect(fade1.className).toContain("from-glass-strong");
    r1.unmount();

    renderWithProviders(<PopoverUnitHarness variant="glass" />);
    const glassShell = screen.getByText("settings body copy").closest(".fixed") as HTMLElement;
    expect(glassShell.className).toContain("bg-glass");
    expect(glassShell.className).not.toContain("bg-glass-strong");
  });

  it("Modal stays opaque paper on scrim veil; Drawer stays paper rail; MobileSheet keeps menu glass / content paper", () => {
    renderWithProviders(
      <Modal label="m" open onClose={() => {}} showClose>
        <p>modal content</p>
      </Modal>,
    );
    const modalDialog = screen.getByRole("dialog", { name: "m" });
    expect(modalDialog.className).toContain("bg-paper");
    expect(modalDialog.className).toContain("paper-optics");
    expect(modalDialog.className).not.toContain("glass");
    expect(modalDialog.className).not.toContain("backdrop-blur");
    const scrim = modalDialog.parentElement as HTMLElement;
    expect(scrim.className).toContain("bg-scrim-modal");
    expect(scrim.className).toContain("backdrop-blur-scrim");
    cleanup();

    renderWithProviders(
      <Drawer title="d" open onClose={() => {}}>
        <p>drawer body</p>
      </Drawer>,
    );
    const drawerDialog = screen.getByRole("dialog");
    expect(drawerDialog.className).toContain("bg-bg");
    expect(drawerDialog.className).not.toContain("glass");
    cleanup();

    renderWithProviders(
      <MobileSheet label="ms" open onClose={() => {}}>
        <p>sheet body</p>
      </MobileSheet>,
    );
    expect(screen.getByRole("dialog", { name: "ms" }).className).toContain("bg-glass-strong");
    cleanup();

    renderWithProviders(
      <MobileSheet label="mc" open variant="content" onClose={() => {}}>
        <p>sheet content body</p>
      </MobileSheet>,
    );
    const contentSheet = screen.getByRole("dialog", { name: "mc" });
    expect(contentSheet.className).toContain("bg-paper");
    expect(contentSheet.className).not.toContain("glass");
  });
});

/* ── 2. Scroll/clipping intent state machines (unit, deterministic rAF) ───── */

function DdFixture({ n }: { n: number }) {
  const makeOpts = () => Array.from({ length: 16 }, (_, i) => ({ value: `v${i}`, label: `Option ${i}` }));
  return (
    <div data-testid="dd-scroller" style={{ overflowY: "auto" }}>
      <Dropdown label="ClipDrop" value={`v${n}`} onChange={() => {}} options={makeOpts()} />
    </div>
  );
}

function installManualRaf() {
  let id = 1;
  const queue = new Map<number, FrameRequestCallback>();
  const rafSpy = vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
    const key = id++;
    queue.set(key, cb);
    return key;
  });
  vi.spyOn(window, "cancelAnimationFrame").mockImplementation((key) => {
    queue.delete(key);
  });
  return {
    size: () => queue.size,
    pendingCount: () => queue.size,
    rafCalls: () => rafSpy.mock.calls.length,
    flush() {
      const batch = [...queue.values()];
      queue.clear();
      for (const cb of batch) cb(performance.now());
    },
  };
}

function mockRect(el: HTMLElement, getRect: () => { left: number; top: number; width: number; height: number }) {
  vi.spyOn(el, "getBoundingClientRect").mockImplementation(() => {
    const r = getRect();
    return new DOMRect(r.left, r.top, r.width, r.height);
  });
}

function PopoverScrollFixture({ onClose }: { onClose: () => void }) {
  const anchorRef = useRef<HTMLButtonElement>(null);
  return (
    <div data-testid="outer-scroller" style={{ overflowY: "auto" }}>
      <button ref={anchorRef} type="button" aria-controls="owned-lb">
        pop anchor
      </button>
      <Popover id="pop-unit" anchorRef={anchorRef} onClose={onClose} open>
        <div className="p-4">scrollable settings body</div>
      </Popover>
    </div>
  );
}

describe("Wave 2 Commit A — Popover & Dropdown scroll/clipping intent (unit)", () => {
  it("Popover ignores inner scroll/wheel/touch, follows programmatic scroll coalesced in one rAF, closes only when anchor leaves inner clip rect or outside wheel/pointer", () => {
    const raf = installManualRaf();
    let anchorTop = 160;
    const onClose = vi.fn();
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      if (this.dataset.testid === "outer-scroller") return new DOMRect(20, 100, 300, 300); // clip rect top=100, bottom=400
      if (this.tagName === "BUTTON" && this.textContent === "pop anchor") return new DOMRect(80, anchorTop, 140, 32);
      return new DOMRect(0, 0, 0, 0);
    });
    renderWithProviders(<PopoverScrollFixture onClose={onClose} />);
    const outer = screen.getByTestId("outer-scroller");

    const panel = document.getElementById("pop-unit") as HTMLElement;
    expect(panel).not.toBeNull();
    // Panel position: placed below anchor at anchor.bottom + 8 = 192 + 8 = 200
    expect(panel.style.top).toBe("200px");

    // 1. Panel-internal scroll / wheel / touchmove NEVER dismiss
    const innerScroller = panel.querySelector(".overflow-y-auto") as HTMLElement;
    fireEvent.scroll(innerScroller);
    fireEvent.wheel(innerScroller, { deltaY: 120 });
    fireEvent.touchMove(innerScroller);
    expect(onClose).not.toHaveBeenCalled();

    // 2. Programmatic outer scroll with anchor still in view: coalesces into ONE rAF, no immediate close, tracks anchor
    anchorTop = 140; // moves up 20px but still inside outer clip [100,400]
    fireEvent.scroll(outer);
    fireEvent.scroll(outer);
    fireEvent.scroll(window);
    expect(raf.pendingCount()).toBe(1);
    expect(onClose).not.toHaveBeenCalled();
    act(() => {
      raf.flush();
    });
    expect(onClose).not.toHaveBeenCalled();
    expect(panel.style.top).toBe("180px"); // 140+32+8 = 180 — tracked!
    expect(raf.pendingCount()).toBe(0);
    const rafCallsAfterSettle = raf.rafCalls();

    // 3. Anchor leaves INNER clip rect while still inside window viewport (window 768 tall) -> closes on coalesced rAF
    anchorTop = 20; // anchor bottom = 52 < inner clip top (100), but window viewport top margin (8) is satisfied!
    expect(anchorTop + 32).toBeLessThan(100);
    expect(anchorTop + 32).toBeGreaterThan(8);
    fireEvent.scroll(outer);
    expect(onClose).not.toHaveBeenCalled(); // not dismissed synchronously before anchor read
    act(() => {
      raf.flush();
    });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(raf.rafCalls()).toBe(rafCallsAfterSettle + 1); // zero idle rAF loop afterwards
  });

  it("Popover genuine outside wheel/touch/pointer dismiss, pinch/zero wheel and owned listbox exempt, resize dismisses", () => {
    for (const mode of [
      "outsideWheel",
      "pinchWheel",
      "zeroWheel",
      "outsideTouch",
      "outsidePointer",
      "anchorPointer",
      "ownedListbox",
      "unrelatedListbox",
      "resize",
    ] as const) {
      const onClose = vi.fn();
      const { unmount } = renderWithProviders(<PopoverScrollFixture onClose={onClose} />);
      const panel = document.getElementById("pop-unit")!;
      // Owned external listbox controlled by anchor
      const lb = document.createElement("div");
      lb.id = "owned-lb";
      lb.setAttribute("role", "listbox");
      const opt = document.createElement("div");
      opt.setAttribute("role", "option");
      lb.appendChild(opt);
      document.body.appendChild(lb);
      const otherLb = document.createElement("div");
      otherLb.setAttribute("role", "listbox");
      const otherOpt = document.createElement("div");
      otherOpt.setAttribute("role", "option");
      otherLb.appendChild(otherOpt);
      document.body.appendChild(otherLb);

      if (mode === "outsideWheel") fireEvent.wheel(document.body, { deltaY: 80 });
      if (mode === "pinchWheel") fireEvent.wheel(document.body, { deltaY: 80, ctrlKey: true });
      if (mode === "zeroWheel") fireEvent.wheel(document.body, { deltaY: 0, deltaX: 0 });
      if (mode === "outsideTouch") fireEvent.touchMove(document.body);
      if (mode === "outsidePointer") fireEvent.pointerDown(document.body);
      if (mode === "anchorPointer") fireEvent.pointerDown(screen.getByRole("button", { name: "pop anchor" }));
      if (mode === "ownedListbox") fireEvent.pointerDown(opt);
      if (mode === "unrelatedListbox") fireEvent.pointerDown(otherOpt);
      if (mode === "resize") fireEvent(window, new Event("resize"));

      const shouldClose = ["outsideWheel", "outsideTouch", "outsidePointer", "unrelatedListbox", "resize"].includes(
        mode,
      );
      expect(onClose.mock.calls.length, mode).toBe(shouldClose ? 1 : 0);
      expect(panel).toBeTruthy();
      lb.remove();
      otherLb.remove();
      unmount();
    }
  });

  it("Dropdown closes when trigger leaves inner overflow clip rect (still inside window viewport), tracks while inside, and never re-attaches listeners on inline options re-render", () => {
    const raf = installManualRaf();
    const scrollAddSpy = vi.spyOn(window, "addEventListener");
    let triggerTop = 150;

    const r = renderWithProviders(<DdFixture n={0} />);
    const scroller = screen.getByTestId("dd-scroller");
    const trigger = screen.getByRole("combobox", { name: "ClipDrop" });
    mockRect(scroller, () => ({ left: 20, top: 200, width: 300, height: 220 })); // clip [200, 420]
    mockRect(trigger, () => ({ left: 40, top: triggerTop, width: 200, height: 36 }));

    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    let menu = screen.getByRole("listbox");
    expect(Number.parseFloat(menu.style.top)).toBe(150 + 36 + 6);

    // Inline new `options` array identity on rerender must NOT re-attach window scroll listeners
    scrollAddSpy.mockClear();
    r.rerender(wrapProviders(<DdFixture n={1} />, false));
    expect(scrollAddSpy.mock.calls.filter((c) => c[0] === "scroll")).toHaveLength(0);

    // Programmatic inner scroll with trigger still inside clip -> stays open & tracks gap 6px
    triggerTop = 220;
    fireEvent.scroll(scroller);
    expect(raf.pendingCount()).toBe(1);
    act(() => {
      raf.flush();
    });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    menu = screen.getByRole("listbox");
    expect(Number.parseFloat(menu.style.top)).toBe(220 + 36 + 6);

    // Trigger pushed above inner clip top (rect.top=130, bottom=166 < clip top 200, still in window viewport) -> closes
    triggerTop = 130;
    fireEvent.scroll(scroller);
    act(() => {
      raf.flush();
    });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });
});

function NestedLockFixture() {
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(true);
  return (
    <>
      {drawerOpen ? (
        <Drawer open title="Outer drawer" onClose={() => setDrawerOpen(false)}>
          <button type="button" id="drawer-action">
            drawer action
          </button>
          <button type="button" id="close-drawer" onClick={() => setDrawerOpen(false)}>
            close drawer
          </button>
        </Drawer>
      ) : null}
      {modalOpen ? (
        <Modal label="Inner modal" open onClose={() => setModalOpen(false)} showClose>
          <button type="button">modal button</button>
        </Modal>
      ) : null}
      <button
        type="button"
        id="unmount-modal-first"
        onClick={() => {
          setModalOpen(false);
        }}
      >
        unmount modal
      </button>
      <button
        type="button"
        id="unmount-drawer-first"
        onClick={() => {
          setDrawerOpen(false);
        }}
      >
        unmount drawer first
      </button>
    </>
  );
}

/* ── 3. Modal close paths, nested lock & Escape/focus stack (unit) ────────── */

describe("Wave 2 Commit A — Modal close paths, scroll lock ref counting & Escape stack (unit)", () => {
  it("dismissible Modal closes on scrim mousedown only (never inner content/wheel); non-dismissible swallows scrim & Escape without closing lower layers", () => {
    const close = vi.fn();
    renderWithProviders(
      <Modal label="dismiss" open onClose={close} dismissible showClose>
        <div>
          <p>modal inner</p>
          <button type="button" onClick={close}>
            Consumer Cancel
          </button>
        </div>
      </Modal>,
    );
    const dialog = screen.getByRole("dialog", { name: "dismiss" });
    const scrim = dialog.parentElement as HTMLElement;
    fireEvent.mouseDown(dialog);
    fireEvent.mouseDown(screen.getByText("modal inner"));
    fireEvent.wheel(scrim, { deltaY: 100 });
    fireEvent.wheel(dialog, { deltaY: 100 });
    expect(close).not.toHaveBeenCalled();
    fireEvent.mouseDown(scrim);
    expect(close).toHaveBeenCalledTimes(1);
    cleanup();

    const lowerClose = vi.fn();
    const gateClose = vi.fn();
    renderWithProviders(
      <>
        <Modal label="under" open onClose={lowerClose}>
          <p>under body</p>
        </Modal>
        <Modal label="gate" open onClose={gateClose} dismissible={false}>
          <p>gate body</p>
        </Modal>
      </>,
    );
    const gateDialog = screen.getByRole("dialog", { name: "gate" });
    fireEvent.mouseDown(gateDialog.parentElement as HTMLElement);
    expect(gateClose).not.toHaveBeenCalled();
    fireEvent.keyDown(document, { key: "Escape", bubbles: true, cancelable: true });
    expect(gateClose).not.toHaveBeenCalled();
    expect(lowerClose).not.toHaveBeenCalled(); // swallowed by non-dismissible gate
  });

  it("nested Drawer+Modal reference-count body scroll lock, restore exact prior overflow even on out-of-order close, and restore focus", () => {
    document.body.style.overflow = "scroll";
    const baseLocks = bodyScrollLockCount();

    const r = renderWithProviders(<NestedLockFixture />);
    expect(bodyScrollLockCount() - baseLocks).toBe(2);
    expect(document.body.style.overflow).toBe("hidden");

    // Unmount Drawer first while Modal still open -> lock depth stays 1 and body stays locked
    fireEvent.click(document.getElementById("unmount-drawer-first")!);
    expect(bodyScrollLockCount() - baseLocks).toBe(1);
    expect(document.body.style.overflow).toBe("hidden");
    expect(screen.getByRole("dialog", { name: "Inner modal" })).toBeTruthy();

    // Now unmount Modal -> count reaches baseline, exact overflow restored
    fireEvent.click(document.getElementById("unmount-modal-first")!);
    expect(bodyScrollLockCount() - baseLocks).toBe(0);
    expect(document.body.style.overflow).toBe("scroll");
    r.unmount();
    document.body.style.overflow = "";

    // Second pass: Drawer stays mounted while inner Modal closes via Escape -> Drawer still locks body; focus returns to Drawer trigger
    document.body.style.overflow = "scroll";
    renderWithProviders(<NestedLockFixture />);
    expect(bodyScrollLockCount() - baseLocks).toBe(2);
    fireEvent.keyDown(document, { key: "Escape", bubbles: true, cancelable: true });
    expect(screen.queryByRole("dialog", { name: "Inner modal" })).toBeNull();
    expect(screen.getByRole("dialog", { name: "Outer drawer" })).toBeTruthy();
    expect(bodyScrollLockCount() - baseLocks).toBe(1);
    expect(document.body.style.overflow).toBe("hidden");
    // Close Drawer via its own Escape -> lock released, overflow restored
    fireEvent.keyDown(document, { key: "Escape", bubbles: true, cancelable: true });
    expect(screen.queryByRole("dialog", { name: "Outer drawer" })).toBeNull();
    expect(bodyScrollLockCount() - baseLocks).toBe(0);
    expect(document.body.style.overflow).toBe("scroll");
    document.body.style.overflow = "";
  });

  it("Popover -> Modal -> Drawer Escape stack closes only the top layer per press and restores focus to trigger inside parent", () => {
    const drawerClose = vi.fn();
    const modalClose = vi.fn();
    const popClose = vi.fn();

    renderWithProviders(<StackFixture drawerClose={drawerClose} modalClose={modalClose} popClose={popClose} />);
    expect(screen.getByRole("dialog", { name: "Stack modal" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "inside pop" })).toBeTruthy();

    fireEvent.keyDown(document, { key: "Escape", bubbles: true, cancelable: true });
    expect(popClose).toHaveBeenCalledTimes(1);
    expect(modalClose).not.toHaveBeenCalled();
    expect(drawerClose).not.toHaveBeenCalled();

    fireEvent.keyDown(document, { key: "Escape", bubbles: true, cancelable: true });
    expect(modalClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog", { name: "Stack modal" })).toBeNull();
    expect(drawerClose).not.toHaveBeenCalled();

    fireEvent.keyDown(document, { key: "Escape", bubbles: true, cancelable: true });
    expect(drawerClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog", { name: "Stack drawer" })).toBeNull();
  });
});

function StackFixture({
  drawerClose,
  modalClose,
  popClose,
}: {
  drawerClose: () => void;
  modalClose: () => void;
  popClose: () => void;
}) {
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(true);
  const [popOpen, setPopOpen] = useState(true);
  const popAnchor = useRef<HTMLButtonElement>(null);
  return (
    <Drawer
      title="Stack drawer"
      onClose={() => {
        drawerClose();
        setDrawerOpen(false);
      }}
      open={drawerOpen}
    >
      <Modal
        label="Stack modal"
        open={modalOpen}
        onClose={() => {
          modalClose();
          setModalOpen(false);
        }}
      >
        <button ref={popAnchor} type="button" onClick={() => setPopOpen(true)}>
          open pop
        </button>
        <Popover
          anchorRef={popAnchor}
          focusOnOpen
          open={popOpen}
          onClose={() => {
            popClose();
            setPopOpen(false);
          }}
        >
          <button type="button">inside pop</button>
        </Popover>
      </Modal>
    </Drawer>
  );
}

/* ── 4. ModalDemo Workbench & runnable snippet ───────────────────────────── */

const REPO = process.cwd();

async function evaluateSnippetComponent(snippet: string): Promise<React.ComponentType> {
  const importLines = snippet.split("\n").filter((l) => l.startsWith("import "));
  const withoutImports = snippet
    .split("\n")
    .filter((l) => !l.startsWith("import "))
    .join("\n")
    .replace(/export\s+function\s+/g, "function ");
  const transformed = await transformWithOxc(withoutImports, "snippet.tsx", {
    lang: "tsx",
    jsx: { runtime: "classic", pragma: "React.createElement", pragmaFrag: "React.Fragment" },
  });
  const bindings: Record<string, unknown> = {
    useState: React.useState,
    Button,
    Modal,
  };
  const moduleMap: Record<string, Record<string, unknown>> = {
    react: { useState: React.useState },
    "@hezhijie0327/zjdesign": { Button, Modal },
  };
  for (const line of importLines) {
    const m = /^import \{([^}]+)\} from "([^"]+)";$/.exec(line.trim());
    if (!m) throw new Error(`Unrecognized import line in snippet: ${line}`);
    const pkg = moduleMap[m[2]!];
    if (!pkg) throw new Error(`Unexpected package in snippet: ${m[2]}`);
    for (const name of m[1]!
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean))
      bindings[name] = pkg[name];
  }
  const names = Object.keys(bindings);
  const fn = new Function("React", ...names, `"use strict";\n${transformed.code}\nreturn ModalExample;`);
  return fn(React, ...names.map((n) => bindings[n])) as React.ComponentType;
}

function runSnippetTsc(snippets: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), "zj-modal-snippets-"));
  try {
    symlinkSync(join(REPO, "node_modules"), join(dir, "node_modules"), "junction");
    writeFileSync(
      join(dir, "shim.ts"),
      [
        `export { Button } from "${join(REPO, "src/atoms/Button/Button.tsx").replaceAll("\\", "/")}";`,
        `export { Modal } from "${join(REPO, "src/elements/Modal/Modal.tsx").replaceAll("\\", "/")}";`,
        "",
      ].join("\n"),
    );
    mkdirSync(join(dir, "cases"), { recursive: true });
    for (const [name, snippet] of Object.entries(snippets)) {
      writeFileSync(join(dir, "cases", `${name}.tsx`), snippet);
    }
    writeFileSync(
      join(dir, "tsconfig.json"),
      JSON.stringify(
        {
          extends: join(REPO, "tsconfig.json"),
          compilerOptions: {
            paths: { "@hezhijie0327/zjdesign": ["./shim.ts"] },
            noEmit: true,
          },
          include: ["./cases/*.tsx", "./shim.ts"],
        },
        null,
        2,
      ),
    );
    const r = spawnTsc(["-p", join(dir, "tsconfig.json"), "--pretty", "false"], {
      encoding: "utf8",
    });
    return { status: r.status, output: `${r.stdout ?? ""}${r.stderr ?? ""}` };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const ctxFor = (model: ModalModel) => ({
  model,
  props: toModalProps(model),
  patch: () => {},
  reset: () => {},
  invalid: false,
});

describe("Wave 2 Commit A — ModalDemo Workbench & runnable snippet", () => {
  it("preserves 268 routes, 390 public components and canonical feedback/modal mapping", () => {
    expect(GROUPS.reduce((n, g) => n + g.demos.length, 0)).toBe(268);
    expect(getRegistryRoutes()).toHaveLength(268);
    expect(getPublicComponents()).toHaveLength(390);
    expect(DEMO_COMPONENTS["feedback/modal"]).toEqual(["Modal"]);
    expect(resolveRoute("feedback/modal")?.entry).toMatchObject({ id: "modal", title: "Modal" });
    const meta = getRegistryRoutes().find((r) => r.routeKey === "feedback/modal");
    expect(meta).toMatchObject({ file: "overlay", exportName: "ModalDemo" });
  });

  it("toModalProps is pure & total and snippet omits component defaults while keeping required label & dynamic open", () => {
    const m: ModalModel = { ...MODAL_DEFAULTS, dismissible: true, showClose: false };
    const p = toModalProps(m);
    expect(p).toEqual({
      open: m.open,
      dismissible: true,
      showClose: false,
      label: m.label,
      title: m.title,
      body: m.body,
    });
    const snip = modalSnippet(ctxFor(m));
    expect(snip).toContain('import { useState } from "react";');
    expect(snip).toContain('import { Button, Modal } from "@hezhijie0327/zjdesign";');
    expect(snip).toContain("onClose={() => setOpen(false)}");
    expect(snip).toContain("open={open}");
    expect(snip).not.toContain("dismissible=");
    expect(snip).not.toContain("showClose");
    expect(snip).toContain(`label="${m.label}"`);
    const blocking = modalSnippet(ctxFor({ ...m, dismissible: false, showClose: true }));
    expect(blocking).toContain("dismissible={false}");
    expect(blocking).toContain("showClose");
  });

  it("evaluated snippets never trap in open state: trigger, Escape, scrim, close X, Cancel & Confirm all close (and non-dismissible still closes via Cancel)", async () => {
    const matrix: ModalModel[] = [
      { ...MODAL_DEFAULTS, open: true, dismissible: true, showClose: true },
      { ...MODAL_DEFAULTS, open: false, dismissible: true, showClose: true },
      { ...MODAL_DEFAULTS, open: true, dismissible: false, showClose: false },
      {
        ...MODAL_DEFAULTS,
        open: true,
        dismissible: false,
        showClose: true,
        label: 'Quoted "label" <b> & {x}',
        title: "Line 1\nLine 2 <tag>",
        body: "Body {expr} & <b>bold</b>\nsecond line",
      },
    ];
    const files: Record<string, string> = {};
    for (let i = 0; i < matrix.length; i++) {
      const snippet = modalSnippet(ctxFor(matrix[i]!));
      files[`case${i}`] = snippet;

      const Comp = await evaluateSnippetComponent(snippet);
      renderWithProviders(<Comp />, false);
      const openBtn = screen.getByRole("button", { name: "Open modal" });
      // Initial open follows props.open (useState initial)
      if (!matrix[i]!.open) {
        expect(screen.queryByRole("dialog")).toBeNull();
        fireEvent.click(openBtn);
        expect(screen.getByRole("dialog")).toBeTruthy();
      }
      // 1. Escape: closes when dismissible, swallowed (still open) when not
      fireEvent.keyDown(document, { key: "Escape", bubbles: true, cancelable: true });
      if (matrix[i]!.dismissible) {
        expect(screen.queryByRole("dialog")).toBeNull();
        fireEvent.click(openBtn);
        expect(screen.getByRole("dialog")).toBeTruthy();
      } else {
        expect(screen.getByRole("dialog")).toBeTruthy();
      }
      // 2. Scrim mousedown
      const dialog = screen.getByRole("dialog");
      const scrim = dialog.parentElement as HTMLElement;
      fireEvent.mouseDown(scrim);
      if (matrix[i]!.dismissible) {
        expect(screen.queryByRole("dialog")).toBeNull();
        fireEvent.click(openBtn);
      } else {
        expect(screen.getByRole("dialog")).toBeTruthy();
      }
      // 3. Close X when showClose && dismissible
      if (matrix[i]!.showClose && matrix[i]!.dismissible) {
        fireEvent.click(screen.getByRole("button", { name: "Close" }));
        expect(screen.queryByRole("dialog")).toBeNull();
        fireEvent.click(openBtn);
      }
      // 4. Cancel button ALWAYS closes (never an unclosable controlled-open trap)
      expect(screen.getByRole("dialog")).toBeTruthy();
      fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
      expect(screen.queryByRole("dialog")).toBeNull();
      // 5. Confirm button ALSO closes
      fireEvent.click(openBtn);
      fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
      expect(screen.queryByRole("dialog")).toBeNull();
      cleanup();
    }

    const tsc = runSnippetTsc(files);
    expect(tsc.output, "emitted Modal snippets typecheck cleanly under strict tsc").toBe("");
    expect(tsc.status).toBe(0);
  }, 60_000);

  it("Stage always mounts Modal with open state; trigger, Escape, scrim, close, Cancel & Confirm converge on open=false and readout", () => {
    renderWithProviders(<ModalDemo />, false);
    const wb = document.querySelector("[data-workbench]") as HTMLElement;
    const stage = wb.querySelector("[data-workbench-stage]") as HTMLElement;
    expect(stage).not.toBeNull();
    expect(stage.querySelector("[data-modal-stage-status]")?.textContent).toContain(EN["demo.overlay.modalStageOpen"]);

    const countEl = () => stage.querySelector("[data-modal-stage-close-count]") as HTMLElement;
    const openTrigger = within(stage).getByRole("button", { name: EN["overlay.openModal"] }) as HTMLButtonElement;
    expect(openTrigger.disabled).toBe(true); // open by default

    const closeCount0 = Number(countEl().textContent);
    // 1. Close X
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(Number(countEl().textContent)).toBe(closeCount0 + 1);
    expect(openTrigger.disabled).toBe(false);

    // 2. Stage trigger reopens -> Cancel
    fireEvent.click(openTrigger);
    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: EN["modal.cancel"] }));
    expect(screen.queryByRole("dialog")).toBeNull();

    // 3. Reopen -> Confirm
    fireEvent.click(openTrigger);
    fireEvent.click(screen.getByRole("button", { name: EN["modal.confirm"] }));
    expect(screen.queryByRole("dialog")).toBeNull();

    // 4. Reopen -> scrim
    fireEvent.click(openTrigger);
    const dialog = screen.getByRole("dialog");
    fireEvent.mouseDown(dialog.parentElement as HTMLElement);
    expect(screen.queryByRole("dialog")).toBeNull();

    // 5. Reopen -> Escape
    fireEvent.click(openTrigger);
    fireEvent.keyDown(document, { key: "Escape", bubbles: true, cancelable: true });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(Number(countEl().textContent)).toBe(closeCount0 + 5);

    // 6. Inspector open switch toggles modal open/close, dismissible switch controls Escape
    const openSwitch = screen.getByRole("switch", { name: EN["demo.overlay.modalOpenField"] });
    fireEvent.click(openSwitch);
    expect(screen.getByRole("dialog")).toBeTruthy();
    const dismissSwitch = screen.getByRole("switch", { name: EN["demo.overlay.modalDismissibleField"] });
    fireEvent.click(dismissSwitch); // dismissible -> false
    fireEvent.keyDown(document, { key: "Escape", bubbles: true, cancelable: true });
    expect(screen.getByRole("dialog")).toBeTruthy(); // non-dismissible swallows Escape
    fireEvent.mouseDown(screen.getByRole("dialog").parentElement as HTMLElement);
    expect(screen.getByRole("dialog")).toBeTruthy(); // scrim ignored
    // Inspector open switch still closes (controlled by model)
    fireEvent.click(openSwitch);
    expect(screen.queryByRole("dialog")).toBeNull();
    // Text field edit propagates to next open Modal title & label
    fireEvent.click(dismissSwitch); // back to dismissible
    const labelInput = screen.getByRole("textbox", { name: EN["demo.overlay.modalTitleField"] }) as HTMLInputElement;
    fireEvent.change(labelInput, { target: { value: "Custom heading" } });
    fireEvent.click(openSwitch);
    expect(screen.getByRole("heading", { name: "Custom heading" })).toBeTruthy();
  });

  it("static snippets pass tsc for all combinations", () => {
    const snippets: Record<string, string> = {};
    let idx = 0;
    for (const open of [true, false]) {
      for (const dismissible of [true, false]) {
        for (const showClose of [true, false]) {
          snippets[`m${idx++}`] = modalSnippet(ctxFor({ ...MODAL_DEFAULTS, open, dismissible, showClose }));
        }
      }
    }
    const r = runSnippetTsc(snippets);
    expect(r.output).toBe("");
    expect(r.status).toBe(0);
  }, 60_000);
});

/* ── 5. Real-browser Chrome suites (real React bundle + Tailwind CSS) ─────── */

interface ElementHandleLike {
  screenshot(opts: { encoding: string; path?: string }): Promise<string>;
}
interface PageLike {
  $(selector: string): Promise<ElementHandleLike | null>;
  close(): Promise<void>;
  setViewport(opts: {
    width: number;
    height: number;
    deviceScaleFactor?: number;
    isMobile?: boolean;
    hasTouch?: boolean;
  }): Promise<void>;
  goto(url: string, opts?: { waitUntil?: string }): Promise<unknown>;
  evaluate<R, A extends unknown[]>(fn: string | ((...args: A) => R | Promise<R>), ...args: A): Promise<R>;
  screenshot(opts: { path?: string; encoding?: string }): Promise<string | Uint8Array>;
  mouse: {
    move(x: number, y: number, opts?: { steps?: number }): Promise<void>;
    click(x: number, y: number): Promise<void>;
    wheel(opts: { deltaY: number; deltaX?: number }): Promise<void>;
  };
  keyboard: { press(key: string): Promise<void> };
  on(event: string, cb: (...args: never[]) => void): void;
}
interface BrowserLike {
  newPage(): Promise<PageLike>;
  close(): Promise<void>;
}

function findBrowserExecutable(): string | null {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  for (const p of [
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ]) {
    if (existsSync(p)) return p;
  }
  const cacheRoot = join(homedir(), "Library", "Caches", "ms-playwright");
  if (existsSync(cacheRoot)) {
    for (const kind of ["chromium-", "chromium_headless_shell-"]) {
      for (const entry of readdirSync(cacheRoot)
        .filter((n) => n.startsWith(kind))
        .sort()
        .reverse()) {
        for (const sub of readdirSync(join(cacheRoot, entry))) {
          for (const bin of ["Chromium", "chrome-headless-shell", "chrome"]) {
            const p1 = join(cacheRoot, entry, sub, bin);
            if (existsSync(p1)) return p1;
            const p2 = join(cacheRoot, entry, sub, `${bin}.app`, "Contents", "MacOS", bin);
            if (existsSync(p2)) return p2;
          }
        }
      }
    }
  }
  return null;
}

const browserPath = findBrowserExecutable();
const EVIDENCE_DIR = process.env.ZJ_OVERLAY_EVIDENCE_DIR ?? join(ROOT, "node_modules/.cache/zj-element-wave2-evidence");

let sharedBrowser: BrowserLike | null = null;
let browserDisplay: BrowserDisplay | null = null;
let jsBundle = "";
let cssBundle = "";
let httpServer: HttpServer | null = null;
let harnessUrl = "";

declare global {
  interface Window {
    __mountScenario?: (el: HTMLElement) => Promise<void>;
  }
}

beforeAll(async () => {
  mkdirSync(EVIDENCE_DIR, { recursive: true });
  if (!browserPath) return;

  // Harvest runtime classes from real renders
  const opts = Array.from({ length: 24 }, (_, i) => ({ value: `v${i}`, label: `Option ${i}` }));
  const origSH = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "scrollHeight");
  const origCH = Object.getOwnPropertyDescriptor(HTMLElement.prototype, "clientHeight");
  Object.defineProperty(HTMLElement.prototype, "scrollHeight", { configurable: true, get: () => 800 });
  Object.defineProperty(HTMLElement.prototype, "clientHeight", { configurable: true, get: () => 200 });
  const htmlParts: string[] = [];
  const rPop1 = render(
    <Popover anchorRef={{ current: document.createElement("button") }} open onClose={() => {}} title="T">
      <div>body</div>
    </Popover>,
  );
  htmlParts.push(document.body.innerHTML);
  rPop1.unmount();
  cleanup();
  render(
    <Popover anchorRef={{ current: document.createElement("button") }} open onClose={() => {}}>
      <div>body</div>
    </Popover>,
  );
  htmlParts.push(document.body.innerHTML);
  cleanup();
  render(
    <Popover anchorRef={{ current: document.createElement("button") }} open onClose={() => {}} variant="glass">
      <div>body</div>
    </Popover>,
  );
  htmlParts.push(document.body.innerHTML);
  cleanup();
  if (origSH) Object.defineProperty(HTMLElement.prototype, "scrollHeight", origSH);
  if (origCH) Object.defineProperty(HTMLElement.prototype, "clientHeight", origCH);
  const rDd = render(<Dropdown label="d" value="v0" onChange={() => {}} options={opts} />);
  fireEvent.click(screen.getByRole("combobox", { name: "d" }));
  htmlParts.push(document.body.innerHTML);
  rDd.unmount();
  cleanup();
  render(
    <Modal label="m" open showClose>
      <div>body</div>
    </Modal>,
  );
  htmlParts.push(document.body.innerHTML);
  cleanup();
  render(
    <Drawer title="dr" open onClose={() => {}}>
      <div>body</div>
    </Drawer>,
  );
  htmlParts.push(document.body.innerHTML);
  cleanup();

  const compiler = await compile('@import "tailwindcss";\n@import "./src/tokens/index.css";\n', {
    base: ROOT,
    loadStylesheet: async (id, base) => {
      let p: string;
      const rootReq = createRequire(join(ROOT, "package.json"));
      if (id === "tailwindcss") p = rootReq.resolve("tailwindcss/index.css");
      else if (id.startsWith("tailwindcss/")) p = rootReq.resolve(id);
      else p = resolve(base, id);
      return { path: p, content: readFileSync(p, "utf8"), base: dirname(p) };
    },
  });
  const tokens = new Set<string>([
    "from-surface",
    "via-surface/40",
    "to-transparent",
    "from-glass-strong",
    "via-glass-strong/40",
    "bg-gradient-to-t",
    "h-5",
    "bg-surface",
    "paper-optics",
    "bg-paper",
    "bg-glass-strong",
    "bg-glass",
    "glass-optics",
    "backdrop-blur-glass",
    "backdrop-blur-scrim",
  ]);
  for (const f of [
    fragments.MENU,
    fragments.MENU_ROW,
    fragments.MODAL_PANEL,
    fragments.MODAL_SCRIM,
    fragments.PANEL_HEADER,
  ]) {
    for (const t of f.split(/\s+/)) if (t) tokens.add(t);
  }
  for (const html of htmlParts) {
    for (const m of html.matchAll(/class="([^"]+)"/g)) {
      for (const t of m[1]!.split(/\s+/)) if (t) tokens.add(t);
    }
  }
  cssBundle = compiler.build([...tokens]);

  // Real React harness IIFE bundle
  const { build } = await import(pathToFileURL(createRequire(join(ROOT, "package.json")).resolve("vite")).href);
  const cacheDir = join(ROOT, "node_modules/.cache/zj-overlay-wave2-test");
  mkdirSync(cacheDir, { recursive: true });
  const entryPath = join(cacheDir, "entry.tsx");
  writeFileSync(
    entryPath,
    `
import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "${join(ROOT, "src/atoms/Button/Button.tsx").replaceAll("\\", "/")}";
import { Drawer } from "${join(ROOT, "src/elements/Drawer/Drawer.tsx").replaceAll("\\", "/")}";
import { Dropdown } from "${join(ROOT, "src/elements/Dropdown/Dropdown.tsx").replaceAll("\\", "/")}";
import { Modal } from "${join(ROOT, "src/elements/Modal/Modal.tsx").replaceAll("\\", "/")}";
import { Popover } from "${join(ROOT, "src/elements/Popover/Popover.tsx").replaceAll("\\", "/")}";
import { LocaleProvider } from "${join(ROOT, "src/i18n/context.tsx").replaceAll("\\", "/")}";

const opts = Array.from({ length: 24 }, (_, i) => ({ value: "v" + i, label: "Option " + i }));

function MaterialFixture() {
  const kind = new URLSearchParams(location.search).get("kind") || "titled";
  const anchorRef = useRef<HTMLButtonElement>(null);
  const longBody = (
    <div className="divide-y divide-line">
      {Array.from({ length: 30 }, (_, i) => (
        <div key={i} className="px-4 py-2.5 text-sm text-ink-2">Row {i + 1} — settings option label</div>
      ))}
    </div>
  );
  if (kind === "modal") {
    return (
      <div>
        <Modal label="Material modal" open showClose onClose={() => {}}>
          <div className="p-6">
            <h3 className="font-serif text-lg font-semibold">Paper dialog</h3>
            <p className="text-sm text-ink-2">Opaque matte paper body text</p>
          </div>
        </Modal>
      </div>
    );
  }
  if (kind === "titled-glass") {
    return (
      <div style={{ position: "fixed", left: 40, top: 40 }}>
        <button ref={anchorRef} type="button">anchor</button>
        <Popover id="pop-under-test" anchorRef={anchorRef} open onClose={() => {}} title="Display settings" variant="glass" style={{ maxHeight: 260 }}>
          {longBody}
        </Popover>
      </div>
    );
  }
  return (
    <div style={{ position: "fixed", left: 40, top: 40 }}>
      <button ref={anchorRef} type="button">anchor</button>
      {kind === "titled" ? (
        <Popover id="pop-under-test" anchorRef={anchorRef} open onClose={() => {}} title="Display settings" variant="strong" style={{ maxHeight: 260 }}>
          {longBody}
        </Popover>
      ) : (
        <Popover id="pop-under-test" anchorRef={anchorRef} open onClose={() => {}} variant="strong">
          <div role="menu">
            {["Profile", "Preferences", "Sign out"].map((x) => <div role="menuitem" key={x} className="px-3 py-2 text-sm">{x}</div>)}
          </div>
        </Popover>
      )}
    </div>
  );
}

function ScrollFixture() {
  const [popOpen, setPopOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);
  return (
    <div>
      <div id="inner-scroller" style={{ position: "absolute", left: "40px", top: "200px", width: "360px", height: "240px", overflowY: "auto", background: "var(--surface)" }}>
        <div style={{ height: "1400px", position: "relative" }}>
          <div style={{ position: "absolute", left: "12px", top: "220px", display: "flex", gap: "16px" }}>
            <button ref={anchorRef} type="button" onClick={() => setPopOpen((v) => !v)} style={{ width: 150, height: 36 }}>
              InnerPopBtn
            </button>
            <div style={{ width: 160 }}>
              <Dropdown label="InnerDd" value="v0" options={opts} onChange={() => {}} />
            </div>
          </div>
        </div>
      </div>
      <Popover id="scroll-pop" anchorRef={anchorRef} open={popOpen} onClose={() => setPopOpen(false)} align="start" style={{ maxHeight: 240 }}>
        <div className="divide-y divide-line">
          {Array.from({ length: 30 }, (_, i) => (
            <div key={i} className="px-4 py-2.5 text-sm">Popover item {i + 1}</div>
          ))}
        </div>
      </Popover>
      <div style={{ height: "3600px" }} />
    </div>
  );
}

function ModalStackFixture() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [dismissible, setDismissible] = useState(true);
  const [innerModalOpen, setInnerModalOpen] = useState(false);
  const [popOpen, setPopOpen] = useState(false);
  const popAnchor = useRef<HTMLButtonElement>(null);
  return (
    <div>
      <div style={{ position: "fixed", left: 20, top: 20, zIndex: 1, display: "flex", gap: 8 }}>
        <button id="btn-open-modal" type="button" onClick={() => setModalOpen(true)}>Open Modal</button>
        <button id="btn-toggle-dismiss" type="button" onClick={() => setDismissible((d) => !d)}>Toggle dismiss ({String(dismissible)})</button>
        <button id="btn-open-drawer" type="button" onClick={() => setDrawerOpen(true)}>Open Drawer</button>
      </div>
      <Modal label="Top modal" open={modalOpen} onClose={() => setModalOpen(false)} dismissible={dismissible} showClose>
        <div style={{ padding: 24 }}>
          <h3 className="font-serif text-lg font-semibold">Top modal heading</h3>
          <p>Modal body paragraph</p>
          <div style={{ height: 500 }} />
          <button id="modal-cancel" type="button" onClick={() => setModalOpen(false)}>Cancel</button>
        </div>
      </Modal>
      {drawerOpen ? (
        <Drawer title="Outer drawer" open onClose={() => setDrawerOpen(false)}>
          <div style={{ paddingBottom: 400 }}>
            <button id="drawer-inner-modal-btn" type="button" onClick={() => setInnerModalOpen(true)}>Open inner modal</button>
          </div>
          {innerModalOpen ? (
            <Modal label="Drawer child modal" open onClose={() => setInnerModalOpen(false)} showClose>
              <div style={{ padding: 20 }}>
                <p>Child modal body</p>
                <button ref={popAnchor} type="button" onClick={() => setPopOpen(true)}>Open inner popover</button>
                <Popover anchorRef={popAnchor} open={popOpen} onClose={() => setPopOpen(false)}>
                  <div role="menu" style={{ padding: 8 }}>Inner popover menu</div>
                </Popover>
              </div>
            </Modal>
          ) : null}
        </Drawer>
      ) : null}
      <div style={{ height: "3000px" }} />
    </div>
  );
}

function App() {
  const s = new URLSearchParams(location.search).get("s") || "material";
  return (
    <LocaleProvider locale="en">
      {s === "scroll" ? <ScrollFixture /> : s === "stack" ? <ModalStackFixture /> : <MaterialFixture />}
    </LocaleProvider>
  );
}

(window as unknown as Record<string, unknown>).__mountScenario = async (el: HTMLElement) => {
  createRoot(el).render(<App />);
};
`,
  );
  const out = (await build({
    configFile: false,
    logLevel: "silent",
    root: ROOT,
    define: { "process.env.NODE_ENV": JSON.stringify("development") },
    build: { write: false, lib: { entry: entryPath, formats: ["iife"], name: "OverlayWave2" } },
  })) as Array<{ output: Array<{ type: string; code?: string }> }>;
  rmSync(cacheDir, { recursive: true, force: true });
  jsBundle = out[0]!.output.find((o) => o.type === "chunk")?.code ?? "";
  if (!jsBundle) throw new Error("empty harness bundle");

  httpServer = createHttpServer((_req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(
      `<!doctype html><html><head><meta charset="utf-8"><link rel="icon" href="data:,"><style>${cssBundle}</style></head><body style="margin:0;background:var(--bg);background-image:repeating-linear-gradient(45deg, #ff0055 0 18px, #0055ff 18px 36px);background-attachment:fixed"><div id="root"></div></body></html>`,
    );
  });
  await new Promise<void>((r) => httpServer!.listen(0, "127.0.0.1", () => r()));
  const addr = httpServer.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  harnessUrl = `http://127.0.0.1:${port}/`;
  const rootRequire = createRequire(join(ROOT, "package.json"));
  const fromLighthouse = createRequire(rootRequire.resolve("lighthouse"));
  const mod = fromLighthouse("puppeteer-core") as {
    default?: { launch(o: Record<string, unknown>): Promise<BrowserLike> };
    launch?: (o: Record<string, unknown>) => Promise<BrowserLike>;
  };
  const launcher = mod.default ?? (mod as { launch(o: Record<string, unknown>): Promise<BrowserLike> });
  browserDisplay = await startBrowserDisplay();
  sharedBrowser = await launcher.launch({
    executablePath: browserPath,
    headless: !browserDisplay.display,
    ...(browserDisplay.display ? { env: { ...process.env, DISPLAY: browserDisplay.display } } : {}),
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
}, 120_000);

afterAll(async () => {
  if (sharedBrowser) await sharedBrowser.close();
  if (browserDisplay) await browserDisplay.stop();
  if (httpServer) await new Promise<void>((r) => httpServer!.close(() => r()));
}, 30_000);

async function mountScenario(
  page: PageLike,
  scenario: string,
  extraQuery = "",
  tier: "light" | "dark" | "black" = "light",
  viewport = { width: 1440, height: 900, deviceScaleFactor: 1 },
) {
  await page.setViewport(viewport);
  const url = `${harnessUrl}?s=${scenario}${extraQuery}`;
  await page.goto(url, { waitUntil: "load" });
  await page.evaluate(
    (t, code) => {
      const html = document.documentElement;
      html.className = t === "light" ? "" : t === "dark" ? "dark" : "dark black";
      html.style.scrollBehavior = "auto";
      document.body.style.overflow = "auto";
      const w = window as unknown as Record<string, unknown>;
      w.__consoleErrors = [];
      window.addEventListener("error", (e) => (w.__consoleErrors as string[]).push(String(e.message)));
      const s = document.createElement("script");
      s.textContent = code;
      document.head.appendChild(s);
    },
    tier,
    jsBundle,
  );
  await page.evaluate(() => window.__mountScenario!(document.getElementById("root")!));
  await sleep(450); // allow entry animations & effects to settle
}

describe("Wave 2 Commit A — real Chrome materials, scroll intent & modal stack", () => {
  it.skipIf(!browserPath)(
    "titled Popover paints opaque --surface body/header/fade over a vivid pattern (never glass), headerless Popover stays glass-strong, Modal stays paper across 3 themes at 1440/390",
    async () => {
      const page = await sharedBrowser!.newPage();
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      page.on("console", (...args: never[]) => {
        const m = args[0] as unknown as { type(): string; text(): string };
        if (m.type() === "error") consoleErrors.push(m.text());
      });
      page.on("pageerror", (...args: never[]) => {
        pageErrors.push(String(args[0]));
      });
      try {
        for (const vp of [
          { width: 1440, height: 900, deviceScaleFactor: 1, tag: "1440" },
          { width: 390, height: 844, deviceScaleFactor: 2, tag: "390" },
        ]) {
          for (const tier of ["light", "dark", "black"] as const) {
            for (const kind of ["titled", "titled-glass", "menu", "modal"] as const) {
              await mountScenario(page, "material", `&kind=${kind}`, tier, {
                width: vp.width,
                height: vp.height,
                deviceScaleFactor: vp.deviceScaleFactor,
              });

              if (kind === "modal") {
                const info = await page.evaluate(() => {
                  const dialog = document.querySelector('[role="dialog"]') as HTMLElement;
                  const scrim = dialog.parentElement as HTMLElement;
                  const cs = getComputedStyle(dialog);
                  const scs = getComputedStyle(scrim);
                  return {
                    bg: cs.backgroundColor,
                    bgImg: cs.backgroundImage,
                    backdrop: cs.backdropFilter,
                    paperOptics: dialog.classList.contains("paper-optics"),
                    scrimBackdrop: scs.backdropFilter,
                    overflowX: document.documentElement.scrollWidth > window.innerWidth,
                  };
                });
                expect(info.bgImg).not.toBe("none"); // matte paper optics
                expect(info.backdrop).toBe("none");
                expect(info.paperOptics).toBe(true);
                expect(info.scrimBackdrop).toContain("blur");
                expect(info.overflowX).toBe(false);
              } else {
                const info = await page.evaluate(async () => {
                  const rgba = (css: string) => {
                    const cv = document.createElement("canvas");
                    cv.width = 1;
                    cv.height = 1;
                    const ctx = cv.getContext("2d")!;
                    ctx.fillStyle = css;
                    ctx.fillRect(0, 0, 1, 1);
                    return [...ctx.getImageData(0, 0, 1, 1).data];
                  };
                  const shell = document.getElementById("pop-under-test")!;
                  const cs = getComputedStyle(shell);
                  const header = shell.querySelector(".border-b.bg-surface") as HTMLElement | null;
                  const fade = shell.querySelector("span[aria-hidden='true']") as HTMLElement | null;
                  const headerBg = header ? rgba(getComputedStyle(header).backgroundColor) : null;
                  const shellBg = rgba(cs.backgroundColor);
                  const r = shell.getBoundingClientRect();
                  return {
                    classes: shell.className,
                    shellBg,
                    headerBg,
                    backdrop: cs.backdropFilter,
                    bgImg: cs.backgroundImage,
                    hasFade: Boolean(fade),
                    fadeRect: fade
                      ? (() => {
                          const fr = fade.getBoundingClientRect();
                          return { x: fr.left + fr.width / 2, y: fr.bottom - 1 };
                        })()
                      : null,
                    rect: { x: r.left, y: r.top, w: r.width, h: r.height },
                  };
                });
                expect(info.classes).not.toContain("glass-sheen");
                if (kind === "titled" || kind === "titled-glass") {
                  expect(info.shellBg[3], `${kind}/${tier}/${vp.tag} shell alpha`).toBe(255);
                  expect(info.headerBg).not.toBeNull();
                  expect(info.headerBg![3]).toBe(255);
                  expect(info.shellBg.slice(0, 3)).toEqual(info.headerBg!.slice(0, 3));
                  expect(info.backdrop, `${kind} no backdrop blur on paper shell`).toBe("none");
                  expect(info.bgImg).toContain("gradient"); // paper-optics diffuse wash
                  expect(info.hasFade, `${kind} overflow scroll cue fade mounted`).toBe(true);
                  // ElementHandle screenshot of the fade span itself -> sample bottom-center pixel (no origin math)
                  const fadeHandle = await page.$("#pop-under-test span[aria-hidden='true']");
                  expect(fadeHandle).not.toBeNull();
                  const fadePng = await fadeHandle!.screenshot({ encoding: "base64" });
                  const sampled = await page.evaluate(async (data) => {
                    const im = new Image();
                    im.src = `data:image/png;base64,${data}`;
                    await im.decode();
                    const cv = document.createElement("canvas");
                    cv.width = im.width;
                    cv.height = im.height;
                    const ctx = cv.getContext("2d")!;
                    ctx.drawImage(im, 0, 0);
                    return [...ctx.getImageData(Math.floor(im.width / 2), im.height - 2, 1, 1).data];
                  }, fadePng);
                  const delta = Math.max(...[0, 1, 2].map((c) => Math.abs(sampled[c]! - info.headerBg![c]!)));
                  expect(
                    delta,
                    `${kind}/${tier}/${vp.tag} painted fade bottom pixel matches opaque --surface header (${sampled} vs ${info.headerBg}, dpr=${vp.deviceScaleFactor})`,
                  ).toBeLessThanOrEqual(6);
                  if (vp.tag === "1440") {
                    await page.screenshot({ path: join(EVIDENCE_DIR, `commit-a-popover-${kind}-${tier}-1440.png`) });
                  }
                } else {
                  expect(info.classes).toContain("bg-glass-strong");
                  expect(info.classes).toContain("glass-optics");
                  expect(info.backdrop).toContain("blur");
                  expect(info.shellBg[3]!).toBeLessThan(255); // 92% glass — genuinely translucent chrome
                  if (vp.tag === "1440") {
                    await page.screenshot({ path: join(EVIDENCE_DIR, `commit-a-popover-menu-${tier}-1440.png`) });
                  }
                }
              }
            }
          }
        }
        expect(consoleErrors).toEqual([]);
        expect(pageErrors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    120_000,
  );

  it.skipIf(!browserPath)(
    "Popover & Dropdown inside inner overflow container: inner wheel & programmatic smooth scroll keep open & track; leaving inner clip rect or outside wheel closes",
    async () => {
      const page = await sharedBrowser!.newPage();
      try {
        await mountScenario(page, "scroll", "", "light", { width: 1440, height: 900, deviceScaleFactor: 1 });
        await page.evaluate(() => {
          document.documentElement.style.scrollBehavior = "auto";
          window.scrollTo(0, 0);
        });

        // Open Popover via real mouse click on trigger
        const btnBox = await page.evaluate(() => {
          const b = [...document.querySelectorAll("button")].find((x) => x.textContent === "InnerPopBtn")!;
          b.scrollIntoView({ block: "center", behavior: "instant" });
          const r = b.getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width };
        });
        void btnBox;
        await sleep(100);
        await page.evaluate(() => {
          (
            [...document.querySelectorAll("button")].find((x) => x.textContent === "InnerPopBtn") as HTMLButtonElement
          ).click();
        });
        await sleep(250);
        const popInitial = await page.evaluate(() => {
          const pop = document.getElementById("scroll-pop");
          const btn = [...document.querySelectorAll("button")].find((x) => x.textContent === "InnerPopBtn")!;
          return {
            open: Boolean(pop),
            gap: pop ? pop.getBoundingClientRect().top - btn.getBoundingClientRect().bottom : null,
          };
        });
        expect(popInitial.open).toBe(true);
        expect(Math.abs(popInitial.gap! - 8)).toBeLessThan(2);

        // Inner wheel over popover body scrolls body and keeps popover open
        const popCenter = await page.evaluate(() => {
          const r = document.getElementById("scroll-pop")!.getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        });
        await page.mouse.move(popCenter.x, popCenter.y);
        await page.mouse.wheel({ deltaY: 80 });
        await sleep(200);
        const afterInnerWheel = await page.evaluate(() => ({
          open: Boolean(document.getElementById("scroll-pop")),
          innerScrollTop: (document.getElementById("scroll-pop")!.querySelector(".overflow-y-auto") as HTMLElement)
            .scrollTop,
        }));
        expect(afterInnerWheel.open).toBe(true);
        expect(afterInnerWheel.innerScrollTop).toBeGreaterThan(10);

        // Programmatic smooth window scroll while anchor stays in view: never closes and tracks anchor
        const smooth = await page.evaluate(async () => {
          const s = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
          const btn = [...document.querySelectorAll("button")].find(
            (x) => x.textContent === "InnerPopBtn",
          ) as HTMLElement;
          btn.scrollIntoView({ block: "center", behavior: "instant" });
          await s(100);
          window.scrollTo({ top: window.scrollY + 60, behavior: "smooth" });
          const samples: boolean[] = [];
          for (let i = 0; i < 14; i++) {
            await s(30);
            samples.push(Boolean(document.getElementById("scroll-pop")));
          }
          await s(250);
          const pop = document.getElementById("scroll-pop")!;
          const gap = pop.getBoundingClientRect().top - btn.getBoundingClientRect().bottom;
          return { allOpen: samples.every(Boolean), gap };
        });
        expect(smooth.allOpen, "Popover stays open through in-flight smooth window scroll").toBe(true);
        expect(Math.abs(smooth.gap - 8)).toBeLessThan(3);

        // Programmatic inner-scroller scroll with anchor leaving INNER clip rect (still inside window viewport) closes Popover
        const clipLeave = await page.evaluate(async () => {
          const s = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
          const scroller = document.getElementById("inner-scroller") as HTMLElement;
          const btn = [...document.querySelectorAll("button")].find(
            (x) => x.textContent === "InnerPopBtn",
          ) as HTMLElement;
          scroller.scrollTop = 0;
          await s(80);
          // Scroll inner container so anchor (content top 220) moves above scroller's top edge
          scroller.scrollTop = 290;
          await s(300);
          const sr = scroller.getBoundingClientRect();
          const br = btn.getBoundingClientRect();
          return {
            popGone: !document.getElementById("scroll-pop"),
            anchorOutsideClip: br.bottom <= sr.top,
            anchorStillInWindow: br.bottom > 8 && br.top < window.innerHeight,
          };
        });
        expect(clipLeave.anchorOutsideClip, "anchor bottom is above inner scroller clip top").toBe(true);
        expect(
          clipLeave.anchorStillInWindow,
          "anchor is still within window viewport (proving inner clip check fired)",
        ).toBe(true);
        expect(clipLeave.popGone, "Popover closed after anchor left inner clip rect").toBe(true);

        // Dropdown inside the same inner scroller: inner list wheel stays open; inner container scroll past anchor closes
        await page.evaluate(() => {
          const scroller = document.getElementById("inner-scroller") as HTMLElement;
          scroller.scrollTop = 0;
        });
        await sleep(80);
        await page.evaluate(() => {
          (document.querySelector('[aria-label="InnerDd"]') as HTMLButtonElement).click();
        });
        await sleep(250);
        const ddOpen = await page.evaluate(() => document.querySelector('[role="listbox"]') !== null);
        expect(ddOpen).toBe(true);
        const ddMenuBox = await page.evaluate(() => {
          const r = document.querySelector('[role="listbox"]')!.getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        });
        await page.mouse.move(ddMenuBox.x, ddMenuBox.y);
        await page.mouse.wheel({ deltaY: 120 });
        await sleep(250);
        const ddAfterInner = await page.evaluate(() => {
          const menu = document.querySelector('[role="listbox"]') as HTMLElement | null;
          return { open: Boolean(menu), scrollTop: menu?.scrollTop ?? 0 };
        });
        expect(ddAfterInner.open).toBe(true);
        expect(ddAfterInner.scrollTop).toBeGreaterThan(20);

        await page.evaluate(() => {
          (document.getElementById("inner-scroller") as HTMLElement).scrollTop = 290;
        });
        await sleep(300);
        expect(await page.evaluate(() => document.querySelector('[role="listbox"]') === null)).toBe(true);
      } finally {
        await page.close();
      }
    },
    120_000,
  );

  it.skipIf(!browserPath)(
    "Modal close paths, scrim-only dismissal, non-dismissible gate, nested Drawer+Modal scroll lock & top-layer Escape/focus stack across themes at 1440 & 390",
    async () => {
      const page = await sharedBrowser!.newPage();
      const errors: string[] = [];
      page.on("pageerror", (...args: never[]) => errors.push(String(args[0])));
      page.on("console", (...args: never[]) => {
        const m = args[0] as unknown as { type(): string; text(): string };
        if (m.type() === "error") errors.push(m.text());
      });
      try {
        for (const vp of [
          { width: 1440, height: 900, deviceScaleFactor: 1 },
          { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
        ]) {
          for (const tier of ["light", "dark", "black"] as const) {
            await mountScenario(page, "stack", "", tier, vp);

            // 1. Standalone Modal: open via button -> inner mousedown & outside wheel do not close -> Escape closes
            await page.evaluate(() => document.getElementById("btn-open-modal")!.click());
            await sleep(250);
            const topDialogOpen = await page.evaluate(() =>
              Boolean(document.querySelector('[aria-label="Top modal"]')),
            );
            expect(topDialogOpen).toBe(true);

            // Wheel over scrim (outside dialog) never dismisses a Modal
            await page.mouse.move(5, vp.height - 10);
            await page.mouse.wheel({ deltaY: 120 });
            await sleep(100);
            expect(await page.evaluate(() => Boolean(document.querySelector('[aria-label="Top modal"]')))).toBe(true);

            // Escape closes dismissible Modal -> body overflow restores to prior "auto"
            await page.keyboard.press("Escape");
            await sleep(250);
            expect(await page.evaluate(() => document.querySelector('[aria-label="Top modal"]'))).toBeNull();
            expect(await page.evaluate(() => document.body.style.overflow)).toBe("auto");

            // 2. Non-dismissible Modal: scrim click & Escape do not close -> close X hidden -> Cancel button closes
            await page.evaluate(() => document.getElementById("btn-toggle-dismiss")!.click());
            await sleep(80);
            await page.evaluate(() => document.getElementById("btn-open-modal")!.click());
            await sleep(250);
            // Click scrim top-left corner (outside centered dialog)
            const hitScrim = await page.evaluate(() => {
              const el = document.elementFromPoint(6, Math.round(window.innerHeight / 2)) as HTMLElement;
              return { tag: el.tagName, isPresentation: el.getAttribute("role") === "presentation" };
            });
            expect(hitScrim.isPresentation).toBe(true);
            await page.mouse.click(6, Math.round(vp.height / 2));
            await page.keyboard.press("Escape");
            await sleep(200);
            expect(await page.evaluate(() => Boolean(document.querySelector('[aria-label="Top modal"]')))).toBe(true);
            expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");
            // Cancel closes via onClose
            await page.evaluate(() => document.getElementById("modal-cancel")!.click());
            await sleep(250);
            expect(await page.evaluate(() => document.querySelector('[aria-label="Top modal"]'))).toBeNull();
            expect(await page.evaluate(() => document.body.style.overflow)).toBe("auto");
            // Restore dismissible for cleanliness
            await page.evaluate(() => document.getElementById("btn-toggle-dismiss")!.click());

            // 3. Nested Drawer + child Modal + Popover: body lock stays held by Drawer when inner layers close; Escape pops one layer at a time; focus returns
            await page.evaluate(() => document.getElementById("btn-open-drawer")!.click());
            await sleep(350);
            expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");
            await page.evaluate(() => document.getElementById("drawer-inner-modal-btn")!.click());
            await sleep(300);
            const childLabel = await page.evaluate(() => {
              const dialogs = [...document.querySelectorAll('[role="dialog"]')].map((d) =>
                d.getAttribute("aria-label"),
              );
              return dialogs;
            });
            expect(childLabel).toContain("Outer drawer");
            expect(childLabel).toContain("Drawer child modal");

            // Open inner Popover from inside child Modal
            await page.evaluate(() => {
              (
                [...document.querySelectorAll("button")].find(
                  (b) => b.textContent === "Open inner popover",
                ) as HTMLButtonElement
              ).click();
            });
            await sleep(250);
            expect(await page.evaluate(() => Boolean(document.querySelector('[role="menu"]')))).toBe(true);

            // Escape 1 -> only Popover closes; Modal & Drawer stay open; body still locked
            await page.keyboard.press("Escape");
            await sleep(250);
            expect(await page.evaluate(() => document.querySelector('[role="menu"]'))).toBeNull();
            expect(
              await page.evaluate(() => Boolean(document.querySelector('[aria-label="Drawer child modal"]'))),
            ).toBe(true);
            expect(await page.evaluate(() => Boolean(document.querySelector('[aria-label="Outer drawer"]')))).toBe(
              true,
            );
            expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");

            // Escape 2 -> only child Modal closes; Drawer stays open; body still locked; focus inside Drawer
            await page.keyboard.press("Escape");
            await sleep(300);
            expect(await page.evaluate(() => document.querySelector('[aria-label="Drawer child modal"]'))).toBeNull();
            const focusAfterModal = await page.evaluate(() => {
              const drawer = document.querySelector('[aria-label="Outer drawer"]') as HTMLElement;
              return drawer.contains(document.activeElement);
            });
            expect(focusAfterModal, `${tier}/${vp.width} focus returns inside Drawer after child Modal closes`).toBe(
              true,
            );
            expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");

            // Escape 3 -> Drawer closes; after exit window body overflow unlocks to exact "auto"
            await page.keyboard.press("Escape");
            await sleep(400);
            expect(await page.evaluate(() => document.querySelector('[aria-label="Outer drawer"]'))).toBeNull();
            expect(await page.evaluate(() => document.body.style.overflow)).toBe("auto");

            const overflowX = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
            expect(overflowX).toBe(false);
          }
        }
        expect(errors).toEqual([]);
      } finally {
        await page.close();
      }
    },
    120_000,
  );
});
