import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createRef, type ReactElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TipTapEditor } from "../src/editor/tiptap/TipTapEditor.tsx";
import { Accordion } from "../src/elements/Accordion/Accordion.tsx";
import { CapList } from "../src/elements/CapList/CapList.tsx";
import { Carousel } from "../src/elements/Carousel/Carousel.tsx";
import { Checkbox } from "../src/elements/Checkbox/Checkbox.tsx";
import { Combobox } from "../src/elements/Combobox/Combobox.tsx";
import { ComparisonTable } from "../src/elements/ComparisonTable/ComparisonTable.tsx";
import { DatePicker } from "../src/elements/DatePicker/DatePicker.tsx";
import { Drawer } from "../src/elements/Drawer/Drawer.tsx";
import { EmptyState } from "../src/elements/EmptyState/EmptyState.tsx";
import { Field } from "../src/elements/Field/Field.tsx";
import { FollowUp } from "../src/elements/FollowUp/FollowUp.tsx";
import { HtmlPreview } from "../src/elements/HtmlPreview/HtmlPreview.tsx";
import { InlineEdit } from "../src/elements/InlineEdit/InlineEdit.tsx";
import { Input } from "../src/elements/Input/Input.tsx";
import { List } from "../src/elements/List/List.tsx";
import { MathFormula } from "../src/elements/MathFormula/MathFormula.tsx";
import { Modal } from "../src/elements/Modal/Modal.tsx";
import { Pagination } from "../src/elements/Pagination/Pagination.tsx";
import { Radio } from "../src/elements/Radio/Radio.tsx";
import { RadioGroup } from "../src/elements/Radio/RadioGroup.tsx";
import { Rate } from "../src/elements/Rate/Rate.tsx";
import { ScrollShadow } from "../src/elements/ScrollShadow/ScrollShadow.tsx";
import { SectionHeading } from "../src/elements/SectionHeading/SectionHeading.tsx";
import { Segmented } from "../src/elements/Segmented/Segmented.tsx";
import { SideNav } from "../src/elements/SideNav/SideNav.tsx";
import { PasswordSignInDialog } from "../src/elements/SignInDialog/PasswordSignInDialog.tsx";
import { SignInDialog } from "../src/elements/SignInDialog/SignInDialog.tsx";
import { SortableList } from "../src/elements/SortableList/SortableList.tsx";
import { TabButton, Tabs } from "../src/elements/Tabs/Tabs.tsx";
import { TimePicker } from "../src/elements/TimePicker/TimePicker.tsx";
import { LocaleProvider } from "../src/i18n/index.ts";

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

function renderEn(node: ReactElement) {
  return render(<LocaleProvider locale="en">{node}</LocaleProvider>);
}

