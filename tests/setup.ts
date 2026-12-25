import { vi } from "vitest";

// Global test setup: jsdom lacks matchMedia — stub a light system preference.
vi.stubGlobal(
  "matchMedia",
  vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
);

if (typeof globalThis.IntersectionObserver === "undefined") {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
}

// jsdom lacks ResizeObserver — the clamp family (ClampReveal/Snippet)
// measures overflow through one
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = ResizeObserverStub as unknown as typeof ResizeObserver;

// jsdom lacks the <dialog> API — the lightbox family mounts through showModal()
if (typeof HTMLDialogElement !== "undefined" && typeof HTMLDialogElement.prototype.showModal !== "function") {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute("open");
  };
}

// jsdom lacks Range.getBoundingClientRect — Lexical's DOM-selection sync
// ($updateDOMSelection → getCaretRect) reads it on every caret commit
if (typeof Range !== "undefined" && typeof Range.prototype.getBoundingClientRect !== "function") {
  Range.prototype.getBoundingClientRect = function getBoundingClientRect(this: Range) {
    return new DOMRect(0, 0, 0, 0);
  };
}

// jsdom lacks Range.getClientRects — ProseMirror reads client rect lists on
// selection sync; an empty list makes it fall back to getBoundingClientRect
if (typeof Range !== "undefined" && typeof Range.prototype.getClientRects !== "function") {
  Range.prototype.getClientRects = function getClientRects(this: Range) {
    return [] as unknown as DOMRectList;
  };
}

// jsdom lacks Element.scrollIntoView — actively-navigated menus
// (Dropdown/Segmented) keep the highlighted row visible
if (typeof Element !== "undefined" && typeof Element.prototype.scrollIntoView !== "function") {
  Element.prototype.scrollIntoView = function scrollIntoView() {};
}

// jsdom lacks Element.scrollTo — scroll containers animate or jump through it
if (typeof Element !== "undefined" && typeof Element.prototype.scrollTo !== "function") {
  Element.prototype.scrollTo = function scrollTo(this: Element, optionsOrX?: ScrollToOptions | number, y?: number) {
    if (typeof optionsOrX === "number") {
      this.scrollLeft = optionsOrX;
      if (typeof y === "number") this.scrollTop = y;
    } else if (optionsOrX) {
      if (typeof optionsOrX.left === "number") this.scrollLeft = optionsOrX.left;
      if (typeof optionsOrX.top === "number") this.scrollTop = optionsOrX.top;
    }
  } as typeof Element.prototype.scrollTo;
}

// jsdom's window.scrollTo is a stub that logs "Not implemented: Window's scrollTo()"
// to the virtual console — replace it with a quiet no-op.
window.scrollTo = () => {};
