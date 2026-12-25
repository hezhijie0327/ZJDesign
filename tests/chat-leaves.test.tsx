import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ChatAction } from "../src/chat/ChatActions.tsx";
import { ChatActions, resolveChatActions } from "../src/chat/ChatActions.tsx";
import { ChatMessage } from "../src/chat/ChatMessage.tsx";
import type { ChatToolItem } from "../src/chat/ChatToolList.tsx";
import { ChatToolList } from "../src/chat/ChatToolList.tsx";
import { linkifyCitations } from "../src/chat/linkifyCitations.ts";
import { PromptStarters } from "../src/chat/PromptStarters.tsx";
import { PromptTemplateText, parsePromptTemplate } from "../src/chat/PromptTemplateText/PromptTemplateText.tsx";
import type { ChatConversationCitation } from "../src/chat/types.ts";
import { Citation } from "../src/elements/Citation/Citation.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";
import { citationClaimContext } from "../src/lib/citations.ts";
import { getLatestReasoningLine, ThinkBlock } from "../src/matter/run/ThinkBlock.tsx";

afterEach(() => {
  cleanup();
});

function withLocale(node: ReactNode) {
  return render(<LocaleProvider locale="en">{node}</LocaleProvider>);
}

describe("ThinkBlock extensions", () => {
  it("extracts only the latest complete sentence without decimals or markdown noise", () => {
    expect(getLatestReasoningLine("I will check the docs first. Then I am going to")).toBe(
      "I will check the docs first.",
    );
    expect(getLatestReasoningLine("Pi is roughly 3.14 and Node.js runs it. Half written")).toBe(
      "Pi is roughly 3.14 and Node.js runs it.",
    );
    expect(getLatestReasoningLine("**bold** claim is verified.")).toBe("bold claim is verified.");
    expect(getLatestReasoningLine("No punctuation tail yet")).toBe("");
    const long = `This sentence keeps going with plenty of words to exceed the hundred character ceiling by some margin. ${"tail ".repeat(
      40,
    )}`;
    const truncated = getLatestReasoningLine(long);
    expect(truncated.length).toBeLessThanOrEqual(101);
    expect(truncated.endsWith("\u2026")).toBe(true);
  });

  it("handles empty streaming text and respects controlled open state", () => {
    const onOpenChange = vi.fn();
    const { rerender } = withLocale(<ThinkBlock streaming text="" />);
    expect(screen.getByRole("button", { expanded: true }).textContent).toContain("Thinking");

    rerender(
      <LocaleProvider locale="en">
        <ThinkBlock open={false} onOpenChange={onOpenChange} text="controlled body" />
      </LocaleProvider>,
    );
    const toggle = screen.getByRole("button", { expanded: false });
    fireEvent.click(toggle);
    expect(onOpenChange).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toBe("false");
  });

  it("shows a single-line preview beside the folded title in latest-line mode", () => {
    withLocale(
      <ThinkBlock streaming streamingDisplay="latest-line" text="First complete sentence here. Working on the next" />,
    );
    const toggle = screen.getByRole("button", { expanded: false });
    expect(toggle.textContent).toContain("First complete sentence here.");
    expect(toggle.textContent).not.toContain("Working on the next");
  });

  it("does not override manual toggles when followPhase is false", () => {
    const { rerender } = withLocale(<ThinkBlock followPhase={false} streaming text="thinking aloud" />);
    const toggle = screen.getByRole("button", { expanded: true });
    fireEvent.click(toggle);
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toBe("false");
    rerender(
      <LocaleProvider locale="en">
        <ThinkBlock followPhase={false} settled text="thinking aloud" />
      </LocaleProvider>,
    );
    expect(screen.getByRole("button").getAttribute("aria-expanded")).toBe("false");
  });
});

