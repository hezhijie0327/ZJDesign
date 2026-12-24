import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { TipTapEditor } from "../src/editor/index.ts";

afterEach(() => {
  cleanup();
});

function Harness() {
  const [value, setValue] = useState("# draft");
  return <TipTapEditor label="Editor" onChange={setValue} placeholder="Say something…" value={value} />;
}

/** the suggestion-adoption / draft-restore path: the host replaces the value
 *  with text the surface never produced (an outside Adopt button) */
function CaretHost() {
  const [value, setValue] = useState("alpha beta");
  return (
    <>
      <TipTapEditor label="Caret" onChange={setValue} value={value} />
      <button onClick={() => setValue("alpha beta gamma")} type="button">
        Adopt
      </button>
    </>
  );
}

describe("TipTapEditor", () => {
  it("mounts the realtime surface: the toolbar rides it and the initial markdown imports as rich text", () => {
    render(<Harness />);
    const surface = screen.getByRole("textbox", { name: "Editor" });
    expect(surface.getAttribute("contenteditable")).toBeTruthy();
    // `# draft` imported as an H1 — the text lands inside the surface
    expect(surface.textContent).toContain("draft");
    // the format toolbar is present (bold … the numbered list) — the block
    // inserts live behind the slash menu now, not on the row
    expect(screen.getByRole("button", { name: "Bold" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Numbered list" })).toBeTruthy();
  });

  it("composer knobs: maxHeight caps the surface and editableProps land on it", () => {
    render(
      <TipTapEditor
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

  it("external value changes re-import and park the caret at the END of the text", async () => {
    // the re-import must leave the caret at the end — parked at the origin,
    // every following keystroke would insert in FRONT of the content
    render(<CaretHost />);
    screen.getByRole("textbox", { name: "Caret" }).focus();
    screen.getByRole("button", { name: "Adopt" }).click();
    const surface = screen.getByRole("textbox", { name: "Caret" });
    // the imported text is in the surface (Lexical commits async)…
    await waitFor(() => {
      expect(surface.textContent).toContain("gamma");
    });
    // …and the caret sits after it (end of the last text node), not at the
    // document origin where the next keystroke would land first
    const selection = window.getSelection();
    expect(selection).toBeTruthy();
    expect(selection?.anchorNode?.nodeType).toBe(3);
    expect(selection?.anchorOffset).toBe("alpha beta gamma".length);
  });
});

describe("TipTapEditor combobox ARIA co-location", () => {
  it("keeps combobox role, aria-expanded, aria-controls and aria-autocomplete on one wrapper element", () => {
    const { container } = render(
      <TipTapEditor
        label="Search"
        singleLine
        value=""
        onChange={() => {}}
        editableProps={{
          role: "combobox",
          "aria-autocomplete": "list",
          "aria-expanded": "false",
          "aria-controls": "test-listbox",
        }}
      />,
    );
    const combo = container.querySelector('[role="combobox"]') as HTMLElement;
    expect(combo).toBeTruthy();
    expect(combo.getAttribute("aria-expanded")).toBe("false");
    expect(combo.getAttribute("aria-controls")).toBe("test-listbox");
    expect(combo.getAttribute("aria-label")).toBe("Search");
    expect(combo.getAttribute("aria-autocomplete")).toBe("list");
    const inner = container.querySelector(".ProseMirror") as HTMLElement;
    expect(inner.getAttribute("role")).not.toBe("combobox");
  });
});
