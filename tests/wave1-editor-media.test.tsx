import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Editor } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CodeLanguageSelect } from "../src/editor/CodeLanguageSelect.tsx";
import { MentionMenu, mentionKey, TipTapMentionMenu } from "../src/editor/tiptap/TipTapMentionMenu.tsx";
import { SlashMenu, slashKey, TipTapSlashMenu } from "../src/editor/tiptap/TipTapSlashMenu.tsx";
import { TipTapToolbar } from "../src/editor/tiptap/TipTapToolbar.tsx";
import { MobileSheet } from "../src/elements/MobileSheet/MobileSheet.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import { compileDeck } from "../src/markdown/marpCompile.ts";
import { FailedImage, Lightbox, LightboxViewer } from "../src/media/index.ts";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const PEOPLE = ["Ada Lovelace", "Grace Hopper"];

function mountEditor(content = "<p>/</p>") {
  const outer = document.createElement("div");
  const inner = document.createElement("div");
  outer.appendChild(inner);
  document.body.appendChild(outer);
  const editor = new Editor({
    element: inner,
    extensions: [StarterKit, SlashMenu, MentionMenu.configure({ people: PEOPLE })],
    content,
  });
  return {
    editor,
    dispose: () => {
      editor.destroy();
      outer.remove();
    },
  };
}

function expectNoRawMotionClasses(node: Element): void {
  expect(node.className).not.toMatch(/duration-\d/);
  expect(node.className).not.toContain("z-[");
}

describe("compileDeck brandLine option", () => {
  const markdown = "---\nmarp: true\n---\n\n# Deck\n\nSlide body";

  it("defaults to ZJDesign. with byte-identical output to omitted brandLine", () => {
    const omitted = compileDeck(markdown);
    const explicit = compileDeck(markdown, { brandLine: "ZJDesign." });
    expect(explicit.css).toBe(omitted.css);
    expect(omitted.css).toContain('::before{content:"ZJDesign."');
  });

  it("JSON-escapes custom brandLine quotes, backslashes and newlines into CSS content", () => {
    const brandLine = 'Brand "X" \\ \n Y';
    const { css } = compileDeck(markdown, { brandLine });
    const literal = JSON.stringify(brandLine);
    expect(css).toContain(`content:${literal}`);
    expect(css).not.toContain('content:"Brand "X"');
    // Every CSS string content value remains a single well-formed quoted literal.
    for (const match of css.matchAll(/content:([^;}]+)/g)) {
      const value = (match[1] ?? "").trim();
      if (!value.startsWith('"')) continue;
      expect(value).toMatch(/^"([^"\\]|\\.)*"$/);
    }
  });
});

