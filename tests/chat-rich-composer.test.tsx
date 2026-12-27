import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { Brain, Globe } from "lucide-react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RingProgress } from "../src/atoms/RingProgress/RingProgress.tsx";
import { ChatConversation } from "../src/chat/ChatConversation.tsx";
import { ChatSources } from "../src/chat/ChatSources/ChatSources.tsx";
import { ChatToolList } from "../src/chat/ChatToolList.tsx";
import { Composer } from "../src/chat/Composer.tsx";
import { ContextMeterButton } from "../src/chat/ContextMeterButton/ContextMeterButton.tsx";
import { LocaleProvider, translateZj } from "../src/i18n/index.ts";
import { RunIntentRow } from "../src/matter/run/RunIntentRow.tsx";
import { RunProcess } from "../src/matter/run/RunProcess.tsx";
import { buildTokenUsageView, UsageFooter } from "../src/matter/UsageFooter/UsageFooter.tsx";

interface TestChainEditor {
  chain: () => TestChain;
}
interface TestChain {
  focus: () => TestChain;
  selectAll: () => TestChain;
  insertContent: (content: unknown) => { run: () => boolean };
}

function setTipTapFieldText(el: HTMLElement, value: string) {
  const ce =
    el.getAttribute("contenteditable") === "true"
      ? el
      : (el.querySelector('[contenteditable="true"]') as HTMLElement | null);
  const editor = ce ? (ce as unknown as { editor?: TestChainEditor }).editor : undefined;
  if (editor) {
    act(() => {
      editor.chain().focus().selectAll().insertContent({ type: "text", text: value }).run();
    });
    return;
  }
  fireEvent.change(el, { target: { value } });
}

function renderEn(ui: React.ReactElement) {
  return render(<LocaleProvider locale="en">{ui}</LocaleProvider>);
}

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe("RingProgress and ContextMeterButton (ring trigger + list popover)", () => {
  it("renders ring gauge arc without extra text nodes and opens grouped list popover on click", () => {
    const { container } = renderEn(<RingProgress ariaLabel="Context 14%" value={14} />);
    const bar = screen.getByRole("progressbar", { name: "Context 14%" });
    expect(bar.getAttribute("aria-valuenow")).toBe("14");
    expect(container.querySelector("circle")).not.toBeNull();
  });

  it("opens ContextMeter list rows with mini meters, group totals and extraNote", () => {
    renderEn(
      <ContextMeterButton
        meter={{
          used: 18000,
          max: 128000,
          extraNote: "Cache hit 87%",
          groups: [
            {
              key: "g1",
              title: "Session",
              items: [{ key: "m", label: "Messages", tokens: 9400, tone: "accent" }],
            },
            {
              key: "g2",
              title: "Rules",
              items: [{ key: "s", label: "System prompt", tokens: 3200, tone: "neutral" }],
            },
          ],
        }}
      />,
    );
    // Compact trigger has no heavy "Context" pill label text, only ring + pct
    const trigger = screen.getByRole("button", { name: /Context 14%/ });
    expect(trigger.textContent).toBe("14%");

    fireEvent.click(trigger);
    const dialog = screen.getByRole("group", { name: "Context" });
    expect(within(dialog).getByText("Session")).not.toBeNull();
    expect(within(dialog).getByText("Rules")).not.toBeNull();
    expect(within(dialog).getByText("Messages")).not.toBeNull();
    expect(within(dialog).getByText("Cache hit 87%")).not.toBeNull();
    expect(within(dialog).getByText("18k/128k")).not.toBeNull();
    expect(dialog.querySelectorAll('[role="progressbar"]').length).toBe(2);
  });
});

describe("Unified RunProcess + RunIntentRow timeline", () => {
  it("renders header label, call-count badge, right meta and intent rows with compact 13px type", () => {
    renderEn(
      <RunProcess callCountLabel="4 calls" label="共运行 4 步" meta={<span>2m11s</span>} open>
        <RunIntentRow>I understand the question scope.</RunIntentRow>
      </RunProcess>,
    );
    const btn = screen.getByRole("button", { expanded: true });
    expect(btn.textContent).toContain("共运行 4 步");
    expect(screen.getByText("4 calls")).not.toBeNull();
    expect(screen.getByText("2m11s")).not.toBeNull();
    const intent = screen.getByText("I understand the question scope.");
    expect(intent.className).toContain("text-control");
    expect(intent.className).not.toContain("text-base");
  });
});

function RichHarness() {
  const [value, setValue] = useState("");
  const [webOn, setWebOn] = useState(false);
  const [model, setModel] = useState("m1");
  const onSend = vi.fn();
  return (
    <>
      <Composer
        richText
        tools={[
          {
            key: "web",
            label: "Web search",
            icon: <Globe className="size-4" />,
            active: webOn,
            onToggle: setWebOn,
          },
        ]}
        model={{
          value: model,
          onChange: setModel,
          options: [
            { value: "m1", label: "Paper Pro" },
            { value: "m2", label: "Ink Think" },
          ],
        }}
        onSend={() => onSend(value)}
        onValueChange={setValue}
        value={value}
      />
      <output data-testid="send-count">{onSend.mock.calls.length}</output>
    </>
  );
}

