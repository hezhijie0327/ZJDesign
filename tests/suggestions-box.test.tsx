import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SuggestionsBox } from "../src/results/SuggestionsBox.tsx";
import type { SearchPageData } from "../src/results/types.ts";

afterEach(() => {
  cleanup();
});

describe("SuggestionsBox", () => {
  it("renders a single-row horizontal strip with persistent pager buttons and submits raw query q on click", () => {
    const onSearch = vi.fn();
    const data = {
      suggestions: [
        { q: "marker pen waterproof", title: "马克笔防水" },
        { q: "marker pen price", title: "马克笔价格" },
      ],
    } as unknown as SearchPageData;
    const { container } = render(<SuggestionsBox data={data} onSearch={onSearch} />);
    expect(screen.getByRole("button", { name: "Previous page" })).toBeInstanceOf(HTMLButtonElement);
    expect(screen.getByRole("button", { name: "Next page" })).toBeInstanceOf(HTMLButtonElement);
    expect(container.querySelector(".overflow-x-auto")).not.toBeNull();
    const chipButtons = container.querySelectorAll(".overflow-x-auto > button");
    expect(chipButtons).toHaveLength(2);
    fireEvent.click(chipButtons[1] as HTMLButtonElement);
    expect(onSearch).toHaveBeenCalledWith("marker pen price");
  });

  it("renders nothing when suggestions are empty", () => {
    const { container } = render(
      <SuggestionsBox data={{ suggestions: [] } as unknown as SearchPageData} onSearch={() => {}} />,
    );
    expect(container.firstChild).toBeNull();
  });
});
