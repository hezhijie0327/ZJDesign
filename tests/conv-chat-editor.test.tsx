import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { Editor } from "@tiptap/core";
import { TextSelection } from "@tiptap/pm/state";
import StarterKit from "@tiptap/starter-kit";
import { type ReactNode, useRef, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChatFieldEditor } from "../src/chat/ChatFieldEditor.tsx";
import type { ChatInterventionItem } from "../src/chat/ChatInterventionBar/ChatInterventionBar.tsx";
import { ChatInterventionBar } from "../src/chat/ChatInterventionBar/ChatInterventionBar.tsx";
import { ChatMenu } from "../src/chat/ChatMenu/ChatMenu.tsx";
import { ChatMessageFooter } from "../src/chat/ChatMessageFooter/ChatMessageFooter.tsx";
import { Composer } from "../src/chat/Composer.tsx";
import { ModelSelect } from "../src/chat/ModelSelect/ModelSelect.tsx";
import {
  DEFAULT_REGENERATE_CONCISE_INSTRUCTION,
  DEFAULT_REGENERATE_DETAIL_INSTRUCTION,
} from "../src/chat/regenerateItems.tsx";
import { normalizeLinkHref } from "../src/editor/tiptap/LinkMenuButton.tsx";
import { TipTapEditor } from "../src/editor/tiptap/TipTapEditor.tsx";
import { filterSlashItems, SlashMenu, slashKey, TipTapSlashMenu } from "../src/editor/tiptap/TipTapSlashMenu.tsx";
import { TipTapToolbar } from "../src/editor/tiptap/TipTapToolbar.tsx";
import { Modal } from "../src/elements/Modal/Modal.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

function PlainComposerHost({ onValueChange, onSend }: { onValueChange: (next: string) => void; onSend: () => void }) {
  const [value, setValue] = useState("");
  return withLocale(
    <Composer
      richText={false}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValueChange(next);
      }}
      onSend={onSend}
    />,
  );
}

