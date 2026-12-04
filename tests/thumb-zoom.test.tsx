import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ThumbZoomButton } from "../src/results/cardParts.tsx";

afterEach(() => {
  cleanup();
});

describe("ThumbZoomButton", () => {
  it("clicking the thumb mounts the paper-light viewer dialog", () => {
    render(<ThumbZoomButton alt="A music cover" src="/image?url=x" />);
    fireEvent.click(screen.getByRole("button"));
    const dialog = document.querySelector("dialog[open]");
    expect(dialog).toBeTruthy();
    expect(dialog?.querySelector("img")).toBeTruthy();
  });

  it("prevents the wrapping result link from navigating", () => {
    // the probe rides the render container itself: React 19 delegates at
    // the root container, so a listener registered there (after React's
    // own) reads the event AFTER the button's preventDefault ran -- while
    // the button's stopPropagation legitimately stops anything above the
    // container (the document never sees this click)
    let containerDefaultPrevented: boolean | null = null;
    const listener = (event: MouseEvent) => {
      containerDefaultPrevented = event.defaultPrevented;
    };
    const view = render(
      <a href="https://example.com/result">
        <ThumbZoomButton alt="cover" src="/image?url=x" />
      </a>,
    );
    view.container.addEventListener("click", listener);
    fireEvent.click(screen.getByRole("button"));
    expect(containerDefaultPrevented).toBe(true);
  });
});