describe("TipTap view menus & toolbar", () => {
  it("TipTapSlashMenu renders listbox/option ARIA, MENU + MENU_ROW glass, stable panel and instant commit", () => {
    const { editor, dispose } = mountEditor("<p>/</p>");
    try {
      render(<TipTapSlashMenu editor={editor} />);
      expect(screen.queryByRole("listbox")).toBeNull();

      act(() => {
        editor.view.dispatch(editor.state.tr.setMeta(slashKey, { from: 1, to: 2, query: "", selected: 0 }));
      });
      const listbox = screen.getByRole("listbox");
      expect(listbox.className).toContain("bg-glass-strong");
      expect(listbox.className).toContain("z-90");
      expect(listbox.className).toContain("animate-glass-in");
      expectNoRawMotionClasses(listbox);

      const options = screen.getAllByRole("option");
      expect(options.length).toBeGreaterThan(2);
      expect(options[0]?.getAttribute("aria-selected")).toBe("true");
      expect(options[1]?.getAttribute("aria-selected")).toBe("false");
      expect(options[0]?.className).toContain("bg-accent-soft");
      expect(options[0]?.className).toContain("text-accent");
      expect(options[0]?.className).toContain("rounded-field");
      expect(options[0]?.className).toContain("text-control");
      for (const option of options) expectNoRawMotionClasses(option);

      // Typing filters in place: same panel node, no entrance replay, no exit ghost.
      act(() => {
        editor.view.dispatch(editor.state.tr.setMeta(slashKey, { from: 1, to: 2, query: "ta", selected: 0 }));
      });
      expect(screen.getByRole("listbox")).toBe(listbox);

      act(() => {
        editor.view.dispatch(editor.state.tr.setMeta(slashKey, { from: 1, to: 2, query: "zzzz-none", selected: 0 }));
      });
      expect(screen.queryByRole("listbox")).toBeNull();

      act(() => {
        editor.view.dispatch(editor.state.tr.setMeta(slashKey, { from: 1, to: 2, query: "", selected: 0 }));
      });
      fireEvent.click(screen.getAllByRole("option")[0] as HTMLElement);
      // Immediate unmount on commit — no exit-presence timer window.
      expect(screen.queryByRole("listbox")).toBeNull();
      expect(editor.getHTML()).toContain("<h3");
    } finally {
      dispose();
    }
  });

  it("TipTapMentionMenu renders option roles, accent-soft active row and instant click commit", () => {
    const { editor, dispose } = mountEditor("<p>@</p>");
    try {
      render(<TipTapMentionMenu editor={editor} people={PEOPLE} />);
      act(() => {
        editor.view.dispatch(editor.state.tr.setMeta(mentionKey, { from: 1, to: 2, query: "", selected: 1 }));
      });
      const listbox = screen.getByRole("listbox");
      expect(listbox.className).toContain("bg-glass-strong");
      expectNoRawMotionClasses(listbox);
      const options = screen.getAllByRole("option");
      expect(options).toHaveLength(2);
      expect(options[1]?.getAttribute("aria-selected")).toBe("true");
      expect(options[1]?.className).toContain("bg-accent-soft");

      fireEvent.click(options[0] as HTMLElement);
      expect(screen.queryByRole("listbox")).toBeNull();
      expect(editor.getText()).toContain("@Ada Lovelace");
    } finally {
      dispose();
    }
  });

  it("TipTapToolbar docked bar uses opaque paper surface and PRESS buttons without raw duration classes", () => {
    const { editor, dispose } = mountEditor("<p>hello</p>");
    try {
      render(<TipTapToolbar editor={editor} />);
      const bold = screen.getByRole("button", { name: "Bold" });
      expect(bold.getAttribute("aria-pressed")).toBe("false");
      expect(bold.className).toContain("active:scale-[0.975]");
      expect(bold.className).toContain("press-motion");
      expect(bold.className).toContain("active:dur-press");
      expectNoRawMotionClasses(bold);
      const bar = screen.getByRole("toolbar");
      expect(bar.className).toContain("bg-surface");
      expect(bar.className).not.toContain("bg-surface/95");
      expect(bar.className).not.toContain("backdrop-blur-glass");
      expect(bar.className).toContain("border-b");
    } finally {
      dispose();
    }
  });

  it("CodeLanguageSelect uses strong-glass MENU + mono MENU_ROW options and closes with glass-out exit on select", () => {
    const onValueChange = vi.fn();
    render(<CodeLanguageSelect onValueChange={onValueChange} value="typescript" />);
    const trigger = screen.getByRole("combobox", { name: "Code language" });
    fireEvent.click(trigger);
    const listbox = screen.getByRole("listbox");
    expect(listbox.className).toContain("bg-glass-strong");
    expectNoRawMotionClasses(listbox);
    const options = screen.getAllByRole("option");
    expect(listbox.className).toContain("font-mono");
    expect(options[0]?.className).toContain("text-control");
    expect(options[0]?.getAttribute("aria-selected")).toBeDefined();

    fireEvent.click(screen.getByRole("option", { name: "Python" }));
    expect(onValueChange).toHaveBeenCalledWith("python");
    expect(screen.getByRole("listbox").className).toContain("animate-glass-out");
  });
});

