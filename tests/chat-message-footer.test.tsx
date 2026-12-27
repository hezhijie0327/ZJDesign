import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ChatConversation } from "../src/chat/ChatConversation.tsx";
import { ChatMessageFooter } from "../src/chat/ChatMessageFooter/ChatMessageFooter.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";

function renderEn(ui: React.ReactElement) {
  return render(<LocaleProvider locale="en">{ui}</LocaleProvider>);
}

afterEach(cleanup);

describe("ChatMessageFooter unified turn footer (standalone ZJSearch-style reuse)", () => {
  it("renders copy, print icon on bar, retry inside '...' ChatMenu, and non-wrapping horizontally scrolling usage row", () => {
    const onRetry = vi.fn();
    const onPrint = vi.fn();
    const { container } = renderEn(
      <ChatMessageFooter
        copyValue="Answer body"
        model="qwen4-max"
        onPrint={onPrint}
        onRetry={onRetry}
        usage={{ costLabel: "$0.0042", inputTokens: 59800, outputTokens: 6600, tokensPerSecond: 68.4 }}
      />,
    );

    // Print button directly on action bar
    fireEvent.click(screen.getByRole("button", { name: "Print response" }));
    expect(onPrint).toHaveBeenCalledTimes(1);

    // Retry lives inside the unified "..." menu
    fireEvent.click(screen.getByRole("button", { name: "More actions" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledTimes(1);

    // Usage bar shows tok/s + costLabel on one horizontal scroll strip (no wrapping)
    expect(screen.getByText("68.4 tok/s")).not.toBeNull();
    expect(screen.getByText("$0.0042")).not.toBeNull();
    expect(screen.getByText("Completed")).not.toBeNull();
    const scroller = container.querySelector(".overflow-x-auto") as HTMLElement;
    expect(scroller).not.toBeNull();
    expect(scroller.className).toContain("flex-nowrap");
    expect(scroller.className).not.toContain("flex-wrap");
  });

  it("hides usage footer while streaming and gates action items in readOnly", () => {
    renderEn(
      <ChatMessageFooter
        copyValue="Partial answer"
        model="Paper Pro"
        onPrint={vi.fn()}
        onRetry={vi.fn()}
        readOnly
        streaming
        usage={{ inputTokens: 1000, outputTokens: 20 }}
      />,
    );
    expect(screen.queryByText("Completed")).toBeNull();
    expect(screen.queryByRole("button", { name: "Print response" })).toBeNull();
    expect(screen.getByRole("button", { name: "Copy response" })).not.toBeNull();
  });

  it("ChatConversation delegates assistant footer to ChatMessageFooter and supports onPrint prop", async () => {
    const onPrint = vi.fn();
    const { container } = renderEn(
      <ChatConversation
        messages={[{ id: "a1", role: "assistant", content: "Done answer", model: "Paper Pro" }]}
        onPrint={onPrint}
        onSend={() => {}}
        renderMarkdown={(t) => <p>{t}</p>}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Print response" }));
    expect(onPrint).toHaveBeenCalledWith("a1");
    // Row has no horizontal blowout (no extra branch row duplication)
    expect(container.querySelectorAll('[aria-label="Response versions"]').length).toBe(0);
  });
});