describe("InlineEdit on TipTap (Q2 pure text)", () => {
  it("supports defaultOpen={false} line rest trigger, opens focused single-line editor, saves & closes on Enter and cancels & closes on Escape", () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    renderEn(
      <InlineEdit
        defaultOpen={false}
        surface="line"
        label="Rename"
        value="  Draft title  "
        onSave={onSave}
        onCancel={onCancel}
      />,
    );

    expect(screen.queryByRole("textbox")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Rename" }));
    const surface = screen.getByRole("textbox", { name: "Rename" });
    expect(surface.getAttribute("contenteditable")).toBe("true");
    expect(surface.getAttribute("dir")).toBe("auto");
    expect(surface.textContent).toBe("  Draft title  ");
    expect(document.activeElement).toBe(surface);
    expect(surface.closest(".zjs-editor-line")).not.toBeNull();
    const sel = window.getSelection();
    expect(sel && sel.rangeCount > 0).toBe(true);

    // Single-line Enter saves (trimmed), closes session back to trigger
    const enterNotPrevented = fireEvent.keyDown(surface, { key: "Enter" });
    expect(enterNotPrevented).toBe(false);
    expect(onSave).toHaveBeenCalledWith("Draft title");
    expect(screen.queryByRole("textbox")).toBeNull();

    // Reopen fresh and Escape cancels back to trigger; onCancel optional omitted also closes cleanly
    fireEvent.click(screen.getByRole("button", { name: "Rename" }));
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Rename" }), { key: "Escape" });
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("textbox")).toBeNull();

    cleanup();
    renderEn(<InlineEdit defaultOpen={false} surface="line" label="NoCb" value="Seed" onSave={onSave} />);
    fireEvent.click(screen.getByRole("button", { name: "NoCb" }));
    fireEvent.keyDown(screen.getByRole("textbox", { name: "NoCb" }), { key: "Escape" });
    expect(screen.queryByRole("textbox")).toBeNull();
  });

  it("ignores IME composition Enter/Escape (isComposing and keyCode 229) and Ctrl+Enter saves & closes autoGrow while plain Enter stays newline", () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    renderEn(
      <InlineEdit
        defaultOpen
        surface="field"
        autoGrow
        label="Note"
        value="line one"
        onSave={onSave}
        onCancel={onCancel}
      />,
    );
    const surface = screen.getByRole("textbox", { name: "Note" });
    expect(surface.closest(".field-optics")).not.toBeNull();

    fireEvent.keyDown(surface, { key: "Enter", keyCode: 229 });
    fireEvent.keyDown(surface, { key: "Escape", keyCode: 229 });
    const imeEnter = new KeyboardEvent("keydown", { key: "Enter", isComposing: true, bubbles: true, cancelable: true });
    surface.dispatchEvent(imeEnter);
    expect(onSave).not.toHaveBeenCalled();
    expect(onCancel).not.toHaveBeenCalled();
    expect(screen.getByRole("textbox", { name: "Note" })).toBeTruthy();

    // autoGrow plain Enter is NOT prevented by our save handler (newline stays)
    const plainPrevented = !fireEvent.keyDown(surface, { key: "Enter" });
    expect(plainPrevented).toBe(false);
    expect(onSave).not.toHaveBeenCalled();

    fireEvent.keyDown(surface, { key: "Enter", ctrlKey: true });
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("textbox", { name: "Note" })).toBeNull();
  });

  it("enforces maxLength in onChange and supports custom footer commit with literal * and # characters", async () => {
    const onSave = vi.fn();
    renderEn(
      <InlineEdit
        defaultOpen
        label="Plain"
        value="# *literal*"
        maxLength={6}
        onSave={onSave}
        footer={(draft, commit) => (
          <button type="button" onClick={commit}>
            Save custom ({draft})
          </button>
        )}
      />,
    );
    const surface = screen.getByRole("textbox", { name: "Plain" });
    expect(surface.textContent).toBe("# *literal*");
    expect(surface.querySelector("h1")).toBeNull();

    fireEvent.paste(surface, {
      clipboardData: {
        types: ["text/plain"],
        getData: (type: string) => (type === "text/plain" ? "abcdefghij" : ""),
      },
    });
    await waitFor(() => expect(surface.textContent).toBe("abcdef"));

    fireEvent.click(screen.getByRole("button", { name: /Save custom/ }));
    expect(onSave).toHaveBeenCalledWith("abcdef");
  });
});

