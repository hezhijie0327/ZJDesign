import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  keycapDocData,
  touchpadDocData,
  virtualKeyboardDocData,
} from "../playground/src/demos/docs/virtualInputDocData.ts";
import { keycapExamples, touchpadExamples } from "../playground/src/demos/docs/virtualInputExamples.tsx";
import {
  KeyboardLayoutsDemo,
  KeycapDemo,
  ModifierLatchDemo,
  TouchpadDemo,
  VirtualKeyboardDemo,
} from "../playground/src/demos/virtual-input.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { ZH } from "../playground/src/lib/i18n/zh.ts";
import { getRouteNavRole } from "../playground/src/lib/taxonomy.ts";
import { Keycap } from "../src/keyboard/Keycap.tsx";
import { KeyboardReport } from "../src/keyboard/keyboardReport.ts";
import { Touchpad } from "../src/touchpad/Touchpad.tsx";
import {
  assertColdSectionAlignment,
  assertDocShellRendered,
  assertDocsBDocDataBatch,
  assertDocsBExamplesBatch,
  assertExamplesRenderParity,
  assertNodeImportsDocData,
  assertPropsMatchInterface,
  assertPureDocDataSource,
  assertTocNavigationNoRemount,
  renderInDocProviders,
  runTscExamples,
} from "./docsBDocTestUtils.tsx";

const DOCS = [virtualKeyboardDocData, keycapDocData, touchpadDocData];
const EX_FILE = "playground/src/demos/docs/virtualInputExamples.tsx";
const OWNER = "playground/src/demos/virtual-input.tsx";
const GROUPS = [
  { examples: keycapExamples, exportName: "keycapExamples", sourceFile: EX_FILE, ownerDemoFile: OWNER },
  { examples: touchpadExamples, exportName: "touchpadExamples", sourceFile: EX_FILE, ownerDemoFile: OWNER },
];
const ALL_EXAMPLES = GROUPS.flatMap((g) => g.examples);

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

