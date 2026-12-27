import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Favicon } from "../src/atoms/Favicon/Favicon.tsx";
import { Icon } from "../src/atoms/Icon/Icon.tsx";
import { Image } from "../src/atoms/Image/Image.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { cn, GLASS, GLASS_STRONG } from "../src/styles/index.ts";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  document.documentElement.removeAttribute("data-motion");
});

describe("useImgFallback root guarantees (src reset + ref-wired grace clock)", () => {
  it("clears the grace clock on native load even when caller never wires onLoad", () => {
    vi.useFakeTimers();
    const { container } = render(<Favicon address="https://example.com" src="https://example.com/f.ico" />);
    const img = container.querySelector("img")!;
    expect(img).not.toBeNull();
    act(() => {
      img.dispatchEvent(new Event("loadstart"));
    });
    act(() => {
      img.dispatchEvent(new Event("load"));
    });
    act(() => {
      vi.advanceTimersByTime(60_000);
    });
    // Still live <img>, not fallback globe — previously expired at 8s!
    expect(container.querySelector("img")).not.toBeNull();
    expect(container.querySelector("img")?.getAttribute("src")).toBe("https://example.com/f.ico");
  });

  it("resets failure immediately when src changes on an image component", () => {
    const { container, rerender } = render(<Image alt="cover" src="/dead.jpg" />);
    fireEvent.error(container.querySelector("img")!);
    expect(container.querySelector("[data-media-failed]")).not.toBeNull();
    expect(container.querySelector("img")).toBeNull();

    rerender(<Image alt="cover" src="/live.jpg" />);
    const nextImg = container.querySelector("img");
    expect(nextImg).not.toBeNull();
    expect(nextImg?.getAttribute("src")).toBe("/live.jpg");
    expect(container.querySelector("[data-media-failed]")).toBeNull();

    fireEvent.load(nextImg!);
    expect(nextImg?.className).toContain("opacity-100");
  });
});

describe("MotionProvider master switch & cn material merge groups", () => {
  it("sets html[data-motion=off] while disabled and restores on unmount / nested refcount", () => {
    const first = render(
      <MotionProvider enabled={false}>
        <div data-testid="inner">a</div>
      </MotionProvider>,
    );
    expect(document.documentElement.getAttribute("data-motion")).toBe("off");

    const second = render(
      <MotionProvider enabled={false}>
        <div>b</div>
      </MotionProvider>,
    );
    first.unmount();
    expect(document.documentElement.getAttribute("data-motion")).toBe("off");
    second.unmount();
    expect(document.documentElement.hasAttribute("data-motion")).toBe(false);
  });

  it("merges custom backdrop-blur, shadow-glass, animate and optical utilities deterministically", () => {
    expect(cn("backdrop-blur-glass", "backdrop-blur-none")).toBe("backdrop-blur-none");
    expect(cn("backdrop-blur-none", "backdrop-blur-glass")).toBe("backdrop-blur-glass");
    expect(cn("animate-glass-in", "animate-glass-out")).toBe("animate-glass-out");
    expect(cn("shadow-glass", "shadow-none")).toBe("shadow-none");
    expect(cn("shadow-glass shadow-card", "shadow-none")).toBe("shadow-none");
    expect(cn(GLASS, "glass-sheen")).not.toContain("glass-optics");
    expect(cn(GLASS_STRONG, "rounded-menu p-1")).toContain("bg-glass-strong");
  });

  it("Icon constrains inner svg to a square box without distorting aspect", () => {
    const { container } = render(
      <Icon size={4} label="icon">
        <svg width="24" height="24" viewBox="0 0 24 24" />
      </Icon>,
    );
    const wrap = container.firstElementChild as HTMLElement;
    expect(wrap.className).toContain("size-4");
    expect(wrap.className).toContain("[&>svg]:size-full");
    expect(wrap.getAttribute("role")).toBe("img");
  });
});
