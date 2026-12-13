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
});