describe("Virtual-input DemoDoc metadata and source truth", () => {
  it("curates exact source interfaces, pure data, and component-only related links", () => {
    assertPureDocDataSource("playground/src/demos/docs/virtualInputDocData.ts");
    assertDocsBDocDataBatch(DOCS, ["virtual-input/virtual-keyboard", "virtual-input/keycap", "virtual-input/touchpad"]);

    assertPropsMatchInterface(virtualKeyboardDocData, "src/keyboard/VirtualKeyboard.tsx", "VirtualKeyboardProps", [
      "onReport",
      "variant",
      "position",
      "onPositionChange",
      "labels",
      "topClearance",
      "isMac",
      "onClose",
      "closing",
    ]);
    assertPropsMatchInterface(keycapDocData, "src/keyboard/Keycap.tsx", "KeycapProps", [
      "k",
      "board",
      "extraClass",
      "fullHeight",
      "skipWidth",
      "grow",
      "tabIndex",
      "onFocus",
      "ref",
    ]);
    assertPropsMatchInterface(touchpadDocData, "src/touchpad/Touchpad.tsx", "TouchpadProps", [
      "onMouse",
      "labels",
      "wheelInterval",
      "wheelDirection",
      "clickBar",
      "bare",
    ]);

    assertNodeImportsDocData({
      "playground/src/demos/docs/virtualInputDocData.ts": {
        virtualKeyboardDocData: "virtual-input/virtual-keyboard",
        keycapDocData: "virtual-input/keycap",
        touchpadDocData: "virtual-input/touchpad",
      },
    });
  });

  it("leaves component specimen routes virtual-input/layouts and virtual-input/modifier-latch without DemoDoc", () => {
    expect(getRouteNavRole("virtual-input/layouts")).toBe("component");
    expect(getRouteNavRole("virtual-input/modifier-latch")).toBe("component");

    const layouts = renderInDocProviders(<KeyboardLayoutsDemo />);
    expect(layouts.container.querySelector("[data-demo-doc]")).toBeNull();
    expect(layouts.container.querySelectorAll("[data-keycap]").length).toBeGreaterThan(50);
    layouts.unmount();

    const latch = renderInDocProviders(<ModifierLatchDemo />);
    expect(latch.container.querySelector("[data-demo-doc]")).toBeNull();
    expect(latch.container.querySelectorAll("button").length).toBeGreaterThan(5);
    latch.unmount();

    expect(DEMO_COMPONENTS["virtual-input/keycap"]).toContain("keyboard:Keycap");
  });

  it("KeyboardLayoutsDemo toggles between Windows and macOS legends via the target OS switch", () => {
    const v = renderInDocProviders(<KeyboardLayoutsDemo />);
    fireEvent.click(v.getByRole("radio", { name: "macOS" }));
    expect(v.getAllByRole("button", { name: "⌘ Cmd" }).length).toBeGreaterThan(0);
    expect(v.getAllByRole("button", { name: "⌥ Opt" }).length).toBeGreaterThan(0);
    expect(v.queryAllByRole("button", { name: "Win" })).toHaveLength(0);

    fireEvent.click(v.getByRole("radio", { name: "Windows" }));
    expect(v.getAllByRole("button", { name: "Win" }).length).toBeGreaterThan(0);
    expect(v.queryAllByRole("button", { name: "⌘ Cmd" })).toHaveLength(0);
    v.unmount();
  });

  it("KeyboardReport emits 8-byte boot-protocol HID press and release reports (6KRO)", () => {
    const r = new KeyboardReport();
    const shiftDown = r.keyDown("ShiftLeft");
    expect(shiftDown).toHaveLength(8);
    expect(shiftDown[0]).toBeGreaterThan(0);
    const aDown = r.keyDown("KeyA");
    expect(aDown).toHaveLength(8);
    expect(aDown[2]).toBe(0x04);
    const aUp = r.keyUp("KeyA");
    expect(aUp[2]).toBe(0);
    expect(aUp[0]).toBe(shiftDown[0]);
    const reset = r.reset();
    expect(reset).toEqual([0, 0, 0, 0, 0, 0, 0, 0]);
  });

  it("Keycap channel guard, held visual and CapsLock capsOn behavior match source", () => {
    const onPress = vi.fn();
    const onRelease = vi.fn();
    const board = {
      capsOn: true,
      isMac: false,
      isMobile: false,
      onPress,
      onRelease,
      pressed: new Set<string>(),
      upperActive: true,
    };
    const v = render(<Keycap board={board} k={{ code: "CapsLock", label: "caps lock" }} />);
    const btn = v.container.querySelector("button")!;
    expect(btn.getAttribute("data-pressed")).toBe("true");

    // Pointer press then keyboard Enter while held: keyboard channel must NOT double-fire onPress
    fireEvent.pointerDown(btn, { button: 0 });
    expect(onPress).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(btn, { key: "Enter", repeat: false });
    expect(onPress).toHaveBeenCalledTimes(1);
    // Blur releases the holding channel
    fireEvent.blur(btn);
    expect(onRelease).toHaveBeenCalledTimes(1);
    v.unmount();
  });

  it("Touchpad quantizes wheel direction, throttles wheel and emits keyboard move/click", () => {
    vi.useFakeTimers();
    const onMouse = vi.fn();
    const v = render(
      <Touchpad
        bare
        clickBar
        labels={{ leftClick: "L-btn", rightClick: "R-btn", title: "Pad A" }}
        onMouse={onMouse}
        wheelDirection={-1}
      />,
    );
    expect(v.container.querySelector('[role="group"]')).toBeNull(); // bare omits outer group
    const pad = v.container.querySelector('[role="application"]') as HTMLElement;
    expect(pad.getAttribute("aria-label")).toBe("Pad A");

    // Keyboard arrow move (Shift accelerates to 24px)
    fireEvent.keyDown(pad, { key: "ArrowRight" });
    fireEvent.keyDown(pad, { key: "ArrowDown", shiftKey: true });
    expect(onMouse).toHaveBeenCalledWith({ type: "move", dx: 8, dy: 0 });
    expect(onMouse).toHaveBeenCalledWith({ type: "move", dx: 0, dy: 24 });

    // Non-passive physical wheel normalized to ±1 * wheelDirection (-1) and defaultPrevented
    const wheelEvent = new WheelEvent("wheel", { deltaY: 120, bubbles: true, cancelable: true });
    pad.dispatchEvent(wheelEvent);
    expect(wheelEvent.defaultPrevented).toBe(true);
    expect(onMouse).toHaveBeenCalledWith({ type: "wheel", deltaY: -1 });

    // Click bar buttons emit W3C button 0 and button 2
    onMouse.mockClear();
    fireEvent.pointerDown(v.container.querySelector('button[aria-label="L-btn"]')!, { button: 0, pointerId: 1 });
    fireEvent.pointerUp(v.container.querySelector('button[aria-label="L-btn"]')!, { button: 0, pointerId: 1 });
    expect(onMouse).toHaveBeenNthCalledWith(1, { type: "button", button: 0, down: true });
    expect(onMouse).toHaveBeenNthCalledWith(2, { type: "button", button: 0, down: false });
    v.unmount();
  });

  it("VirtualKeyboardDemo mounts fixed glass board inside DemoDoc without opening overlays", () => {
    const v = renderInDocProviders(<VirtualKeyboardDemo />);
    expect(v.container.querySelector("[data-demo-doc]")).not.toBeNull();
    expect(v.container.querySelector('[role="group"]')).not.toBeNull();
    // Never apply DemoDoc examples to fixed-position VirtualKeyboard
    expect(v.container.querySelector('[data-doc-section="examples"]')).toBeNull();
    v.unmount();
  });
});

