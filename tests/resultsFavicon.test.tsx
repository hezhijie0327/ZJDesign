import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { PrettyUrl } from "../src/results/cardParts.tsx";
import { TileFavicon } from "../src/results/tileParts.tsx";
import type { GlobalData, ResultItem } from "../src/results/types.ts";

afterEach(() => {
  cleanup();
});

const globals = { results_on_new_tab: false } as GlobalData;
const result = (fields: Record<string, unknown>) =>
  ({ url: "https://example.com/x", pretty_url: ["example.com"], favicon: "", ...fields }) as ResultItem;

describe("result favicon fallback", () => {
  it("marks a hidden-service result row with the Tor glyph", () => {
    const { container } = render(
      <PrettyUrl globals={globals} result={result({ url: "http://abc.onion/page", pretty_url: ["abc.onion"] })} />,
    );
    expect(container.querySelector("svg title")?.textContent).toBe("Tor Browser");
    expect(container.querySelector("svg.lucide-globe")).toBeNull();
  });

  it("keeps the generic globe for a clearnet result without a favicon", () => {
    const { container } = render(<PrettyUrl globals={globals} result={result({ favicon: "" })} />);
    expect(container.querySelector("svg title")).toBeNull();
    expect(container.querySelector("svg.lucide-globe")).toBeTruthy();
  });

  it("prefers the real favicon over any fallback", () => {
    const { container } = render(
      <PrettyUrl
        globals={globals}
        result={result({ url: "http://abc.onion/page", favicon: "data:image/png;base64,AA==" })}
      />,
    );
    expect(container.querySelector("img")?.getAttribute("src")).toBe("data:image/png;base64,AA==");
    expect(container.querySelector("svg title")).toBeNull();
  });

  it("marks a hidden-service tile with the Tor glyph", () => {
    const { container } = render(<TileFavicon src="" url="http://abc.onion/page" />);
    expect(container.querySelector("svg title")?.textContent).toBe("Tor Browser");
  });

  it("renders no badge for a clearnet tile with neither favicon nor onion address", () => {
    const { container } = render(<TileFavicon url="https://example.com/x" />);
    expect(container.innerHTML).toBe("");
  });
});
