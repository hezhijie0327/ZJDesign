import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AiSearchSources } from "../src/ai/rail/AiSearchSources.tsx";
import type { AiSearchSource } from "../src/ai/types.ts";
import { LocaleProvider } from "../src/i18n/index.ts";

afterEach(() => {
  cleanup();
});

function mount(sources: AiSearchSource[]) {
  return render(
    <LocaleProvider locale="en">
      <AiSearchSources cited={new Set()} expanded onToggleExpanded={() => {}} sources={sources} />
    </LocaleProvider>,
  );
}

const SOURCE: AiSearchSource = {
  callId: 1,
  favicon: "",
  netloc: "www.bilibili.com",
  n: 28,
  round: 1,
  runNo: 1,
  title: "Chi's Sweet Home official image",
  url: "https://www.bilibili.com/x",
};

describe("AiSearchSources thumbnail", () => {
  it("opens the image in the lightbox, not the source page", () => {
    mount([{ ...SOURCE, img: "/image?url=x&h=1" }]);
    fireEvent.click(screen.getByRole("button", { name: SOURCE.title }));
    const dialog = document.querySelector("dialog[open]");
    expect(dialog).toBeTruthy();
    expect(dialog?.querySelector("img")?.getAttribute("src")).toBe("/image?url=x&h=1");
  });

  it("renders no thumb for a source without an image (the title link keeps navigation)", () => {
    mount([SOURCE]);
    expect(screen.queryByRole("button", { name: SOURCE.title })).toBeNull();
    expect(screen.getByRole("link", { name: SOURCE.title })).toBeTruthy();
  });

  it("reuses the compact DefaultCard anatomy with score, engines and 2-line snippet on a shared source card", () => {
    const { container } = mount([
      { ...SOURCE, score: 12.5, engines: ["google cse", "bing"], content: "Snippet body from the source." },
    ]);
    const wrapper = container.querySelector('[data-ai-n="28"]') as HTMLElement;
    expect(wrapper).not.toBeNull();
    const article = wrapper.querySelector("article") as HTMLElement;
    expect(article).not.toBeNull();
    expect(article.className).toContain("bg-surface");
    expect(article.className).not.toContain("min-h-");
    expect(article.textContent).toContain("12.5");
    expect(article.textContent).toContain("google cse");
    const snippetP = article.querySelector("p") as HTMLElement;
    expect(snippetP.className).toContain("line-clamp-2");
  });
});