describe("Input / Field / SignIn convergence", () => {
  it("Input lets wrapper font-size classes reach inner input and keeps native input contract", () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(
      <label htmlFor="code-field">
        <span>Code</span>
        <Input id="code-field" ref={ref} className="text-xs font-mono" inputClassName="uppercase" defaultValue="ab" />
      </label>,
    );
    const inner = container.querySelector("input") as HTMLInputElement;
    expect(inner.className).not.toContain("text-sm");
    expect(inner.className).toContain("uppercase");
    expect(inner.parentElement?.className).toContain("text-xs");
    expect(inner.id).toBe("code-field");
    expect(ref.current).toBe(inner);
    expect((screen.getByLabelText("Code") as HTMLInputElement).value).toBe("ab");
  });

  it("Field label click focuses a sibling TipTap contenteditable control", () => {
    render(
      <Field label="Biography">
        <TipTapEditor label="Bio editor" value="hello" onChange={() => {}} format="text" toolbar={false} />
      </Field>,
    );
    const label = screen.getByText("Biography");
    fireEvent.click(label);
    expect(document.activeElement?.getAttribute("contenteditable")).toBe("true");
  });

  it("SignInNote rides Modal (paper-optics MODAL_PANEL) and a non-dismissible gate swallows Escape without closing an underlying Modal", () => {
    const underClose = vi.fn();
    renderEn(
      <>
        <Modal label="Under" open onClose={underClose}>
          <p>under content</p>
        </Modal>
        <PasswordSignInDialog
          open
          brand="ZJDemo"
          title="Sign in"
          usernameLabel="Username"
          passwordLabel="Password"
          submitLabel="Continue"
          onSubmit={() => {}}
        />
      </>,
    );

    const gate = screen.getByRole("dialog", { name: "Sign in" });
    expect(gate.className).toContain("paper-optics");
    const password = document.querySelector('input[type="password"]') as HTMLInputElement;
    expect(password).not.toBeNull();
    expect(screen.getByLabelText("Password")).toBe(password);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(underClose).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog", { name: "Sign in" })).toBeTruthy();
    expect(screen.getByRole("dialog", { name: "Under" })).toBeTruthy();
  });

  it("PasswordSignInDialog dismisses on Escape when onClose is given and SignInDialog renders a gold CTA link", () => {
    const onClose = vi.fn();
    renderEn(
      <PasswordSignInDialog
        open
        onClose={onClose}
        brand="ZJDemo"
        title="Account"
        usernameLabel="User"
        passwordLabel="Pass"
        submitLabel="Go"
        onSubmit={() => {}}
      />,
    );
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
    cleanup();

    renderEn(<SignInDialog open brand="ZJDemo" title="SSO" ctaHref="/auth/start" ctaLabel="Continue with SSO" />);
    const cta = screen.getByRole("link", { name: "Continue with SSO" });
    expect(cta.tagName).toBe("A");
    expect(cta.getAttribute("href")).toBe("/auth/start");
    expect(cta.className).toContain("bg-accent-strong");
  });
});

describe("RadioGroup / Checkbox / Segmented", () => {
  it("RadioGroup uncontrolled defaultValue updates selection on click and passes name to all native radios", () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup label="Size" defaultValue="m" name="shirt" onValueChange={onValueChange}>
        <Radio value="s">Small</Radio>
        <Radio value="m">Medium</Radio>
      </RadioGroup>,
    );
    const radios = screen.getAllByRole("radio") as HTMLInputElement[];
    expect(radios[0]?.checked).toBe(false);
    expect(radios[1]?.checked).toBe(true);
    for (const r of radios) expect(r.name).toBe("shirt");

    fireEvent.click(radios[0]!);
    expect(radios[0]?.checked).toBe(true);
    expect(radios[1]?.checked).toBe(false);
    expect(onValueChange).toHaveBeenCalledWith("s");
  });

  it("disabled standalone Radio/Checkbox dim the control box itself and Checkbox supports indeterminate", () => {
    const { container } = render(
      <>
        <Radio disabled value="x" />
        <Checkbox disabled />
        <Checkbox indeterminate>Parent</Checkbox>
      </>,
    );
    const radioBox = container.querySelector('input[type="radio"] + span') as HTMLElement;
    expect(radioBox.className).toContain("opacity-50");
    const checkBox = container.querySelector('input[type="checkbox"] + span') as HTMLElement;
    expect(checkBox.className).toContain("opacity-50");
    const indeterminateInput = screen.getByRole("checkbox", { name: "Parent" }) as HTMLInputElement;
    expect(indeterminateInput.indeterminate).toBe(true);
  });

  it("Segmented has one roving tab stop and ArrowRight/Home/End move focus and selection", () => {
    const onChange = vi.fn();
    render(
      <Segmented
        label="View"
        value="list"
        onChange={onChange}
        options={[
          { value: "grid", label: "Grid" },
          { value: "list", label: "List" },
          { value: "table", label: "Table" },
        ]}
      />,
    );
    const list = screen.getByRole("radio", { name: "List" });
    const grid = screen.getByRole("radio", { name: "Grid" });
    expect(list.getAttribute("tabindex")).toBe("0");
    expect(grid.getAttribute("tabindex")).toBe("-1");

    fireEvent.keyDown(list, { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith("table");
    expect(document.activeElement).toBe(screen.getByRole("radio", { name: "Table" }));
  });

  it("Segmented renders an optional aria-hidden icon without changing the radio accessible name", () => {
    const onChange = vi.fn();
    render(
      <Segmented
        label="Atmosphere"
        value="dust"
        onChange={onChange}
        options={[
          { value: "dust", label: "Dust", icon: <svg data-testid="dust-icon" /> },
          { value: "snow", label: "Snow", icon: <svg data-testid="snow-icon" /> },
        ]}
      />,
    );
    const dust = screen.getByRole("radio", { name: "Dust" });
    expect(dust.querySelector('[aria-hidden="true"] [data-testid="dust-icon"]')).not.toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "Snow" }));
    expect(onChange).toHaveBeenCalledWith("snow");
    fireEvent.keyDown(dust, { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onChange).toHaveBeenLastCalledWith("snow");
  });
});

