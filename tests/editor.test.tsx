import { cleanup, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { LexicalEditor } from "../src/editor/index.ts";

afterEach(() => {
  cleanup();
});

function Harness() {
  const [value, setValue] = useState("# draft");
  return <LexicalEditor label="Editor" onChange={setValue} placeholder="Say something…" value={value} />;
}

describe("LexicalEditor", () => {
  it("mounts the realtime surface: the toolbar rides it and the initial markdown imports as rich text", () => {
    render(<Harness />);
    const surface = screen.getByRole("textbox", { name: "Editor" });
    expect(surface.getAttribute("contenteditable")).toBeTruthy();
    // `# draft` imported as an H1 — the text lands inside the surface
    expect(surface.textContent).toContain("draft");
    // the format toolbar is present (bold … quote)
    expect(screen.getByRole("button", { name: "Bold" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Quote" })).toBeTruthy();
  });

  it("composer knobs: maxHeight caps the surface and editableProps land on it", () => {
    render(
      <LexicalEditor
        editableProps={{ "aria-multiline": "true" }}
        label="Composer"
        maxHeight="12rem"
        onChange={() => {}}
        value="hello"
      />,
    );
    const surface = screen.getByRole("textbox", { name: "Composer" });
    expect(surface.getAttribute("aria-multiline")).toBe("true");
    expect(surface.style.maxHeight).toBe("12rem");
  });
});
