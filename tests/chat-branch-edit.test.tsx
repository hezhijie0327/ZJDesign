import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BranchPager } from "../src/chat/BranchPager/index.ts";
import { ContextMeter } from "../src/chat/ContextMeter/index.ts";
import { MessageEditDialog } from "../src/chat/MessageEditDialog/index.ts";
import { RegenerateMenu } from "../src/chat/RegenerateMenu/index.ts";
import { LocaleProvider } from "../src/i18n/index.ts";

const SOURCE_FILES = [
  "src/chat/chatTree.ts",
  "src/chat/BranchPager/BranchPager.tsx",
  "src/chat/BranchPager/index.ts",
  "src/chat/MessageEditDialog/MessageEditDialog.tsx",
  "src/chat/MessageEditDialog/index.ts",
  "src/chat/RegenerateMenu/RegenerateMenu.tsx",
  "src/chat/RegenerateMenu/index.ts",
  "src/chat/ContextMeter/ContextMeter.tsx",
  "src/chat/ContextMeter/index.ts",
];

const ALL_NEW_FILES = [...SOURCE_FILES, "tests/chat-tree.test.ts", "tests/chat-branch-edit.test.tsx"];

function readRepoFile(rel: string): string {
  return readFileSync(resolve(process.cwd(), rel), "utf8");
}

function withLocale(locale: "en" | "zh-CN", ui: ReactElement): ReactElement {
  return (
    <LocaleProvider locale={locale} syncDocumentLang={false}>
      {ui}
    </LocaleProvider>
  );
}

const renderEn = (ui: ReactElement) => render(withLocale("en", ui));

afterEach(() => {
  cleanup();
});

describe("BranchPager", () => {
  it("renders null for count <= 1 and steps within bounds", () => {
    const onChange = vi.fn();
    const single = renderEn(<BranchPager index={0} count={1} onChange={onChange} />);
    expect(single.container.firstElementChild).toBeNull();
    single.unmount();

    const { rerender } = renderEn(<BranchPager index={0} count={2} onChange={onChange} />);
    const group = screen.getByRole("group", { name: "Response versions" });
    expect(group).not.toBeNull();
    expect(screen.getByText("1/2")).not.toBeNull();

    const prev = screen.getByRole("button", { name: "Previous version" }) as HTMLButtonElement;
    const next = screen.getByRole("button", { name: "Next version" }) as HTMLButtonElement;
    expect(prev.disabled).toBe(true);
    expect(next.disabled).toBe(false);
    fireEvent.click(next);
    expect(onChange).toHaveBeenLastCalledWith(1);

    rerender(withLocale("en", <BranchPager index={1} count={2} onChange={onChange} />));
    expect(screen.getByText("2/2")).not.toBeNull();
    const nextAtEnd = screen.getByRole("button", { name: "Next version" }) as HTMLButtonElement;
    const prevAtEnd = screen.getByRole("button", { name: "Previous version" }) as HTMLButtonElement;
    expect(nextAtEnd.disabled).toBe(true);
    expect(prevAtEnd.disabled).toBe(false);
    fireEvent.click(prevAtEnd);
    expect(onChange).toHaveBeenLastCalledWith(0);
  });

  it("respects disabled and clamps displayed index", () => {
    renderEn(<BranchPager index={5} count={3} disabled onChange={() => {}} />);
    expect(screen.getByText("3/3")).not.toBeNull();
    expect((screen.getByRole("button", { name: "Previous version" }) as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByRole("button", { name: "Next version" }) as HTMLButtonElement).disabled).toBe(true);
  });
});

