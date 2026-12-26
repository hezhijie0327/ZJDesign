import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { BrowserOutline } from "../src/ai/calls/views/browseParts.tsx";
import { EventCard } from "../src/matter/EventCard/EventCard.tsx";

afterEach(() => {
  cleanup();
});

const t = ((key: string) => key) as Parameters<typeof BrowserOutline>[0]["t"];

describe("EventCard date disc geometry", () => {
  it("gives day and month explicit leading-none so the month never touches the inner ring", () => {
    const { container } = render(<EventCard day="24" month="DEC" title="Design review" />);
    const disc = container.querySelector(".paper-postmark") as HTMLElement;
    const daySpan = disc.querySelector(".text-lg") as HTMLElement;
    const monthSpan = disc.querySelector(".uppercase") as HTMLElement;
    expect(daySpan.className).toContain("leading-none");
    expect(monthSpan.className).toContain("leading-none");
    expect(disc.firstElementChild?.className).toContain("relative");
  });
});

describe("BrowserOutline structured roster", () => {
  it("renders ref chips, icon roles, names, parsed frame bands and page context without raw protocol lines", () => {
    const snapshot = [
      "Page: Paper materials - ZJ Docs (https://design.zj.example/search?q=paper)",
      "e1\ttextbox\tSearch query input",
      "e2\tbutton\tSearch",
      "-- frame f1 (https://embed.example.org/filter)",
      "f1e1\tcombobox\tRegion selector",
    ].join("\n");
    const { container } = render(<BrowserOutline snapshot={snapshot} t={t} />);
    const pane = container.querySelector(".overflow-y-auto") as HTMLElement;
    expect(pane.className).toContain("pe-10");
    expect(pane.textContent).not.toContain("-- frame");
    expect(pane.textContent).not.toContain("Page:");
    expect(pane.textContent).toContain("Paper materials");
    expect(pane.textContent).toContain("f1");
    expect(pane.textContent).toContain("https://embed.example.org/filter");
    expect(pane.textContent).toContain("f1e1");
    expect(pane.textContent).toContain("Region selector");
    expect(pane.querySelectorAll("svg").length).toBeGreaterThanOrEqual(5);
    const frameRow = [...pane.querySelectorAll("div")].find(
      (d) => d.textContent === "f1https://embed.example.org/filter",
    ) as HTMLElement;
    expect(frameRow.className).toContain("border-t");
    expect(frameRow.className).not.toContain("bg-surface-2");
    const f1e1Row = [...pane.querySelectorAll("div")].find(
      (d) => d.textContent === "f1e1comboboxRegion selector",
    ) as HTMLElement;
    expect(f1e1Row.className).toContain("border-s");
  });
});