describe("Virtual-input examples and live routes", () => {
  it("tsc-checks all 3 examples and render-compares with specimens", async () => {
    assertDocsBExamplesBatch(GROUPS, ["Keycap.tsx", "VirtualKeyboard.tsx", "Touchpad.tsx", "FloatingTouchpad.tsx"]);
    const files = Object.fromEntries(ALL_EXAMPLES.map((e) => [e.filename.replace(".tsx", ""), e.code]));
    const ok = runTscExamples(files);
    expect(ok.output).toBe("");
    expect(ok.status).toBe(0);
    await assertExamplesRenderParity(ALL_EXAMPLES);
  }, 60_000);

  it("mounts all 3 virtual-input component routes in EN and ZH with sections, TOC and cold links", async () => {
    const cases: Array<[() => React.JSX.Element, (typeof DOCS)[number], unknown]> = [
      [VirtualKeyboardDemo, virtualKeyboardDocData, undefined],
      [KeycapDemo, keycapDocData, keycapExamples],
      [TouchpadDemo, touchpadDocData, touchpadExamples],
    ];
    for (const [Comp, doc, ex] of cases) {
      const v = renderInDocProviders(<Comp />);
      const nav = assertDocShellRendered(doc, ex as never);
      assertTocNavigationNoRemount(nav, doc.routeKey);
      await waitFor(() => expect(v.container.textContent).toContain(EN[doc.overview!.whenToUseKey]));
      v.unmount();

      localStorage.setItem("zj-design-lang", "zh");
      const zh = renderInDocProviders(<Comp />);
      await waitFor(() => expect(zh.container.textContent).toContain(ZH[doc.overview!.whenToUseKey]));
      zh.unmount();
      localStorage.setItem("zj-design-lang", "en");
    }
    assertColdSectionAlignment(<TouchpadDemo />, "virtual-input/touchpad", "api");
    assertColdSectionAlignment(<KeycapDemo />, "virtual-input/keycap", "behavior");
  }, 60_000);
});
