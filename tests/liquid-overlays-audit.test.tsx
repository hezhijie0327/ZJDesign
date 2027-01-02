import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import type { ReactElement } from "react";
import { useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { MirrorView } from "../src/ai/mirror/mirrorParts.tsx";
import { SessionMenu } from "../src/ai/mirror/SessionMenu.tsx";
import type { ChatInterventionItem } from "../src/chat/ChatInterventionBar/ChatInterventionBar.tsx";
import { ChatInterventionBar } from "../src/chat/ChatInterventionBar/ChatInterventionBar.tsx";
import { ChatSessionList } from "../src/chat/ChatSessionList.tsx";
import { ModelSelect } from "../src/chat/ModelSelect/ModelSelect.tsx";
import { ColorPicker } from "../src/elements/ColorPicker/ColorPicker.tsx";
import { ContextMenu } from "../src/elements/ContextMenu/ContextMenu.tsx";
import { DatePicker } from "../src/elements/DatePicker/DatePicker.tsx";
import { FloatPanel } from "../src/elements/FloatPanel/FloatPanel.tsx";
import { ImageSelect } from "../src/elements/ImageSelect/ImageSelect.tsx";
import { LanguageToggle } from "../src/elements/LanguageToggle/LanguageToggle.tsx";
import { MobileMenu } from "../src/elements/MobileMenu/MobileMenu.tsx";
import { Modal } from "../src/elements/Modal/Modal.tsx";
import { SearchBox } from "../src/elements/SearchBox/SearchBox.tsx";
import { Tooltip } from "../src/elements/Tooltip/Tooltip.tsx";
import { LocaleProvider } from "../src/i18n/context.tsx";

function renderEn(ui: ReactElement) {
  return render(<LocaleProvider locale="en">{ui}</LocaleProvider>);
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("overlayStack Escape IME and local-marker skips", () => {
  it("skips IME composition Escape and [data-zjs-escape-local] targets while unmarked Escape closes Modal", () => {
    const onModalClose = vi.fn();
    const localEscape = vi.fn();
    renderEn(
      <Modal open label="Outer modal" onClose={onModalClose}>
        <div data-zjs-escape-local="">
          <input
            aria-label="Local field"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                localEscape();
              }
            }}
          />
        </div>
        <button type="button">Unmarked action</button>
      </Modal>,
    );

    fireEvent.keyDown(screen.getByRole("textbox", { name: "Local field" }), { key: "Escape" });
    expect(localEscape).toHaveBeenCalledTimes(1);
    expect(onModalClose).not.toHaveBeenCalled();

    const unmarked = screen.getByRole("button", { name: "Unmarked action" });
    fireEvent.keyDown(unmarked, { key: "Escape", isComposing: true });
    expect(onModalClose).not.toHaveBeenCalled();
    fireEvent.keyDown(unmarked, { key: "Escape", keyCode: 229 });
    expect(onModalClose).not.toHaveBeenCalled();

    fireEvent.keyDown(unmarked, { key: "Escape" });
    expect(onModalClose).toHaveBeenCalledTimes(1);
  });

  it("Tooltip open inside Modal consumes first Escape locally; closed Tooltip lets second Escape close Modal", () => {
    vi.useFakeTimers();
    const onModalClose = vi.fn();
    renderEn(
      <Modal open label="Host dialog" onClose={onModalClose}>
        <Tooltip content="Hint bubble">
          <button type="button">Tip trigger</button>
        </Tooltip>
      </Modal>,
    );

    const trigger = screen.getByRole("button", { name: "Tip trigger" });
    fireEvent.focusIn(trigger);
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(document.querySelector('[role="tooltip"]')).not.toBeNull();
    expect(trigger.closest("[data-zjs-escape-local]")).not.toBeNull();

    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(trigger.closest("[data-zjs-escape-local]")).toBeNull();
    expect(onModalClose).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(document.querySelector('[role="tooltip"]')).toBeNull();

    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(onModalClose).toHaveBeenCalledTimes(1);
  });

  it("FloatPanel with onEscape calls local Escape inside panel without closing enclosing Modal", () => {
    const onPanelEscape = vi.fn();
    const onModalClose = vi.fn();
    renderEn(
      <Modal open label="Float host" onClose={onModalClose}>
        <FloatPanel
          panel={{ x: 0, y: 0, w: 200 }}
          keep={() => {}}
          closeSoon={() => {}}
          onEscape={onPanelEscape}
          tabIndex={0}
        >
          <button type="button">Panel inner</button>
        </FloatPanel>
      </Modal>,
    );
    const inner = screen.getByRole("button", { name: "Panel inner" });
    inner.focus();
    fireEvent.keyDown(inner, { key: "Escape" });
    expect(onPanelEscape).toHaveBeenCalledTimes(1);
    expect(onModalClose).not.toHaveBeenCalled();
  });

  it("MobileMenu inside Modal closes once on Escape via overlay stack without closing Modal", () => {
    const onMenuClose = vi.fn();
    const onModalClose = vi.fn();
    renderEn(
      <Modal open label="Menu host" onClose={onModalClose}>
        <MobileMenu open onClose={onMenuClose}>
          <a href="#item">Item</a>
        </MobileMenu>
      </Modal>,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onMenuClose).toHaveBeenCalledTimes(1);
    expect(onModalClose).not.toHaveBeenCalled();
  });
});

