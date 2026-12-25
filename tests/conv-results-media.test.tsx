// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useScrollSpy } from "../src/hooks/useScrollSpy.ts";
import { LocaleProvider } from "../src/i18n/index.ts";
import { VirtualKeyboard } from "../src/keyboard/VirtualKeyboard.tsx";
import { MediaEmbed } from "../src/media/MediaEmbed.tsx";
import { GeneralAnswer } from "../src/results/answers/GeneralAnswer.tsx";
import { StockAnswer } from "../src/results/answers/StockAnswer.tsx";
import { TranslationsAnswer } from "../src/results/answers/TranslationsAnswer.tsx";
import { evaluateArithmetic, tryEvaluateExpression } from "../src/results/calculator.ts";
import { Thumb } from "../src/results/cardParts.tsx";
import { MapResult } from "../src/results/map/MapResult.tsx";
import { TileThumb } from "../src/results/tileParts.tsx";
import type { AnswerData } from "../src/results/types.ts";
import { FloatingTouchpad } from "../src/touchpad/FloatingTouchpad.tsx";
import { Touchpad } from "../src/touchpad/Touchpad.tsx";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

function renderEn(ui: React.ReactElement) {
  return render(
    <LocaleProvider locale="en" syncDocumentLang={false}>
      {ui}
    </LocaleProvider>,
  );
}

function stockAnswerFor(change: number): Extract<AnswerData, { template: "answer/stock.html" }> {
  return {
    template: "answer/stock.html",
    answer: "",
    engine: "stock_quote",
    url: "",
    data: {
      kind: "stock",
      symbol: "TEST",
      name: "Test Corp",
      market: "US",
      exchange: "NASDAQ",
      currency: "USD",
      price: 101,
      previous_close: 100,
      change,
      change_percent: change,
      open: 100,
      high: 102,
      low: 99,
      pe: null,
      market_cap: null,
      week52_high: null,
      week52_low: null,
      avg_volume: null,
      as_of_date: "",
      as_of_time: "",
      ranges: {
        "1M": {
          labels: ["d1", "d2", "d3"],
          candles: [
            [100, 102, 99, 100, 10],
            [100, 103, 99, 101, 12],
            [101, 104, 100, 103, 14],
          ],
        },
      },
      range_bounds: {},
    },
  };
}

describe("R3 media & embed convergence", () => {
  it("MediaEmbed always binds real src and maps lazy to native loading=lazy/eager", () => {
    const { container, rerender } = render(<MediaEmbed src="https://player.example.com/embed/1" title="Video embed" />);
    const iframe = container.querySelector("iframe")!;
    expect(iframe.getAttribute("src")).toBe("https://player.example.com/embed/1");
    expect(iframe.getAttribute("loading")).toBe("lazy");
    expect(iframe.getAttribute("data-src")).toBeNull();
    expect(iframe.getAttribute("title")).toBe("Video embed");

    rerender(<MediaEmbed lazy={false} src="https://player.example.com/embed/1" title="Video embed" />);
    expect(container.querySelector("iframe")!.getAttribute("src")).toBe("https://player.example.com/embed/1");
    expect(container.querySelector("iframe")!.getAttribute("loading")).toBe("eager");
  });

  it("Thumb and TileThumb recover a live img when src changes after failure (no failure latch)", () => {
    const { container, rerender } = render(<Thumb alt="thumb" className="h-20 w-32" src="/dead-one.jpg" />);
    fireEvent.error(container.querySelector("img")!);
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("[data-media-failed]")).not.toBeNull();

    rerender(<Thumb alt="thumb" className="h-20 w-32" src="/good-two.jpg" />);
    expect(container.querySelector("[data-media-failed]")).toBeNull();
    expect(container.querySelector("img")?.getAttribute("src")).toBe("/good-two.jpg");

    cleanup();
    const tile = render(<TileThumb alt="tile" placeholder={null} src="/tile-dead.jpg" />);
    fireEvent.error(tile.container.querySelector("img")!);
    // null placeholder never yields an empty blank failure tile
    expect(tile.container.querySelector("[data-media-failed]")).not.toBeNull();
    tile.rerender(<TileThumb alt="tile" placeholder={null} src="/tile-good.jpg" />);
    expect(tile.container.querySelector("[data-media-failed]")).toBeNull();
    expect(tile.container.querySelector("img")?.getAttribute("src")).toBe("/tile-good.jpg");
  });

  it("FloatingTouchpad renders ONE glass shell with an opaque matte pad inside (no glass-on-glass)", () => {
    const { container } = render(<FloatingTouchpad onMouse={vi.fn()} />);
    expect(container.querySelectorAll(".backdrop-blur-glass")).toHaveLength(1);
    expect(container.querySelectorAll('[role="group"]')).toHaveLength(1);
    // inner Touchpad root is not glass
    const innerTray = container.querySelector(".shadow-pressed")!;
    expect(innerTray.className).toContain("bg-surface-2");
    expect(innerTray.className).not.toContain("backdrop-blur-glass");
  });
});

