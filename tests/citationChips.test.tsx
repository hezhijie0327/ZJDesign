import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { applyLocalCiteNumbers, citeToLinks } from "../src/ai/citations.ts";
import type { AiSourceMeta } from "../src/ai/render/aiOverview.ts";
import { MarkdownAnswer } from "../src/ai/render/MarkdownAnswer.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";

afterEach(() => {
  cleanup();
});

const META: AiSourceMeta[] = [
  { n: 3, domain: "example.com", favicon: "data:image/svg+xml,", t: "Source three", u: "https://example.com/3" },
  { n: 19, domain: "example.org", favicon: "data:image/svg+xml,", t: "Source nineteen", u: "https://example.org/19" },
];

describe("citation group split", () => {
  it("renders [3,19] as two single chips, each jumping to its own source on click", () => {
    const cited: number[] = [];
    const map = new Map([
      [3, 3],
      [19, 19],
    ]);
    render(
      <LocaleProvider locale="en">
        <MarkdownAnswer
          markdown={citeToLinks("Claim [3,19].", map)}
          meta={META}
          onCite={(n) => cited.push(n)}
          settled
        />
      </LocaleProvider>,
    );

    expect(screen.queryByRole("button", { name: "Go to source 3,19" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Go to source 3" }));
    fireEvent.click(screen.getByRole("button", { name: "Go to source 19" }));
    expect(cited).toEqual([3, 19]);
  });

  it("maps each single chip on the print clone to its own local tail anchor", () => {
    const root = document.createElement("div");
    root.innerHTML = `<button type="button" aria-label="Open source 19">[19]</button><a href="#ref-3">[3]</a><span>[99]</span>`;
    applyLocalCiteNumbers(
      root,
      new Map([
        [19, 1],
        [3, 2],
      ]),
    );
    expect(root.querySelectorAll("button")).toHaveLength(0);
    const anchors = [...root.querySelectorAll("a")];
    expect(anchors.map((a) => [a.textContent, a.getAttribute("href")])).toEqual([
      ["[1]", "#ref-1"],
      ["[2]", "#ref-2"],
    ]);
    expect(anchors[1]?.getAttribute("aria-label")).toBeNull();
    expect(root.textContent).toContain("[99]");
  });
});
