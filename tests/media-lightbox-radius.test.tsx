import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DirectLightboxShowcaseDemo } from "../playground/src/demos/media-lightbox.tsx";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "#/media/lightbox-direct");
});

function renderDemo() {
  return render(
    <I18nProvider>
      <MotionProvider enabled>
        <DirectLightboxShowcaseDemo />
      </MotionProvider>
    </I18nProvider>,
  );
}

function getTileButtons(container: HTMLElement): HTMLButtonElement[] {
  return Array.from(container.querySelectorAll("button")).filter((btn) => btn.querySelector("img") !== null);
}

describe("media lightbox demo thumbnail geometry", () => {
  it("uses bounded card radii on outer media tiles and field radii on inner images", () => {
    const { container } = renderDemo();
    const tiles = getTileButtons(container);

    // 3 LightboxViewer thumbnails + 6 ResultsLightbox thumbnails
    expect(tiles).toHaveLength(9);

    const [viewerTiles, resultsTiles] = [tiles.slice(0, 3), tiles.slice(3)];
    expect(viewerTiles).toHaveLength(3);
    expect(resultsTiles).toHaveLength(6);

    for (const tile of tiles) {
      expect(tile.classList.contains("rounded-full")).toBe(false);
      expect(tile.className).not.toContain("rounded-full");
      expect(tile.classList.contains("rounded-card")).toBe(true);

      const img = tile.querySelector("img");
      expect(img).not.toBeNull();
      expect(img?.classList.contains("aspect-[7/5]")).toBe(true);
      expect(img?.classList.contains("rounded-field")).toBe(true);
      expect(img?.classList.contains("object-cover")).toBe(true);
      expect(img?.classList.contains("rounded-full")).toBe(false);
    }

    // Viewer captions stay left-aligned with the stretched thumbnail column
    for (const tile of viewerTiles) {
      expect(tile.classList.contains("items-stretch")).toBe(true);
      expect(tile.classList.contains("text-left")).toBe(true);
      const caption = tile.querySelector("span");
      expect(caption?.textContent).toBe(tile.querySelector("img")?.alt);
    }
  });

  it("keeps pill geometry on non-media action buttons", () => {
    const { container } = renderDemo();
    const actionButtons = Array.from(container.querySelectorAll("button")).filter(
      (btn) => btn.querySelector("img") === null && (btn.textContent ?? "").trim().length > 0,
    );
    expect(actionButtons.length).toBeGreaterThan(0);
    for (const btn of actionButtons) {
      expect(btn.classList.contains("rounded-full")).toBe(true);
    }
  });

  it("opens the clicked LightboxViewer item and navigates", () => {
    const { container } = renderDemo();
    const viewerTiles = getTileButtons(container).slice(0, 3);

    fireEvent.click(viewerTiles[1] as HTMLButtonElement);
    const dialog = document.querySelector("dialog[open]");
    expect(dialog).not.toBeNull();
    expect(dialog?.getAttribute("aria-label")).toBe(viewerTiles[1]?.querySelector("img")?.alt);

    fireEvent.keyDown(dialog as Element, { key: "ArrowRight" });
    expect(dialog?.getAttribute("aria-label")).toBe(viewerTiles[2]?.querySelector("img")?.alt);
  });

  it("opens the clicked ResultsLightbox item and navigates", () => {
    const { container } = renderDemo();
    const resultsTiles = getTileButtons(container).slice(3);

    fireEvent.click(resultsTiles[2] as HTMLButtonElement);
    const dialog = document.querySelector("dialog[open]");
    expect(dialog).not.toBeNull();
    expect(dialog?.getAttribute("aria-label")).toBe(resultsTiles[2]?.querySelector("img")?.alt);

    fireEvent.keyDown(dialog as Element, { key: "ArrowRight" });
    expect(dialog?.getAttribute("aria-label")).toBe(resultsTiles[3]?.querySelector("img")?.alt);
  });
});