describe("R3 ClickToCopy removal & answer fixes", () => {
  it("GeneralAnswer renders selectable text + CopyButton with link outside any role=button copy target", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    const { container } = renderEn(<GeneralAnswer text="Hello world" url="https://example.com/page" />);
    expect(container.querySelector('[role="button"]')).toBeNull();

    const link = screen.getByRole("link", { name: /example\.com/ });
    expect(link.closest('[role="button"]')).toBeNull();
    link.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(link);
    expect(writeText).not.toHaveBeenCalled();

    const copyBtn = screen.getByRole("button", { name: "Copy" });
    fireEvent.click(copyBtn);
    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(1));
    expect(writeText).toHaveBeenCalledWith("Hello world");
  });

  it("TranslationsAnswer toggle is mounted outside Collapse while closed and expands hidden tail; hasMore exact", () => {
    const sixDefs = ["def1", "def2", "def3", "def4", "def5", "def6"];
    const base: Extract<AnswerData, { template: "answer/translations.html" }> = {
      template: "answer/translations.html",
      engine: "wordnik",
      url: "https://engine.example.com/en/zh/translate?q=test",
      translations: [
        {
          text: "测试",
          transliteration: "",
          examples: ["example sentence"],
          definitions: sixDefs,
          synonyms: ["s1", "s2", "s3", "s4", "s5", "s6"],
        },
      ],
    };

    const { rerender } = renderEn(<TranslationsAnswer answer={base} />);
    const toggle = screen.getByRole("button", { name: /Definitions/ });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByText("def5")).toBeNull();

    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("def5")).toBeTruthy();

    // Nothing hidden: 3 defs, 6 synonyms (all visible), examples present, no rest entries
    const nothingHidden: Extract<AnswerData, { template: "answer/translations.html" }> = {
      ...base,
      translations: [
        {
          ...base.translations[0]!,
          definitions: ["def1", "def2", "def3"],
          synonyms: ["s1", "s2", "s3", "s4", "s5", "s6"],
        },
      ],
    };
    rerender(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <TranslationsAnswer answer={nothingHidden} />
      </LocaleProvider>,
    );
    expect(screen.queryByRole("button", { name: /Definitions/ })).toBeNull();

    // 7th synonym is hidden -> hasMore true via synonym tail slice
    const synonymTail: Extract<AnswerData, { template: "answer/translations.html" }> = {
      ...nothingHidden,
      translations: [
        {
          ...nothingHidden.translations[0]!,
          synonyms: ["s1", "s2", "s3", "s4", "s5", "s6", "s7"],
        },
      ],
    };
    rerender(
      <LocaleProvider locale="en" syncDocumentLang={false}>
        <TranslationsAnswer answer={synonymTail} />
      </LocaleProvider>,
    );
    expect(screen.getByRole("button", { name: /Definitions/ })).toBeTruthy();
  });

  it("AnswerSurface forwards url so TranslationsAnswer renders language-pair chip (no as never)", async () => {
    const { AnswerSurface } = await import("../src/results/answers/AnswerSurface.tsx");
    renderEn(
      <AnswerSurface
        answer={{
          kind: "translations",
          text: "hello",
          url: "https://lingva.example.com/en/de/hello",
          engine: "lingva",
          data: {
            translations: [{ text: "hallo", transliteration: "", examples: [], definitions: [], synonyms: [] }],
          },
        }}
      />,
    );
    expect(screen.getByText("hallo")).toBeTruthy();
    expect(Array.from(document.querySelectorAll('span[dir="ltr"]')).some((el) => el.textContent === "ende")).toBe(true);
  });
});

