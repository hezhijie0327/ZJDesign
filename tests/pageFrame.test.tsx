import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Footer, NavBar, StoryBar } from "../src/layout/index.ts";
import {
  DETAIL_RAIL_GRID,
  FRAME,
  MEASURE,
  RAIL_LAYOUT_WIDE,
  RAIL_MAIN,
  SECTION,
  SECTION_CHAPTER,
  SECTION_DETAIL,
} from "../src/styles/index.ts";

afterEach(() => {
  cleanup();
});

/** The family page frame: one MEASURE column shared by chrome (NavBar,
 *  StoryBar, Footer) and content shells (SECTION*), so brand, chapter bar,
 *  page titles and body share one left/right edge on every viewport. FRAME
 *  stays available as the opt-in wide frame for dashboard/tool surfaces. */
describe("page frame", () => {
  it("keeps FRAME as the opt-in wide measure token", () => {
    expect(FRAME).toContain("max-w-[var(--frame-measure)]");
  });

  it("defines MEASURE as the capped 80rem page column", () => {
    expect(MEASURE).toContain("max-w-7xl");
    expect(MEASURE).toContain("px-4");
    expect(MEASURE).not.toContain("frame-measure");
    expect(MEASURE).not.toContain("container");
  });

  it("builds every SECTION shell on MEASURE", () => {
    for (const shell of [SECTION, SECTION_DETAIL, SECTION_CHAPTER]) {
      expect(shell.startsWith(`${MEASURE} `)).toBe(true);
      expect(shell).not.toContain("frame-measure");
      expect(shell).not.toContain("container");
    }
  });

  it("rides MEASURE on NavBar, StoryBar and Footer so chrome and content share one column", () => {
    const { container: navContainer } = render(<NavBar>Brand</NavBar>);
    const navInner = navContainer.querySelector("header > div");
    expect(navInner?.className).toContain("max-w-7xl");
    expect(navInner?.className).toContain("px-4");
    expect(navInner?.className).not.toContain("frame-measure");
    cleanup();

    const { container: storyContainer } = render(
      <StoryBar label="CHAPTERS" sections={[{ id: "s1", no: "01", label: "Intro" }]} />,
    );
    const storyInner = storyContainer.querySelector("nav > div");
    expect(storyInner?.className).toContain("max-w-7xl");
    expect(storyInner?.className).toContain("px-4");
    expect(storyInner?.className).not.toContain("frame-measure");
    cleanup();

    const { container: footerContainer } = render(<Footer />);
    const footerInner = footerContainer.querySelector("footer > div");
    expect(footerInner?.className).toContain("max-w-7xl");
    expect(footerInner?.className).toContain("px-4");
    expect(footerInner?.className).not.toContain("frame-measure");
  });

  it("fills the MEASURE track on rail pages and detail grids with matching tracks", () => {
    expect(RAIL_LAYOUT_WIDE).toContain("w-full");
    expect(RAIL_LAYOUT_WIDE).not.toContain("max-w-6xl");
    expect(RAIL_MAIN).toContain("flex-1");
    expect(RAIL_MAIN).not.toContain("max-w-3xl");
    expect(DETAIL_RAIL_GRID).toContain("w-full");
    expect(DETAIL_RAIL_GRID).toContain("lg:grid-cols-[minmax(0,1fr)_18rem]");
    expect(DETAIL_RAIL_GRID).not.toContain("max-w-6xl");
    expect(DETAIL_RAIL_GRID).not.toContain("48rem");
  });
});