describe("Media lightbox chrome, fullscreen icon & smooth exit", () => {
  const items = [{ alt: "Cover", kind: "img" as const, src: "/cover.png" }];

  it("LightboxViewer mounts open on z-100 theme paper chrome with Maximize2/Minimize2 and 150ms smooth close", () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    render(<LightboxViewer initialIndex={0} items={items} onClose={onClose} />);
    const dialog = document.querySelector("dialog");
    expect(dialog?.open).toBe(true);
    expect(dialog?.className).toContain("z-100");
    expect(dialog?.className).not.toContain("bg-ink/");
    expect(dialog?.className).toContain("bg-surface");
    expect(dialog?.className).toContain("text-ink");
    expect(dialog?.className).not.toContain("bg-black/95");
    expect(document.activeElement).toBe(dialog);
    expectNoRawMotionClasses(dialog as Element);

    const fsButton = screen.getByRole("button", { name: "Fullscreen" });
    expect(fsButton.querySelector("svg.lucide-maximize-2")).not.toBeNull();
    expect(fsButton.querySelector("svg.lucide-maximize")).toBeNull();
    fireEvent.click(fsButton);
    expect(
      screen.getByRole("button", { name: "Exit fullscreen" }).querySelector("svg.lucide-minimize-2"),
    ).not.toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    const closing = document.querySelector("dialog");
    expect(closing).not.toBeNull();
    expect(closing?.className).toContain("animate-fade-out");
    expect(closing?.hasAttribute("inert")).toBe(true);
    expect(onClose).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(document.querySelector("dialog")).toBeNull();
  });

  it("LightboxViewer closes immediately without timers when MotionProvider disables motion", () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    render(
      <MotionProvider enabled={false}>
        <LightboxViewer initialIndex={0} items={items} onClose={onClose} />
      </MotionProvider>,
    );
    expect(document.querySelector("dialog[open]")).not.toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(document.querySelector("dialog")).toBeNull();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("Lightbox consumes open prop through useExitPresence and carries z-100 + Maximize2", () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    const view = render(
      <Lightbox label="Preview" onClose={onClose} open>
        <img alt="pic" src="/pic.png" />
      </Lightbox>,
    );
    const dialog = document.querySelector("dialog");
    expect(dialog?.open).toBe(true);
    expect(dialog?.className).toContain("z-100");
    expect(screen.getByRole("button", { name: "Fullscreen" }).querySelector("svg.lucide-maximize-2")).not.toBeNull();

    view.rerender(
      <Lightbox label="Preview" onClose={onClose} open={false}>
        <img alt="pic" src="/pic.png" />
      </Lightbox>,
    );
    expect(document.querySelector("dialog")?.className).toContain("animate-fade-out");
    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(document.querySelector("dialog")).toBeNull();

    const motionOff = render(
      <MotionProvider enabled={false}>
        <Lightbox label="Instant" onClose={vi.fn()} open>
          <span>Body</span>
        </Lightbox>
      </MotionProvider>,
    );
    expect(motionOff.container.querySelector("dialog")).not.toBeNull();
    motionOff.rerender(
      <MotionProvider enabled={false}>
        <Lightbox label="Instant" onClose={vi.fn()} open={false}>
          <span>Body</span>
        </Lightbox>
      </MotionProvider>,
    );
    expect(motionOff.container.querySelector("dialog")).toBeNull();
  });

  it("FailedImage rides MEDIA_FAILED and keeps slot hooks", () => {
    render(<FailedImage alt="Missing" className="aspect-video w-full" />);
    const tile = screen.getByRole("img", { name: "Missing" });
    expect(tile.getAttribute("data-media-failed")).toBe("");
    expect(tile.className).toContain("bg-surface-2");
    expect(tile.className).toContain("aspect-video");
  });
});

describe("MobileSheet bottom sheet", () => {
  it("renders rounded-t-sheet on strong glass with non-ink scrim and glass-out exit", () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    const view = render(
      <MobileSheet label="Actions" onClose={onClose} open>
        <button type="button">Item</button>
      </MobileSheet>,
    );
    const dialog = screen.getByRole("dialog", { name: "Actions" });
    expect(dialog.className).toContain("rounded-t-sheet");
    expect(dialog.className).toContain("bg-glass-strong");
    expect(dialog.className).toContain("z-90");
    const scrim = document.querySelector("div.bg-scrim-modal");
    expect(scrim).not.toBeNull();
    expect(scrim?.className).not.toContain("bg-ink/");
    expectNoRawMotionClasses(dialog);

    view.rerender(
      <MobileSheet label="Actions" onClose={onClose} open={false}>
        <button type="button">Item</button>
      </MobileSheet>,
    );
    expect(screen.getByRole("dialog", { name: "Actions" }).className).toContain("animate-glass-out");
    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("content variant rides paper and motion-disabled close unmounts immediately", () => {
    vi.useFakeTimers();
    const onClose = vi.fn();
    const view = render(
      <MotionProvider enabled={false}>
        <MobileSheet label="Article" onClose={onClose} open variant="content">
          <p>Reading</p>
        </MobileSheet>
      </MotionProvider>,
    );
    const dialog = screen.getByRole("dialog", { name: "Article" });
    expect(dialog.className).toContain("rounded-t-sheet");
    expect(dialog.className).toContain("bg-paper");

    view.rerender(
      <MotionProvider enabled={false}>
        <MobileSheet label="Article" onClose={onClose} open={false} variant="content">
          <p>Reading</p>
        </MobileSheet>
      </MotionProvider>,
    );
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
