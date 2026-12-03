import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { MediaTile } from "../src/media/MediaTile.tsx";

afterEach(() => {
  cleanup();
});

describe("MediaTile", () => {
  it("renders the labelled button with a lazy square thumb", () => {
    const { container, getByRole } = render(<MediaTile alt="pic" label="photo 2 of 5" src="/p.jpg" />);
    const button = getByRole("button", { name: "photo 2 of 5" });
    expect(button.getAttribute("aria-pressed")).toBeNull();
    const img = container.querySelector("img");
    expect(img?.getAttribute("loading")).toBe("lazy");
    expect(img?.getAttribute("src")).toBe("/p.jpg");
  });

  it("degrades to the failed tile when the source errors", () => {
    const { container } = render(<MediaTile alt="pic" label="p" src="/dead.jpg" />);
    fireEvent.error(container.querySelector("img") as HTMLElement);
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("button span")).toBeTruthy();
  });

  it("shows the film badge for videos and the caller's badge wins", () => {
    const { container: withKind } = render(<MediaTile alt="v" kind="video" label="v" src="/v.jpg" />);
    expect(withKind.querySelector("svg.lucide-film")).toBeTruthy();

    const { container: withBadge } = render(
      <MediaTile
        alt="v"
        badge={<span className="picked-check">✓</span>}
        kind="video"
        label="v"
        selected
        src="/v.jpg"
      />,
    );
    expect(withBadge.querySelector(".picked-check")).toBeTruthy();
    expect(withBadge.querySelector("svg.lucide-film")).toBeNull();
    expect(withBadge.querySelector("button")?.getAttribute("aria-pressed")).toBe("true");
    expect(withBadge.querySelector("button")?.className).toContain("ring-accent-strong");
  });
});
