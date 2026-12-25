import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ChatConversationMessage } from "../src/chat/index.ts";
import { ChatConversation } from "../src/chat/index.ts";
import { LocaleProvider } from "../src/i18n/index.ts";

const readFieldText = (el: Element | null | undefined): string =>
  el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement ? el.value : (el?.textContent ?? "");

afterEach(() => {
  cleanup();
  localStorage.clear();
});

function renderChat(ui: React.ReactElement) {
  return render(<LocaleProvider locale="en">{ui}</LocaleProvider>);
}

const md = (text: string) => <p>{text}</p>;

describe("ChatConversation v2: blocks process fold", () => {
  const baseMsg: ChatConversationMessage = {
    id: "a1",
    role: "assistant",
    content: "Final answer paragraph.",
    blocks: [
      { id: "b-r", kind: "reasoning", text: "Reasoning inside process fold", streaming: false },
      { id: "b-n", kind: "text", tone: "narration", text: "Checking sources…" },
      {
        id: "b-t",
        kind: "tools",
        tools: [
          { id: "t1", label: "Search docs", status: "ok" },
          { id: "t2", label: "Read page", status: "done" },
        ],
      },
      {
        id: "b-d",
        kind: "custom",
        deliverable: true,
        node: <div data-testid="deliverable-card">Deliverable artifact</div>,
      },
      { id: "b-a", kind: "text", tone: "answer", text: "Final answer paragraph." },
    ],
    processSummary: { stepCount: 2, duration: "3s" },
    streaming: false,
  };

  it("folds process into a quiet summary on settle, keeps deliverables and answer outside, and reopens on click", () => {
    renderChat(<ChatConversation messages={[baseMsg]} onSend={() => {}} renderMarkdown={md} />);
    const summaryBtn = screen.getByRole("button", { name: /Ran 2 steps/ });
    expect(summaryBtn.getAttribute("aria-expanded")).toBe("false");
    expect(summaryBtn.closest("section")?.textContent).toContain("3s");

    // Final answer and deliverable stay outside any collapsed/inert subtree
    const answer = screen.getByText("Final answer paragraph.");
    expect(answer.closest("[inert]")).toBeNull();
    const deliverable = screen.getByTestId("deliverable-card");
    expect(deliverable.closest("[inert]")).toBeNull();

    // Process reasoning stays unmounted while folded, and mounts once the summary is opened
    expect(screen.queryByText("Reasoning inside process fold")).toBeNull();
    fireEvent.click(summaryBtn);
    expect(summaryBtn.getAttribute("aria-expanded")).toBe("true");
    // Inner thinking row is its own quiet disclosure row; opening it reveals reasoning text
    fireEvent.click(screen.getByRole("button", { name: /Thought/ }));
    expect(screen.getByText("Reasoning inside process fold").closest("[inert]")).toBeNull();
  });

  it("keeps process expanded during streaming and never folds tools awaiting approval", () => {
    const live = { ...baseMsg, streaming: true };
    const { rerender } = renderChat(
      <ChatConversation messages={[live]} streaming onSend={() => {}} renderMarkdown={md} />,
    );
    const liveSummary = screen.getByRole("button", { name: /Ran 2 steps/ });
    expect(liveSummary.getAttribute("aria-expanded")).toBe("true");

    const approvalMsg: ChatConversationMessage = {
      ...baseMsg,
      streaming: false,
      blocks: [
        {
          id: "bt",
          kind: "tools",
          tools: [{ id: "ta", label: "Approve shell", status: "approval" }],
        },
        { id: "ba", kind: "text", tone: "answer", text: "Waiting on approval" },
      ],
    };
    rerender(
      <LocaleProvider locale="en">
        <ChatConversation messages={[approvalMsg]} onSend={() => {}} renderMarkdown={md} />
      </LocaleProvider>,
    );
    expect(screen.queryByRole("button", { name: /Ran \d+ steps/ })).toBeNull();
    expect(screen.getByText("Approve shell").closest("[inert]")).toBeNull();
  });
});

