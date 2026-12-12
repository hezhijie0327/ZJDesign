import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { NavBar, StoryBar } from "../src/layout/index.ts";
import { FRAME, MEASURE, SECTION, SECTION_CHAPTER, SECTION_DETAIL } from "../src/styles/index.ts";

afterEach(() => {
  cleanup();
});

/** The family page frame: the fluid measure every CHROME container rides
 *  (NavBar, StoryBar, Footer), while the SECTION shells keep the capped 80rem
 *  content measure. The token is CSS (tokens.css); these pins keep both
 *  halves of the model in place. */
describe("page frame", () => {
  it("rides the fluid measure token", () => {
    expect(FRAME).toContain("max-w-[var(--frame-measure)]");
  });

  it("has a capped sibling: MEASURE keeps the 80rem content column", () => {
    expect(MEASURE).toContain("max-w-7xl");
    expect(MEASURE).toContain("px-4");
    expect(MEASURE).not.toContain("frame-measure");
    expect(MEASURE).not.toContain("container");
  });

  it("is NOT the SECTION shells' measure — content keeps the 80rem column", () => {
    for (const shell of [SECTION, SECTION_DETAIL, SECTION_CHAPTER]) {
      expect(shell.startsWith(`${MEASURE} `)).toBe(true);
      expect(shell).not.toContain("frame-measure");
      expect(shell).not.toContain("container");
    }
  });

  it("is the NavBar's inner container", () => {
    const { container } = render(<NavBar>Brand</NavBar>);
    const inner = container.querySelector("header > div");
    expect(inner?.className).toContain("max-w-[var(--frame-measure)]");
    expect(inner?.className).toContain("px-4");
  });

  it("is the StoryBar's inner container", () => {
    const { container } = render(<StoryBar label="CHAPTERS" sections={[{ id: "s1", no: "01", label: "Intro" }]} />);
    const inner = container.querySelector("nav > div");
    expect(inner?.className).toContain("max-w-[var(--frame-measure)]");
  });
});
