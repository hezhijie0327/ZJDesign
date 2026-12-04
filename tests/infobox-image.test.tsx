import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LocaleProvider } from "../src/i18n/index.ts";
import { InfoboxImage } from "../src/results/Infobox.tsx";

afterEach(() => {
  cleanup();
});

describe("InfoboxImage", () => {
  it("clicking the image mounts the prose LightboxViewer dialog", () => {
    render(
      <LocaleProvider locale="en">
        <InfoboxImage src="/image?url=x" title="Apple" />
      </LocaleProvider>,
    );
    const btn = screen.getByRole("button");
    fireEvent.click(btn);
    // the prose viewer is a native <dialog> — mounted + open after the click
    const dialog = document.querySelector("dialog");
    expect(dialog).toBeTruthy();
    expect(dialog?.hasAttribute("open")).toBe(true);
  });
});
