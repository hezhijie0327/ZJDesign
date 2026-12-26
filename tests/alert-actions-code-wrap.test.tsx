import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Alert } from "../src/elements/Alert/Alert.tsx";
import { useHotkeys } from "../src/hooks/useHotkeys.ts";
import { CodeCard } from "../src/markdown/CodeCard.tsx";
import { Markdown } from "../src/markdown/Markdown.tsx";

afterEach(() => {
  cleanup();
});

describe("Alert trailing actions", () => {
  it("places actions in a trailing sibling slot beside the text block (stacking below sm) without body bottom margin", () => {
    render(
      <Alert actions={<button type="button">Retry</button>} title="Request failed" tone="danger">
        Network timeout
      </Alert>,
    );
    const actionBtn = screen.getByRole("button", { name: "Retry" });
    const slot = actionBtn.parentElement as HTMLElement;
    const textBlock = slot.previousElementSibling as HTMLElement;
    expect(slot.parentElement?.className).toContain("sm:flex-row");
    expect(textBlock.textContent).toContain("Request failed");
    expect(textBlock.textContent).toContain("Network timeout");
    const bodyDiv = screen.getByText("Network timeout").parentElement as HTMLElement;
    expect(bodyDiv.className).not.toContain("mb-2");
  });
});

describe("CodeCard & Markdown soft wrap", () => {
  it("CodeCard wrap switches pre to whitespace-pre-wrap and hides horizontal scrolling", () => {
    const code = "const longLine = 'abcdefghijklmnopqrstuvwxyz0123456789';";
    const { container, rerender } = render(<CodeCard code={code} highlight={false} lang="ts" />);
    expect(container.querySelector("pre")?.className).not.toContain("whitespace-pre-wrap");
    rerender(<CodeCard code={code} highlight={false} lang="ts" wrap />);
    expect(container.querySelector("pre")?.className).toContain("whitespace-pre-wrap");
  });

  it("Markdown codeWrap forwards wrap onto fenced CodeCard (opt-in, default off)", () => {
    const md = "```ts\nconst veryLongIdentifier = 'some long value that should soft wrap when enabled';\n```";
    const { container, rerender } = render(<Markdown>{md}</Markdown>);
    expect(container.querySelector("pre")?.className).not.toContain("whitespace-pre-wrap");
    rerender(<Markdown codeWrap>{md}</Markdown>);
    expect(container.querySelector("pre")?.className).toContain("whitespace-pre-wrap");
  });
});

function Bind({ handler, allowInInput = false }: { handler: (e: KeyboardEvent) => void; allowInInput?: boolean }) {
  useHotkeys([{ allowInInput, handler, key: "t" }]);
  return <div>host</div>;
}

describe("useHotkeys guards", () => {
  it("respects event.defaultPrevented and allowInInput opt-in inside open dialogs", () => {
    const fn = vi.fn();
    render(<Bind handler={fn} />);
    const ev = new KeyboardEvent("keydown", { bubbles: true, cancelable: true, key: "t" });
    ev.preventDefault();
    fireEvent(window, ev);
    expect(fn).not.toHaveBeenCalled();
    cleanup();

    render(<Bind allowInInput handler={fn} />);
    const dlg = document.createElement("dialog");
    dlg.setAttribute("open", "");
    document.body.appendChild(dlg);
    fireEvent.keyDown(dlg, { key: "t" });
    expect(fn).toHaveBeenCalledTimes(1);

    cleanup();
    fn.mockClear();
    render(<Bind handler={fn} />);
    fireEvent.keyDown(dlg, { key: "t" });
    expect(fn).not.toHaveBeenCalled();
    dlg.remove();
  });
});

describe("scrollLock scrollbar compensation", () => {
  it("pads body right by scrollbar width while locked and restores saved inline values on last unlock", async () => {
    const { lockBodyScroll, unlockBodyScroll, bodyScrollLockCount } = await import("../src/lib/scrollLock.ts");
    const originalInner = window.innerWidth;
    const clientWidthDescriptor =
      Object.getOwnPropertyDescriptor(Element.prototype, "clientWidth") ??
      Object.getOwnPropertyDescriptor(HTMLElement.prototype, "clientWidth");
    const innerDescriptor = Object.getOwnPropertyDescriptor(window, "innerWidth");
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 1440 });
    Object.defineProperty(document.documentElement, "clientWidth", {
      configurable: true,
      get: () => (document.body.style.overflow === "hidden" ? 1440 : 1425),
    });
    document.body.style.paddingRight = "4px";
    const baseline = bodyScrollLockCount();
    try {
      lockBodyScroll();
      expect(document.body.style.overflow).toBe("hidden");
      expect(document.body.style.paddingRight).toBe("19px");
      lockBodyScroll();
      expect(bodyScrollLockCount()).toBe(baseline + 2);
      unlockBodyScroll();
      expect(document.body.style.paddingRight).toBe("19px");
      unlockBodyScroll();
      expect(document.body.style.paddingRight).toBe("4px");
      expect(document.body.style.overflow).toBe("");
      expect(bodyScrollLockCount()).toBe(baseline);
    } finally {
      document.body.style.paddingRight = "";
      Object.defineProperty(document.documentElement, "clientWidth", {
        configurable: true,
        value: clientWidthDescriptor ? undefined : 0,
      });
      if (clientWidthDescriptor?.get) Object.defineProperty(Element.prototype, "clientWidth", clientWidthDescriptor);
      if (innerDescriptor) Object.defineProperty(window, "innerWidth", innerDescriptor);
      void originalInner;
    }
  });

  it("adds no body padding when scrollbar-gutter keeps clientWidth unchanged on lock", async () => {
    const { lockBodyScroll, unlockBodyScroll, bodyScrollLockCount } = await import("../src/lib/scrollLock.ts");
    const clientWidthDescriptor =
      Object.getOwnPropertyDescriptor(Element.prototype, "clientWidth") ??
      Object.getOwnPropertyDescriptor(HTMLElement.prototype, "clientWidth");
    Object.defineProperty(document.documentElement, "clientWidth", {
      configurable: true,
      get: () => 1425, // reserved gutter keeps clientWidth fixed even with overflow hidden
    });
    document.body.style.paddingRight = "4px";
    const baseline = bodyScrollLockCount();
    try {
      lockBodyScroll();
      expect(document.body.style.overflow).toBe("hidden");
      expect(document.body.style.paddingRight).toBe("4px");
      unlockBodyScroll();
      expect(document.body.style.paddingRight).toBe("4px");
      expect(document.body.style.overflow).toBe("");
      expect(bodyScrollLockCount()).toBe(baseline);
    } finally {
      document.body.style.paddingRight = "";
      if (clientWidthDescriptor?.get) Object.defineProperty(Element.prototype, "clientWidth", clientWidthDescriptor);
      else Object.defineProperty(document.documentElement, "clientWidth", { configurable: true, value: 0 });
    }
  });
});
