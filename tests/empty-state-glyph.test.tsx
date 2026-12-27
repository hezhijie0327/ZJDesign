import { cleanup, render, screen } from "@testing-library/react";
import { Inbox, SearchX } from "lucide-react";
import { afterEach, describe, expect, it } from "vitest";

import { EmptyState } from "../src/elements/EmptyState/EmptyState.tsx";
import { LocaleProvider } from "../src/i18n/context.tsx";
import { NotFound } from "../src/matter/NotFound/NotFound.tsx";
import { NoResults } from "../src/results/NoResults.tsx";

afterEach(cleanup);

function discOf(el: Element): HTMLElement {
  const disc = el.closest("span.rounded-full");
  expect(disc).not.toBeNull();
  return disc as HTMLElement;
}

describe("EmptyState icon-to-disc proportion", () => {
  it("sizes a default icon glyph to size-7 inside the unchanged size-14 aria-hidden disc", () => {
    render(<EmptyState icon={<SearchX />} line="No matches" title="Nothing found" />);
    const svg = document.querySelector("svg");
    expect(svg).not.toBeNull();
    const disc = discOf(svg as SVGElement);

    expect(disc.getAttribute("aria-hidden")).toBe("true");
    expect(disc.className).toContain("size-14");
    expect(disc.className).toContain("rounded-full");
    expect(disc.className).toContain("bg-accent-soft");
    expect(disc.className).toContain("text-accent");
    expect(disc.className).not.toContain("[&>svg]:size-7");

    // Default glyph class step is size-7 (28px) — half the 56px (size-14) disc.
    expect(svg?.getAttribute("class")).toContain("size-7");
    expect(svg?.getAttribute("class")).toContain("shrink-0");
  });

  it("merges user icon classes so explicit compact sizes win over the default glyph size", () => {
    render(
      <>
        <EmptyState icon={<Inbox className="size-5" data-testid="compact" />} title="Compact" />
        <EmptyState icon={<Inbox className="size-8" data-testid="large" />} title="Large" />
        <EmptyState icon={<svg className="size-6 text-accent" data-testid="raw-svg" />} title="Raw svg" />
      </>,
    );

    const compact = screen.getByTestId("compact");
    expect(compact.getAttribute("class")).toContain("size-5");
    expect(compact.getAttribute("class")).not.toContain("size-7");
    expect(discOf(compact).className).toContain("size-14");

    expect(screen.getByTestId("large").getAttribute("class")).toContain("size-8");
    const raw = screen.getByTestId("raw-svg").getAttribute("class");
    expect(raw).toContain("size-6");
    expect(raw).toContain("text-accent");
    expect(raw).not.toContain("size-7");
  });

  it("renders text glyphs and span wrappers at disc text scale without forcing box sizes on spans", () => {
    const { rerender } = render(<EmptyState bare icon="⟲" line="Interrupted" />);
    const disc = screen.getByText("⟲");
    expect(disc.getAttribute("aria-hidden")).toBe("true");
    expect(disc.className).toContain("text-3xl");
    expect(disc.className).toContain("leading-none");

    rerender(<EmptyState bare icon={<span data-testid="span-glyph">⟲</span>} line="Interrupted" />);
    const span = screen.getByTestId("span-glyph");
    expect(span.getAttribute("class") ?? "").not.toContain("size-7");
    expect(discOf(span).getAttribute("aria-hidden")).toBe("true");
  });

  it("keeps caller aria-hidden on the icon and preserves disc-to-content spacing", () => {
    render(
      <EmptyState
        action={<button type="button">Retry</button>}
        icon={<Inbox aria-hidden="true" data-testid="glyph" />}
        line="Nothing here yet"
        title="Empty inbox"
      />,
    );
    expect(screen.getByTestId("glyph").getAttribute("aria-hidden")).toBe("true");
    expect(screen.getByRole("heading", { name: "Empty inbox" }).className).toContain("mt-4");
    expect(screen.getByText("Nothing here yet").className).toContain("mt-1.5");
    expect(screen.getByRole("button", { name: "Retry" }).parentElement?.className).toContain("mt-5");
  });

  it("keeps NoResults and NotFound canonical icons at size-7 in a size-14 disc", () => {
    const { container } = render(
      <LocaleProvider>
        <NoResults hasInfobox={false} pageno={1} />
        <NotFound />
      </LocaleProvider>,
    );
    const svgs = container.querySelectorAll("span.bg-accent-soft > svg");
    expect(svgs.length).toBe(2);
    for (const svg of svgs) {
      expect(svg.getAttribute("class")).toContain("size-7");
      expect(discOf(svg).className).toContain("size-14");
    }
  });
});
