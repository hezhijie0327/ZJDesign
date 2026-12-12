import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { StatusChip, StatusRow } from "../src/components/index.ts";

afterEach(() => {
  cleanup();
});

describe("StatusChip", () => {
  it("renders the dot + text chip with the tone classes", () => {
    render(<StatusChip text="connected" tone="ok" />);
    const chip = screen.getByRole("img", { name: "connected" });
    expect(chip.className).toContain("text-ok");
    expect(chip.firstElementChild?.className).toContain("bg-ok");
    expect(chip.textContent).toContain("connected");
  });

  it("tones the demo state with the accent", () => {
    render(<StatusChip text="demo" tone="demo" />);
    expect(screen.getByRole("img").className).toContain("text-accent");
  });

  it("carries the danger tone and the compact tier", () => {
    render(<StatusChip size="compact" text="unlinked" tone="danger" />);
    const chip = screen.getByRole("img", { name: "unlinked" });
    expect(chip.className).toContain("text-danger");
    expect(chip.className).toContain("font-mono");
    expect(chip.firstElementChild?.className).toContain("bg-danger");
  });
});

describe("StatusRow", () => {
  it("pairs the label with the chip and optional actions", () => {
    render(
      <StatusRow label="SERIAL" text="linked" tone="ok">
        <button type="button">reset</button>
      </StatusRow>,
    );
    const chip = screen.getByRole("img", { name: "linked" });
    expect(chip.parentElement?.className).toContain("gap-1.5");
    expect(screen.getByText("SERIAL").className).toContain("text-sm");
    expect(screen.getByText("reset")).toBeTruthy();
  });
});
