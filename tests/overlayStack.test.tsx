import { cleanup, render, renderHook } from "@testing-library/react";
import { type ReactNode, useLayoutEffect, useRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useDialogFocus } from "../src/hooks/useDialogFocus.ts";
import {
  FOCUSABLE_SELECTOR,
  getFocusableElements,
  isTopEscapeTarget,
  registerOverlayLayer,
  useOverlayLayer,
} from "../src/lib/overlayStack.ts";

const disposers: Array<() => void> = [];

afterEach(() => {
  for (const dispose of disposers.splice(0)) {
    dispose();
  }
  cleanup();
  vi.restoreAllMocks();
  document.body.innerHTML = "";
});

function makeNode(html = ""): HTMLElement {
  const el = document.createElement("div");
  el.innerHTML = html;
  document.body.appendChild(el);
  return el;
}

function byId(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Missing test element #${id}`);
  }
  return el;
}

function pressKey(key: string, init: KeyboardEventInit = {}, target: EventTarget = document): KeyboardEvent {
  const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(event);
  return event;
}

function track<T extends { unregister(): void }>(handle: T): T {
  disposers.push(() => handle.unregister());
  return handle;
}

describe("getFocusableElements", () => {
  it("includes links, form controls, contenteditable and tabindex, and skips hidden/disabled subtrees", () => {
    expect(FOCUSABLE_SELECTOR.length).toBeGreaterThan(0);
    const root = makeNode(`
      <a id="link" href="https://example.com">link</a>
      <a id="link-no-href">plain</a>
      <button id="btn" type="button">ok</button>
      <button id="btn-disabled" type="button" disabled>no</button>
      <input id="input" />
      <input id="input-hidden" type="hidden" />
      <input id="input-hidden-tab" type="hidden" tabindex="0" />
      <select id="select"><option value="a">a</option></select>
      <textarea id="textarea"></textarea>
      <textarea id="textarea-disabled" disabled></textarea>
      <div id="ce" contenteditable="true">editor</div>
      <div id="ce-tab" contenteditable="true" tabindex="0">editor tab</div>
      <div id="tab-neg" tabindex="-1">skip</div>
      <div id="tab-zero" tabindex="0">tab</div>
      <div aria-hidden="true"><button id="in-aria-hidden" type="button">no</button></div>
      <button id="self-aria-hidden" type="button" aria-hidden="true">no</button>
      <div hidden><button id="in-hidden" type="button">no</button></div>
      <button id="self-hidden" type="button" hidden>no</button>
      <div inert><button id="in-inert" type="button">no</button></div>
      <button id="self-inert" type="button" inert>no</button>
      <button id="display-none" type="button" style="display: none">no</button>
    `);

    const ids = getFocusableElements(root).map((el) => el.id);
    expect(ids).toEqual(["link", "btn", "input", "select", "textarea", "ce", "ce-tab", "tab-zero"]);
  });
});

