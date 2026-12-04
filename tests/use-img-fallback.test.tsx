import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FallbackImage } from "../src/media/index.ts";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

// the grace clock must measure a hung REQUEST, not a lazy img's wait for
// the viewport: a loading="lazy" thumbnail below the fold never fires
// loadstart, and the old clock misread that wait as a dead source
describe("useImgFallback grace clock", () => {
  it("does not arm the grace for a request that never started", () => {
    vi.useFakeTimers();
    const { container } = render(<FallbackImage alt="cover" graceMs={12000} src="/slow.jpg" />);
    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    act(() => {
      vi.advanceTimersByTime(20_000);
    });
    expect(container.querySelector("img")).not.toBeNull();
    expect(document.querySelector("[data-media-failed]")).toBeNull();
  });

  it("arms the grace on loadstart and degrades the slot on expiry", () => {
    vi.useFakeTimers();
    const { container } = render(<FallbackImage alt="cover" graceMs={12000} src="/hung.jpg" />);
    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    act(() => {
      img!.dispatchEvent(new Event("loadstart"));
    });
    act(() => {
      vi.advanceTimersByTime(12_000);
    });
    expect(container.querySelector("img")).toBeNull();
    expect(document.querySelector("[data-media-failed]")).not.toBeNull();
  });

  it("clears the grace when the load settles first", () => {
    vi.useFakeTimers();
    const { container } = render(<FallbackImage alt="cover" graceMs={12000} src="/ok.jpg" />);
    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    act(() => {
      img!.dispatchEvent(new Event("loadstart"));
      fireEvent.load(img!);
    });
    act(() => {
      vi.advanceTimersByTime(20_000);
    });
    expect(container.querySelector("img")).not.toBeNull();
    expect(document.querySelector("[data-media-failed]")).toBeNull();
  });
});
