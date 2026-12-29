import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ChatConversationMessage, ChatToolItem, SendKeyBehavior } from "../src/chat/index.ts";
import {
  ChatAttachments,
  ChatConversation,
  ChatSessionList,
  ChatToolList,
  Composer,
  ComposerShell,
  LoadingDots,
  PromptStarters,
  SendButton,
} from "../src/chat/index.ts";

const readFieldText = (el: Element | null): string =>
  el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement ? el.value : (el?.textContent ?? "");

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe("ComposerShell", () => {
  it("renders header, editor, toolbar and actions slots with danger error styling", () => {
    const { container } = render(
      <ComposerShell
        actions={<button type="button">Send slot</button>}
        error="Prompt is too long"
        header={<span>Attachment chip</span>}
        invalid
        toolbar={<button type="button">Attach slot</button>}
      >
        <textarea aria-label="Custom editor" />
      </ComposerShell>,
    );
    expect(screen.getByText("Attachment chip")).not.toBeNull();
    expect(screen.getByLabelText("Custom editor")).not.toBeNull();
    expect(screen.getByRole("button", { name: "Attach slot" })).not.toBeNull();
    expect(screen.getByRole("button", { name: "Send slot" })).not.toBeNull();
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toBe("Prompt is too long");
    expect(alert.className).toContain("text-danger");
    expect(alert.className).toContain("text-xs");
    expect((container.firstElementChild as HTMLElement).className).toContain("border-danger");
    expect(container.querySelector("form")).toBeNull();
  });

  it("submits through a form element only when onSubmit is provided", () => {
    const onSubmit = vi.fn();
    const { container, rerender } = render(
      <ComposerShell onSubmit={onSubmit}>
        <input aria-label="Inner input" defaultValue="hi" />
      </ComposerShell>,
    );
    const form = container.querySelector("form");
    expect(form).not.toBeNull();
    if (!form) return;
    fireEvent.submit(form);
    expect(onSubmit).toHaveBeenCalledTimes(1);

    rerender(
      <ComposerShell disabled onSubmit={onSubmit}>
        <input aria-label="Inner input" defaultValue="hi" />
      </ComposerShell>,
    );
    const disabledForm = container.querySelector("form");
    if (disabledForm) fireEvent.submit(disabledForm);
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});

describe("PromptStarters", () => {
  it("renders string and object items and passes resolved prompts with index", () => {
    const onSelect = vi.fn();
    render(
      <PromptStarters
        items={[
          "Plain starter",
          { title: "Card title", description: "Why try it", prompt: "Resolved custom prompt" },
          { title: "Fallback title" },
        ]}
        onSelect={onSelect}
      />,
    );
    expect(screen.getByRole("heading", { name: "Try asking" })).not.toBeNull();
    fireEvent.click(screen.getByText("Plain starter"));
    expect(onSelect).toHaveBeenLastCalledWith("Plain starter", 0);
    fireEvent.click(screen.getByText("Card title"));
    expect(onSelect).toHaveBeenLastCalledWith("Resolved custom prompt", 1);
    fireEvent.click(screen.getByText("Fallback title"));
    expect(onSelect).toHaveBeenLastCalledWith("Fallback title", 2);
    expect(onSelect).toHaveBeenCalledTimes(3);
  });

  it("hides the heading element when title is empty and works as chips", () => {
    const onSelect = vi.fn();
    const { container } = render(
      <PromptStarters items={["Follow up one", "Follow up two"]} title="" variant="chips" onSelect={onSelect} />,
    );
    expect(container.querySelector("h2")).toBeNull();
    expect(screen.queryByRole("heading")).toBeNull();
    const chip = screen.getByRole("button", { name: "Follow up two" });
    expect(chip.className).toContain("text-control");
    fireEvent.click(chip);
    expect(onSelect).toHaveBeenCalledWith("Follow up two", 1);
  });
});

describe("ChatSessionList", () => {
  const baseProps = {
    sessions: [
      { id: "s1", title: "Alpha session", group: "Today" },
      { id: "s2", title: "Beta session", group: "Today" },
    ],
    activeId: "s1",
    onSelect: () => {},
  };

  it("marks the active row with aria-current, groups sessions and selects on click", () => {
    const onSelect = vi.fn();
    const onCreate = vi.fn();
    render(<ChatSessionList {...baseProps} onCreate={onCreate} onSelect={onSelect} />);
    const activeBtn = screen.getByRole("button", { name: "Alpha session" });
    expect(activeBtn.getAttribute("aria-current")).toBe("true");
    expect(screen.getByRole("button", { name: "Beta session" }).getAttribute("aria-current")).toBeNull();
    expect(screen.getByText("Today").className).toContain("text-xs");

    fireEvent.click(screen.getByRole("button", { name: "Beta session" }));
    expect(onSelect).toHaveBeenCalledWith("s2");
    fireEvent.click(screen.getByRole("button", { name: "New chat" }));
    expect(onCreate).toHaveBeenCalledTimes(1);
  });

  it("commits inline rename on Enter with trimmed title exactly once and ignores Escape", () => {
    const onRename = vi.fn();
    render(<ChatSessionList {...baseProps} onRename={onRename} />);

    // Enter commit trims and fires once (even if blur follows)
    const firstRow = screen.getByText("Alpha session").closest("li");
    expect(firstRow).not.toBeNull();
    if (!firstRow) return;
    fireEvent.click(within(firstRow).getByRole("button", { name: "Rename" }));
    const input = screen.getByRole("textbox", { name: "Rename" }) as HTMLInputElement;
    expect(document.activeElement).toBe(input);
    fireEvent.change(input, { target: { value: "  Renamed topic  " } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onRename).toHaveBeenCalledTimes(1);
    expect(onRename).toHaveBeenCalledWith("s1", "Renamed topic");
    expect(screen.queryByRole("textbox")).toBeNull();

    // Escape cancels without firing
    const secondRow = screen.getByText("Beta session").closest("li");
    if (!secondRow) return;
    fireEvent.click(within(secondRow).getByRole("button", { name: "Rename" }));
    const secondInput = screen.getByRole("textbox", { name: "Rename" });
    fireEvent.change(secondInput, { target: { value: "Discarded title" } });
    fireEvent.keyDown(secondInput, { key: "Escape" });
    expect(onRename).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("textbox")).toBeNull();

    // Blur commits once and empty values never commit
    fireEvent.click(within(secondRow).getByRole("button", { name: "Rename" }));
    const thirdInput = screen.getByRole("textbox", { name: "Rename" });
    fireEvent.change(thirdInput, { target: { value: "Blur commit" } });
    fireEvent.blur(thirdInput);
    expect(onRename).toHaveBeenCalledTimes(2);
    expect(onRename).toHaveBeenLastCalledWith("s2", "Blur commit");

    fireEvent.click(within(secondRow).getByRole("button", { name: "Rename" }));
    const blankInput = screen.getByRole("textbox", { name: "Rename" });
    fireEvent.change(blankInput, { target: { value: "   " } });
    fireEvent.keyDown(blankInput, { key: "Enter" });
    expect(onRename).toHaveBeenCalledTimes(2);
  });

  it("confirms session deletion through ConfirmDialog and supports cancel", () => {
    const onDelete = vi.fn();
    render(<ChatSessionList {...baseProps} onDelete={onDelete} />);
    const row = screen.getByText("Beta session").closest("li");
    expect(row).not.toBeNull();
    if (!row) return;
    fireEvent.click(within(row).getByRole("button", { name: "Delete conversation" }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("Delete this conversation? This cannot be undone.")).not.toBeNull();

    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    expect(onDelete).not.toHaveBeenCalled();

    fireEvent.click(within(row).getByRole("button", { name: "Delete conversation" }));
    const dialogAgain = screen.getByRole("dialog");
    fireEvent.click(within(dialogAgain).getByRole("button", { name: "Delete conversation" }));
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledWith("s2");
  });

  it("renders the empty state text without any heading element", () => {
    const { container } = render(<ChatSessionList activeId={null} onSelect={() => {}} sessions={[]} />);
    expect(screen.getByText("No conversations yet").className).toContain("text-xs");
    expect(container.querySelector("h1, h2, h3, h4")).toBeNull();
  });
});

describe("ChatToolList", () => {
  const items: ChatToolItem[] = [
    { id: "t1", label: "Search web", status: "ok" },
    { id: "t2", label: "Read page", status: "done" },
  ];

  it("shows the localized tool count when idle and Running tools while any tool runs", () => {
    const { rerender } = render(<ChatToolList items={items} />);
    expect(screen.getByText("2 tool calls")).not.toBeNull();
    expect(screen.getByText("Search web")).not.toBeNull();
    expect(screen.getByText("Read page")).not.toBeNull();

    rerender(<ChatToolList items={[items[0] as ChatToolItem, { id: "t3", label: "Fetch API", status: "running" }]} />);
    expect(screen.getByText("Running tools")).not.toBeNull();
    expect(screen.queryByText("2 tool calls")).toBeNull();
  });

  it("toggles a CallRow fold body without external state and folds the whole group", () => {
    render(
      <ChatToolList items={[{ id: "t1", label: "Search docs", status: "ok", children: <p>Tool result detail</p> }]} />,
    );
    expect(screen.queryByText("Tool result detail")).toBeNull();
    fireEvent.click(screen.getByRole("button", { expanded: false }));
    expect(screen.getByText("Tool result detail")).not.toBeNull();

    // group toggle collapses the CallRow list out of the visible tree (inert)
    const groupButton = screen.getByRole("button", { name: /1 tool calls/ });
    fireEvent.click(groupButton);
    expect(groupButton.getAttribute("aria-expanded")).toBe("false");
  });

  it("renders nothing for an empty item list", () => {
    const { container } = render(<ChatToolList items={[]} />);
    expect(container.firstElementChild).toBeNull();
  });
});

describe("ChatConversation", () => {
  const noopMarkdown = (text: string) => <p>{text}</p>;

  it("fills starters into the composer by default and supports opt-in send mode", async () => {
    const onSend = vi.fn();
    const { rerender } = render(
      <ChatConversation
        composerRichText={false}
        messages={[]}
        onSend={onSend}
        starters={["Starter A", { title: "Starter B card", prompt: "Prompt B" }]}
      />,
    );
    fireEvent.click(screen.getByText("Starter A"));
    expect(onSend).not.toHaveBeenCalled();
    await waitFor(() => expect(readFieldText(screen.getByRole("textbox"))).toBe("Starter A"));

    fireEvent.click(screen.getByText("Starter B card"));
    await waitFor(() => expect(readFieldText(screen.getByRole("textbox"))).toBe("Prompt B"));

    rerender(
      <ChatConversation
        composerRichText={false}
        messages={[]}
        onSend={onSend}
        starterSelectBehavior="send"
        starters={["Starter A", { title: "Starter B card", prompt: "Prompt B" }]}
      />,
    );
    fireEvent.click(screen.getByText("Starter A"));
    expect(onSend).toHaveBeenLastCalledWith("Starter A");
  });

  it("renders user bubble (neutral default or accent tone) and assistant plain open prose via renderMarkdown slot", () => {
    const renderMarkdown = vi.fn((text: string) => <p>{text}</p>);
    const messages: ChatConversationMessage[] = [
      { id: "u1", role: "user", content: "User question" },
      { id: "a1", role: "assistant", content: "Assistant plain answer" },
    ];
    const { rerender } = render(
      <ChatConversation
        messages={messages}
        onSend={() => {}}
        renderMarkdown={renderMarkdown}
        userBubbleTone="accent"
      />,
    );
    const userText = screen.getByText("User question");
    const userBubble = userText.closest(".rounded-2xl");
    expect(userBubble).not.toBeNull();
    expect(userBubble?.className).toContain("bg-accent-soft");

    rerender(<ChatConversation messages={messages} onSend={() => {}} renderMarkdown={renderMarkdown} />);
    expect(screen.getByText("User question").closest(".rounded-2xl")?.className).toContain("bg-surface-2");

    const assistantText = screen.getByText("Assistant plain answer");
    expect(assistantText.closest(".rounded-2xl")).toBeNull();
    expect(assistantText.closest(".max-w-none")).not.toBeNull();
    expect(renderMarkdown).toHaveBeenCalledWith(
      "Assistant plain answer",
      expect.objectContaining({ messageId: "a1", settled: true, streaming: false }),
    );
  });

  it("lazy-loads Streamdown by default and renders real markdown strong tags after suspense", {
    timeout: 20000,
  }, async () => {
    render(<ChatConversation messages={[{ id: "a1", role: "assistant", content: "Alpha **beta gamma** omega" }]} />);
    const strongText = await screen.findByText("beta gamma", undefined, { timeout: 12000 });
    expect(strongText).not.toBeNull();
    expect(strongText.tagName.toLowerCase()).toBe("strong");
  });

  it("toggles feedback up then off to null via onFeedback", () => {
    const onFeedback = vi.fn();
    render(
      <ChatConversation
        messages={[{ id: "m1", role: "assistant", content: "Rate me" }]}
        onFeedback={onFeedback}
        renderMarkdown={noopMarkdown}
      />,
    );
    const upButton = screen.getByRole("button", { name: "Helpful" });
    fireEvent.click(upButton);
    expect(onFeedback).toHaveBeenCalledTimes(1);
    expect(onFeedback).toHaveBeenNthCalledWith(1, "m1", "up");
    expect(screen.getByRole("button", { name: "Helpful" }).getAttribute("aria-pressed")).toBe("true");

    fireEvent.click(screen.getByRole("button", { name: "Helpful" }));
    expect(onFeedback).toHaveBeenCalledTimes(2);
    expect(onFeedback).toHaveBeenNthCalledWith(2, "m1", null);
    expect(screen.getByRole("button", { name: "Helpful" }).getAttribute("aria-pressed")).toBeNull();
  });

  it("edits a message inline on the shared plain-text InlineEdit preserving literal markdown and saves via onEdit", async () => {
    const onEdit = vi.fn();
    render(
      <ChatConversation
        messages={[{ id: "u1", role: "user", content: "Original **question**" }]}
        onAttach={() => {}}
        onEdit={onEdit}
        renderMarkdown={noopMarkdown}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Edit message" }));
    const editGroup = screen.getByRole("group", { name: "Edit message" });
    const editor = await within(editGroup).findByRole("textbox", { name: "Edit message" });
    await waitFor(() => expect(editor.textContent).toContain("Original **question**"));
    expect(editor.getAttribute("contenteditable")).toBe("true");
    // Plain format="text" InlineEdit never mangles literal ** into HTML or backslash escapes
    expect(editor.querySelector("strong")).toBeNull();
    expect(within(editGroup).queryByRole("button", { name: "Bold" })).toBeNull();
    fireEvent.click(within(editGroup).getByRole("button", { name: "Save" }));
    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(onEdit).toHaveBeenCalledWith("u1", "Original **question**");
    expect(screen.queryByRole("group", { name: "Edit message" })).toBeNull();
  }, 15000);

  it("renders partial-body retry for message.error and invokes onRegenerate", () => {
    const onRegenerate = vi.fn();
    const { rerender } = render(
      <ChatConversation
        messages={[{ id: "a-err", role: "assistant", content: "Half an answer", error: "" }]}
        onRegenerate={onRegenerate}
        renderMarkdown={noopMarkdown}
      />,
    );
    expect(screen.getByText("Response interrupted. Retry to continue from where it stopped.")).not.toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRegenerate).toHaveBeenCalledWith("a-err");

    rerender(
      <ChatConversation
        messages={[{ id: "a-err", role: "assistant", content: "Half an answer", error: "Socket closed early" }]}
        onRegenerate={onRegenerate}
        renderMarkdown={noopMarkdown}
      />,
    );
    expect(screen.getByText("Socket closed early")).not.toBeNull();
  });

  it("hides the composer and send-side actions in readOnly mode while keeping copy", () => {
    render(
      <ChatConversation
        messages={[{ id: "a1", role: "assistant", content: "Archived answer" }]}
        readOnly
        onFeedback={() => {}}
        onRegenerate={() => {}}
        onEdit={() => {}}
        renderMarkdown={noopMarkdown}
      />,
    );
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.getByText("This conversation is read-only")).not.toBeNull();
    expect(screen.getByRole("button", { name: "Copy response" })).not.toBeNull();
    expect(screen.queryByRole("button", { name: "Regenerate" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Helpful" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Edit message" })).toBeNull();
  });

  it("morphs the composer to Stop while streaming and hides follow-up chips", () => {
    const onStop = vi.fn();
    const onSend = vi.fn();
    render(
      <ChatConversation
        streaming
        messages={[{ id: "a1", role: "assistant", content: "Streaming answer" }]}
        onSend={onSend}
        onStop={onStop}
        suggestions={["Follow up suggestion"]}
        renderMarkdown={noopMarkdown}
      />,
    );
    expect(screen.queryByText("Follow up suggestion")).toBeNull();
    expect(screen.queryByRole("button", { name: "Send" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Stop" }));
    expect(onStop).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter" });
    expect(onSend).not.toHaveBeenCalled();
  });

  it("shows idle follow-ups and fills them by default or sends in send mode", async () => {
    const onSend = vi.fn();
    const { rerender } = render(
      <ChatConversation
        composerRichText={false}
        messages={[{ id: "a1", role: "assistant", content: "Done answering" }]}
        onSend={onSend}
        suggestions={["Tell me more"]}
        renderMarkdown={noopMarkdown}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Tell me more" }));
    expect(onSend).not.toHaveBeenCalled();
    await waitFor(() => expect(readFieldText(screen.getByRole("textbox"))).toBe("Tell me more"));

    rerender(
      <ChatConversation
        composerRichText={false}
        followUpSelectBehavior="send"
        messages={[{ id: "a1", role: "assistant", content: "Done answering" }]}
        onSend={onSend}
        suggestions={["Tell me more"]}
        renderMarkdown={noopMarkdown}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Tell me more" }));
    expect(onSend).toHaveBeenCalledWith("Tell me more");
  });

  it("renders reasoning ThinkBlock, tools ChatToolList and clickable citations together", () => {
    const onCitationClick = vi.fn();
    render(
      <ChatConversation
        messages={[
          {
            id: "a1",
            role: "assistant",
            content: "Synthesized answer",
            reasoning: "Step by step reasoning",
            reasoningDuration: "0m 4s",
            streaming: false,
            tools: [{ id: "t1", label: "Search", status: "ok" }],
            citations: [{ n: 1, title: "Example source", url: "https://example.com" }],
          },
        ]}
        onCitationClick={onCitationClick}
        renderMarkdown={noopMarkdown}
      />,
    );
    expect(screen.getByRole("button", { name: /Thought/ }).getAttribute("aria-expanded")).toBe("false");
    expect(screen.getByText("1 tool calls")).not.toBeNull();
    expect(screen.getByRole("button", { name: "1 sources" })).not.toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "1 sources" }));
    fireEvent.click(screen.getByText("Example source"));
    expect(onCitationClick).toHaveBeenCalledWith({ n: 1, title: "Example source", url: "https://example.com" });
  });
});

describe("Supporting chat primitives", () => {
  it("LoadingDots renders animate-typing wave with staggered delays", () => {
    const { container } = render(<LoadingDots />);
    const status = screen.getByRole("status");
    expect(status.getAttribute("aria-label")).toBe("Generating response");
    const dots = container.querySelectorAll(".animate-typing");
    expect(dots.length).toBe(3);
    expect((dots[0] as HTMLElement).style.animationDelay).toBe("0ms");
    expect((dots[1] as HTMLElement).style.animationDelay).toBe("150ms");
    expect((dots[2] as HTMLElement).style.animationDelay).toBe("300ms");
  });

  it("ChatAttachments removes chips, shows upload meter and solid danger errors", () => {
    const onRemove = vi.fn();
    render(
      <ChatAttachments
        items={[
          { type: "file", name: "notes.md", status: "uploading", progress: 45 },
          { type: "file", name: "broken.pdf", status: "error", error: "Upload failed" },
        ]}
        onRemove={onRemove}
      />,
    );
    const progressbar = screen.getByRole("progressbar");
    expect(progressbar.getAttribute("aria-valuenow")).toBe("45");
    expect(progressbar.querySelector(".bg-accent-strong")).not.toBeNull();
    expect(screen.getByText("Upload failed").className).toContain("text-danger");
    fireEvent.click(screen.getAllByRole("button", { name: "Remove attachment" })[0] as HTMLElement);
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onRemove.mock.calls[0]?.[1]).toBe(0);
  });

  it("Composer split capsule switches Enter behavior and Enter follows it", () => {
    const onSend = vi.fn();
    render(<ComposerKeyHarness onSend={onSend} />);
    const box = screen.getByRole("textbox");
    fireEvent.keyDown(box, { key: "Enter" });
    expect(onSend).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Enter key behavior" }));
    expect(screen.getByRole("menu")).not.toBeNull();
    fireEvent.click(screen.getByRole("menuitemradio", { name: "Shift+Enter sends" }));
    expect(onSend).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter" });
    expect(onSend).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter", shiftKey: true });
    expect(onSend).toHaveBeenCalledTimes(2);
  });

  it("SendButton send-key rows share keycap chips even when text labels are provided", () => {
    render(
      <SendButton onSend={() => {}} sendKeyLabels={{ enterSend: "Enter 发送", shiftEnterSend: "Shift+Enter 发送" }} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Enter key behavior" }));
    const rows = screen.getAllByRole("menuitemradio");
    expect(rows.map((row) => row.querySelectorAll(".shadow-keycap").length)).toEqual([1, 2, 2]);
    expect(screen.getByRole("menuitemradio", { name: "Enter 发送" })).not.toBeNull();
  });
});

function ComposerKeyHarness({ onSend }: { onSend: () => void }) {
  const [key, setKey] = useState<SendKeyBehavior>("enter-send");
  return (
    <Composer onSend={onSend} onValueChange={() => {}} sendKey={key} onSendKeyChange={setKey} value="hello composer" />
  );
}

describe("ChatKit static import & CJK hygiene", () => {
  it("keeps markdown/editor strictly out of static imports and CJK out of src/chat", () => {
    const chatDir = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "chat");
    const files = readdirSync(chatDir).filter((name) => name.endsWith(".ts") || name.endsWith(".tsx"));
    expect(files.length).toBeGreaterThanOrEqual(14);
    const hanRe = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;
    const staticFromRe = /(?:^|\n)\s*(?:import|export)\s+(?:type\s+)?[^;]*?from\s+["']([^"']+)["']/g;
    const sideEffectImportRe = /(?:^|\n)\s*import\s*["']([^"']+)["']/g;

    for (const name of files) {
      const source = readFileSync(`${chatDir}/${name}`, "utf8");
      expect(hanRe.test(source), `${name} must not contain Han characters`).toBe(false);
      const specifiers = [
        ...Array.from(source.matchAll(staticFromRe), (m) => m[1]),
        ...Array.from(source.matchAll(sideEffectImportRe), (m) => m[1]),
      ];
      for (const spec of specifiers) {
        expect(spec, `${name} static import ${spec} must not pull markdown`).not.toContain("markdown");
        expect(spec, `${name} static import ${spec} must not pull editor/tiptap`).not.toMatch(/editor|tiptap/);
      }
    }
    const conversationSource = readFileSync(`${chatDir}/ChatConversation.tsx`, "utf8");
    expect(conversationSource).toContain('import("../markdown/Streamdown.tsx")');
  });
});
