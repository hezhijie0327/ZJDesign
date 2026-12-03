import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { MarkdownEditor } from "../src/editor/index.ts";

afterEach(() => {
  cleanup();
});

function Harness({ preview }: { preview?: boolean }) {
  const [value, setValue] = useState("# draft");
  return (
    <MarkdownEditor label="Editor" onChange={setValue} placeholder="Say something…" preview={preview} value={value} />
  );
}

describe("MarkdownEditor", () => {
  it("renders the plain textarea by default and the toolbar wraps the selection", () => {
    render(<Harness />);
    const area = screen.getByRole("textbox", { name: "Editor" }) as HTMLTextAreaElement;
    expect(area.value).toBe("# draft");
    // no live-render switch without the preview prop
    expect(screen.queryByRole("button", { name: "Plain source" })).toBeNull();
    // select "draft" like a user would, then bold it
    area.focus();
    area.setSelectionRange(2, 7);
    fireEvent.click(screen.getByRole("button", { name: "Bold" }));
    expect((screen.getByRole("textbox", { name: "Editor" }) as HTMLTextAreaElement).value).toBe("# **draft**");
  });

  it("live render: the draft renders after the typing pause while the textarea keeps the caret", async () => {
    render(<Harness preview />);
    const area = screen.getByRole("textbox", { name: "Editor" }) as HTMLTextAreaElement;
    // the pause settles the surface into the rendered draft
    fireEvent.change(area, { target: { value: "# live draft" } });
    await act(async () => {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 700);
      });
    });
    // the textarea NEVER unmounts — it rides the draft as a transparent
    // overlay, so the caret (and the next keystroke) survives
    expect(area.isConnected).toBe(true);
    expect(area.getAttribute("class")).toContain("text-transparent");
    // typing re-enters the source without losing the value
    fireEvent.change(area, { target: { value: "# draft two" } });
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
    expect((screen.getByRole("textbox", { name: "Editor" }) as HTMLTextAreaElement).value).toBe("# draft two");
  });

  it("the toolbar switch pins the plain source instead of the live flip", async () => {
    render(<Harness preview />);
    const toggle = screen.getByRole("button", { name: "Plain source" });
    expect(toggle.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(toggle);
    // the switch now offers live render back (unpressed)
    const pin = screen.getByRole("button", { name: "Live render" });
    expect(pin.getAttribute("aria-pressed")).toBe("false");
    // and typing never flips to the rendered view
    fireEvent.change(screen.getByRole("textbox", { name: "Editor" }), { target: { value: "# pinned" } });
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1200);
    });
    expect(screen.queryByRole("heading", { level: 1 })).toBeNull();
    expect((screen.getByRole("textbox", { name: "Editor" }) as HTMLTextAreaElement).value).toBe("# pinned");
  });
});