describe("useOverlayLayer Escape handling", () => {
  it("only closes the top modal on one Escape and blocks later document listeners", () => {
    const legacyBubble = vi.fn();
    document.addEventListener("keydown", legacyBubble);
    disposers.push(() => document.removeEventListener("keydown", legacyBubble));

    const outerNode = makeNode("<button type='button'>outer</button>");
    const innerNode = makeNode("<button type='button'>inner</button>");
    const outerEscape = vi.fn();
    const innerEscape = vi.fn();

    const outer = renderHook(() => useOverlayLayer({ node: outerNode, trapFocus: true, onEscape: outerEscape }));
    disposers.push(() => outer.unmount());

    const legacyCaptureAfterInstall = vi.fn();
    document.addEventListener("keydown", legacyCaptureAfterInstall, true);
    disposers.push(() => document.removeEventListener("keydown", legacyCaptureAfterInstall, true));

    const inner = renderHook(() => useOverlayLayer({ node: innerNode, trapFocus: true, onEscape: innerEscape }));
    disposers.push(() => inner.unmount());

    expect(outer.result.current.isTopLayer()).toBe(false);
    expect(inner.result.current.isTopLayer()).toBe(true);

    const event = pressKey("Escape");
    expect(innerEscape).toHaveBeenCalledTimes(1);
    expect(outerEscape).not.toHaveBeenCalled();
    expect(legacyBubble).not.toHaveBeenCalled();
    expect(legacyCaptureAfterInstall).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(true);
  });

  it("swallows Escape on a non-dismissible top layer so lower modals stay open", () => {
    const lowerEscape = vi.fn();
    const lower = renderHook(() => useOverlayLayer({ node: makeNode(), onEscape: lowerEscape }));
    const top = renderHook(() => useOverlayLayer({ node: makeNode(), escapeEnabled: true, trapFocus: true }));
    disposers.push(() => {
      top.unmount();
      lower.unmount();
    });

    expect(lower.result.current.isTopLayer()).toBe(false);
    const event = pressKey("Escape");
    expect(event.defaultPrevented).toBe(true);
    expect(lowerEscape).not.toHaveBeenCalled();
  });

  it("passes Escape through a layer with escapeEnabled: false to the lower modal", () => {
    const modalEscape = vi.fn();
    const popoverEscape = vi.fn();
    const modal = renderHook(() => useOverlayLayer({ node: makeNode(), onEscape: modalEscape }));
    const popover = renderHook(() =>
      useOverlayLayer({ node: makeNode(), escapeEnabled: false, onEscape: popoverEscape }),
    );
    disposers.push(() => {
      popover.unmount();
      modal.unmount();
    });

    expect(modal.result.current.isTopLayer()).toBe(true);
    pressKey("Escape");
    expect(modalEscape).toHaveBeenCalledTimes(1);
    expect(popoverEscape).not.toHaveBeenCalled();
  });

  it("returns Escape to the next layer on unmount and removes module listeners when the last layer leaves", () => {
    const outerEscape = vi.fn();
    const innerEscape = vi.fn();
    const outer = renderHook(() => useOverlayLayer({ node: makeNode(), onEscape: outerEscape }));
    const inner = renderHook(() => useOverlayLayer({ node: makeNode(), onEscape: innerEscape }));

    const removeSpy = vi.spyOn(window, "removeEventListener");
    inner.unmount();
    pressKey("Escape");
    expect(innerEscape).not.toHaveBeenCalled();
    expect(outerEscape).toHaveBeenCalledTimes(1);

    removeSpy.mockClear();
    outer.unmount();
    const removedKeydown = removeSpy.mock.calls.filter((call) => call[0] === "keydown");
    expect(removedKeydown).toHaveLength(1);
    expect(removedKeydown[0]?.[2]).toBe(true);

    outerEscape.mockClear();
    innerEscape.mockClear();
    const afterEmpty = pressKey("Escape");
    expect(afterEmpty.defaultPrevented).toBe(false);
    expect(outerEscape).not.toHaveBeenCalled();
    expect(innerEscape).not.toHaveBeenCalled();

    const nextEscape = vi.fn();
    const next = renderHook(() => useOverlayLayer({ node: makeNode(), onEscape: nextEscape }));
    pressKey("Escape");
    expect(nextEscape).toHaveBeenCalledTimes(1);
    next.unmount();
  });

  it("calls the latest onEscape after rerender without re-registering or losing stack order", () => {
    const lowerEscape = vi.fn();
    const first = vi.fn();
    const second = vi.fn();
    const lower = renderHook(() => useOverlayLayer({ node: makeNode(), onEscape: lowerEscape }));
    const { rerender } = renderHook(
      ({ onEscape, escapeEnabled }: { onEscape: (event: KeyboardEvent) => void; escapeEnabled: boolean }) =>
        useOverlayLayer({ node: makeNode(), onEscape, escapeEnabled }),
      { initialProps: { onEscape: first, escapeEnabled: true } },
    );

    rerender({ onEscape: second, escapeEnabled: true });
    pressKey("Escape");
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
    expect(lowerEscape).not.toHaveBeenCalled();

    rerender({ onEscape: second, escapeEnabled: false });
    pressKey("Escape");
    expect(second).toHaveBeenCalledTimes(1);
    expect(lowerEscape).toHaveBeenCalledTimes(1);
    lower.unmount();
  });

  it("supports getNode and nodeRef resolution and active gating", () => {
    const node = makeNode();
    const viaGetNode = vi.fn();
    const viaRef = vi.fn();
    const nodeRef = { current: node };

    const a = renderHook(() => useOverlayLayer({ getNode: () => node, onEscape: viaGetNode }));
    pressKey("Escape");
    expect(viaGetNode).toHaveBeenCalledTimes(1);
    a.unmount();

    const b = renderHook(({ active }) => useOverlayLayer({ active, nodeRef, onEscape: viaRef }), {
      initialProps: { active: false },
    });
    pressKey("Escape");
    expect(viaRef).not.toHaveBeenCalled();

    b.rerender({ active: true });
    pressKey("Escape");
    expect(viaRef).toHaveBeenCalledTimes(1);
    b.unmount();
  });
});