describe("R3 Stock material and locale direction colors", () => {
  it("area soft fill and stroke share direction color under en (green up / red down)", () => {
    const { container, unmount } = renderEn(<StockAnswer answer={stockAnswerFor(2)} />);
    const stroke = container.querySelector("svg polyline")!;
    const area = stroke.closest("svg")!.querySelector("path")!;
    expect(area.getAttribute("class")).toContain("fill-ok-soft");
    expect(stroke.getAttribute("class")).toContain("stroke-ok");
    expect(container.innerHTML).not.toContain("fill-ok/15");
    expect(container.innerHTML).not.toContain("fill-danger/15");
    unmount();

    const down = renderEn(<StockAnswer answer={stockAnswerFor(-2)} />);
    const downStroke = down.container.querySelector("svg polyline")!;
    const downArea = downStroke.closest("svg")!.querySelector("path")!;
    expect(downArea.getAttribute("class")).toContain("fill-danger-soft");
    expect(downStroke.getAttribute("class")).toContain("stroke-danger");
  });

  it("redUp zh-CN convention swaps area soft fill together with stroke", () => {
    render(
      <LocaleProvider locale="zh-CN" syncDocumentLang={false}>
        <StockAnswer answer={stockAnswerFor(-2)} />
      </LocaleProvider>,
    );
    const stroke = document.body.querySelector("svg polyline")!;
    const area = stroke.closest("svg")!.querySelector("path")!;
    // In redUp: down/bear = ok(green) soft fill + ok stroke (NOT danger red fill)
    expect(area.getAttribute("class")).toContain("fill-ok-soft");
    expect(stroke.getAttribute("class")).toContain("stroke-ok");
  });

  it("range selector uses aria-pressed on native buttons and keyboard crosshair opens role=tooltip", () => {
    renderEn(<StockAnswer answer={stockAnswerFor(2)} />);
    const rangeButtons = screen.getAllByRole("button").filter((b) => b.getAttribute("aria-pressed") !== null);
    expect(rangeButtons.some((b) => b.getAttribute("aria-pressed") === "true")).toBe(true);
    const slider = screen.getByRole("slider");
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(screen.getByRole("tooltip")).toBeTruthy();
    expect(slider.getAttribute("aria-describedby")).toBe(screen.getByRole("tooltip").id);
  });
});

