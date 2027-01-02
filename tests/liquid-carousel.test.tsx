import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Carousel } from "../src/elements/Carousel/Carousel.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { LocaleProvider } from "../src/i18n/context.tsx";

function renderCarousel(motion = true) {
  return render(
    <LocaleProvider locale="en">
      <MotionProvider enabled={motion}>
        <Carousel
          label="Slides"
          slides={[<span key="1">one</span>, <span key="2">two</span>, <span key="3">three</span>]}
        />
      </MotionProvider>
    </LocaleProvider>,
  );
}

describe("Carousel spring glide and boundary rubber-band", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("pages via closed-form spring per-frame instant writes (never scrollIntoView) and settles at exact target", () => {
    const scrollTo = vi.spyOn(HTMLElement.prototype, "scrollTo").mockImplementation(function (
      this: HTMLElement,
      opts?: ScrollToOptions | number,
    ) {
      if (typeof opts === "object" && opts !== null && typeof opts.left === "number") {
        this.scrollLeft = opts.left;
      }
    });
    const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
    const { container } = renderCarousel(true);
    const scroller = container.querySelector(".snap-x") as HTMLDivElement;
    // Give cells deterministic geometry: container [0..400], cells 400 wide spaced 416.
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      if (this === scroller) return new DOMRect(0, 0, 400, 100);
      const idx = Array.from(scroller.children).indexOf(this);
      return new DOMRect(idx * 416 - scroller.scrollLeft, 0, 400, 100);
    });

    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(scrollIntoView).not.toHaveBeenCalled();
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: "instant" }));
    // Immediately updates logical index -> prev enabled, scroll snap suspended mid-flight
    expect((screen.getByRole("button", { name: "Previous" }) as HTMLButtonElement).disabled).toBe(false);
    expect(scroller.style.scrollSnapType).toBe("none");

    // Advance spring frames to settle
    act(() => {
      vi.advanceTimersByTime(1200);
    });
    expect(scroller.scrollLeft).toBe(416);
    expect(scroller.style.scrollSnapType).toBe("");
  });

  it("motion-off pages straight to exact target without spring frames", () => {
    const scrollTo = vi.spyOn(HTMLElement.prototype, "scrollTo").mockImplementation(function (
      this: HTMLElement,
      opts?: ScrollToOptions | number,
    ) {
      if (typeof opts === "object" && opts !== null && typeof opts.left === "number") {
        this.scrollLeft = opts.left;
      }
    });
    const raf = vi.spyOn(window, "requestAnimationFrame");
    const { container } = renderCarousel(false);
    const scroller = container.querySelector(".snap-x") as HTMLDivElement;
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
      if (this === scroller) return new DOMRect(0, 0, 400, 100);
      const idx = Array.from(scroller.children).indexOf(this);
      return new DOMRect(idx * 416, 0, 400, 100);
    });
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(scroller.scrollLeft).toBe(416);
    expect(scrollTo).toHaveBeenCalledTimes(1);
    expect(raf).not.toHaveBeenCalled();
  });

  it("Arrow key at boundary triggers rubber-band pull then springs back to zero transform", () => {
    const { container } = renderCarousel(true);
    const region = screen.getByRole("region", { name: "Slides" });
    const scroller = container.querySelector(".snap-x") as HTMLDivElement;
    Object.defineProperty(scroller, "clientWidth", { value: 400, configurable: true });

    fireEvent.keyDown(region, { key: "ArrowLeft" });
    // Pull toward right (+x in LTR at start boundary) — non-zero translate3d
    expect(scroller.style.transform).toMatch(/^translate3d\([\d.]+px, 0(?:px)?, 0(?:px)?\)$/);
    expect(scroller.style.transform).not.toContain("0.00px");

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(scroller.style.transform).toBe("");
  });

  it("clamps and disables arrows at last slide even after rapid clicks", () => {
    renderCarousel(true);
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect((screen.getByRole("button", { name: "Next" }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole("button", { name: "Previous" }) as HTMLButtonElement).disabled).toBe(false);
  });
});
