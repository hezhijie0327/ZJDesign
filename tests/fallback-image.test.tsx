import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { FallbackImage } from "../src/media/index.ts";

afterEach(() => {
  cleanup();
});

describe("FallbackImage", () => {
  it("renders the live img with the priority, size and fade contract", () => {
    const { container } = render(
      <FallbackImage
        alt="cover"
        decoding="async"
        eager
        fade={false}
        fetchPriority="high"
        height={549}
        src="/cover.jpg"
        width={1280}
      />,
    );
    const img = container.querySelector("img");
    expect(img?.getAttribute("loading")).toBe("eager");
    expect(img?.getAttribute("fetchpriority")).toBe("high");
    expect(img?.getAttribute("width")).toBe("1280");
    expect(img?.getAttribute("height")).toBe("549");
    expect(img?.className).not.toContain("opacity-0");
  });

  it("keeps the load fade for default callers", () => {
    const { container } = render(<FallbackImage alt="x" src="/x.jpg" />);
    expect(container.querySelector("img")?.className).toContain("opacity-0");
  });

  it("routes the dead slot through the family failed door", () => {
    const { container } = render(
      <FallbackImage alt="cover" fallbackClassName="aspect-[21/9] w-full" src="/dead.jpg">
        <span data-testid="glyph">g</span>
      </FallbackImage>,
    );
    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    fireEvent.error(img as HTMLImageElement);
    const tile = document.querySelector("[data-media-failed]");
    expect(tile).not.toBeNull();
    expect(tile?.getAttribute("role")).toBe("img");
    expect(tile?.getAttribute("aria-label")).toBe("cover");
    expect(tile?.className).toContain("aspect-[21/9]");
    expect(screen_glyph()).not.toBeNull();
  });
});

function screen_glyph() {
  return document.querySelector("[data-testid='glyph']");
}