describe("R3 Calculator CSP-safe arithmetic parser", () => {
  it("evaluates precedence, parentheses, unary signs, power and modulo without Function", () => {
    const functionSpy = vi.spyOn(globalThis, "Function");
    expect(tryEvaluateExpression("1+2*3")?.value).toBe(7);
    expect(evaluateArithmetic("(2+3)*4")).toBe(20);
    expect(evaluateArithmetic("-5+2")).toBe(-3);
    expect(evaluateArithmetic("2^3^2")).toBe(512);
    expect(evaluateArithmetic("10 % 3")).toBe(1);
    expect(evaluateArithmetic("1,000+2")).toBe(1002);
    expect(tryEvaluateExpression("12*(3+4)/7")?.value).toBe(12);
    expect(functionSpy).not.toHaveBeenCalled();

    const source = readFileSync("src/results/calculator.ts", "utf8");
    expect(source).not.toMatch(/\bFunction\s*\(/);
    expect(source).not.toContain("eval(");
  });

  it("incomplete expressions and non-finite results return null without throwing; code rejected", () => {
    expect(tryEvaluateExpression("12+")).toBeNull();
    expect(evaluateArithmetic("1 +")).toBeNull();
    expect(evaluateArithmetic("(2+3")).toBeNull();
    expect(evaluateArithmetic("2..3+1")).toBeNull();
    // documented policy: division by zero is non-finite -> null (never Infinity)
    expect(evaluateArithmetic("1/0")).toBeNull();
    expect(tryEvaluateExpression("5/0")).toBeNull();
    // code / identifiers rejected wholesale
    expect(tryEvaluateExpression("alert(1)")).toBeNull();
    expect(evaluateArithmetic("alert(1)")).toBeNull();
    expect(tryEvaluateExpression("constructor.constructor('return 1')()")).toBeNull();
  });
});

function SpyHost() {
  const { activeId } = useScrollSpy(["sec-a", "sec-b"]);
  return (
    <div>
      <div data-testid="spy-active">{activeId ?? "none"}</div>
      <section id="sec-a">A</section>
      <section id="sec-b">B</section>
    </div>
  );
}

describe("R3 shared useScrollSpy bottom-of-page fallback", () => {
  it("activates the last short section at document bottom even when it never enters the band", () => {
    const rafCallbacks = new Map<number, FrameRequestCallback>();
    let nextId = 1;
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      const id = nextId++;
      rafCallbacks.set(id, cb);
      return id;
    });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation((id) => {
      rafCallbacks.delete(id);
    });
    const flushRaf = () => {
      const batch = [...rafCallbacks.entries()];
      rafCallbacks.clear();
      for (const [, cb] of batch) cb(0);
    };

    const rect = (top: number, bottom: number): DOMRect =>
      ({ top, bottom, left: 0, right: 100, width: 100, height: bottom - top, x: 0, y: top }) as DOMRect;

    Object.defineProperty(window, "innerHeight", { configurable: true, value: 800 });
    Object.defineProperty(window, "scrollY", { configurable: true, writable: true, value: 0 });
    Object.defineProperty(document.documentElement, "scrollHeight", { configurable: true, value: 2000 });

    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      if (this.id === "sec-a") return rect(-500, 100);
      // sec-b top (500) is BELOW the reading band bottom (0.45*800 = 360) — band logic alone never picks sec-b
      if (this.id === "sec-b") return rect(500, 560);
      return rect(0, 0);
    });

    render(<SpyHost />);
    act(() => {
      flushRaf();
    });
    expect(screen.getByTestId("spy-active").textContent).toBe("sec-a");

    // Scroll to the very bottom (scrollY 1200 + innerHeight 800 = scrollHeight 2000)
    Object.defineProperty(window, "scrollY", { configurable: true, writable: true, value: 1200 });
    act(() => {
      window.dispatchEvent(new Event("scroll"));
      flushRaf();
    });
    expect(screen.getByTestId("spy-active").textContent).toBe("sec-b");
  });
});

