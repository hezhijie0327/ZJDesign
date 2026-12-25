import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AnswerGallery } from "../src/ai/render/AnswerGallery.tsx";
import type { AiSearchGallery } from "../src/ai/types.ts";
import { LocaleProvider } from "../src/i18n/index.ts";

afterEach(() => {
  cleanup();
});

const GALLERY: AiSearchGallery[] = [
  { n: 28, title: "Official poster", url: "/image?url=a&h=1" },
  { n: 30, title: "Key visual", url: "/image?url=b&h=2" },
];

describe("AnswerGallery", () => {
  it("the [n] badge jumps to the source card", () => {
    const cited: number[] = [];
    render(
      <LocaleProvider locale="en">
        <AnswerGallery
          gallery={GALLERY}
          onCite={(n) => {
            cited.push(n);
          }}
        />
      </LocaleProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Go to source 30" }));
    expect(cited).toEqual([30]);
    expect(document.querySelector("dialog[open]")).toBeNull();
  });

  it("the IMAGE opens the group's lightbox instead of citing", () => {
    const cited: number[] = [];
    render(
      <LocaleProvider locale="en">
        <AnswerGallery
          gallery={GALLERY}
          onCite={(n) => {
            cited.push(n);
          }}
        />
      </LocaleProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Official poster" }));
    const dialog = document.querySelector("dialog[open]");
    expect(dialog).toBeTruthy();
    expect(dialog?.querySelector("img")?.getAttribute("src")).toBe("/image?url=a&h=1");
    expect(cited).toEqual([]);
  });
});
