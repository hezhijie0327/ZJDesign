import { act, cleanup, fireEvent } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { mountImageReveal } from "../src/media/index.ts";

afterEach(() => {
  cleanup();
  document.documentElement.className = "";
  document.body.innerHTML = "";
});

describe("mountImageReveal", () => {
  it("shows the chip over a dark-tier figure and re-dispatches its click into the container", () => {
    document.documentElement.classList.add("dark");
    const container = document.createElement("div");
    const img = document.createElement("img");
    img.alt = "figure";
    container.appendChild(img);
    document.body.appendChild(container);
    let imgClicks = 0;
    img.addEventListener("click", () => {
      imgClicks += 1;
    });
    let dispose: () => void = () => {};
    act(() => {
      dispose = mountImageReveal(container, "View original");
    });
    const chip = document.body.querySelector<HTMLButtonElement>("button[aria-label='View original']");
    expect(chip).not.toBeNull();

    fireEvent.mouseOver(img);
    expect(chip?.style.opacity).toBe("1");
    expect(chip?.style.pointerEvents).toBe("auto");

    fireEvent.click(chip as HTMLButtonElement);
    expect(imgClicks).toBe(1);
    // the chip retreats after dispatch — the raw view owns the screen
    expect(chip?.style.opacity).toBe("0");
    dispose();
  });

  it("refuses to show in the light tier (the dim does not exist there)", () => {
    const container = document.createElement("div");
    const img = document.createElement("img");
    container.appendChild(img);
    document.body.appendChild(container);
    let dispose: () => void = () => {};
    act(() => {
      dispose = mountImageReveal(container, "View original");
    });
    const chip = document.body.querySelector("button[aria-label='View original']");
    fireEvent.mouseOver(img);
    expect(chip?.getAttribute("style")).toContain("opacity: 0");
    dispose();
  });

  it("skips figures inside deck embeds and failed tiles", () => {
    document.documentElement.classList.add("dark");
    const container = document.createElement("div");
    const deck = document.createElement("div");
    deck.className = "deck-embed";
    const img = document.createElement("img");
    deck.appendChild(img);
    container.appendChild(deck);
    const failed = document.createElement("img");
    const tile = document.createElement("span");
    tile.setAttribute("data-media-failed", "");
    tile.appendChild(failed);
    container.appendChild(tile);
    document.body.appendChild(container);
    let dispose: () => void = () => {};
    act(() => {
      dispose = mountImageReveal(container, "View original");
    });
    const chip = document.body.querySelector<HTMLButtonElement>("button[aria-label='View original']");
    fireEvent.mouseOver(img);
    expect(chip?.style.opacity).toBe("0");
    fireEvent.mouseOver(failed);
    expect(chip?.style.opacity).toBe("0");
    dispose();
  });
});