describe("ChatToolList extensions", () => {
  it("fires row onOpenChange with the next value and respects controlled item.open", () => {
    const onOpenChange = vi.fn();
    const { rerender } = withLocale(
      <ChatToolList
        items={[
          {
            id: "a",
            label: "Controlled row",
            open: false,
            onOpenChange,
            children: <p>Row detail</p>,
          },
        ]}
      />,
    );
    const rowButton = screen.getByRole("button", { name: /Controlled row/ });
    expect(rowButton.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(rowButton);
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: /Controlled row/ }).getAttribute("aria-expanded")).toBe("false");

    rerender(
      <LocaleProvider locale="en">
        <ChatToolList items={[{ id: "a", label: "Controlled row", open: false, children: <p>Row detail</p> }]} />
      </LocaleProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: /Controlled row/ }));
    expect(screen.getByRole("button", { name: /Controlled row/ }).getAttribute("aria-expanded")).toBe("false");
  });

  it("renders failed and approval count badges in the collapsed header", () => {
    withLocale(
      <ChatToolList
        defaultOpen={false}
        items={[
          { id: "e1", label: "Broken tool", status: "error" },
          { id: "p1", label: "Paid tool", status: "approval" },
        ]}
      />,
    );
    const group = screen.getByRole("button", { name: /2 tool calls/ });
    expect(group.getAttribute("aria-expanded")).toBe("false");
    expect(group.textContent).toContain("1");
    expect(group.querySelector('[title="1 failed"]')).not.toBeNull();
    expect(group.querySelector('[title="1 awaiting approval"]')).not.toBeNull();
  });

  it("defaults to plain borderless variant and supports renderBody", () => {
    const renderBody = vi.fn((item: ChatToolItem) => <p>{`body-${item.id}`}</p>);
    const { container, rerender } = withLocale(
      <ChatToolList items={[{ id: "t1", label: "Tool", open: true }]} renderBody={renderBody} />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).not.toContain("rounded-card border border-line bg-surface");
    expect(screen.getByText("body-t1")).not.toBeNull();
    expect(renderBody).toHaveBeenCalled();

    rerender(
      <LocaleProvider locale="en">
        <ChatToolList items={[{ id: "t1", label: "Tool" }]} variant="card" />
      </LocaleProvider>,
    );
    expect((container.firstElementChild as HTMLElement).className).toContain("border-line");
  });

  it("auto-collapses on settle unless the user toggled the group during the run", () => {
    const runningItems = [{ id: "t1", label: "Tool", status: "running" as const }];
    const { rerender } = withLocale(<ChatToolList autoCollapseOnSettle items={runningItems} />);
    expect(screen.getByRole("button", { name: /Running tools/ }).getAttribute("aria-expanded")).toBe("true");

    rerender(
      <LocaleProvider locale="en">
        <ChatToolList autoCollapseOnSettle items={[{ id: "t1", label: "Tool", status: "ok" }]} />
      </LocaleProvider>,
    );
    expect(screen.getByRole("button", { name: /1 tool calls/ }).getAttribute("aria-expanded")).toBe("false");

    // a new run without user toggling still auto-collapses at settle
    rerender(
      <LocaleProvider locale="en">
        <ChatToolList autoCollapseOnSettle items={runningItems} />
      </LocaleProvider>,
    );
    rerender(
      <LocaleProvider locale="en">
        <ChatToolList autoCollapseOnSettle items={[{ id: "t1", label: "Tool", status: "ok" }]} />
      </LocaleProvider>,
    );
    expect(screen.getByRole("button", { name: /1 tool calls/ }).getAttribute("aria-expanded")).toBe("false");
  });

  it("keeps a group open on settle when the user toggled it mid-run", () => {
    const { rerender } = withLocale(
      <ChatToolList autoCollapseOnSettle items={[{ id: "t1", label: "Tool", status: "running" }]} />,
    );
    const header = screen.getByRole("button", { name: /Running tools/ });
    fireEvent.click(header); // collapse manually
    fireEvent.click(header); // re-open manually
    expect(header.getAttribute("aria-expanded")).toBe("true");
    rerender(
      <LocaleProvider locale="en">
        <ChatToolList autoCollapseOnSettle items={[{ id: "t1", label: "Tool", status: "ok" }]} />
      </LocaleProvider>,
    );
    expect(screen.getByRole("button", { name: /1 tool calls/ }).getAttribute("aria-expanded")).toBe("true");
  });
});