describe("Tabs unified APG behavior", () => {
  const tabs = [
    { id: "a", label: "Alpha", controls: "panel-a", icon: <svg data-testid="icon-a" />, badge: <span>2</span> },
    { id: "b", label: "Beta", controls: "panel-b" },
    { id: "c", label: "Gamma", controls: "panel-c" },
  ];

  for (const variant of ["underline", "pill", "touch"] as const) {
    it(`${variant} renders role=tablist/tab with aria-selected, roving tabindex, ReactNode icon, badge and Arrow navigation`, () => {
      const onSelect = vi.fn();
      renderEn(
        <Tabs
          idPrefix={`${variant}-t`}
          ariaLabel="Sections"
          tabs={tabs}
          selected="a"
          onSelect={onSelect}
          variant={variant}
        />,
      );
      expect(screen.getByRole("tablist", { name: "Sections" })).toBeTruthy();
      const alpha = screen.getByRole("tab", { name: /Alpha/ });
      const beta = screen.getByRole("tab", { name: /Beta/ });
      expect(alpha.getAttribute("aria-selected")).toBe("true");
      expect(beta.getAttribute("aria-selected")).toBe("false");
      expect(alpha.getAttribute("aria-pressed")).toBeNull();
      expect(alpha.getAttribute("aria-controls")).toBe("panel-a");
      expect(alpha.id).toBe(`${variant}-t-a`);
      expect(alpha.getAttribute("tabindex")).toBe("0");
      expect(beta.getAttribute("tabindex")).toBe("-1");
      expect(screen.getByTestId("icon-a")).not.toBeNull();
      expect(alpha.textContent).toContain("2");

      fireEvent.keyDown(alpha, { key: "ArrowRight" });
      expect(onSelect).toHaveBeenLastCalledWith("b", expect.anything());
      expect(document.activeElement).toBe(beta);
      fireEvent.keyDown(alpha, { key: "ArrowLeft" });
      expect(onSelect).toHaveBeenLastCalledWith("c", expect.anything());
      fireEvent.keyDown(alpha, { key: "Home" });
      expect(onSelect).toHaveBeenLastCalledWith("a", expect.anything());
    });
  }

  it("standalone TabButton without role keeps aria-pressed toggle semantics for direct host callers", () => {
    render(<TabButton label="Category" selected onClick={() => {}} />);
    expect(screen.getByRole("button", { name: "Category", pressed: true })).toBeTruthy();
  });
});