describe("registerOverlayLayer and isTopEscapeTarget", () => {
  it("manages stack order, bringToFront without duplicates, and update without React", () => {
    const firstEscape = vi.fn();
    const secondEscape = vi.fn();
    const first = track(registerOverlayLayer({ node: makeNode(), onEscape: firstEscape }));
    const second = track(registerOverlayLayer({ node: makeNode(), onEscape: secondEscape }));

    expect(isTopEscapeTarget(first.id)).toBe(false);
    expect(isTopEscapeTarget(second.id)).toBe(true);

    first.bringToFront();
    expect(isTopEscapeTarget(first.id)).toBe(true);
    first.bringToFront();

    const updatedFirst = vi.fn();
    first.update({ onEscape: updatedFirst });
    pressKey("Escape");
    expect(updatedFirst).toHaveBeenCalledTimes(1);
    expect(firstEscape).not.toHaveBeenCalled();
    expect(secondEscape).not.toHaveBeenCalled();

    first.unregister();
    first.unregister();
    expect(isTopEscapeTarget(first.id)).toBe(false);
    expect(isTopEscapeTarget(second.id)).toBe(true);
    pressKey("Escape");
    expect(secondEscape).toHaveBeenCalledTimes(1);

    second.unregister();
    expect(isTopEscapeTarget(second.id)).toBe(false);
  });

  it("installs exactly one window keydown capture listener while the stack is non-empty and removes it on drain", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    const removeSpy = vi.spyOn(window, "removeEventListener");
    const a = registerOverlayLayer({ node: makeNode() });
    const b = registerOverlayLayer({ node: makeNode() });
    expect(addSpy.mock.calls.filter((call) => call[0] === "keydown")).toHaveLength(1);
    a.unregister();
    expect(addSpy.mock.calls.filter((call) => call[0] === "keydown")).toHaveLength(1);
    expect(removeSpy.mock.calls.filter((call) => call[0] === "keydown")).toHaveLength(0);
    b.unregister();
    expect(removeSpy.mock.calls.filter((call) => call[0] === "keydown")).toHaveLength(1);
    addSpy.mockRestore();
    removeSpy.mockRestore();
  });
});

