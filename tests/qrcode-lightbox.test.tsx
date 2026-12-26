import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { QRCode } from "../src/elements/QRCode/QRCode.tsx";
import { useHotkeys } from "../src/hooks/useHotkeys.ts";
import { LightboxRoot } from "../src/media/LightboxRoot.tsx";

afterEach(() => {
  cleanup();
});

function HotkeyHost({ fired }: { fired: string[] }) {
  useHotkeys([
    { handler: () => fired.push("next"), key: "ArrowRight" },
    { handler: () => fired.push("prev"), key: "ArrowLeft" },
  ]);
  return (
    <LightboxRoot>
      <QRCode lightbox value="https://zj.design" />
      <QRCode lightbox value="https://example.com" />
    </LightboxRoot>
  );
}

describe("QRCode lightbox integration", () => {
  it("renders a bare svg without lightbox by default (no gallery marker, no wrapper)", () => {
    const { container } = render(
      <LightboxRoot>
        <QRCode value="https://zj.design" />
      </LightboxRoot>,
    );
    expect(container.querySelector("[data-zjs-figure]")).toBeNull();
    fireEvent.click(container.querySelector("svg") as SVGElement);
    expect(document.querySelector("dialog[open]")).toBeNull();
  });

  it("delegates clicks on lightbox codes into the LightboxRoot SVG gallery with prev/next", () => {
    const { container } = render(
      <LightboxRoot>
        <QRCode lightbox value="https://zj.design" />
        <QRCode lightbox value="https://example.com" />
      </LightboxRoot>,
    );
    const figures = container.querySelectorAll("[data-zjs-figure]");
    expect(figures).toHaveLength(2);
    const firstSvg = figures[0]?.querySelector("svg");
    expect(firstSvg).not.toBeNull();
    fireEvent.click(firstSvg as SVGElement);

    const dialog = document.querySelector("dialog[open]");
    expect(dialog).not.toBeNull();
    expect(dialog?.querySelector("svg")).not.toBeNull();
    expect(screen.getByText("1 / 2")).toBeTruthy();

    fireEvent.keyDown(dialog as HTMLElement, { key: "ArrowRight" });
    expect(screen.getByText("2 / 2")).toBeTruthy();
  });

  it("keeps global hotkeys (ArrowLeft/ArrowRight) from firing inside an open lightbox dialog", () => {
    const fired: string[] = [];
    const { container } = render(<HotkeyHost fired={fired} />);
    fireEvent.click(container.querySelector("[data-zjs-figure] svg") as SVGElement);
    const dialog = document.querySelector("dialog[open]") as HTMLElement;
    expect(dialog).not.toBeNull();
    // Real keydown bubbles from the focused dialog through window — gallery steps, global shortcut stays quiet
    fireEvent.keyDown(dialog, { key: "ArrowRight" });
    expect(screen.getByText("2 / 2")).toBeTruthy();
    expect(fired).toEqual([]);
    fireEvent.keyDown(dialog, { key: "ArrowLeft" });
    expect(screen.getByText("1 / 2")).toBeTruthy();
    expect(fired).toEqual([]);
  });
});