function SwitchMenuHarness({ onCheckedChange }: { onCheckedChange: (next: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  return (
    <LocaleProvider locale="en" storageKey={false} syncDocumentLang={false}>
      <button type="button" ref={anchorRef} onClick={() => setOpen(true)}>
        Open menu
      </button>
      <ChatMenu
        anchorRef={anchorRef}
        ariaLabel="Tool switches"
        items={[
          {
            key: "web",
            label: "Web search",
            checked,
            onCheckedChange: (next) => {
              setChecked(next);
              onCheckedChange(next);
            },
          },
          { key: "rename", label: "Rename", onClick: () => {} },
        ]}
        onClose={() => setOpen(false)}
        open={open}
      />
    </LocaleProvider>
  );
}

function StackedHost({ onModalClose }: { onModalClose: () => void }) {
  const [modalOpen, setModalOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  return withLocale(
    <Modal
      label="Host dialog"
      onClose={() => {
        setModalOpen(false);
        onModalClose();
      }}
      open={modalOpen}
    >
      <div className="p-4">
        <button type="button" ref={anchorRef} onClick={() => setMenuOpen(true)}>
          Open overflow
        </button>
        <ChatMenu
          anchorRef={anchorRef}
          ariaLabel="Overflow menu"
          items={[{ key: "pin", label: "Pin conversation", onClick: () => {} }]}
          onClose={() => setMenuOpen(false)}
          open={menuOpen}
        />
      </div>
    </Modal>,
  );
}

function withLocale(node: ReactNode, locale: "en" | "zh-CN" = "en") {
  return (
    <LocaleProvider locale={locale} storageKey={false} syncDocumentLang={false}>
      {node}
    </LocaleProvider>
  );
}

/** Drive a text field whether it is the progressive native textarea fallback
 *  or the mounted TipTap contenteditable (paste goes through ProseMirror's
 *  native paste pipeline and emits exact onChange synchronously). */
function setFieldText(el: HTMLElement, text: string): void {
  if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
    fireEvent.change(el, { target: { value: text } });
    return;
  }
  el.focus();
  const doc = el.ownerDocument;
  const selection = window.getSelection();
  if (selection) {
    const range = doc.createRange();
    range.selectNodeContents(el);
    selection.removeAllRanges();
    selection.addRange(range);
  }
  fireEvent.paste(el, {
    clipboardData: {
      getData: (type: string) => (type === "text/plain" ? text : ""),
      types: ["text/plain"],
    },
  });
}

describe("ChatMenu single-control Switch rows and keyboard navigation", () => {
  it("renders ONE menuitemcheckbox button per Switch row with zero nested buttons or separate switch role", () => {
    const onCheckedChange = vi.fn();
    render(<SwitchMenuHarness onCheckedChange={onCheckedChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));

    const rows = screen.getAllByRole("menuitemcheckbox");
    expect(rows).toHaveLength(1);
    const row = rows[0]!;
    expect(row.tagName).toBe("BUTTON");
    expect(row.querySelectorAll("button")).toHaveLength(0);
    expect(row.querySelector("button")).toBeNull();
    expect(screen.queryByRole("switch")).toBeNull();
    expect(row.getAttribute("aria-checked")).toBe("false");

    fireEvent.click(row);
    expect(onCheckedChange).toHaveBeenCalledTimes(1);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("menu", { name: "Tool switches" })).not.toBeNull();
    expect(screen.getByRole("menuitemcheckbox").getAttribute("aria-checked")).toBe("true");

    // APG menu focus on open lands on first item; ArrowDown/ArrowUp walk enabled items without scrolling page.
    const menu = screen.getByRole("menu", { name: "Tool switches" });
    expect(document.activeElement?.getAttribute("role")).toBe("menuitemcheckbox");
    fireEvent.keyDown(document.activeElement ?? menu, { key: "ArrowDown" });
    expect(document.activeElement?.getAttribute("role")).toBe("menuitem");
    fireEvent.keyDown(document.activeElement ?? menu, { key: "ArrowUp" });
    expect(document.activeElement?.getAttribute("role")).toBe("menuitemcheckbox");
  });
});

describe("Stacked overlay Escape via ChatMenu Popover inside Modal", () => {
  it("first Escape closes only the menu popover and second Escape closes the Modal", async () => {
    const onModalClose = vi.fn();
    render(<StackedHost onModalClose={onModalClose} />);
    fireEvent.click(screen.getByRole("button", { name: "Open overflow" }));
    expect(screen.getByRole("menu", { name: "Overflow menu" })).not.toBeNull();

    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(onModalClose).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog", { name: "Host dialog" })).not.toBeNull();
    await waitFor(() => expect(screen.queryByRole("menu", { name: "Overflow menu" })).toBeNull());

    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(onModalClose).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Host dialog" })).toBeNull());
  });
});

describe("Slash menu localized label filtering", () => {
  it("filterSlashItems matches localized labels as well as English labels and ids", () => {
    const labels = { h3: "三级标题", table: "表格" };
    expect(filterSlashItems("三级", labels).map((item) => item.id)).toEqual(["h3"]);
    expect(filterSlashItems("标题", labels).map((item) => item.id)).toContain("h3");
    expect(filterSlashItems("heading", labels).map((item) => item.id)).toEqual(["h3"]);
    expect(filterSlashItems("codeBlock", labels).map((item) => item.id)).toEqual(["codeBlock"]);
  });

  it("keeps the live plugin menu open when typing a zh-CN label query", async () => {
    const outer = document.createElement("div");
    const inner = document.createElement("div");
    outer.appendChild(inner);
    document.body.appendChild(outer);
    const editor = new Editor({
      element: inner,
      extensions: [StarterKit, SlashMenu],
      content: "<p>/</p>",
    });
    try {
      render(withLocale(<TipTapSlashMenu editor={editor} />, "zh-CN"));

      act(() => {
        const tr = editor.state.tr
          .setMeta(slashKey, { from: 1, to: 2, query: "", selected: 0 })
          .setSelection(TextSelection.create(editor.state.doc, 2));
        editor.view.dispatch(tr);
      });
      expect(screen.getByRole("listbox")).not.toBeNull();

      // Real document insertion through ProseMirror plugin apply (auto-closes on zero matches).
      act(() => {
        editor.view.dispatch(editor.state.tr.insertText("标题", 2));
      });
      expect(slashKey.getState(editor.state)).not.toBeNull();
      expect(slashKey.getState(editor.state)?.query).toBe("标题");
      expect(screen.getByRole("listbox")).not.toBeNull();
      expect(screen.getByRole("option", { name: "三级标题" })).not.toBeNull();
    } finally {
      editor.destroy();
      outer.remove();
    }
  });
});

describe("TipTap link menu URL insertion & validation", () => {
  function mountToolbarEditor(content = "<p>hello world</p>") {
    const outer = document.createElement("div");
    const inner = document.createElement("div");
    outer.appendChild(inner);
    document.body.appendChild(outer);
    const editor = new Editor({
      element: inner,
      extensions: [StarterKit],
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

  it("normalizeLinkHref normalizes missing schemes and rejects dangerous protocols", () => {
    expect(normalizeLinkHref("example.com/a_b?x=1&y=2")).toBe("https://example.com/a_b?x=1&y=2");
    expect(normalizeLinkHref("https://example.com")).toBe("https://example.com");
    expect(normalizeLinkHref("mailto:hi@example.com")).toBe("mailto:hi@example.com");
    expect(normalizeLinkHref("#section-2")).toBe("#section-2");
    expect(normalizeLinkHref("javascript:alert(1)")).toBeNull();
    expect(normalizeLinkHref("  java\tscript:alert(1)")).toBeNull();
    expect(normalizeLinkHref("data:text/html,<b>x</b>")).toBeNull();
    expect(normalizeLinkHref("   ")).toBeNull();
  });

  it("inserts the custom URL (never literal bare https://) on an empty selection via toolbar popover", async () => {
    const { editor, dispose } = mountToolbarEditor("<p></p>");
    try {
      editor.commands.setTextSelection(1);
      render(withLocale(<TipTapToolbar editor={editor} />));

      fireEvent.click(screen.getByRole("button", { name: "Link" }));
      const dialog = await screen.findByRole("dialog");
      const urlBox = within(dialog).getByRole("textbox", { name: "Link URL" });
      setFieldText(urlBox, "example.com/a_b?x=1&y=2");

      fireEvent.click(within(dialog).getByRole("button", { name: "Apply" }));

      const href = "https://example.com/a_b?x=1&y=2";
      const linkEl = editor.view.dom.querySelector("a");
      expect(linkEl?.getAttribute("href")).toBe(href);
      expect(linkEl?.textContent).toBe(href);
      expect(editor.getText()).toBe(href);
      expect(editor.getText()).not.toBe("https://");
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    } finally {
      dispose();
    }
  });

  it("wraps a non-empty selection in the typed link href", async () => {
    const { editor, dispose } = mountToolbarEditor("<p>hello world</p>");
    try {
      editor.commands.setTextSelection({ from: 1, to: 6 });
      render(withLocale(<TipTapToolbar editor={editor} />));

      fireEvent.click(screen.getByRole("button", { name: "Link" }));
      const dialog = await screen.findByRole("dialog");
      const urlBox = within(dialog).getByRole("textbox", { name: "Link URL" });
      setFieldText(urlBox, "docs.example.org/start");
      fireEvent.click(within(dialog).getByRole("button", { name: "Apply" }));

      const linkEl = editor.view.dom.querySelector("a");
      expect(linkEl?.getAttribute("href")).toBe("https://docs.example.org/start");
      expect(linkEl?.textContent).toBe("hello");
      expect(editor.getText()).toBe("hello world");
    } finally {
      dispose();
    }
  });
});

describe("ChatMessageFooter regenerate instructions and custom suggestion header", () => {
  it("preset submenu sends instruction text rather than the localized button label", () => {
    const onRegenerate = vi.fn();
    render(withLocale(<ChatMessageFooter onRegenerate={onRegenerate} />));

    fireEvent.click(screen.getByRole("button", { name: "More actions" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Regenerate options" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "More concise" }));

    expect(onRegenerate).toHaveBeenCalledTimes(1);
    const instruction = onRegenerate.mock.calls[0]?.[0];
    expect(instruction).toBe(DEFAULT_REGENERATE_CONCISE_INSTRUCTION);
    expect(instruction).not.toBe("More concise");
    expect(DEFAULT_REGENERATE_DETAIL_INSTRUCTION).not.toBe("Add details");
  });

  it("suggestion field in ChatMenu.header submits trimmed custom instruction on non-IME Enter and closes menu", async () => {
    const onRegenerate = vi.fn();
    render(withLocale(<ChatMessageFooter onRegenerate={onRegenerate} />));

    fireEvent.click(screen.getByRole("button", { name: "More actions" }));
    const field = await screen.findByRole("textbox", { name: /Suggest a change/ });
    setFieldText(field, "  Focus on benchmarks  ");
    fireEvent.keyDown(field, { key: "Enter", isComposing: true });
    expect(onRegenerate).not.toHaveBeenCalled();

    fireEvent.keyDown(field, { key: "Enter" });
    expect(onRegenerate).toHaveBeenCalledTimes(1);
    expect(onRegenerate).toHaveBeenCalledWith("Focus on benchmarks");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("offers explicit Save as copy item when both onEdit and onSaveCopy are wired", () => {
    const onEdit = vi.fn();
    const onSaveCopy = vi.fn();
    render(withLocale(<ChatMessageFooter onEdit={onEdit} onSaveCopy={onSaveCopy} />));

    fireEvent.click(screen.getByRole("button", { name: "More actions" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Save as copy" }));
    expect(onSaveCopy).toHaveBeenCalledTimes(1);
    expect(onEdit).not.toHaveBeenCalled();
  });
});

describe("ModelSelect unique listbox ids and keyboard linkage", () => {
  it("two mounted ModelSelect instances produce unique non-empty ids and matching aria-controls", () => {
    const options = [
      { value: "m1", label: "Paper Pro" },
      { value: "m2", label: "Ink Think" },
    ];
    render(
      withLocale(
        <div>
          <ModelSelect onChange={() => {}} options={options} value="m1" />
          <ModelSelect onChange={() => {}} options={options} value="m1" />
        </div>,
      ),
    );

    const triggers = screen.getAllByRole("button", { name: "Model" });
    expect(triggers).toHaveLength(2);
    fireEvent.click(triggers[0]!);
    fireEvent.click(triggers[1]!);

    const listboxes = screen.getAllByRole("listbox");
    expect(listboxes).toHaveLength(2);
    const listIds = listboxes.map((el) => el.id);
    expect(listIds.every((id) => id.length > 0)).toBe(true);
    expect(new Set(listIds).size).toBe(2);

    const allIds = Array.from(document.querySelectorAll("[id]")).map((el) => el.id);
    expect(new Set(allIds).size).toBe(allIds.length);

    const comboboxes = screen.getAllByRole("combobox", { name: /Search models/ });
    expect(comboboxes).toHaveLength(2);
    for (const combo of comboboxes) {
      expect(listIds).toContain(combo.getAttribute("aria-controls"));
      expect(combo.getAttribute("aria-activedescendant")).toBeTruthy();
    }
    for (const trigger of triggers) {
      expect(listIds).toContain(trigger.getAttribute("aria-controls"));
    }

    // ArrowDown on Popover panel updates active descendant on the first combobox.
    const firstCombo = comboboxes[0]!;
    const firstActive = firstCombo.getAttribute("aria-activedescendant");
    fireEvent.keyDown(listboxes[0]!, { key: "ArrowDown" });
    expect(firstCombo.getAttribute("aria-activedescendant")).not.toBe(firstActive);
  });
});

describe("ChatInterventionBar per-item state isolation and reason hygiene", () => {
  const itemA: ChatInterventionItem = { id: "a", toolCallId: "tc-a", title: "Tool A" };
  const itemB: ChatInterventionItem = { id: "b", toolCallId: "tc-b", title: "Tool B" };

  it("switching active items resets internal reject choice and typed reason (no cross-item leak)", () => {
    render(withLocale(<ChatInterventionBar items={[itemA, itemB]} onSubmit={() => {}} />));

    fireEvent.click(screen.getByRole("radio", { name: "Reject" }));
    const input = screen.getByRole("textbox", { name: "Reject" });
    fireEvent.change(input, { target: { value: "Do not send yet" } });
    expect(screen.getByRole("radio", { name: "Reject" }).getAttribute("aria-checked")).toBe("true");

    fireEvent.click(screen.getByRole("tab", { name: "Tool B" }));
    expect(screen.getByRole("radiogroup", { name: "Tool B" })).not.toBeNull();
    expect(screen.getByRole("radio", { name: "Approve" }).getAttribute("aria-checked")).toBe("true");
    expect(screen.getByRole("radio", { name: "Reject" }).getAttribute("aria-checked")).toBe("false");
    expect(screen.queryByRole("textbox", { name: "Reject" })).toBeNull();

    // Switch back to A — Reject reason starts fresh, not leaked from before.
    fireEvent.click(screen.getByRole("tab", { name: "Tool A" }));
    fireEvent.click(screen.getByRole("radio", { name: "Reject" }));
    expect((screen.getByRole("textbox", { name: "Reject" }) as HTMLInputElement).value).toBe("");
  });

  it("whitespace-only reason is not submitted as a reason string; non-blank reason is trimmed", () => {
    const onSubmit = vi.fn();
    render(withLocale(<ChatInterventionBar items={[itemA]} onSubmit={onSubmit} />));

    fireEvent.click(screen.getByRole("radio", { name: "Reject" }));
    const input = screen.getByRole("textbox", { name: "Reject" });
    fireEvent.change(input, { target: { value: "   " } });
    fireEvent.click(screen.getByRole("button", { name: "Reject" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0]?.[0]).toMatchObject({ choice: "reject" });
    expect(onSubmit.mock.calls[0]?.[0]).not.toHaveProperty("reason");

    fireEvent.change(input, { target: { value: "  Shorten subject  " } });
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });
    expect(onSubmit).toHaveBeenCalledTimes(2);
    expect(onSubmit.mock.calls[1]?.[0]).toMatchObject({ choice: "reject", reason: "Shorten subject" });
  });
});

describe("ChatFieldEditor lazy plain text mode", () => {
  it("TipTapEditor live mentionPeople updates reach the open mention plugin query filter", async () => {
    const { rerender } = render(
      withLocale(<TipTapEditor label="Mention host" mentionPeople={["Ada Lovelace"]} onChange={() => {}} value="" />),
    );
    rerender(
      withLocale(<TipTapEditor label="Mention host" mentionPeople={["Grace Hopper"]} onChange={() => {}} value="" />),
    );
    const box = screen.getByRole("textbox", { name: "Mention host" });
    fireEvent.paste(box, {
      clipboardData: { getData: (t: string) => (t === "text/plain" ? "@" : ""), types: ["text/plain"] },
    });
    expect(screen.getByRole("option", { name: /Grace Hopper/ })).not.toBeNull();

    // Narrow query to "Gr": plugin apply filters against live runtime.people.
    fireEvent.paste(box, {
      clipboardData: { getData: (t: string) => (t === "text/plain" ? "Gr" : ""), types: ["text/plain"] },
    });
    expect(screen.getByRole("listbox")).not.toBeNull();
    expect(screen.getByRole("option", { name: /Grace Hopper/ })).not.toBeNull();
  });

  it("plain format=text editor emits literal # and * characters without markdown escaping", async () => {
    const onChange = vi.fn();
    render(
      withLocale(<ChatFieldEditor format="text" label="Plain field" onChange={onChange} singleLine={false} value="" />),
    );

    await waitFor(() => {
      const box = screen.getByRole("textbox", { name: "Plain field" });
      expect(box.getAttribute("contenteditable")).toBe("true");
    });
    const box = screen.getByRole("textbox", { name: "Plain field" });
    setFieldText(box, "# literal *star* _under_");
    expect(onChange).toHaveBeenLastCalledWith("# literal *star* _under_");
  });

  it("Composer richText=false lazy plain editor sends literal plain text on Enter without markdown escapes", async () => {
    const onValueChange = vi.fn();
    const onSend = vi.fn();
    render(<PlainComposerHost onSend={onSend} onValueChange={onValueChange} />);
    await waitFor(() => {
      expect(screen.getByRole("textbox").getAttribute("contenteditable")).toBe("true");
    });
    const box = screen.getByRole("textbox");
    fireEvent.paste(box, {
      clipboardData: { getData: (t: string) => (t === "text/plain" ? "# literal *plain*" : ""), types: ["text/plain"] },
    });
    expect(onValueChange).toHaveBeenLastCalledWith("# literal *plain*");
    fireEvent.keyDown(box, { key: "Enter" });
    expect(onSend).toHaveBeenCalledTimes(1);
  });
});
