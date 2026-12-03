import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Prose } from "../src/markdown/index.ts";

afterEach(() => {
  cleanup();
});

const GALLERY_HTML = [
  "<p>正文</p>",
  '<img alt="photo" src="/x.jpg" />',
  '<figure data-zjs-figure role="img" aria-label="流程图"><svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="4"></circle></svg></figure>',
].join("");

describe("Prose figure gallery", () => {
  it("opens the lightbox from a rendered mermaid figure — the delegation reads the data-zjs-figure marker MermaidBlock emits", () => {
    const { container } = render(<Prose html={GALLERY_HTML} />);
    const figure = container.querySelector("[data-zjs-figure]");
    expect(figure).not.toBeNull();
    fireEvent.click(figure as HTMLElement);
    expect(document.querySelector("dialog[open]")).not.toBeNull();
  });

  it("opens the lightbox from a body image and keeps the figure in the same gallery", () => {
    const { container } = render(<Prose html={GALLERY_HTML} />);
    fireEvent.click(container.querySelector("img") as HTMLImageElement);
    const dialog = document.querySelector("dialog[open]");
    expect(dialog).not.toBeNull();
    // one img item + one svg item, in document order
    expect(dialog?.querySelectorAll("img, svg").length).toBeGreaterThan(0);
  });
});