describe("R3 Keyboard and Touchpad physical accessibility", () => {
  it("VirtualKeyboard gives at most one tabbable keycap and Keycap Enter/Space emit down/up once", () => {
    const onReport = vi.fn();
    const { container } = render(<VirtualKeyboard onReport={onReport} />);
    const caps = Array.from(container.querySelectorAll<HTMLButtonElement>("button.shadow-keycap"));
    expect(caps.length).toBeGreaterThan(50);
    expect(caps.filter((b) => b.tabIndex === 0)).toHaveLength(1);

    const q = screen.getByRole("button", { name: "q" });
    act(() => {
      q.focus();
    });
    onReport.mockClear();

    fireEvent.keyDown(q, { key: "Enter" });
    expect(onReport).toHaveBeenCalledTimes(1);
    expect(onReport).toHaveBeenLastCalledWith([0, 0, 0x14, 0, 0, 0, 0, 0]);
    fireEvent.keyUp(q, { key: "Enter" });
    expect(onReport).toHaveBeenCalledTimes(2);
    expect(onReport).toHaveBeenLastCalledWith([0, 0, 0, 0, 0, 0, 0, 0]);

    // repeated keyup or auto-repeat keydown without press never emits phantom reports
    fireEvent.keyUp(q, { key: "Enter" });
    fireEvent.keyDown(q, { key: " " });
    fireEvent.keyDown(q, { key: " ", repeat: true });
    expect(onReport).toHaveBeenCalledTimes(3);
    fireEvent.keyUp(q, { key: " " });
    expect(onReport).toHaveBeenCalledTimes(4);
    expect(onReport).toHaveBeenLastCalledWith([0, 0, 0, 0, 0, 0, 0, 0]);

    // ArrowRight roving focus moves to a neighbor while keeping one tabbable keycap
    act(() => {
      q.focus();
    });
    fireEvent.keyDown(q, { key: "ArrowRight" });
    expect(document.activeElement).not.toBe(q);
    expect(
      Array.from(container.querySelectorAll<HTMLButtonElement>("button.shadow-keycap")).filter((b) => b.tabIndex === 0),
    ).toHaveLength(1);
  });

  it("Touchpad click bars release on pointerleave/pointercancel exactly once and support keyboard", () => {
    const onMouse = vi.fn();
    render(
      <Touchpad onMouse={onMouse} labels={{ leftClick: "Left click", rightClick: "Right click", title: "Pad" }} />,
    );
    const left = screen.getByRole("button", { name: "Left click" });

    // pointerdown -> pointerleave releases; following pointerup does not double-release
    fireEvent.pointerDown(left, { pointerId: 1, button: 0 });
    expect(onMouse).toHaveBeenLastCalledWith({ type: "button", button: 0, down: true });
    fireEvent.pointerLeave(left, { pointerId: 1 });
    expect(onMouse).toHaveBeenLastCalledWith({ type: "button", button: 0, down: false });
    onMouse.mockClear();
    fireEvent.pointerUp(left, { pointerId: 1 });
    expect(onMouse).not.toHaveBeenCalled();

    // pointercancel releases once; duplicate cancel ignored
    fireEvent.pointerDown(left, { pointerId: 2, button: 0 });
    fireEvent.pointerCancel(left, { pointerId: 2 });
    expect(onMouse).toHaveBeenCalledTimes(2);
    onMouse.mockClear();
    fireEvent.pointerCancel(left, { pointerId: 2 });
    expect(onMouse).not.toHaveBeenCalled();

    // keyboard Enter down/up (with auto-repeat ignored)
    onMouse.mockClear();
    fireEvent.keyDown(left, { key: "Enter" });
    fireEvent.keyDown(left, { key: "Enter", repeat: true });
    fireEvent.keyUp(left, { key: "Enter" });
    expect(onMouse.mock.calls.map((c) => c[0])).toEqual([
      { type: "button", button: 0, down: true },
      { type: "button", button: 0, down: false },
    ]);
  });

  it("MapResult uses DUR.slow, shared watchThemeTier and tier-aware tokenValue (source contract + toggle)", () => {
    const source = readFileSync("src/results/map/MapResult.tsx", "utf8");
    expect(source).toContain("DUR.slow");
    expect(source).not.toMatch(/reducedMotion\(\)\s*\?\s*0\s*:\s*400\b/);
    expect(source).toContain("watchThemeTier");
    expect(source).toContain('tokenValue("--ink", tier)');

    renderEn(<MapResult label="Show map" latitude="30.25" longitude="120.16" />);
    const toggle = screen.getByRole("button", { name: "Show map" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });
});