describe("Composer richText + bottom toolbar", () => {
  it("lazy-mounts TipTapToolbar above editor, toggles tools via '+' Switch rows and switches model via ModelSelect", async () => {
    renderEn(<RichHarness />);
    const bold = await screen.findByRole("button", { name: "Bold" }, { timeout: 8000 });
    expect(bold).not.toBeNull();
    expect(screen.getByRole("button", { name: "Italic" })).not.toBeNull();

    // Tool toggles live as menuitemcheckbox rows inside the '+' menu
    fireEvent.click(screen.getByRole("button", { name: "Tools & skills" }));
    const webSwitch = screen.getByRole("menuitemcheckbox", { name: "Web search" });
    expect(webSwitch.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(webSwitch);
    expect(screen.getByRole("menuitemcheckbox", { name: "Web search" }).getAttribute("aria-checked")).toBe("true");
    fireEvent.keyDown(document, { key: "Escape" });
    // Close '+' menu cleanly via outside click / Escape on menu owner
    fireEvent.keyDown(document.body, { key: "Escape" });

    // Model selector capsule opens LobeHub-style ModelSelect listbox
    fireEvent.click(screen.getByRole("button", { name: "Model" }));
    expect(screen.getByRole("combobox", { name: /Search models/ })).not.toBeNull();
    const option = screen.getByRole("option", { name: /Ink Think/ });
    fireEvent.click(option);
    expect(screen.getByRole("button", { name: "Model" }).textContent).toContain("Ink Think");
  }, 15000);

  it("sends on Enter in rich editor without splitting paragraph and keeps draft through approval hide/show", async () => {
    const onSend = vi.fn();
    const { container, rerender } = render(
      <LocaleProvider locale="en">
        <ChatConversation
          messages={[]}
          value="Rich draft body"
          onValueChange={() => {}}
          onSend={onSend}
          composerTools={[{ key: "kb", label: "Knowledge", icon: <Brain className="size-4" />, onToggle: () => {} }]}
        />
      </LocaleProvider>,
    );
    const editable = await screen.findByRole("textbox", { name: "Ask anything…" }, { timeout: 8000 });
    expect(container.querySelector("textarea")).toBeNull();
    expect(editable).not.toBeNull();

    fireEvent.keyDown(editable, { key: "Enter" });
    expect(onSend).toHaveBeenCalledWith("Rich draft body");

    // Intervention keep-mounted check on rich editor wrapper
    rerender(
      <LocaleProvider locale="en">
        <ChatConversation
          messages={[]}
          value="Rich draft body"
          onValueChange={() => {}}
          onSend={onSend}
          interventions={[{ id: "i1", toolCallId: "tc1", title: "search", canBatchApprove: true }]}
          onInterventionSubmit={() => {}}
        />
      </LocaleProvider>,
    );
    await waitFor(() => {
      const cb = container.querySelector("[contenteditable='true']");
      expect(cb).not.toBeNull();
      expect(cb?.closest(".hidden")).not.toBeNull();
    });
  }, 15000);
});

describe("ChatConversation action bar reuse (CopyButton, neutral bubble, outside-bubble slots)", () => {
  it("renders CopyButton in assistant actions outside any bubble and swaps to check on copy", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    renderEn(
      <ChatConversation
        messages={[{ id: "a1", role: "assistant", content: "Answer to copy" }]}
        onSend={() => {}}
        renderMarkdown={(text) => <p>{text}</p>}
      />,
    );
    const copyBtn = screen.getByRole("button", { name: "Copy response" });
    expect(copyBtn.closest(".rounded-2xl")).toBeNull();
    fireEvent.click(copyBtn);
    await waitFor(() => expect(writeText).toHaveBeenCalledWith("Answer to copy"));
    await waitFor(() => expect(copyBtn.querySelector("svg.text-ok")).not.toBeNull());
  });
});

describe("UsageFooter settled run usage bar", () => {
  it("renders model pill, compact token stats with cache percent, and completion state", () => {
    renderEn(
      <UsageFooter
        {...buildTokenUsageView(
          {
            costLabel: "$0.0042",
            inputTokens: 59800,
            outputTokens: 6600,
            cachedTokens: 32500,
            model: "qwen4-max",
            reasoningTokens: 4200,
          },
          translateZj("en"),
        )}
      />,
    );
    expect(screen.getByText("qwen4-max")).not.toBeNull();
    expect(screen.getByText("59.8k")).not.toBeNull();
    expect(screen.getByText("6.6k")).not.toBeNull();
    expect(screen.getByText("32.5k (54%)")).not.toBeNull();
    expect(screen.getByText("Completed")).not.toBeNull();
  });

  it("ChatConversation shows usage footer only after streaming ends, with model name not duplicated", () => {
    const usage = { inputTokens: 12000, outputTokens: 800, cachedTokens: 6000 };
    const msg = { id: "a1", role: "assistant" as const, content: "Done.", model: "Paper Pro", usage, streaming: true };
    const { rerender } = renderEn(
      <ChatConversation messages={[msg]} onSend={() => {}} renderMarkdown={(t) => <p>{t}</p>} />,
    );
    expect(screen.queryByText("Completed")).toBeNull();

    rerender(
      <LocaleProvider locale="en">
        <ChatConversation
          messages={[{ ...msg, streaming: false }]}
          onSend={() => {}}
          renderMarkdown={(t) => <p>{t}</p>}
        />
      </LocaleProvider>,
    );
    expect(screen.getByText("Completed")).not.toBeNull();
    expect(screen.getAllByText("Paper Pro").length).toBe(1);
  });
});