describe("MessageEditDialog", () => {
  it("snapshots initialValue on open only and never clobbers an in-progress draft on streaming rerenders", () => {
    const onOpenChange = vi.fn();
    const onSubmit = vi.fn();
    const { rerender } = renderEn(
      <MessageEditDialog open={false} initialValue="first" onOpenChange={onOpenChange} onSubmit={onSubmit} />,
    );
    expect(screen.queryByRole("dialog")).toBeNull();

    rerender(
      withLocale("en", <MessageEditDialog open initialValue="first" onOpenChange={onOpenChange} onSubmit={onSubmit} />),
    );
    const box = screen.getByRole("textbox") as HTMLTextAreaElement;
    expect(box.value).toBe("first");

    fireEvent.change(box, { target: { value: "draft in progress" } });
    expect(box.value).toBe("draft in progress");

    rerender(
      withLocale(
        "en",
        <MessageEditDialog open initialValue="streamed update" onOpenChange={onOpenChange} onSubmit={onSubmit} />,
      ),
    );
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe("draft in progress");

    rerender(
      withLocale(
        "en",
        <MessageEditDialog
          open={false}
          initialValue="streamed update"
          onOpenChange={onOpenChange}
          onSubmit={onSubmit}
        />,
      ),
    );
    rerender(
      withLocale(
        "en",
        <MessageEditDialog open initialValue="fresh snapshot" onOpenChange={onOpenChange} onSubmit={onSubmit} />,
      ),
    );
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe("fresh snapshot");
  });

  it("awaits onSubmit, closes on resolve, and gates empty drafts and IME Enter", async () => {
    const onOpenChange = vi.fn();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    renderEn(<MessageEditDialog open initialValue="hello" onOpenChange={onOpenChange} onSubmit={onSubmit} />);

    const box = screen.getByRole("textbox");
    const save = screen.getByRole("button", { name: "Save" }) as HTMLButtonElement;

    fireEvent.compositionStart(box);
    fireEvent.keyDown(box, { key: "Enter", metaKey: true });
    expect(onSubmit).not.toHaveBeenCalled();
    fireEvent.compositionEnd(box);

    fireEvent.keyDown(box, { key: "Enter", ctrlKey: true });
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenLastCalledWith("hello", "save");
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));

    fireEvent.change(screen.getByRole("textbox"), { target: { value: "   " } });
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(save.disabled).toBe(true);
  });

  it("keeps the dialog open and surfaces an alert when onSubmit rejects", async () => {
    const onOpenChange = vi.fn();
    const onSubmit = vi.fn().mockRejectedValue(new Error("network down"));
    renderEn(<MessageEditDialog open initialValue="keep me" onOpenChange={onOpenChange} onSubmit={onSubmit} />);

    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    const alert = await screen.findByRole("alert");
    expect(alert.textContent).toBe("network down");
    expect(onOpenChange).not.toHaveBeenCalledWith(false);
    expect(screen.getByRole("dialog")).not.toBeNull();
    expect((screen.getByRole("button", { name: "Save" }) as HTMLButtonElement).disabled).toBe(false);
  });

  it("blocks submit until a custom renderEditor calls registerReady(true)", async () => {
    const onOpenChange = vi.fn();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    renderEn(
      <MessageEditDialog
        open
        initialValue="seed"
        onOpenChange={onOpenChange}
        onSubmit={onSubmit}
        renderEditor={({ value, onChange, registerReady }) => (
          <div>
            <textarea aria-label="Custom surface" value={value} onChange={(e) => onChange(e.target.value)} />
            <button type="button" onClick={() => registerReady(true)}>
              Editor ready
            </button>
          </div>
        )}
      />,
    );

    const save = screen.getByRole("button", { name: "Save" }) as HTMLButtonElement;
    expect(save.disabled).toBe(true);
    fireEvent.click(save);
    expect(onSubmit).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText("Custom surface"), { target: { value: "typed in custom" } });
    expect(save.disabled).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "Editor ready" }));
    expect(save.disabled).toBe(false);
    fireEvent.click(save);
    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith("typed in custom", "save"));
  });

  it("allowResend separates mode save (left outline) and mode resend (primary)", async () => {
    const saveSubmit = vi.fn().mockResolvedValue(undefined);
    const saveOpenChange = vi.fn();
    const first = renderEn(
      <MessageEditDialog
        open
        allowResend
        initialValue="original"
        onOpenChange={saveOpenChange}
        onSubmit={saveSubmit}
        notice="Fork notice"
      />,
    );
    expect(screen.getByText("Fork notice")).not.toBeNull();
    expect(screen.getByRole("button", { name: "Cancel" })).not.toBeNull();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "saved only" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(saveSubmit).toHaveBeenCalledWith("saved only", "save"));
    expect(saveOpenChange).toHaveBeenCalledWith(false);
    first.unmount();

    const resendSubmit = vi.fn().mockResolvedValue(undefined);
    const resendOpenChange = vi.fn();
    renderEn(
      <MessageEditDialog
        open
        allowResend
        initialValue="original"
        onOpenChange={resendOpenChange}
        onSubmit={resendSubmit}
      />,
    );
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "resend body" } });
    fireEvent.click(screen.getByRole("button", { name: "Save and regenerate" }));
    await waitFor(() => expect(resendSubmit).toHaveBeenCalledWith("resend body", "resend"));
    expect(resendOpenChange).toHaveBeenCalledWith(false);
  });

  it("localizes built-in labels under zh-CN", () => {
    render(
      withLocale("zh-CN", <MessageEditDialog open initialValue="hi" onOpenChange={() => {}} onSubmit={() => {}} />),
    );
    expect(screen.getByRole("button", { name: "\u4fdd\u5b58" })).not.toBeNull();
    expect(screen.getByRole("dialog", { name: "\u7f16\u8f91\u6d88\u606f" })).not.toBeNull();
  });
});