describe("SearchBox suggestion combobox semantics and keyboard", () => {
  it("switches to combobox when suggestions exist, drives ArrowDown/ArrowUp wrap and Enter pick, and stays searchbox without suggestions", () => {
    const onChange = vi.fn();
    const onSuggestionSelect = vi.fn();
    const onSubmit = vi.fn();
    const suggestions = [
      { label: "beta", value: "beta" },
      { label: "gamma", value: "gamma" },
    ];
    const { container, rerender } = renderEn(
      <SearchBox
        label="Query"
        listboxId="sb-list"
        onChange={onChange}
        onSubmit={onSubmit}
        onSuggestionSelect={onSuggestionSelect}
        suggestions={suggestions}
        value="b"
      />,
    );

    const combobox = screen.getByRole("combobox", { name: "Query" });
    expect(combobox.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("searchbox")).toBeNull();

    const editable = container.querySelector('[contenteditable="true"]') as HTMLElement;
    fireEvent.focusIn(editable);
    expect(combobox.getAttribute("aria-expanded")).toBe("true");
    expect(combobox.getAttribute("aria-controls")).toBe("sb-list");
    expect(screen.getByRole("listbox").id).toBe("sb-list");
    expect(combobox.getAttribute("aria-activedescendant")).toBeNull();

    fireEvent.keyDown(editable, { key: "ArrowDown" });
    expect(combobox.getAttribute("aria-activedescendant")).toBe("sb-list-0");
    expect(document.getElementById("sb-list-0")?.getAttribute("aria-selected")).toBe("true");

    fireEvent.keyDown(editable, { key: "ArrowUp" });
    expect(combobox.getAttribute("aria-activedescendant")).toBe("sb-list-1");

    fireEvent.keyDown(editable, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("gamma");
    expect(onSuggestionSelect).toHaveBeenCalledWith(suggestions[1]);
    expect(onSubmit).not.toHaveBeenCalled();
    expect(combobox.getAttribute("aria-expanded")).toBe("false");
    expect(combobox.getAttribute("aria-activedescendant")).toBeNull();

    // Plain Enter with no active option keeps onSubmit behavior.
    fireEvent.focusIn(editable);
    expect(combobox.getAttribute("aria-expanded")).toBe("true");
    fireEvent.keyDown(editable, { key: "Enter" });
    expect(onSubmit).toHaveBeenCalledWith("b");

    rerender(
      <LocaleProvider locale="en">
        <SearchBox label="Plain" onChange={() => {}} value="" />
      </LocaleProvider>,
    );
    expect(screen.getByRole("searchbox", { name: "Plain" })).toBeTruthy();
    expect(screen.queryByRole("combobox")).toBeNull();
  });
});

describe("DatePicker roving grid keyboard and Popover focusOnOpen", () => {
  it("keeps a single day Tab stop on selected day, moves focus with Arrow keys and clamps in grid", () => {
    renderEn(<DatePicker defaultValue="2026-12-15" label="Day" />);
    fireEvent.click(screen.getByRole("button", { name: "Day" }));

    const dialog = screen.getByRole("dialog", { name: "Day" });
    expect(dialog.contains(document.activeElement)).toBe(true);

    const dayCells = Array.from(dialog.querySelectorAll<HTMLButtonElement>("button[data-date]"));
    const tabStops = dayCells.filter((cell) => cell.getAttribute("tabindex") === "0");
    expect(tabStops.map((cell) => cell.getAttribute("data-date"))).toEqual(["2026-12-15"]);

    const day15 = within(dialog).getByRole("button", { name: "15" });
    const day16 = within(dialog).getByRole("button", { name: "16" });
    const day23 = within(dialog).getByRole("button", { name: "23" });
    expect(day15.getAttribute("tabindex")).toBe("0");
    expect(day16.getAttribute("tabindex")).toBe("-1");

    day15.focus();
    fireEvent.keyDown(day15, { key: "ArrowRight" });
    expect(document.activeElement).toBe(day16);
    fireEvent.keyDown(day16, { key: "ArrowDown" });
    expect(document.activeElement).toBe(day23);
    fireEvent.keyDown(day23, { key: "End" });
    expect((document.activeElement as HTMLElement).getAttribute("data-date")).toBe("2026-12-26");
    fireEvent.keyDown(document.activeElement as HTMLElement, { key: "Home" });
    expect((document.activeElement as HTMLElement).getAttribute("data-date")).toBe("2026-12-20");
  });
});

describe("ChatInterventionBar keyed per-item state and continuous indicators", () => {
  const itemA: ChatInterventionItem = { id: "a", toolCallId: "tc-a", title: "Alpha tool" };
  const itemB: ChatInterventionItem = { id: "b", toolCallId: "tc-b", title: "Beta tool" };

  it("never renders previous item reason on controlled activeId switch and keeps radio dot mounted", () => {
    const { rerender } = renderEn(<ChatInterventionBar items={[itemA, itemB]} onSubmit={() => {}} />);

    fireEvent.click(screen.getByRole("radio", { name: "Reject" }));
    const reasonInput = screen.getByRole("textbox", { name: "Reject" }) as HTMLInputElement;
    fireEvent.change(reasonInput, { target: { value: "Alpha-only reason" } });
    expect((screen.getByRole("textbox", { name: "Reject" }) as HTMLInputElement).value).toBe("Alpha-only reason");

    rerender(
      <LocaleProvider locale="en">
        <ChatInterventionBar activeId="b" items={[itemA, itemB]} onSubmit={() => {}} />
      </LocaleProvider>,
    );

    expect(screen.getByRole("radiogroup", { name: "Beta tool" })).toBeTruthy();
    expect(screen.queryByDisplayValue("Alpha-only reason")).toBeNull();
    expect(screen.queryByRole("textbox", { name: "Reject" })).toBeNull();
    expect(screen.getByRole("radio", { name: "Approve" }).getAttribute("aria-checked")).toBe("true");

    // Radio dot span stays mounted in every radio (only scale/opacity classes change).
    for (const radio of screen.getAllByRole("radio")) {
      const dot = radio.querySelector(".size-1\\.5");
      expect(dot).not.toBeNull();
      expect(dot?.className).toContain("transition-");
    }
  });

  it("tabs use constant font-medium weight and support Home/End keys", () => {
    renderEn(<ChatInterventionBar items={[itemA, itemB]} onSubmit={() => {}} />);
    const tabs = screen.getAllByRole("tab");
    for (const tab of tabs) expect(tab.className).toContain("font-medium");

    const firstTab = tabs[0] as HTMLElement;
    firstTab.focus();
    fireEvent.keyDown(screen.getByRole("tablist"), { key: "End" });
    expect(screen.getByRole("tab", { name: "Beta tool" }).getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Beta tool" }));

    fireEvent.keyDown(screen.getByRole("tablist"), { key: "Home" });
    expect(screen.getByRole("tab", { name: "Alpha tool" }).getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Alpha tool" }));
  });
});

describe("ChatSessionList local Escape inside Modal and constant row geometry", () => {
  it("cancels rename on Escape without closing enclosing Modal and keeps outer li box classes constant", () => {
    const onModalClose = vi.fn();
    const onRename = vi.fn();
    renderEn(
      <Modal open label="Sessions modal" onClose={onModalClose}>
        <ChatSessionList
          sessions={[{ id: "s1", title: "Alpha session" }]}
          activeId="s1"
          onSelect={() => {}}
          onRename={onRename}
        />
      </Modal>,
    );

    const rowBefore = screen.getByText("Alpha session").closest("li") as HTMLElement;
    expect(rowBefore.className).toContain("px-1.5");
    expect(rowBefore.className).toContain("py-1");

    fireEvent.click(screen.getByRole("button", { name: "Rename" }));
    const editorNow = screen.getByRole("textbox", { name: "Rename" });
    fireEvent.change(editorNow, { target: { value: "Draft that should be discarded" } });

    const rowDuring = screen.getByRole("textbox", { name: "Rename" }).closest("li") as HTMLElement;
    expect(rowDuring.className).toContain("px-1.5");
    expect(rowDuring.className).toContain("py-1");
    expect(rowDuring.querySelector("[data-zjs-escape-local]")).not.toBeNull();

    // Re-query synchronously inside the key event in case lazy TipTap swapped the fallback surface.
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Rename" }), { key: "Escape" });
    expect(onRename).not.toHaveBeenCalled();
    expect(screen.queryByRole("textbox", { name: "Rename" })).toBeNull();
    expect(onModalClose).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog", { name: "Sessions modal" })).toBeTruthy();
  });
});

describe("ModelSelect keyboard wrap and Escape query reset", () => {
  const options = [
    { value: "m1", label: "Alpha" },
    { value: "m2", label: "Beta", disabled: true },
    { value: "m3", label: "Gamma" },
  ];

  it("skips disabled options on Arrow keys and resets query on stack Escape so reopen is clean", async () => {
    renderEn(<ModelSelect onChange={() => {}} options={options} value="m1" />);
    fireEvent.click(screen.getByRole("button", { name: "Model" }));

    const listbox = screen.getByRole("listbox");
    fireEvent.keyDown(listbox, { key: "ArrowDown" });
    const combo = screen.getByRole("combobox", { name: /Search models/ });
    expect(combo.getAttribute("aria-activedescendant")?.endsWith("-opt-2")).toBe(true);

    // Narrow query to Gamma alone via real TipTap paste, then Escape via overlay stack closes and resets query.
    await waitFor(() => {
      const box = screen.getByRole("textbox", { name: /Search models/ });
      expect(box.getAttribute("contenteditable")).toBe("true");
    });
    const box = screen.getByRole("textbox", { name: /Search models/ });
    fireEvent.paste(box, {
      clipboardData: { getData: (t: string) => (t === "text/plain" ? "Gamma" : ""), types: ["text/plain"] },
    });
    expect(screen.getAllByRole("option")).toHaveLength(1);

    fireEvent.keyDown(box, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Model" }).getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(screen.getByRole("button", { name: "Model" }));
    expect(screen.getAllByRole("option")).toHaveLength(3);
  });

  it("never hangs or picks when every option is disabled", () => {
    const onChange = vi.fn();
    renderEn(<ModelSelect onChange={onChange} options={options.map((o) => ({ ...o, disabled: true }))} value="m1" />);
    fireEvent.click(screen.getByRole("button", { name: "Model" }));
    const listbox = screen.getByRole("listbox");
    for (let i = 0; i < 6; i++) {
      fireEvent.keyDown(listbox, { key: "ArrowDown" });
      fireEvent.keyDown(listbox, { key: "ArrowUp" });
    }
    fireEvent.keyDown(listbox, { key: "Enter" });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("supports non-searchable Arrow navigation from trigger keyboard events", () => {
    const onChange = vi.fn();
    renderEn(<ModelSelect onChange={onChange} options={options} searchable={false} value="m1" />);
    const trigger = screen.getByRole("button", { name: "Model" });
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(screen.getByRole("listbox")).toBeTruthy();
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(trigger, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("m3");
  });
});

describe("ContextMenu inner scroll vs outside scroll", () => {
  it("ignores scroll inside menu and closes on scroll outside menu", () => {
    render(
      <ContextMenu items={Array.from({ length: 30 }, (_, i) => ({ id: `i${i}`, label: `Item ${i}` }))}>
        <div>Context target</div>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByText("Context target"), { clientX: 20, clientY: 20 });
    const menu = screen.getByRole("menu");
    expect(menu.className).toContain("max-h-[min(24rem,calc(100dvh-1rem))]");
    expect(menu.className).toContain("overflow-y-auto");

    fireEvent.scroll(menu);
    const firstItem = screen.getByRole("menuitem", { name: "Item 0" });
    fireEvent.scroll(firstItem);
    expect(screen.getByRole("menu").className).not.toContain("animate-glass-out");

    fireEvent.scroll(document.body);
    expect(screen.getByRole("menu").className).toContain("animate-glass-out");
  });
});

describe("ColorPicker hex truth and ImageSelect clear slot geometry", () => {
  it("marks invalid controlled hex invalid even before hexDraft edits and valid token valid", () => {
    const { rerender } = renderEn(
      <ColorPicker colors={[{ color: "#875b06", name: "Gold" }]} label="Color" value="not-a-color" />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Color" }));
    const dialog = screen.getByRole("dialog", { name: "Color" });
    const hexInput = within(dialog).getByRole("textbox", { name: "Color" }) as HTMLInputElement;
    expect(hexInput.value).toBe("not-a-color");
    expect(hexInput.getAttribute("aria-invalid")).toBe("true");
    expect(dialog.querySelector("svg.lucide-check")).toBeNull();

    rerender(
      <LocaleProvider locale="en">
        <ColorPicker colors={[{ color: "#875b06", name: "Gold" }]} label="Color" value="#875b06" />
      </LocaleProvider>,
    );
    expect(hexInput.getAttribute("aria-invalid")).toBeNull();
    expect(dialog.querySelector("svg.lucide-check")).not.toBeNull();
  });

  it("reserves the constant trailing clear slot without extra buttons", () => {
    const { container } = renderEn(<ImageSelect label="Image" options={["/one.png"]} />);
    const slot = container.querySelector("span.inline-flex.size-7.shrink-0") as HTMLElement;
    expect(slot).not.toBeNull();
    expect(screen.queryByRole("button", { name: "Clear" })).toBeNull();
    const buttonsBefore = container.querySelectorAll("button").length;

    fireEvent.click(screen.getByRole("radio"));
    const clearBtn = screen.getByRole("button", { name: "Clear" });
    expect(clearBtn.parentElement).toBe(slot);
    expect(container.querySelector("span.inline-flex.size-7.shrink-0")).toBe(slot);
    expect(container.querySelectorAll("button").length).toBe(buttonsBefore + 1);
  });
});

describe("SessionMenu and LanguageToggle Check indicator continuity", () => {
  it("keeps the same Check svg node mounted across selection changes", () => {
    const langOptions = [
      { value: "en", label: "English" },
      { value: "zh", label: "Chinese" },
    ];
    const { rerender } = renderEn(
      <LanguageToggle label="Language" options={langOptions} value="en" onValueChange={() => {}} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Language" }));
    const checksBefore = Array.from(document.querySelectorAll("svg.lucide-check"));
    expect(checksBefore).toHaveLength(2);
    expect(checksBefore[0]?.getAttribute("class")).toContain("opacity-100");
    expect(checksBefore[1]?.getAttribute("class")).toContain("opacity-0");

    rerender(
      <LocaleProvider locale="en">
        <LanguageToggle label="Language" options={langOptions} value="zh" onValueChange={() => {}} />
      </LocaleProvider>,
    );
    const checksAfter = Array.from(document.querySelectorAll("svg.lucide-check"));
    expect(checksAfter[0]).toBe(checksBefore[0]);
    expect(checksAfter[1]).toBe(checksBefore[1]);
    expect(checksAfter[0]?.getAttribute("class")).toContain("opacity-0");
    expect(checksAfter[1]?.getAttribute("class")).toContain("opacity-100");
  });

  it("SessionList keeps a constant trailing check slot on session rows", () => {
    const view = (title: string): MirrorView => ({
      url: "https://example.com",
      title,
      img: "",
      w: 1280,
      h: 800,
      tabs: [{ index: 0, url: "https://example.com", title, active: true }],
    });
    renderEn(
      <SessionMenu
        entries={[
          ["lead", view("Main page")],
          ["sub", view("Sub page")],
        ]}
        activeId="lead"
        onPick={() => {}}
        open
        onOpenChange={() => {}}
      />,
    );
    const checks = Array.from(document.querySelectorAll("svg.lucide-check"));
    expect(checks).toHaveLength(2);
    expect(checks[0]?.getAttribute("class")).toContain("opacity-100");
    expect(checks[1]?.getAttribute("class")).toContain("opacity-0");
  });
});

function EscapeDraftHarness() {
  const [draft, setDraft] = useState("abc");
  return (
    <div data-zjs-escape-local="">
      <input
        aria-label="Draft"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && !e.nativeEvent.isComposing) {
            e.stopPropagation();
            setDraft("");
          }
        }}
      />
    </div>
  );
}

describe("Stateful local Escape harness check", () => {
  it("keeps marked controlled input mounted across its own Escape without closing parent", () => {
    const onModalClose = vi.fn();
    renderEn(
      <Modal open label="Harness modal" onClose={onModalClose}>
        <EscapeDraftHarness />
      </Modal>,
    );
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Draft" }), { key: "Escape" });
    expect((screen.getByRole("textbox", { name: "Draft" }) as HTMLInputElement).value).toBe("");
    expect(onModalClose).not.toHaveBeenCalled();
  });
});
