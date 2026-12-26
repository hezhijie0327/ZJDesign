import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SuggestionsBox } from "../src/results/SuggestionsBox.tsx";
import type { SearchPageData } from "../src/results/types.ts";

afterEach(() => {
  cleanupTest();
});

import { cleanup } from "@testing-library/react";

function cleanupTest() {
  cleanup();
}

describe("SuggestionsBox unified on FollowUp", () => {
  it("renders FollowUp outline chips without scroll pager buttons and submits raw query q on click", () => {
    const onSearch = vi.fn();
    const data = {
      suggestions: [
        { q: "marker pen waterproof", title: "马克笔防水" },
        { q: "marker pen price", title: "马克笔价格" },
      ],
    } as unknown as SearchPageData;
    const { container } = render(<SuggestionsBox data={data} onSearch={onSearch} />);
    expect(screen.queryByRole("button", { name: "previous_page" })).toBeNull();
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(2);
    expect(container.querySelector(".overflow-x-auto")).toBeNull();
    fireEvent.click(buttons[1] as HTMLButtonElement);
    expect(onSearch).toHaveBeenCalledWith("marker pen price");
  });

  it("renders nothing when suggestions are empty", () => {
    const { container } = render(
      <SuggestionsBox data={{ suggestions: [] } as unknown as SearchPageData} onSearch={() => {}} />,
    );
    expect(container.firstChild).toBeNull();
  });
});