describe("RegenerateMenu", () => {
  it("runs immediately on the main icon and opens the menu only from the chevron", async () => {
    const onRegenerate = vi.fn();
    renderEn(<RegenerateMenu onRegenerate={onRegenerate} />);

    fireEvent.click(screen.getByRole("button", { name: "Regenerate" }));
    expect(onRegenerate).toHaveBeenCalledTimes(1);
    expect(onRegenerate.mock.calls[0]).toEqual([]);

    const chevron = screen.getByRole("button", { name: "Regenerate options" });
    expect(chevron.getAttribute("aria-haspopup")).toBe("menu");
    fireEvent.click(chevron);
    expect(onRegenerate).toHaveBeenCalledTimes(1);

    expect(screen.getByRole("menu")).not.toBeNull();
    expect(screen.queryByRole("menuitem", { name: "Try again" })).toBeNull();
    expect(screen.getByRole("menuitem", { name: "Add details" })).not.toBeNull();
    expect(screen.getByRole("menuitem", { name: "More concise" })).not.toBeNull();

    fireEvent.click(screen.getByRole("menuitem", { name: "Add details" }));
    expect(onRegenerate).toHaveBeenCalledTimes(2);
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });

  it("supports custom presets and hides the suggestion row when disabled", () => {
    const onRegenerate = vi.fn();
    renderEn(
      <RegenerateMenu
        onRegenerate={onRegenerate}
        allowCustomInstruction={false}
        presets={[{ id: "shorter", label: "Shorter", instruction: "Write half as long" }]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Regenerate options" }));
    expect(screen.queryByRole("textbox")).toBeNull();
    fireEvent.click(screen.getByRole("menuitem", { name: "Shorter" }));
    expect(onRegenerate).toHaveBeenCalledWith("Write half as long");
  });

  it("submits custom suggestions on Enter while respecting IME composition, and resets on close", async () => {
    const onRegenerate = vi.fn();
    renderEn(<RegenerateMenu onRegenerate={onRegenerate} />);

    fireEvent.click(screen.getByRole("button", { name: "Regenerate options" }));
    const input = screen.getByRole("textbox") as HTMLInputElement;
    const suggestion = "\u8f93\u5165\u7684\u5efa\u8bae";
    fireEvent.change(input, { target: { value: suggestion } });

    fireEvent.compositionStart(input);
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.compositionEnd(input);
    expect(onRegenerate).not.toHaveBeenCalled();

    fireEvent.keyDown(input, { key: "Enter", isComposing: true });
    expect(onRegenerate).not.toHaveBeenCalled();

    fireEvent.keyDown(input, { key: "Enter" });
    expect(onRegenerate).toHaveBeenCalledTimes(1);
    expect(onRegenerate).toHaveBeenCalledWith("\u8f93\u5165\u7684\u5efa\u8bae");
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());

    fireEvent.click(screen.getByRole("button", { name: "Regenerate options" }));
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("");
  });
});

describe("ContextMeter", () => {
  it("returns null for non-positive max and respects hideBelowRatio", () => {
    const zero = renderEn(<ContextMeter used={10} max={0} />);
    expect(zero.container.firstElementChild).toBeNull();
    zero.unmount();

    const negative = renderEn(<ContextMeter used={10} max={-100} />);
    expect(negative.container.firstElementChild).toBeNull();
    negative.unmount();

    const quiet = renderEn(<ContextMeter used={30} max={100} hideBelowRatio={0.5} />);
    expect(quiet.container.firstElementChild).toBeNull();
    quiet.unmount();

    renderEn(<ContextMeter used={60} max={100} hideBelowRatio={0.5} />);
    expect(screen.getByRole("group", { name: "Context" })).not.toBeNull();
    expect(screen.getByText(/60%/)).not.toBeNull();
  });

  it("marks near-limit state with bg-danger, percentage readout, and nearLimit label", () => {
    const { container } = renderEn(<ContextMeter used={9200} max={10000} />);
    expect(screen.getByText(/92%/)).not.toBeNull();
    expect(screen.getByText("Context nearly full")).not.toBeNull();
    expect(container.querySelector(".bg-danger")).not.toBeNull();
  });

  it("renders segment bar and optional breakdown legend with compact token formatting", () => {
    const { rerender } = renderEn(
      <ContextMeter
        used={12400}
        max={100000}
        breakdown={[
          { key: "sys", label: "System", tokens: 2400, tone: "accent" },
          { key: "hist", label: "History", tokens: 10000, tone: "neutral" },
        ]}
      />,
    );
    expect(screen.getByText(/12\.4k\/100k/)).not.toBeNull();
    expect(screen.getByText("System")).not.toBeNull();
    expect(screen.getByText("History")).not.toBeNull();

    rerender(
      withLocale(
        "en",
        <ContextMeter
          used={12400}
          max={100000}
          showBreakdown={false}
          breakdown={[{ key: "sys", label: "System", tokens: 2400 }]}
        />,
      ),
    );
    expect(screen.queryByText("System")).toBeNull();
  });
});

describe("static boundaries", () => {
  it("keeps all created files free of CJK characters", () => {
    for (const rel of ALL_NEW_FILES) {
      const content = readRepoFile(rel);
      expect(content, rel).not.toMatch(/[\u3400-\u9fff\uf900-\ufaff]/);
    }
  });

  it("keeps source files free of static markdown/editor/tiptap dependencies", () => {
    for (const rel of SOURCE_FILES) {
      const content = readRepoFile(rel);
      const specifiers = [
        ...content.matchAll(/\bfrom\s+["']([^"']+)["']/g),
        ...content.matchAll(/\bimport\s*\(\s*["']([^"']+)["']/g),
        ...content.matchAll(/\bimport\s+["']([^"']+)["']/g),
      ].map((match) => match[1] ?? "");

      for (const spec of specifiers) {
        expect(spec, `${rel} specifier ${spec}`).not.toContain("markdown");
        expect(spec, `${rel} specifier ${spec}`).not.toMatch(/editor|tiptap/);
      }
      expect(content).not.toContain('from "../markdown');
      expect(content).not.toContain('from "./markdown');
      expect(content).not.toContain('from "../editor');
    }
  });
});
