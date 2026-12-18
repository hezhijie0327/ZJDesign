import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Tabs } from "../src/elements/Tabs/Tabs.tsx";

afterEach(cleanup);

const tabs = [
  { id: "a", label: "Alpha", controls: "panel-a" },
  { id: "b", label: "Beta", controls: "panel-b" },
  { id: "c", label: "Gamma", controls: "panel-c" },
];

describe("Tabs touch variant", () => {
  it("renders an ARIA tablist with the roving tab stop on the selected tab", () => {
    render(<Tabs idPrefix="t" onSelect={() => {}} selected="b" tabs={tabs} variant="touch" />);
    expect(screen.getByRole("tablist")).toBeTruthy();
    const selected = screen.getByRole("tab", { name: "Beta" });
    expect(selected.getAttribute("aria-selected")).toBe("true");
    expect(selected.getAttribute("id")).toBe("t-b");
    expect(selected.getAttribute("aria-controls")).toBe("panel-b");
    expect(selected.getAttribute("tabindex")).toBe("0");
    expect(screen.getByRole("tab", { name: "Alpha" }).getAttribute("tabindex")).toBe("-1");
  });

  it("walks with ArrowRight/ArrowLeft/Home/End and selects on focus move", () => {
    const onSelect = vi.fn();
    render(<Tabs idPrefix="t" onSelect={onSelect} selected="a" tabs={tabs} variant="touch" />);
    const alpha = screen.getByRole("tab", { name: "Alpha" });
    fireEvent.keyDown(alpha, { key: "ArrowRight" });
    expect(onSelect).toHaveBeenLastCalledWith("b", expect.anything());
    fireEvent.keyDown(alpha, { key: "ArrowLeft" });
    expect(onSelect).toHaveBeenLastCalledWith("c", expect.anything());
    fireEvent.keyDown(alpha, { key: "End" });
    expect(onSelect).toHaveBeenLastCalledWith("c", expect.anything());
    fireEvent.keyDown(alpha, { key: "Home" });
    expect(onSelect).toHaveBeenLastCalledWith("a", expect.anything());
  });

  it("reports clicks", () => {
    const onSelect = vi.fn();
    render(<Tabs idPrefix="t" onSelect={onSelect} selected="a" tabs={tabs} variant="touch" />);
    fireEvent.click(screen.getByRole("tab", { name: "Gamma" }));
    expect(onSelect).toHaveBeenLastCalledWith("c", expect.anything());
  });
});

describe("Tabs selection scroll", () => {
  it("scrolls only the horizontal scroller, and only when the selection changes", () => {
    const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
    const ui = (selected: string) => (
      <div style={{ overflowX: "auto" }}>
        <Tabs idPrefix="t" onSelect={() => {}} selected={selected} tabs={tabs} variant="touch" />
      </div>
    );
    const { rerender } = render(ui("a"));
    const scroller = screen.getByRole("tablist").parentElement as HTMLDivElement;
    const scrollBy = vi.fn();
    scroller.scrollBy = scrollBy;
    Object.defineProperty(scroller, "scrollWidth", { configurable: true, value: 300 });
    Object.defineProperty(scroller, "clientWidth", { configurable: true, value: 200 });
    scroller.getBoundingClientRect = () => new DOMRect(0, 0, 200, 40);
    const gamma = screen.getByRole("tab", { name: "Gamma" });
    gamma.getBoundingClientRect = () => new DOMRect(180, 0, 80, 32);

    rerender(ui("c"));
    expect(scrollBy).toHaveBeenCalledTimes(1);
    expect(scrollBy).toHaveBeenLastCalledWith({ behavior: "smooth", left: 60 });
    expect(scrollIntoView).not.toHaveBeenCalled();

    // a parent re-render with the same selection must not move any scroller
    rerender(ui("c"));
    expect(scrollBy).toHaveBeenCalledTimes(1);
    expect(scrollIntoView).not.toHaveBeenCalled();
    scrollIntoView.mockRestore();
  });
});