describe("DatePicker / TimePicker / ColorPicker convergence", () => {
  it("DatePicker sets native disabled on out-of-range days so keyboard Enter or click cannot pick them and drops alpha text", () => {
    const onValueChange = vi.fn();
    renderEn(
      <DatePicker
        label="Day"
        min="2026-12-10"
        max="2026-12-20"
        defaultValue="2026-12-15"
        onValueChange={onValueChange}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Day" }));
    const dialog = screen.getByRole("dialog", { name: "Day" });
    expect(dialog.innerHTML).not.toContain("text-ink-3/45");

    const day5 = within(dialog).getByRole("button", { name: "5" }) as HTMLButtonElement;
    expect(day5.disabled).toBe(true);
    fireEvent.click(day5);
    fireEvent.keyDown(day5, { key: "Enter" });
    expect(onValueChange).not.toHaveBeenCalled();

    const day15 = within(dialog).getByRole("button", { name: "15" }) as HTMLButtonElement;
    expect(day15.disabled).toBe(false);
    fireEvent.click(day15);
    expect(onValueChange).toHaveBeenCalledWith("2026-12-15");
  });

  it("DatePicker weekNumbers column matches header text-chip and day text-control font sizes", () => {
    const { container } = renderEn(<DatePicker label="Day" weekNumbers value="2026-12-18" />);
    fireEvent.click(screen.getByRole("button", { name: "Day" }));
    const wHeader = screen.getByTitle("ISO week") as HTMLElement;
    expect(wHeader.className).toContain("text-chip");
    expect(wHeader.className).not.toContain("text-micro");
    const wBtn =
      Array.from(container.querySelectorAll("button")).find((b) => b.getAttribute("title") === "W50") ??
      Array.from(document.querySelectorAll("button")).find((b) => b.getAttribute("title")?.startsWith("W"));
    expect(wBtn).toBeTruthy();
    expect(wBtn?.className).toContain("text-control");
    expect(wBtn?.className).not.toContain("text-micro");
    // W header shares exact h-6 w-8 grid box with weekday headers; week cells share
    // day cells' font face (no font-mono override), size-8 box and text-control size.
    expect(wHeader.className).toContain("h-6");
    expect(wHeader.className).toContain("w-8");
    const weekdayHeader = (wHeader.parentElement as HTMLElement).querySelectorAll(":scope > span")[1] as HTMLElement;
    expect(weekdayHeader.className).toContain("h-6");
    expect(weekdayHeader.className).toContain("w-8");
    expect(weekdayHeader.className).toContain("place-items-center");
    expect(wBtn?.className).not.toContain("font-mono");
  });

  it("TimePicker options use roving tabindex (selected or first focusable stop)", () => {
    renderEn(<TimePicker label="Time" value="09:30" />);
    fireEvent.click(screen.getByRole("button", { name: "Time" }));
    const hourList = screen.getByRole("listbox", { name: "Hour" });
    // Loop wheel renders 3 copies in DOM, but only the middle copy exposes role="option".
    expect(within(hourList).getAllByRole("option")).toHaveLength(24);
    const selectedOption = within(hourList).getByRole("option", { name: "Hour 09" });
    const otherOption = within(hourList).getByRole("option", { name: "Hour 10" });
    expect(selectedOption.getAttribute("tabindex")).toBe("0");
    expect(otherOption.getAttribute("tabindex")).toBe("-1");
  });
});

describe("Pagination / CapList contracts", () => {
  it("EmptyState bare renders heading, icon disc and action without card frame", () => {
    const empty = render(
      <EmptyState
        bare
        title="Outcome title"
        line="One muted line"
        icon={<svg data-testid="e-icon" />}
        action={<span>Act</span>}
      />,
    );
    expect(screen.getByRole("heading", { name: "Outcome title" })).toBeTruthy();
    expect(screen.getByTestId("e-icon").parentElement).toBeTruthy();
    expect(empty.container.textContent).toContain("One muted line");
    expect(empty.container.textContent).toContain("Act");
  });

  it("Pagination variant='arrows' stays 1-based and steps cleanly", () => {
    const onPage = vi.fn();
    renderEn(<Pagination variant="arrows" page={2} pageCount={5} onPageChange={onPage} />);
    expect(screen.getByText("2 / 5")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "2" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Previous page" }));
    expect(onPage).toHaveBeenCalledWith(1);
  });

  it("CapList with only onToggle is uncontrolled (toggles open) and maps original indices arithmetically for duplicate refs", () => {
    const dup = { id: "same" };
    const other = { id: "other" };
    const items = [dup, dup, other];
    const onToggle = vi.fn();
    renderEn(
      <CapList
        cap={1}
        items={items}
        onToggle={onToggle}
        variant="count"
        renderItem={(item, index) => (
          <span data-testid={`cap-${index}`}>
            {item.id}:{index}
          </span>
        )}
      />,
    );
    // Head shows original index 0; duplicate second item is NOT in head
    expect(screen.getByTestId("cap-0")).toBeTruthy();
    expect(screen.queryByTestId("cap-1")).toBeNull();

    const chip = screen.getByRole("button", { name: "+2" });
    expect(chip.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(chip);
    expect(onToggle).toHaveBeenCalledWith(true);
    // Uncontrolled open flipped despite only onToggle being passed:
    expect(screen.getByRole("button", { expanded: true })).toBeTruthy();
    // Original indices 1 and 2 exist (indexOf would have mapped the duplicate ref to 0 twice)
    expect(screen.getByTestId("cap-1")).toBeTruthy();
    expect(screen.getByTestId("cap-2")).toBeTruthy();
  });
});

describe("ScrollShadow CSS mask fades and bottom reach", () => {
  it("applies mask-image only on edges with hidden overflow (never from-bg stripes) and fires onReachBottom", () => {
    const onReachBottom = vi.fn();
    const { container } = render(
      <ScrollShadow maxHeight="100px" scrollbarNone onReachBottom={onReachBottom}>
        <div>content</div>
      </ScrollShadow>,
    );
    const scroller = container.querySelector(".overflow-y-auto") as HTMLDivElement;
    expect(scroller).not.toBeNull();
    Object.defineProperty(scroller, "clientHeight", { configurable: true, value: 100 });
    Object.defineProperty(scroller, "scrollHeight", { configurable: true, value: 500 });
    scroller.scrollTop = 0;
    fireEvent.scroll(scroller);
    expect(container.querySelector("[class*='from-bg']")).toBeNull();
    expect(scroller.style.maskImage.startsWith("linear-gradient(black")).toBe(true);
    expect(scroller.style.maskImage).toContain("transparent 100%");

    scroller.scrollTop = 100;
    fireEvent.scroll(scroller);
    expect(scroller.style.maskImage.startsWith("linear-gradient(transparent")).toBe(true);

    scroller.scrollTop = 400;
    fireEvent.scroll(scroller);
    expect(onReachBottom).toHaveBeenCalled();
    expect(scroller.className).toContain("scrollbar-width:none");
  });

  it("horizontal orientation fades inline edges on real overflow and fires onReachBottom at inline end", () => {
    const onReachBottom = vi.fn();
    const { container } = render(
      <ScrollShadow orientation="horizontal" scrollbarNone fade={16} onReachBottom={onReachBottom}>
        <div style={{ width: 800 }}>rail</div>
      </ScrollShadow>,
    );
    const scroller = container.querySelector(".overflow-x-auto") as HTMLDivElement;
    expect(scroller).not.toBeNull();
    expect(scroller.className).not.toContain("overflow-y-auto");
    expect(scroller.firstElementChild?.className).toContain("w-max");
    Object.defineProperty(scroller, "clientWidth", { configurable: true, value: 200 });
    Object.defineProperty(scroller, "scrollWidth", { configurable: true, value: 800 });
    scroller.scrollLeft = 0;
    fireEvent.scroll(scroller);
    const atStart = scroller.style.maskImage;
    expect(atStart).not.toBe("");
    expect(atStart).toContain("transparent 100%");
    expect(atStart.startsWith("linear-gradient(black") || atStart.startsWith("linear-gradient(to right")).toBe(true);

    scroller.scrollLeft = 100;
    fireEvent.scroll(scroller);
    expect(scroller.style.maskImage).toContain("transparent 0");
    expect(scroller.style.maskImage).toContain("transparent 100%");

    scroller.scrollLeft = 600;
    fireEvent.scroll(scroller);
    expect(scroller.style.maskImage).not.toContain("transparent 100%");
    expect(onReachBottom).toHaveBeenCalled();
  });
});

describe("SideNav slots", () => {
  it("renders icon, truncating label and inline-end trailing slot on selectable rows", () => {
    const onClick = vi.fn();
    render(
      <SideNav
        label="Categories"
        activeId="tea"
        items={[
          { id: "tea", label: "Tea", icon: <span data-testid="tea-icon">T</span>, trailing: "(3)", onClick },
          { id: "cake", label: "Cake", trailing: "(0)" },
        ]}
      />,
    );
    const tea = screen.getByRole("button", { name: /Tea/ });
    expect(tea.getAttribute("aria-current")).toBe("true");
    expect(tea.textContent).toBe("TTea(3)");
    expect(screen.getByText("Tea").className).toContain("truncate");
    expect(screen.getByText("Tea").className).toContain("flex-1");
    expect(screen.getByText("(0)")).not.toBeNull();
    fireEvent.click(tea);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("MathFormula and HtmlPreview safety", () => {
  it("MathFormula HTML-escapes TeX in loading fallback (no img/XSS injection)", () => {
    const bad = '<img src=x onerror="window.__xssFlag=1"> \\alpha';
    const { container } = render(<MathFormula inline tex={bad} />);
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("code")?.innerHTML).toContain("&lt;img");
    expect((window as unknown as Record<string, unknown>).__xssFlag).toBeUndefined();
  });

  it("MathFormula inline=true renders inline KaTeX (no .katex-display in span) while block renders displayMode figure", async () => {
    const inlineUi = render(<MathFormula inline tex="a+b" />);
    await waitFor(() => expect(inlineUi.container.querySelector(".katex")).not.toBeNull());
    expect(inlineUi.container.firstElementChild?.tagName).toBe("SPAN");
    expect(inlineUi.container.querySelector(".katex-display")).toBeNull();
    inlineUi.unmount();

    const blockUi = render(<MathFormula tex="a+b" />);
    await waitFor(() => expect(blockUi.container.querySelector(".katex-display")).not.toBeNull());
    expect(blockUi.container.firstElementChild?.tagName).toBe("FIGURE");
  });

  it("HtmlPreview sandbox blocks both scripts and same-origin (empty sandbox, no allow-same-origin)", () => {
    const { container } = render(<HtmlPreview html="<p>hello</p>" />);
    const iframe = container.querySelector("iframe") as HTMLIFrameElement;
    expect(iframe.getAttribute("sandbox")).toBe("");
    expect(iframe.getAttribute("sandbox")).not.toContain("allow-same-origin");
  });
});

describe("Rate / Accordion / List / SortableList / Carousel / Table / misc", () => {
  it("Rate is ONE focusable slider with Arrow/Home/End keys, aria-hidden stars (no child buttons) and AA colors", () => {
    const onChange = vi.fn();
    render(<Rate label="Score" defaultValue={2} onChange={onChange} />);
    const slider = screen.getByRole("slider", { name: "Score" });
    expect(slider.getAttribute("tabindex")).toBe("0");
    expect(slider.getAttribute("aria-valuenow")).toBe("2");
    expect(slider.getAttribute("aria-valuemin")).toBe("0");
    expect(slider.getAttribute("aria-valuemax")).toBe("5");
    expect(within(slider).queryAllByRole("button")).toHaveLength(0);

    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith(3);
    expect(slider.innerHTML).not.toContain("text-line");
    expect(slider.innerHTML).toContain("text-accent");
    fireEvent.keyDown(slider, { key: "End" });
    expect(onChange).toHaveBeenLastCalledWith(5);
    fireEvent.keyDown(slider, { key: "Home" });
    expect(onChange).toHaveBeenLastCalledWith(0);
  });

  it("Accordion sets disabled attribute on disabled headers and wires aria-controls to the panel id", () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <Accordion
        items={[
          { id: "a", title: "First", content: "Body A" },
          { id: "b", title: "Locked", content: "Body B", disabled: true },
        ]}
        onValueChange={onValueChange}
      />,
    );
    const locked = screen.getByRole("button", { name: "Locked" }) as HTMLButtonElement;
    expect(locked.disabled).toBe(true);
    fireEvent.click(locked);
    expect(onValueChange).not.toHaveBeenCalled();

    const first = screen.getByRole("button", { name: /First/ });
    expect(first.getAttribute("aria-controls")).toBeTruthy();
    expect(container.querySelector(`#${CSS.escape(first.getAttribute("aria-controls") ?? "")}`)).not.toBeNull();
    // Header hover highlights must clip to the rounded CARD shell (the same
    // overflow-hidden contract as List) — square hover backgrounds would
    // otherwise poke past the corner radius.
    expect(container.firstElementChild?.className).toContain("overflow-hidden");
  });

  it("List renders interactive rows as native buttons with disabled attr and passive rows as plain divs", () => {
    const { container } = render(
      <List
        items={[
          { id: "1", title: "Clickable", onClick: vi.fn() },
          { id: "2", title: "Disabled row", onClick: vi.fn(), disabled: true },
          { id: "3", title: "Static" },
        ]}
      />,
    );
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(2);
    expect((buttons[1] as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Static").closest("div")?.getAttribute("role")).toBeNull();
    expect(container.firstElementChild?.className).toContain("overflow-hidden");
  });

  it("SortableList syncs items prop changes and reorders deterministically in both directions + button moves", () => {
    const onOrderChange = vi.fn();
    const mk = (ids: string[]) => ids.map((id) => ({ id, content: id.toUpperCase() }));
    const { rerender } = render(<SortableList items={mk(["a", "b", "c", "d"])} onOrderChange={onOrderChange} />);

    // Move B down onto C's slot: [A, C, B, D]
    fireEvent.click(screen.getAllByRole("button", { name: "Move down" })[1]!);
    expect(onOrderChange).toHaveBeenLastCalledWith(["a", "c", "b", "d"]);

    rerender(<SortableList items={mk(["x", "y"])} onOrderChange={onOrderChange} />);
    expect(screen.getByText("X")).toBeTruthy();
    expect(screen.getByText("Y")).toBeTruthy();
    expect(screen.queryByText("A")).toBeNull();

    // Move Y up via keyboard-accessible button: [y, x]
    fireEvent.click(screen.getAllByRole("button", { name: "Move up" })[1]!);
    expect(onOrderChange).toHaveBeenLastCalledWith(["y", "x"]);
  });

  it("Carousel pages with scroller.scrollTo instant (never scrollIntoView) and IconButton controls", () => {
    const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
    const scrollTo = vi.spyOn(Element.prototype, "scrollTo").mockImplementation(() => {});
    render(
      <Carousel
        label="Slides"
        slides={[<span key="1">one</span>, <span key="2">two</span>, <span key="3">three</span>]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: "instant" }));
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it("ComparisonTable renders via TableBase with scope=col/scope=row headers and solid status colors", () => {
    const { container } = render(
      <ComparisonTable
        caption="Plan matrix"
        columns={["Basic", "Pro"]}
        rows={[{ feature: "Export", values: [true, false], highlight: true }]}
        highlightColumn={1}
      />,
    );
    expect(container.querySelector("caption")?.textContent).toBe("Plan matrix");
    expect(container.querySelectorAll('th[scope="col"]').length).toBe(3);
    expect(container.querySelector('th[scope="row"]')?.textContent).toBe("Export");
    expect(container.querySelector('th[scope="row"]')?.parentElement?.className).toContain("bg-surface-2");
    expect(container.querySelectorAll("td")[1]?.className).toContain("bg-accent-soft");
    expect(container.innerHTML).not.toContain("text-ink-3/70");
  });

  it("SectionHeading renders en eyebrow in rule variant too and FollowUp passes (question, index)", () => {
    render(<SectionHeading title="Profile" en="PROFILE SECTION" />);
    expect(screen.getByText("PROFILE SECTION")).toBeTruthy();

    const onPick = vi.fn();
    render(<FollowUp questions={["Q one", "Q two"]} onPick={onPick} />);
    fireEvent.click(screen.getByRole("button", { name: /Q two/ }));
    expect(onPick).toHaveBeenCalledWith("Q two", 1);
  });

  it("Drawer with open prop renders role=dialog on inner data-zjs-overlay-panel, non-button scrim outside dialog and Escape closes once", () => {
    const onClose = vi.fn();
    const { container } = renderEn(
      <Drawer open title="Panel" onClose={onClose}>
        <p>drawer body</p>
      </Drawer>,
    );
    const dialog = screen.getByRole("dialog", { name: "Panel" });
    expect(dialog.hasAttribute("data-zjs-overlay-panel")).toBe(true);
    expect(dialog.parentElement?.getAttribute("role")).toBe("presentation");
    expect(dialog.querySelector('[role="presentation"]')).toBeNull();
    expect(container.querySelectorAll("button").length).toBe(1);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("Combobox passes id to input and shows committed suggestion label even when suggestions('') returns []", () => {
    const onValueChange = vi.fn();
    const suggestions = vi.fn((q: string) => (q === "one" ? [{ value: "id-1", label: "Label One" }] : []));
    renderEn(<Combobox id="combo-fruit" label="Fruit" suggestions={suggestions} onValueChange={onValueChange} />);
    const input = screen.getByRole("combobox", { name: "Fruit" }) as HTMLInputElement;
    expect(input.id).toBe("combo-fruit");
    expect(input.className).toContain("rounded-field");

    fireEvent.change(input, { target: { value: "one" } });
    const option = screen.getByRole("option", { name: "Label One" });
    expect(option.tagName).toBe("BUTTON");
    fireEvent.mouseDown(option);
    expect(onValueChange).toHaveBeenCalledWith("id-1");
    expect(input.value).toBe("Label One");
  });
});
