import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LocaleProvider } from "../src/i18n/index.ts";
import { ImageLightbox } from "../src/results/image/ImageLightbox.tsx";
import type { ResultItem } from "../src/results/types.ts";

afterEach(() => {
  cleanup();
});

/** the infobox gallery entry: minimal, only the fields InfoboxImage sets */
const minimal = [
  {
    template: "images",
    title: "Apple",
    title_text: "Apple",
    img_src: "/image?url=x",
    url: "https://wikipedia.org/Apple",
    engine: "infobox",
    engines: ["infobox"],
  },
] as unknown as ResultItem[];

describe("Lightbox with a minimal (hand-built) gallery entry", () => {
  it("renders without crashing and shows the image", () => {
    const { container } = render(
      <LocaleProvider locale="en">
        <ImageLightbox index={0} results={minimal} onClose={() => {}} onNavigate={() => {}} />
      </LocaleProvider>,
    );
    expect(container.querySelector("img")).toBeTruthy();
  });
});
