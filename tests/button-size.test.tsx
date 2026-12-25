import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Button } from "../src/components/index.ts";

afterEach(() => {
  cleanup();
});

describe("Button size variant", () => {
  it('defaults to the h-10 stamp and supports size="sm" compact toolbar height', () => {
    const { rerender } = render(<Button variant="outline">Search</Button>);
    const defaultBtn = screen.getByRole("button", { name: "Search" });
    expect(defaultBtn.className).toContain("h-10");
    expect(defaultBtn.className).toContain("px-5");

    rerender(
      <Button size="sm" variant="outline">
        Search
      </Button>,
    );
    const compactBtn = screen.getByRole("button", { name: "Search" });
    expect(compactBtn.className).toContain("h-9");
    expect(compactBtn.className).toContain("text-control");
    expect(compactBtn.className).not.toContain("h-10");
    expect(compactBtn.className).not.toContain("text-sm");
  });
});
