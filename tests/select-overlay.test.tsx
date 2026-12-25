import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Select } from "../src/components/index.ts";

const OPTIONS = [
  { value: "design", label: "Design" },
  { value: "research", label: "Research" },
];

afterEach(() => {
  cleanup();
});

describe("Select menuClassName override", () => {
  it("keeps z-90 by default and forwards menuClassName above z-100 modal scrims", () => {
    render(<Select label="Owner" onValueChange={() => {}} options={OPTIONS} value="design" />);
    fireEvent.keyDown(screen.getByRole("combobox", { name: "Owner" }), { key: "Enter" });
    expect(screen.getByRole("listbox").className).toContain("z-90");
    cleanup();

    render(<Select label="Owner" menuClassName="z-110" onValueChange={() => {}} options={OPTIONS} value="design" />);
    fireEvent.keyDown(screen.getByRole("combobox", { name: "Owner" }), { key: "Enter" });
    const listbox = screen.getByRole("listbox");
    expect(listbox.className).toContain("z-110");
    expect(listbox.className).not.toContain("z-90");
  });
});
