import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ChatInterventionItem } from "../src/chat/ChatInterventionBar/ChatInterventionBar.tsx";
import { ChatInterventionBar } from "../src/chat/ChatInterventionBar/ChatInterventionBar.tsx";
import { ChatQueueTray } from "../src/chat/ChatQueueTray/ChatQueueTray.tsx";
import { ChatTodoProgress } from "../src/chat/ChatTodoProgress/ChatTodoProgress.tsx";
import { RunStatusStrip } from "../src/chat/RunStatusStrip/RunStatusStrip.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";

function withLocale(ui: ReactNode) {
  return (
    <LocaleProvider locale="en" storageKey={false} syncDocumentLang={false}>
      {ui}
    </LocaleProvider>
  );
}

afterEach(() => {
  cleanup();
});

describe("ChatQueueTray", () => {
  it("returns null for an empty queue", () => {
    const { container } = render(withLocale(<ChatQueueTray items={[]} />));
    expect(container.firstChild).toBeNull();
  });

  it("renders on opaque paper with text, thumbnails and file chips", () => {
    const { container } = render(
      withLocale(
        <ChatQueueTray
          items={[
            {
              id: "q1",
              text: "Steer the plan toward benchmarks",
              timingLabel: "Merges at next step",
              attachments: [
                { id: "a1", name: "chart.png", thumbnail: "https://example.com/thumb.png" },
                { id: "a2", name: "report.pdf", url: "https://example.com/report.pdf" },
              ],
            },
          ]}
        />,
      ),
    );
    const root = screen.getByRole("group", { name: "Queued messages" });
    expect(root.className).toContain("bg-surface");
    expect(root.className).not.toContain("bg-glass");
    expect(root.className).not.toContain("backdrop-blur");
    expect(root.className).not.toContain("rounded-t-none");
    expect(screen.getByText("Steer the plan toward benchmarks")).not.toBeNull();
    expect(container.querySelector('img[src="https://example.com/thumb.png"]')).not.toBeNull();
    expect(screen.getByText("report.pdf").tagName).toBe("SPAN");
  });

  it("disables send-now while attachments upload, otherwise reports the item id", () => {
    const onSendNow = vi.fn();
    render(
      withLocale(
        <ChatQueueTray
          items={[
            {
              id: "uploading-item",
              text: "Waiting on image",
              attachments: [{ id: "u1", name: "a.png", thumbnail: "https://example.com/a.png", uploading: true }],
            },
            { id: "ready-item", text: "Ready message" },
          ]}
          onSendNow={onSendNow}
        />,
      ),
    );
    const buttons = screen.getAllByRole("button", { name: "Send now" });
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toHaveProperty("disabled", true);
    expect(buttons[1]).toHaveProperty("disabled", false);
    const first = buttons[0];
    const second = buttons[1];
    if (first) fireEvent.click(first);
    expect(onSendNow).not.toHaveBeenCalled();
    if (second) fireEvent.click(second);
    expect(onSendNow).toHaveBeenCalledTimes(1);
    expect(onSendNow).toHaveBeenCalledWith("ready-item");
  });

  it("invokes edit/remove callbacks, honors readOnly, and squares off when stacked", () => {
    const onEdit = vi.fn();
    const onRemove = vi.fn();
    const items = [{ id: "q-9", text: "Queued item" }];

    const { unmount } = render(
      withLocale(<ChatQueueTray attachedTop items={items} onEdit={onEdit} onRemove={onRemove} />),
    );
    const root = screen.getByRole("group", { name: "Queued messages" });
    expect(root.className).toContain("rounded-t-none");
    fireEvent.click(screen.getByRole("button", { name: "Edit queued message" }));
    fireEvent.click(screen.getByRole("button", { name: "Remove from queue" }));
    expect(onEdit).toHaveBeenCalledWith("q-9");
    expect(onRemove).toHaveBeenCalledWith("q-9");
    unmount();

    render(withLocale(<ChatQueueTray readOnly items={items} onEdit={onEdit} onRemove={onRemove} />));
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("ChatInterventionBar", () => {
  const itemA: ChatInterventionItem = { id: "item-a", toolCallId: "tc-a", title: "Tool A" };
  const itemB: ChatInterventionItem = { id: "item-b", toolCallId: "tc-b", title: "Tool B" };

  it("returns null for empty items", () => {
    const { container } = render(withLocale(<ChatInterventionBar items={[]} />));
    expect(container.firstChild).toBeNull();
  });

  it("falls back to the first remaining item when the active item disappears", () => {
    const { rerender } = render(withLocale(<ChatInterventionBar defaultActiveId="item-b" items={[itemA, itemB]} />));
    expect(screen.getByRole("radiogroup", { name: "Tool B" })).not.toBeNull();

    rerender(withLocale(<ChatInterventionBar defaultActiveId="item-b" items={[itemA]} />));
    expect(screen.getByRole("radiogroup", { name: "Tool A" })).not.toBeNull();
    expect(screen.queryByRole("radiogroup", { name: "Tool B" })).toBeNull();
  });

  it("defaults to approve submission and keeps Stop independent", () => {
    const onSubmit = vi.fn();
    const onStop = vi.fn();
    render(withLocale(<ChatInterventionBar items={[itemA]} onStop={onStop} onSubmit={onSubmit} />));

    expect(screen.getByRole("radio", { name: "Approve" }).getAttribute("aria-checked")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "Stop run" }));
    expect(onStop).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Approve" }));
    expect(onSubmit).toHaveBeenCalledWith({
      item: expect.objectContaining({ id: "item-a" }),
      choice: "approve",
    });
  });

  it("focuses the reason input on reject and submits with reason on non-composing Enter", () => {
    const onSubmit = vi.fn();
    render(withLocale(<ChatInterventionBar items={[itemA]} onSubmit={onSubmit} />));

    fireEvent.click(screen.getByRole("radio", { name: "Reject" }));
    expect(screen.getByRole("radio", { name: "Reject" }).getAttribute("aria-checked")).toBe("true");
    const input = screen.getByRole("textbox", { name: "Reject" });
    expect(document.activeElement).toBe(input);

    fireEvent.change(input, { target: { value: "Use a shorter subject line" } });
    fireEvent.keyDown(input, { key: "Enter", isComposing: true });
    expect(onSubmit).not.toHaveBeenCalled();

    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith({
      item: expect.objectContaining({ id: "item-a" }),
      choice: "reject",
      reason: "Use a shorter subject line",
    });
  });

  it("offers batch approval only for an eligible same-batch group without staged edits", () => {
    const onApproveBatch = vi.fn();
    const batchItems: ChatInterventionItem[] = [
      { id: "b1", toolCallId: "tc-1", title: "First call", batchKey: "batch-1", canBatchApprove: true },
      { id: "b2", toolCallId: "tc-2", title: "Second call", batchKey: "batch-1", canBatchApprove: true },
    ];
    const { rerender } = render(withLocale(<ChatInterventionBar items={batchItems} onApproveBatch={onApproveBatch} />));
    fireEvent.click(screen.getByRole("button", { name: "Approve all (2)" }));
    expect(onApproveBatch).toHaveBeenCalledWith(["b1", "b2"]);

    const staged: ChatInterventionItem[] = [
      batchItems[0] as ChatInterventionItem,
      {
        id: "b2",
        toolCallId: "tc-2",
        title: "Second call",
        batchKey: "batch-1",
        canBatchApprove: true,
        hasStagedEdits: true,
      },
    ];
    rerender(withLocale(<ChatInterventionBar items={staged} onApproveBatch={onApproveBatch} />));
    expect(screen.queryByRole("button", { name: /Approve all/ })).toBeNull();

    const split: ChatInterventionItem[] = [
      batchItems[0] as ChatInterventionItem,
      { id: "b2", toolCallId: "tc-2", title: "Second call", batchKey: "batch-2", canBatchApprove: true },
    ];
    rerender(withLocale(<ChatInterventionBar items={split} onApproveBatch={onApproveBatch} />));
    expect(screen.queryByRole("button", { name: /Approve all/ })).toBeNull();
  });

  it("renders a custom form slot instead of the default radiogroup", () => {
    const item: ChatInterventionItem = {
      id: "form-1",
      toolCallId: "tc-form",
      title: "Configure deployment",
      form: <div data-testid="custom-form">Host form controls</div>,
    };
    render(withLocale(<ChatInterventionBar items={[item]} onStop={vi.fn()} onSubmit={vi.fn()} />));
    expect(screen.getByTestId("custom-form")).not.toBeNull();
    expect(screen.queryByRole("radiogroup")).toBeNull();
    expect(screen.queryByRole("button", { name: "Approve" })).toBeNull();
    expect(screen.getByRole("button", { name: "Stop run" })).not.toBeNull();
  });
});

describe("ChatTodoProgress", () => {
  const items = [
    { id: "t1", text: "Collect references", status: "completed" as const },
    { id: "t2", text: "Draft the outline", status: "processing" as const },
    { id: "t3", text: "Polish the summary", status: "todo" as const },
  ];

  it("shows done/total and the processing task, expanding to the full checklist", () => {
    render(withLocale(<ChatTodoProgress items={items} />));
    expect(screen.getByText("1/3")).not.toBeNull();
    expect(screen.getByText("Draft the outline")).not.toBeNull();
    expect(screen.queryByText("Collect references")).toBeNull();

    fireEvent.click(screen.getByRole("button", { expanded: false }));
    expect(screen.getByRole("button", { expanded: true })).not.toBeNull();
    expect(screen.getByText("Collect references").className).toContain("line-through");
    expect(screen.getByText("Polish the summary")).not.toBeNull();
  });

  it("shows the completion message when every task is done", () => {
    render(
      withLocale(
        <ChatTodoProgress
          items={[
            { id: "d1", text: "Step one", status: "completed" },
            { id: "d2", text: "Step two", status: "completed" },
          ]}
        />,
      ),
    );
    expect(screen.getByText("All tasks completed")).not.toBeNull();
    expect(screen.getByText("2/2")).not.toBeNull();
  });
});

describe("RunStatusStrip", () => {
  it("renders on the optical glass lens with phase, compact tokens and cost", () => {
    const { container } = render(
      withLocale(
        <RunStatusStrip
          costLabel="$0.0234"
          phaseLabel="Thinking deeply"
          startedAt={1_700_000_000_000}
          stepCount={4}
          totalTokens={51_000}
        />,
      ),
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.tagName).toBe("DIV");
    expect(root.getAttribute("role")).toBe("status");
    expect(root.className).toContain("bg-glass-strong");
    expect(root.className).toContain("backdrop-blur-glass");
    expect(screen.getByText("Thinking deeply")).not.toBeNull();
    expect(screen.getByText("51.0k")).not.toBeNull();
    expect(screen.getByText("$0.0234")).not.toBeNull();
    expect(screen.getByTitle("4 model calls").textContent).toBe("4");
  });

  it("becomes a button when onClick is provided", () => {
    const onClick = vi.fn();
    render(withLocale(<RunStatusStrip onClick={onClick} phaseLabel="Running tools" />));
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("composer tray static contract", () => {
  const dirs = [
    "src/chat/ChatQueueTray",
    "src/chat/ChatInterventionBar",
    "src/chat/ChatTodoProgress",
    "src/chat/RunStatusStrip",
  ];
  const HAN = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;

  it("ships English-only source with no markdown/editor/tiptap/ai static imports", () => {
    for (const dir of dirs) {
      const absDir = resolve(process.cwd(), dir);
      const files = readdirSync(absDir).filter((name) => name.endsWith(".ts") || name.endsWith(".tsx"));
      const componentFile = `${dir.split("/").at(-1)}.tsx`;
      expect(files).toContain(componentFile);
      for (const file of files) {
        const content = readFileSync(join(absDir, file), "utf8");
        expect(HAN.test(content), `${file} must not contain Han characters`).toBe(false);
        const specifiers = [
          ...Array.from(content.matchAll(/^\s*(?:import|export)\b[\s\S]*?from\s*["']([^"']+)["']/gm)).flatMap((m) =>
            m[1] ? [m[1]] : [],
          ),
          ...Array.from(content.matchAll(/^\s*import\s*["']([^"']+)["']/gm)).flatMap((m) => (m[1] ? [m[1]] : [])),
        ];
        expect(specifiers.length).toBeGreaterThan(0);
        for (const specifier of specifiers) {
          expect(specifier, `${file} import ${specifier}`).not.toContain("markdown");
          expect(specifier, `${file} import ${specifier}`).not.toMatch(/editor|tiptap/);
          expect(specifier.startsWith("./ai") || specifier.startsWith("../ai")).toBe(false);
        }
      }
    }
  });
});
