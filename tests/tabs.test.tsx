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
