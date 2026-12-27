import { cleanup, fireEvent, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { floatingTouchpadDocData } from "../playground/src/demos/docs/floatingTouchpadDocData.ts";
import { FloatingTouchpadShowcaseDemo } from "../playground/src/demos/virtual-extra.tsx";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { FloatingTouchpad } from "../src/touchpad/FloatingTouchpad.tsx";
import {
  assertColdSectionAlignment,
  assertDocShellRendered,
  assertDocsBDocDataBatch,
  assertNodeImportsDocData,
  assertPropsMatchInterface,
  assertPureDocDataSource,
  assertTocNavigationNoRemount,
  renderInDocProviders,
} from "./docsBDocTestUtils.tsx";

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("zj-design-lang", "en");
  localStorage.setItem("zj-theme", "light");
  window.location.hash = "";
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  window.location.hash = "";
});

describe("FloatingTouchpad DemoDoc metadata and source truth", () => {
  it("curates exact FloatingTouchpadProps and Node-importable pure data", () => {
    assertPureDocDataSource("playground/src/demos/docs/floatingTouchpadDocData.ts");
    assertDocsBDocDataBatch([floatingTouchpadDocData], ["virtual-input/floating-touchpad"]);
    assertPropsMatchInterface(floatingTouchpadDocData, "src/touchpad/FloatingTouchpad.tsx", "FloatingTouchpadProps", [
      "onMouse",
      "position",
      "onPositionChange",
      "labels",
      "topClearance",
      "onClose",
      "wheelDirection",
      "wheelInterval",
      "closing",
      "closeOnEscape",
    ]);
    assertNodeImportsDocData({
      "playground/src/demos/docs/floatingTouchpadDocData.ts": {
        floatingTouchpadDocData: "virtual-input/floating-touchpad",
      },
    });
  });

  it("FloatingTouchpad defaults closeOnEscape=false, requires onClose for Escape, pauses on closing", () => {
    const onClose = vi.fn();
    const v = renderInDocProviders(
      <FloatingTouchpad
        labels={{ title: "Test floating pad", close: "Test close" }}
        onClose={onClose}
        onMouse={vi.fn()}
        position={{ x: 12, y: 90 }}
      />,
    );
    const win = v.container.querySelector('[role="group"]') as HTMLElement;
    expect(win).not.toBeNull();
    expect(win.classList.contains("fixed")).toBe(true);
    expect(win.classList.contains("w-80")).toBe(true);
    expect(win.getAttribute("aria-label")).toBe("Test floating pad");

    // Single glass layer, single role=group, inner click bar always present
    expect(v.container.querySelectorAll(".backdrop-blur-glass")).toHaveLength(1);
    expect(v.container.querySelectorAll('[role="group"]')).toHaveLength(1);
    expect(v.container.querySelectorAll('[role="application"]')).toHaveLength(1);
    expect(win.querySelectorAll("button")).toHaveLength(4); // close + application pad + left/right click bar

    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).not.toHaveBeenCalled(); // default closeOnEscape=false

    v.rerender(
      <FloatingTouchpad
        closeOnEscape
        labels={{ title: "Test floating pad", close: "Test close" }}
        onClose={onClose}
        onMouse={vi.fn()}
        position={{ x: 12, y: 90 }}
      />,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);

    v.rerender(
      <FloatingTouchpad
        closeOnEscape
        closing
        labels={{ title: "Test floating pad", close: "Test close" }}
        onClose={onClose}
        onMouse={vi.fn()}
        position={{ x: 12, y: 90 }}
      />,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
    v.unmount();

    // closeOnEscape without onClose registers no listener and renders no close button
    const noCb = renderInDocProviders(<FloatingTouchpad closeOnEscape onMouse={vi.fn()} position={{ x: 12, y: 90 }} />);
    expect(noCb.container.querySelectorAll("button")).toHaveLength(3); // application pad + left/right click bar
    expect(() => fireEvent.keyDown(document, { key: "Escape" })).not.toThrow();
    noCb.unmount();
  });

  it("keeps Show/Hide as non-chrome button 0 so playground-live-mount probe i=0 opens FloatingTouchpad", async () => {
    const v = renderInDocProviders(<FloatingTouchpadShowcaseDemo />);
    const nav = assertDocShellRendered(floatingTouchpadDocData, undefined);
    expect(v.container.querySelector('[data-doc-section="examples"]')).toBeNull();

    const nonChromeButtons = Array.from(v.container.querySelectorAll("button")).filter(
      (b) => !b.closest("[data-workbench-chrome]"),
    );
    const first = nonChromeButtons[0] as HTMLButtonElement;
    expect(first).not.toBeNull();
    expect(v.container.querySelector(".fixed.z-90")).toBeNull();

    fireEvent.click(first);
    const win = v.container.querySelector(".fixed.z-90") as HTMLElement;
    expect(win).not.toBeNull();
    expect(win.getAttribute("role")).toBe("group");
    expect(win.classList.contains("animate-glass-in")).toBe(true);

    assertTocNavigationNoRemount(nav, "virtual-input/floating-touchpad");
    expect(v.container.querySelector('[data-doc-section="playground"]')).not.toBeNull();
    v.unmount();

    localStorage.setItem("zj-design-lang", "zh");
    const zh = renderInDocProviders(<FloatingTouchpadShowcaseDemo />);
    await waitFor(() => expect(zh.container.textContent).toContain(ZH[floatingTouchpadDocData.overview!.whenToUseKey]));
    zh.unmount();
    localStorage.setItem("zj-design-lang", "en");

    assertColdSectionAlignment(<FloatingTouchpadShowcaseDemo />, "virtual-input/floating-touchpad", "api");
    expect(EN[floatingTouchpadDocData.overview!.whenToUseKey]).toBeTruthy();
  });
});