describe("focus trapping", () => {
  it("stands down when focus is inside a higher non-trapping portaled popover and wraps inside the modal otherwise", () => {
    const modalNode = makeNode(`
      <button id="first" type="button">first</button>
      <button id="last" type="button">last</button>
    `);
    const popoverNode = makeNode(`<button id="pop-btn" type="button">pop</button>`);
    popoverNode.setAttribute("data-portaled", "true");

    const modal = renderHook(() => useOverlayLayer({ node: modalNode, trapFocus: true }));
    const popover = renderHook(() => useOverlayLayer({ node: popoverNode, trapFocus: false, escapeEnabled: false }));
    disposers.push(() => {
      popover.unmount();
      modal.unmount();
    });

    const popButton = byId("pop-btn");
    popButton.focus();
    expect(document.activeElement).toBe(popButton);

    const fromPopover = pressKey("Tab", {}, popButton);
    expect(fromPopover.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(popButton);

    const last = byId("last");
    const first = byId("first");
    last.focus();
    const wrapForward = pressKey("Tab", {}, last);
    expect(wrapForward.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(first);

    const wrapBackward = pressKey("Tab", { shiftKey: true }, first);
    expect(wrapBackward.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(last);
  });

  it("wraps Tab and Shift+Tab from outside focus and cycles contenteditable elements", () => {
    const modalNode = makeNode(`
      <button id="first-btn" type="button">first</button>
      <div id="editor" contenteditable="true" tabindex="0">editor</div>
    `);
    makeNode(`<button id="outside-btn" type="button">outside</button>`);
    const outsideButton = byId("outside-btn");

    const modal = renderHook(() => useOverlayLayer({ node: modalNode, trapFocus: true }));
    disposers.push(() => modal.unmount());

    outsideButton.focus();
    const tabFromOutside = pressKey("Tab", {}, outsideButton);
    expect(tabFromOutside.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(byId("first-btn"));

    outsideButton.focus();
    const shiftTabFromOutside = pressKey("Tab", { shiftKey: true }, outsideButton);
    expect(shiftTabFromOutside.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(byId("editor"));

    byId("first-btn").focus();
    const backWrap = pressKey("Tab", { shiftKey: true }, byId("first-btn"));
    expect(backWrap.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(byId("editor"));

    const forwardWrap = pressKey("Tab", {}, byId("editor"));
    expect(forwardWrap.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(byId("first-btn"));
  });

  it("focuses an empty trap container with tabindex -1 and consumes Tab", () => {
    const modalNode = makeNode(`<span>static text</span><button type="button" disabled>disabled</button>`);
    makeNode(`<button id="outside-empty" type="button">outside</button>`);
    const modal = renderHook(() => useOverlayLayer({ node: modalNode, trapFocus: true }));
    disposers.push(() => modal.unmount());

    byId("outside-empty").focus();
    const event = pressKey("Tab", {}, byId("outside-empty"));
    expect(event.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(modalNode);
    expect(modalNode.getAttribute("tabindex")).toBe("-1");
  });

  it("leaves interior Tab to native focus movement", () => {
    const modalNode = makeNode(`
      <button id="mid-a" type="button">a</button>
      <button id="mid-b" type="button">b</button>
      <button id="mid-c" type="button">c</button>
    `);
    const modal = renderHook(() => useOverlayLayer({ node: modalNode, trapFocus: true }));
    disposers.push(() => modal.unmount());

    const midB = byId("mid-b");
    midB.focus();
    const event = pressKey("Tab", {}, midB);
    expect(event.defaultPrevented).toBe(false);
    expect(document.activeElement).toBe(midB);
  });
});

function ProbeDialog({
  id,
  label,
  autoFocusChild = false,
  children,
}: {
  id: string;
  label: string;
  autoFocusChild?: boolean;
  children?: ReactNode;
}) {
  const ref = useDialogFocus<HTMLDivElement>(true);
  return (
    <div ref={ref} role="dialog" aria-label={label} data-testid={id} tabIndex={-1}>
      <button type="button" data-dialog-close="" aria-label={`close-${id}`}>
        x
      </button>
      {autoFocusChild ? <AutoInput /> : <input aria-label={`field-${id}`} />}
      {children}
    </div>
  );
}

function AutoInput() {
  const inputRef = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    inputRef.current?.focus();
  }, []);
  return <input ref={inputRef} aria-label="child-autofocus" />;
}

describe("pre-mounted nested overlays & focus guards", () => {
  it("keeps a DOM-contained inner layer above its outer layer even when inner registers first", () => {
    const outer = makeNode(`<div id="inner-slot"></div>`);
    const inner = document.createElement("div");
    outer.querySelector("#inner-slot")?.appendChild(inner);
    const innerEsc = vi.fn();
    const outerEsc = vi.fn();

    const innerHandle = track(registerOverlayLayer({ node: inner, onEscape: innerEsc }));
    const outerHandle = track(registerOverlayLayer({ node: outer, onEscape: outerEsc }));

    expect(isTopEscapeTarget(innerHandle.id)).toBe(true);
    pressKey("Escape");
    expect(innerEsc).toHaveBeenCalledTimes(1);
    expect(outerEsc).not.toHaveBeenCalled();
    expect(outerHandle.id).not.toBe(innerHandle.id);
  });

  it("does not steal focus from a child that already focused itself on mount", () => {
    const { getByRole } = render(<ProbeDialog id="d1" label="d1" autoFocusChild />);
    expect(document.activeElement).toBe(getByRole("textbox", { name: "child-autofocus" }));
  });

  it("does not yank focus away from another open dialog when an older dialog unmounts", () => {
    const { unmount: unmountA } = render(<ProbeDialog id="a" label="A" />);
    const { getByRole } = render(<ProbeDialog id="b" label="B" />);
    const fieldB = getByRole("textbox", { name: "field-b" });
    fieldB.focus();
    expect(document.activeElement).toBe(fieldB);
    unmountA();
    expect(document.activeElement).toBe(fieldB);
  });
});