describe("ChatMessage and ChatActions extensions", () => {
  it("renders headerExtra and edited without name/time and gates bodyExtra on editing", () => {
    const { rerender } = withLocale(
      <ChatMessage bodyExtra={<span>Body extra</span>} edited headerExtra={<span>Meta extra</span>}>
        body text
      </ChatMessage>,
    );
    expect(screen.getByText("Meta extra")).not.toBeNull();
    expect(screen.getByText("Edited")).not.toBeNull();
    expect(screen.getByText("Body extra")).not.toBeNull();

    rerender(
      <LocaleProvider locale="en">
        <ChatMessage bodyExtra={<span>Body extra</span>} editing>
          body text
        </ChatMessage>
      </LocaleProvider>,
    );
    expect(screen.queryByText("Body extra")).toBeNull();
  });

  it("keeps branch visible outside the hover reveal and reveals toolbar on hover by default", () => {
    withLocale(
      <ChatMessage
        actions={<ChatActions items={[{ key: "copy", label: "Copy", icon: null }]} />}
        branch={<button type="button">Branch switch</button>}
      >
        body
      </ChatMessage>,
    );
    const toolbar = screen.getByRole("toolbar");
    expect(toolbar.parentElement?.className).toContain("opacity-0");
    expect(toolbar.parentElement?.className).toContain("pointer-events-none");
    const branchBtn = screen.getByRole("button", { name: "Branch switch" });
    expect(branchBtn.closest(".opacity-0")).toBeNull();
  });

  it("resolves divider and empty-submenu rules cleanly", () => {
    const divider = (key: string): ChatAction => ({ key, label: "", type: "divider" });
    const cleaned = resolveChatActions([
      divider("d0"),
      divider("d1"),
      { key: "a", label: "A" },
      divider("d2"),
      divider("d3"),
      { key: "b", label: "B" },
      { key: "empty-sub", label: "Empty", children: [] },
      { key: "div-sub", label: "Div only", children: [divider("inner")] },
      divider("d4"),
    ]);
    expect(cleaned.map((item) => item.key)).toEqual(["a", "d2", "b"]);
    expect(resolveChatActions([divider("x")])).toEqual([]);
  });

  it("supports overflowItems, submenus, separators and data-popup-open lock", () => {
    const onDelete = vi.fn();
    const onFast = vi.fn();
    const onOpenChange = vi.fn();
    withLocale(
      <ChatActions
        items={[
          { key: "copy", label: "Copy", icon: null },
          { key: "like", label: "Like", icon: null },
          { key: "third", label: "Third inline", icon: null },
        ]}
        overflowItems={[
          { key: "del", label: "Delete", danger: true, onClick: onDelete },
          { key: "sub", label: "More modes", children: [{ key: "fast", label: "Fast mode", onClick: onFast }] },
        ]}
        onOpenChange={onOpenChange}
      />,
    );
    // all non-divider items are inline when overflowItems is explicit (default visibleCount not applied)
    expect(screen.getByRole("button", { name: "Third inline" })).not.toBeNull();
    expect(screen.queryByText("Delete")).toBeNull();

    const toolbar = screen.getByRole("toolbar");
    expect(toolbar.hasAttribute("data-popup-open")).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "More actions" }));
    expect(toolbar.hasAttribute("data-popup-open")).toBe(true);
    expect(onOpenChange).toHaveBeenLastCalledWith(true);

    fireEvent.click(screen.getByRole("menuitem", { name: /More modes/ }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Fast mode" }));
    expect(onFast).toHaveBeenCalledTimes(1);
    expect(toolbar.hasAttribute("data-popup-open")).toBe(false);

    fireEvent.click(screen.getByRole("button", { name: "More actions" }));
    expect(document.querySelectorAll('[role="separator"]').length).toBe(0);
    fireEvent.click(screen.getByRole("menuitem", { name: "Delete" }));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});

describe("PromptStarters extensions", () => {
  it("renders the stack variant with Reply icons, resolves prompts and supports null title", () => {
    const onSelect = vi.fn();
    const { container, rerender } = withLocale(
      <PromptStarters
        items={["Follow one", { title: "Follow two", prompt: "Resolved follow two" }]}
        title={null}
        variant="stack"
        onSelect={onSelect}
      />,
    );
    expect(screen.queryByRole("heading")).toBeNull();
    expect(container.querySelector("h2")).toBeNull();
    expect(container.querySelectorAll("svg").length).toBe(2);
    fireEvent.click(screen.getByRole("button", { name: "Follow two" }));
    expect(onSelect).toHaveBeenCalledWith("Resolved follow two", 1);

    rerender(
      <LocaleProvider locale="en">
        <PromptStarters items={["Only item"]} variant="stack" onSelect={onSelect} />
      </LocaleProvider>,
    );
    expect(screen.getByRole("heading", { name: "Try asking" })).not.toBeNull();
  });

  it("parses and renders [[slot]] prompt templates without brackets", () => {
    const segments = parsePromptTemplate("查一下 [[城市]] 的 [[时间]]");
    expect(segments).toEqual([
      { type: "text", value: "查一下 " },
      { type: "slot", value: "城市" },
      { type: "text", value: " 的 " },
      { type: "slot", value: "时间" },
    ]);
    const { container } = render(<PromptTemplateText template="查一下 [[城市]] 的 [[时间]]" />);
    expect(container.textContent).toBe("查一下 城市 的 时间");
    expect(screen.getByText("城市").className).toContain("bg-accent-soft");
    expect(screen.getByText("城市").className).not.toContain("bg-accent-soft/80");
    expect(screen.getByText("时间")).not.toBeNull();
  });
});

describe("Citation and linkifyCitations", () => {
  const sources: ChatConversationCitation[] = [
    { n: 1, title: "Source one" },
    { n: 2, title: "Source two" },
  ];

  it("linkifies numeric citations only outside code, escapes and existing links", () => {
    const fenced = "```ts\nconst arr = [1, 2];\n```";
    expect(linkifyCitations(fenced, sources)).toBe(fenced);
    const longerOpen = "````\n```\n[1]\n````";
    expect(linkifyCitations(longerOpen, sources)).toBe(longerOpen);
    expect(linkifyCitations("~~~\n[1]\n~~~", sources)).toBe("~~~\n[1]\n~~~");

    expect(linkifyCitations("Run `code [1]` now [2]", sources)).toBe("Run `code [1]` now [2](#cite-2)");
    expect(linkifyCitations("Unclosed `code [1]", sources)).toBe("Unclosed `code [1]");
    expect(linkifyCitations("[1](https://x.com)", sources)).toBe("[1](https://x.com)");
    expect(linkifyCitations("[1]: https://x.com", sources)).toBe("[1]: https://x.com");
    expect(linkifyCitations("Escaped \\[1] and \\[1, 2]", sources)).toBe("Escaped \\[1] and \\[1, 2]");
    expect(linkifyCitations("![1](x.png)", sources)).toBe("![1](x.png)");
    expect(linkifyCitations("见 [1, 2]。", sources)).toBe("见 [1](#cite-1)[2](#cite-2)。");
    expect(linkifyCitations("Unknown [9] too", sources)).toBe("Unknown [9](#cite-9) too");
    expect(linkifyCitations("CRLF [1]\r\nnext [2]", sources)).toBe("CRLF [1](#cite-1)\r\nnext [2](#cite-2)");
    expect(linkifyCitations("Keep [1] untouched", [])).toBe("Keep [1] untouched");
    expect(linkifyCitations("Keep [1] untouched", undefined)).toBe("Keep [1] untouched");
  });

  it("renders an inert phantom chip when citation is missing", () => {
    const { container } = withLocale(<Citation n={7} />);
    const chip = screen.getByText("7");
    expect(chip.tagName).toBe("SPAN");
    expect(chip.getAttribute("href")).toBeNull();
    expect(container.querySelector("a")).toBeNull();
  });

  it("opens a preview card with a verified external link and calls onOpen with claim context", () => {
    const onOpen = vi.fn();
    const citation: ChatConversationCitation = {
      n: 1,
      title: "Example domain",
      url: "https://example.com/page",
      domain: "example.com",
      snippet: "A short excerpt from the source.",
      page: 3,
    };
    withLocale(
      <p>
        Claim sentence before the marker
        <Citation
          n={1}
          onClick={(event) => onOpen(citation, { claim: citationClaimContext(event.currentTarget) })}
          preview={{
            title: citation.title,
            url: citation.url,
            domain: citation.domain,
            snippet: citation.snippet,
            page: citation.page,
          }}
        />
      </p>,
    );
    const chip = screen.getByRole("button", { name: /1/ });
    fireEvent.mouseEnter(chip);
    const external = screen.getByRole("link", { name: /Open source/ });
    expect(external.getAttribute("href")).toBe("https://example.com/page");
    expect(screen.getByText("Example domain")).not.toBeNull();
    expect(screen.getByText("example.com")).not.toBeNull();

    fireEvent.click(chip);
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onOpen.mock.calls[0]?.[0]).toEqual(citation);
    expect(onOpen.mock.calls[0]?.[1]?.claim).toContain("Claim sentence before the marker");
  });

  it("never renders a link for non-http schemes", () => {
    withLocale(<Citation n={2} preview={{ title: "Unsafe", url: "javascript:alert(1)" }} />);
    fireEvent.mouseEnter(screen.getByText("2"));
    expect(screen.queryByRole("link")).toBeNull();
  });
});
