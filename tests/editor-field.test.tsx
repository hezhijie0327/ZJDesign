import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TipTapEditor } from "../src/editor/tiptap/TipTapEditor.tsx";
import { SearchBox } from "../src/elements/SearchBox/SearchBox.tsx";

afterEach(cleanup);

function PlainReplaceHost() {
  const [v, setV] = useState("*literal*");
  return (
    <>
      <TipTapEditor label="ML" format="text" value={v} onChange={setV} toolbar={false} />
      <button type="button" onClick={() => setV("*new* [draft]")}>
        replace
      </button>
      <output data-testid="out">{v}</output>
    </>
  );
}

describe("TipTapEditor field-grade upgrades", () => {
  it('format="text" treats <, #, * and - as literal text (never HTML or Markdown) and round-trips external rewrites losslessly', async () => {
    const raw = "<b>bold?</b> # not heading\n- not list\n*star*";
    const onChange = vi.fn();
    const { rerender } = render(
      <TipTapEditor label="Plain" format="text" value={raw} onChange={onChange} toolbar={false} />,
    );
    const surface = screen.getByRole("textbox", { name: "Plain" });
    expect(surface.querySelector("h1")).toBeNull();
    expect(surface.querySelector("ul")).toBeNull();
    expect(surface.querySelector("b")).toBeNull();
    expect(surface.textContent).toContain("<b>bold?</b>");
    expect(surface.textContent).toContain("*star*");

    rerender(
      <TipTapEditor
        label="Plain"
        format="text"
        value={"<script>x</script>\n# literal"}
        onChange={onChange}
        toolbar={false}
      />,
    );
    await waitFor(() => expect(surface.textContent).toContain("<script>x</script>"));
    expect(surface.querySelector("script")).toBeNull();
    expect(surface.querySelector("h1")).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("hot-updates editableProps (aria-invalid), disabled state and min/maxHeight without recreating the DOM", () => {
    const { rerender } = render(
      <TipTapEditor
        label="Field"
        singleLine
        value="abc"
        onChange={() => {}}
        editableProps={{ "aria-invalid": false }}
      />,
    );
    const surface = screen.getByRole("textbox", { name: "Field" });
    expect(surface.getAttribute("contenteditable")).toBe("true");
    expect(surface.getAttribute("aria-invalid")).toBe("false");

    rerender(
      <TipTapEditor
        disabled
        label="Field"
        singleLine
        value="abc"
        onChange={() => {}}
        minHeight="2rem"
        maxHeight="8rem"
        editableProps={{ "aria-invalid": true }}
      />,
    );
    expect(surface.getAttribute("aria-invalid")).toBe("true");
    expect(surface.getAttribute("contenteditable")).toBe("false");
    expect(surface.style.minHeight).toBe("2rem");
    expect(surface.style.maxHeight).toBe("8rem");
  });

  it("supports onFocus and onBlur callbacks passed through editableProps (live closures, never setAttribute)", () => {
    const onFocus = vi.fn();
    const onBlur = vi.fn();
    render(
      <TipTapEditor label="Focusable" singleLine value="" onChange={() => {}} editableProps={{ onFocus, onBlur }} />,
    );
    const surface = screen.getByRole("textbox", { name: "Focusable" });
    fireEvent.focusIn(surface);
    expect(onFocus).toHaveBeenCalledTimes(1);
    fireEvent.focusOut(surface);
    expect(onBlur).toHaveBeenCalledTimes(1);
    expect(surface.hasAttribute("onfocus")).toBe(false);
  });

  it("multi-line format=text emits plain lines via getText without markdown escaping", () => {
    render(<PlainReplaceHost />);
    fireEvent.click(screen.getByRole("button", { name: "replace" }));
    expect(screen.getByTestId("out").textContent).toBe("*new* [draft]");
    expect(screen.getByRole("textbox", { name: "ML" }).textContent).toContain("*new* [draft]");
  });
});

describe("aria-invalid & undefined attribute hygiene", () => {
  it("never stringifies undefined into ProseMirror attributes and removes aria-invalid on toggle off", () => {
    const { rerender, container } = render(
      <SearchBox label="Field" onChange={() => {}} value="a" variant="field" invalid />,
    );
    const getCE = () => container.querySelector('[contenteditable="true"]') as HTMLElement;
    expect(getCE().getAttribute("aria-invalid")).toBe("true");

    rerender(<SearchBox label="Field" onChange={() => {}} value="a" variant="field" invalid={false} />);
    expect(getCE().getAttribute("aria-invalid")).toBeNull();
    expect(Array.from(getCE().attributes).every((a) => a.value !== "undefined")).toBe(true);
  });

  it("drops undefined values passed directly via TipTapEditor editableProps", () => {
    const { container } = render(
      <TipTapEditor
        editableProps={{ "aria-invalid": undefined, "aria-busy": undefined, "aria-readonly": true }}
        label="T"
        onChange={() => {}}
        value="a"
      />,
    );
    const ce = container.querySelector('[contenteditable="true"]') as HTMLElement;
    expect(ce.getAttribute("aria-invalid")).toBeNull();
    expect(ce.getAttribute("aria-busy")).toBeNull();
    expect(ce.getAttribute("aria-readonly")).toBe("true");
    expect(Array.from(ce.attributes).every((a) => a.value !== "undefined")).toBe(true);
  });
});