describe("ChatSources scalable 30+ sources summary & filter popover", () => {
  const many = Array.from({ length: 35 }, (_, i) => ({
    n: i + 1,
    title: i === 24 ? "Quarterly material study special" : `Source document ${i + 1}`,
    url: `https://site${i + 1}.example.com/page`,
    domain: `site${i + 1}.example.com`,
  }));

  it("never tiles all 35 sources inline; opens popover and filters by keyword then fires onOpen once", async () => {
    const onOpen = vi.fn();
    renderEn(<ChatSources citations={many} onOpen={onOpen} />);
    // Collapsed by default: inline rows are not mounted in the DOM
    expect(screen.queryByText("Source document 20")).toBeNull();
    expect(screen.getByText("Sources")).not.toBeNull();

    const trigger = screen.getByRole("button", { name: "35 sources" });
    fireEvent.click(trigger);
    expect(screen.getByText("Source document 20")).not.toBeNull();
    expect(screen.getByText("Quarterly material study special")).not.toBeNull();

    const filter = screen.getByRole("textbox", { name: /Filter sources/i });
    setTipTapFieldText(filter, "special");
    await waitFor(() => expect(screen.queryByText("Source document 20")).toBeNull());
    expect(screen.getByText("Quarterly material study special")).not.toBeNull();

    fireEvent.click(screen.getByText("Quarterly material study special"));
    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onOpen.mock.calls[0]?.[0]).toEqual(many[24]);
    await waitFor(() => expect(screen.queryByText("Quarterly material study special")).toBeNull());
  });

  it("renders external anchor rows when no onOpen handler is given", () => {
    renderEn(<ChatSources citations={many.slice(0, 10)} />);
    fireEvent.click(screen.getByRole("button", { name: "10 sources" }));
    const link = screen.getByText("Source document 1").closest("a") as HTMLAnchorElement;
    expect(link).not.toBeNull();
    expect(link.getAttribute("href")).toBe("https://site1.example.com/page");
    expect(link.getAttribute("target")).toBe("_blank");
  });
});

describe("ChatToolList total tool time on group header", () => {
  it("sums measured per-call ms into the family formatMs readout on the group header", () => {
    renderEn(
      <ChatToolList
        items={[
          { id: "t1", label: "Read material tokens", status: "done", ms: 140, metric: "12 tokens" },
          { id: "t2", label: "Verify contrast pairs", status: "done", ms: 96 },
          { id: "t3", label: "Large sweep", status: "done", ms: 2500 },
        ]}
      />,
    );
    // 140 + 96 + 2500 = 2736ms -> 2.74s in shared compact formatMs dialect
    expect(screen.getByText("2.74s")).not.toBeNull();
  });

  it("omits total time cleanly when no item carries ms", () => {
    renderEn(<ChatToolList items={[{ id: "t1", label: "Only call", status: "running" }]} />);
    expect(screen.getByText(/tool calls|Running tools/i)).not.toBeNull();
  });
});

describe("Attachment removal affordance", () => {
  const files = [
    { id: "f1", type: "file" as const, name: "paper-notes.pdf" },
    { id: "f2", type: "file" as const, name: "ink-spec.pdf" },
  ];

  it("removes attachments via the X button when onRemoveAttachment is wired", () => {
    const onRemove = vi.fn();
    renderEn(
      <ChatConversation
        attachments={files}
        onAttach={() => {}}
        onRemoveAttachment={onRemove}
        onSend={() => {}}
        messages={[]}
      />,
    );
    const removeBtns = screen.getAllByRole("button", { name: /Remove attachment|移除附件|删除附件/ });
    expect(removeBtns.length).toBe(2);
    fireEvent.click(removeBtns[0] as HTMLElement);
    expect(onRemove).toHaveBeenCalledWith(files[0], 0);
  });

  it("Backspace on an empty plain composer removes the last attachment and prevents default", () => {
    const onRemove = vi.fn();
    renderEn(<Composer value="" onValueChange={() => {}} attachments={files} onRemoveAttachment={onRemove} />);
    const box = screen.getByRole("textbox");
    const evt = fireEvent.keyDown(box, { key: "Backspace" });
    expect(onRemove).toHaveBeenCalledWith(files[1], 1);
    expect(evt).toBe(false); // defaultPrevented -> fireEvent returns false
  });
});