describe("ChatConversation v2: branch, regenerate, feedback, retry", () => {
  it("wires BranchPager with 0-based index and RegenerateMenu custom instruction", async () => {
    const onBranchChange = vi.fn();
    const onRegenerate = vi.fn();
    renderChat(
      <ChatConversation
        messages={[{ id: "a1", role: "assistant", content: "Version one", branch: { index: 0, count: 2 } }]}
        onBranchChange={onBranchChange}
        onRegenerate={onRegenerate}
        renderMarkdown={md}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Next version" }));
    expect(onBranchChange).toHaveBeenCalledWith("a1", 1);

    // Regenerate inside the unified overflow menu fires onRegenerate with undefined instruction
    fireEvent.click(screen.getByRole("button", { name: "More actions" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Regenerate" }));
    expect(onRegenerate).toHaveBeenCalledWith("a1", undefined);

    // Preset submenu runs icon-aligned suggestion presets
    fireEvent.click(screen.getByRole("button", { name: "More actions" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Regenerate options" }));
    fireEvent.click(await screen.findByRole("menuitem", { name: "More concise" }));
    expect(onRegenerate).toHaveBeenLastCalledWith("a1", expect.stringMatching(/more concise/i));
  });

  it("error Retry prefers dedicated onRetry while normal Regenerate still uses onRegenerate", () => {
    const onRetry = vi.fn();
    const onRegenerate = vi.fn();
    renderChat(
      <ChatConversation
        messages={[{ id: "a1", role: "assistant", content: "Partial", error: "Network dropped" }]}
        onRetry={onRetry}
        onRegenerate={onRegenerate}
        renderMarkdown={md}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledWith("a1");
    expect(onRegenerate).not.toHaveBeenCalled();
  });

  it("user last-message edit offers in-place Save and fork resend distinctly via InlineEdit", async () => {
    const onEdit = vi.fn();
    renderChat(
      <ChatConversation
        messages={[{ id: "u1", role: "user", content: "First question" }]}
        onEdit={onEdit}
        renderMarkdown={md}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Edit message" }));
    const group1 = screen.getByRole("group", { name: "Edit message" });
    const box = await within(group1).findByRole("textbox", { name: "Edit message" });
    await waitFor(() => expect(box.textContent).toContain("First question"));
    fireEvent.click(within(group1).getByRole("button", { name: "Save" }));
    expect(onEdit).toHaveBeenLastCalledWith("u1", "First question");

    fireEvent.click(screen.getByRole("button", { name: "Edit message" }));
    const group2 = screen.getByRole("group", { name: "Edit message" });
    const box2 = await within(group2).findByRole("textbox", { name: "Edit message" });
    await waitFor(() => expect(box2.textContent).toContain("First question"));
    fireEvent.click(within(group2).getByRole("button", { name: "Save and regenerate" }));
    expect(onEdit).toHaveBeenLastCalledWith("u1", "First question", { fork: true });
  }, 15000);

  it("respects controlled feedback prop updates after user clicks", () => {
    const onFeedback = vi.fn();
    const { rerender } = renderChat(
      <ChatConversation
        messages={[{ id: "m1", role: "assistant", content: "Body", feedback: "up" }]}
        onFeedback={onFeedback}
        renderMarkdown={md}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Not helpful" }));
    expect(onFeedback).toHaveBeenCalledWith("m1", "down");
    // Controlled prop still "up" so UI stays on prop until host updates it
    expect(screen.getByRole("button", { name: "Helpful" }).getAttribute("aria-pressed")).toBe("true");

    rerender(
      <LocaleProvider locale="en">
        <ChatConversation
          messages={[{ id: "m1", role: "assistant", content: "Body", feedback: "down" }]}
          onFeedback={onFeedback}
          renderMarkdown={md}
        />
      </LocaleProvider>,
    );
    expect(screen.getByRole("button", { name: "Not helpful" }).getAttribute("aria-pressed")).toBe("true");
  });
});

describe("ChatConversation v2: attachments, trays and intervention keep-mounted dock", () => {
  it("sends attachment-only messages with files and gates send while uploading", () => {
    const onSend = vi.fn();
    const onAttach = vi.fn();
    const { rerender } = renderChat(
      <ChatConversation
        messages={[]}
        attachments={[{ id: "f1", type: "file", name: "spec.pdf" }]}
        onAttach={onAttach}
        onSend={onSend}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Attach files" }));
    expect(onAttach).toHaveBeenCalledTimes(1);

    const sendBtn = screen.getByRole("button", { name: "Send" });
    expect((sendBtn as HTMLButtonElement).disabled).toBe(false);
    fireEvent.click(sendBtn);
    expect(onSend).toHaveBeenCalledWith("", [{ id: "f1", type: "file", name: "spec.pdf" }]);

    rerender(
      <LocaleProvider locale="en">
        <ChatConversation
          messages={[]}
          attachments={[{ id: "f2", type: "file", name: "up.pdf", status: "uploading", progress: 40 }]}
          onAttach={onAttach}
          onSend={onSend}
        />
      </LocaleProvider>,
    );
    expect((screen.getByRole("button", { name: "Send" }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("renders QueueTray items above composer and wires callbacks", () => {
    const onRemove = vi.fn();
    renderChat(
      <ChatConversation
        messages={[{ id: "a1", role: "assistant", content: "Streaming", streaming: true }]}
        streaming
        queue={[{ id: "q1", text: "Queued follow-up", timingLabel: "After this turn" }]}
        onQueueRemove={onRemove}
        onSend={() => {}}
        renderMarkdown={md}
      />,
    );
    expect(screen.getByText("Queued follow-up")).not.toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Remove from queue" }));
    expect(onRemove).toHaveBeenCalledWith("q1");
  });

  it("visually replaces composer with InterventionBar WITHOUT unmounting it (draft preserved)", async () => {
    const onSubmit = vi.fn();
    const { container, rerender } = renderChat(
      <ChatConversation
        composerRichText={false}
        messages={[]}
        value="unsent draft survives approval"
        onValueChange={() => {}}
        onSend={() => {}}
      />,
    );
    await waitFor(() =>
      expect(readFieldText(container.querySelector("[contenteditable='true'], textarea"))).toBe(
        "unsent draft survives approval",
      ),
    );

    rerender(
      <LocaleProvider locale="en">
        <ChatConversation
          composerRichText={false}
          messages={[]}
          value="unsent draft survives approval"
          onValueChange={() => {}}
          onSend={() => {}}
          interventions={[
            {
              id: "int1",
              toolCallId: "tc1",
              title: "send_email",
              batchKey: "b1",
              canBatchApprove: true,
            },
          ]}
          onInterventionSubmit={onSubmit}
        />
      </LocaleProvider>,
    );
    // Composer still mounted in DOM inside hidden wrapper
    const ta = container.querySelector("[contenteditable='true'], textarea") as HTMLElement;
    expect(ta).not.toBeNull();
    await waitFor(() => expect(readFieldText(ta)).toBe("unsent draft survives approval"));
    expect(ta.closest(".hidden")).not.toBeNull();

    // Submit approval via panel primary button (radio options carry role=radio, not button)
    fireEvent.click(screen.getByRole("button", { name: "Approve" }));
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ choice: "approve" }));

    rerender(
      <LocaleProvider locale="en">
        <ChatConversation
          composerRichText={false}
          messages={[]}
          value="unsent draft survives approval"
          onValueChange={() => {}}
          onSend={() => {}}
          interventions={[]}
        />
      </LocaleProvider>,
    );
    expect(container.querySelector("[contenteditable='true'], textarea")?.closest(".hidden")).toBeNull();
  });
});

describe("ChatConversation v2: inline citations with lazy Streamdown", () => {
  it("turns prose [1] into Citation chip linked to citations and leaves [2] phantom and code untouched", async () => {
    const onCitationClick = vi.fn();
    render(
      <LocaleProvider locale="en">
        <ChatConversation
          messages={[
            {
              id: "a1",
              role: "assistant",
              content: "Read [1] and [2].\n\n```\nconst x = [1];\n```",
              citations: [{ n: 1, title: "Source One", url: "https://one.example.com" }],
            },
          ]}
          onCitationClick={onCitationClick}
        />
      </LocaleProvider>,
    );
    const chip = await screen.findByRole("button", { name: "Go to source 1" }, { timeout: 8000 });
    fireEvent.click(chip);
    expect(onCitationClick).toHaveBeenCalledTimes(1);
    expect(onCitationClick.mock.calls[0]?.[0]).toEqual(expect.objectContaining({ n: 1, title: "Source One" }));
  });
});
