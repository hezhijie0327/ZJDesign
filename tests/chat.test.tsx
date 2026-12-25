import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Bubble, ChatActions, ChatList, ChatMessage, Composer, SendButton, ThinkBlock } from "../src/chat/index.ts";
import { LocaleProvider } from "../src/i18n/index.ts";

afterEach(() => {
  cleanup();
});

describe("Bubble", () => {
  it("defaults to the neutral warm-grey face with symmetric rounded-2xl corners", () => {
    const { container } = render(<Bubble>answer</Bubble>);
    const el = container.firstElementChild as HTMLElement;
    expect(el.className).toContain("rounded-2xl");
    expect(el.className).toContain("bg-surface-2");
    expect(el.className).not.toContain("rounded-bl-md");
    expect(el.className).not.toContain("ml-auto");
  });

  it("supports the paper face via tone='paper'", () => {
    const { container } = render(<Bubble tone="paper">answer</Bubble>);
    const el = container.firstElementChild as HTMLElement;
    expect(el.className).toContain("rounded-bl-md");
    expect(el.className).toContain("border-line");
    expect(el.className).toContain("bg-bg");
  });

  it("renders the user face: end placement right-aligns on the accent ground", () => {
    const { container } = render(
      <Bubble placement="end" tone="accent">
        hello
      </Bubble>,
    );
    const el = container.firstElementChild as HTMLElement;
    expect(el.className).toContain("ml-auto");
    expect(el.className).toContain("rounded-br-md");
    expect(el.className).toContain("bg-accent-soft");
  });
});

describe("ThinkBlock", () => {
  it("auto-expands while streaming and shows the live caret", () => {
    render(<ThinkBlock streaming text="partial thought" />);
    const pane = screen.getByText(/partial thought/);
    expect(pane.className).toContain("whitespace-pre-wrap");
    expect(pane.querySelector(".zj-think-caret")).not.toBeNull();
    expect(screen.getByRole("button", { expanded: true }).textContent).toContain("Thinking");
  });

  it("auto-collapses on settle and keeps the mono duration", () => {
    const { rerender } = render(<ThinkBlock duration="0m 4s" settled text="done thinking" />);
    // legacy-free block with settled=true starts closed, duration visible
    const toggle = screen.getByRole("button", { expanded: false });
    expect(toggle.textContent).toContain("Thought");
    expect(toggle.textContent).toContain("0m 4s");
    // opening reveals the pane
    fireEvent.click(toggle);
    rerender(<ThinkBlock duration="0m 4s" settled text="done thinking" />);
    expect(screen.getByText(/done thinking/)).not.toBeNull();
  });

  it("renders the agent chip for a delegated sub-agent", () => {
    render(<ThinkBlock agent="sculptor" legacy text="..." />);
    expect(screen.getByText("sculptor").className).toContain("rounded-full");
  });
});

describe("ChatMessage", () => {
  it("composes the assistant row: avatar + meta + bubble + hover actions", () => {
    render(
      <ChatMessage
        actions={<ChatActions items={[{ key: "copy", label: "Copy", icon: <span>⧉</span> }]} />}
        avatar={<span data-testid="avatar" />}
        name="Studio"
        time="12:03"
      >
        body
      </ChatMessage>,
    );
    expect(screen.getByTestId("avatar")).not.toBeNull();
    expect(screen.getByText("Studio")).not.toBeNull();
    expect(screen.getByText("12:03").parentElement?.className).toContain("font-mono");
    const body = screen.getByText("body");
    expect(body.className).toContain("bg-surface-2");
    // actions are hover-revealed by the row group
    expect(screen.getByText("body").parentElement).not.toBeNull();
    const toolbar = screen.getByRole("toolbar");
    expect(toolbar.parentElement?.className).toContain("opacity-0");
  });

  it("mirrors the user row (end placement, flex-row-reverse)", () => {
    const { container } = render(
      <ChatMessage placement="end" tone="accent" variant="bubble">
        mine
      </ChatMessage>,
    );
    expect((container.firstElementChild as HTMLElement).className).toContain("flex-row-reverse");
    expect(screen.getByText("mine").className).toContain("ml-auto");
  });
});

describe("ChatActions", () => {
  it("shows the first two inline and folds the rest into the overflow menu", () => {
    const onCopy = vi.fn();
    const onDelete = vi.fn();
    render(
      <ChatActions
        items={[
          { key: "copy", label: "Copy", icon: <span>⧉</span>, onClick: onCopy },
          { key: "regen", label: "Regenerate", icon: <span>↻</span> },
          { key: "edit", label: "Edit", icon: <span>✎</span> },
          { key: "del", label: "Delete", icon: <span>✕</span>, danger: true, onClick: onDelete },
        ]}
      />,
    );
    const toolbar = screen.getByRole("toolbar");
    expect(toolbar.querySelectorAll("button").length).toBe(3); // copy + regen + more
    fireEvent.click(screen.getByRole("button", { name: "More actions" }));
    expect(screen.getByText("Edit")).not.toBeNull();
    fireEvent.click(screen.getByText("Delete"));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });

  it("returns null for an empty set", () => {
    const { container } = render(<ChatActions items={[]} />);
    expect(container.firstElementChild).toBeNull();
  });
});

describe("ChatList", () => {
  it("renders entries through renderEntry and shows the empty slot", () => {
    const { rerender } = render(<ChatList entries={[]} empty={<p>Nothing yet</p>} renderEntry={() => null} />);
    expect(screen.getByText("Nothing yet")).not.toBeNull();
    rerender(
      <ChatList entries={[{ id: "a" }, { id: "b" }]} renderEntry={(entry) => <p key={entry.id}>{entry.id}</p>} />,
    );
    expect(screen.getByText("a")).not.toBeNull();
    expect(screen.getByText("b")).not.toBeNull();
  });
});

describe("Composer + SendButton", () => {
  it("sends on Enter (not Shift), gates empty input, and morphs to stop while busy", () => {
    const onSend = vi.fn();
    const onStop = vi.fn();
    const { rerender } = render(<Composer onSend={onSend} onValueChange={() => {}} value="" />);
    const box = screen.getByRole("textbox");
    fireEvent.keyDown(box, { key: "Enter" });
    expect(onSend).not.toHaveBeenCalled(); // empty input gates

    rerender(<Composer onSend={onSend} onValueChange={() => {}} value="make a box" />);
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter", shiftKey: true });
    expect(onSend).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter" });
    expect(onSend).toHaveBeenCalledTimes(1);

    rerender(<Composer busy onSend={onSend} onStop={onStop} onValueChange={() => {}} value="make a box" />);
    fireEvent.click(screen.getByRole("button", { name: "Stop" }));
    expect(onStop).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("button", { name: "Send" })).toBeNull();
  });

  it("keeps Enter inert through an IME composition session", () => {
    const onSend = vi.fn();
    render(<Composer onSend={onSend} onValueChange={() => {}} value="键入中" />);
    const box = screen.getByRole("textbox");
    fireEvent.compositionStart(box);
    fireEvent.keyDown(box, { key: "Enter" });
    expect(onSend).not.toHaveBeenCalled();
    fireEvent.compositionEnd(box);
    fireEvent.keyDown(box, { key: "Enter" });
    expect(onSend).toHaveBeenCalledTimes(1);
  });

  it("renders localized labels under a zh-CN locale", () => {
    render(
      <LocaleProvider locale="zh-CN">
        <SendButton />
      </LocaleProvider>,
    );
    expect(screen.getByRole("button", { name: "发送" })).not.toBeNull();
  });
});
