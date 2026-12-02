import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { MarkdownEditor } from "../src/editor/index.ts";

afterEach(() => {
  cleanup();
});

function Harness({ preview, defaultPreview }: { preview?: boolean; defaultPreview?: boolean }) {
  const [value, setValue] = useState("# draft");
  return (
    <MarkdownEditor
      defaultPreview={defaultPreview}
      label="Editor"
      onChange={setValue}
      placeholder="Say something…"
      preview={preview}
      value={value}
    />
  );
}

describe("MarkdownEditor", () => {
  it("renders the plain textarea by default and the toolbar wraps the selection", () => {
    render(<Harness />);
    const area = screen.getByRole("textbox", { name: "Editor" }) as HTMLTextAreaElement;
    expect(area.value).toBe("# draft");
    // no toggle without the preview prop
    expect(screen.queryByRole("button", { name: "Preview" })).toBeNull();
    // select "draft" like a user would, then bold it
    area.focus();
    area.setSelectionRange(2, 7);
    fireEvent.click(screen.getByRole("button", { name: "Bold" }));
    expect((screen.getByRole("textbox", { name: "Editor" }) as HTMLTextAreaElement).value).toBe("# **draft**");
  });

  it("offers the preview toggle: the eye flips to the rendered pane and back, keeping the draft", () => {
    render(<Harness preview />);
    const toggle = screen.getByRole("button", { name: "Preview" });
    expect(toggle.getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByRole("textbox", { name: "Editor" })).toBeDefined();
    fireEvent.click(toggle);
    // the textarea is gone; the rendered markdown (a heading) stands in
    expect(screen.queryByRole("textbox", { name: "Editor" })).toBeNull();
    expect(screen.getByRole("heading", { level: 1 })).toBeDefined();
    // flip back: the draft survived the round trip
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect((screen.getByRole("textbox", { name: "Editor" }) as HTMLTextAreaElement).value).toBe("# draft");
  });

  it("honours defaultPreview (mounts rendered, one click back to the source)", () => {
    render(<Harness defaultPreview preview />);
    expect(screen.queryByRole("textbox", { name: "Editor" })).toBeNull();
    expect(screen.getByRole("heading", { level: 1 })).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(screen.getByRole("textbox", { name: "Editor" })).toBeDefined();
  });
});
