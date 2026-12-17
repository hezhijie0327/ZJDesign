import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SearchBox } from "../src/elements/SearchBox/SearchBox.tsx";

afterEach(cleanup);

describe("SearchBox combobox wiring", () => {
  it("renders the controlled listbox with the active option and the footer slot", () => {
    const onChange = vi.fn();
    const onSuggestionSelect = vi.fn();
    render(
      <SearchBox
        activeIndex={1}
        footer={<button type="button">Ask AI</button>}
        label="Query"
        listboxId="list"
        onChange={onChange}
        onSuggestionSelect={onSuggestionSelect}
        open
        suggestions={[
          { label: "be", value: "be" },
          { label: "beta", subtitle: "entity", title: "Beta", value: "beta" },
        ]}
        value="be"
      />,
    );
    const listbox = screen.getByRole("listbox");
    expect(listbox.id).toBe("list");
    const option = document.querySelector("#list-1") as HTMLElement;
    expect(option.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByText("Beta")).toBeTruthy();
    expect(screen.getByText("entity")).toBeTruthy();
    expect(screen.getByText("Ask AI")).toBeTruthy();
    fireEvent.mouseDown(option);
    expect(onChange).toHaveBeenCalledWith("beta");
    expect(onSuggestionSelect).toHaveBeenCalledWith({
      label: "beta",
      subtitle: "entity",
      title: "Beta",
      value: "beta",
    });
  });

  it("calls onClear instead of onChange when the host owns the reset", () => {
    const onClear = vi.fn();
    const onChange = vi.fn();
    render(<SearchBox onClear={onClear} onChange={onChange} value="q" />);
    fireEvent.click(screen.getByLabelText("Clear"));
    expect(onClear).toHaveBeenCalledOnce();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("hides the listbox while closed or when the panel variant is used", () => {
    const { rerender } = render(
      <SearchBox onChange={() => {}} open={false} suggestions={[{ label: "be", value: "be" }]} value="be" />,
    );
    expect(screen.queryByRole("listbox")).toBeNull();
    rerender(
      <SearchBox onChange={() => {}} open suggestions={[{ label: "be", value: "be" }]} value="be" variant="panel" />,
    );
    expect(screen.queryByRole("listbox")).toBeNull();
  });
});
