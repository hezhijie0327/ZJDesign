import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { GripDots } from "../src/components/index.ts";

afterEach(() => {
  cleanup();
});

describe("GripDots", () => {
  it("renders the six-dot grip as a decorative svg", () => {
    const { container } = render(<GripDots />);
    const svg = container.firstElementChild;
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
    expect(svg?.getAttribute("viewBox")).toBe("0 0 10 14");
    expect(container.querySelectorAll("circle")).toHaveLength(6);
  });
});
