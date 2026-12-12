import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { Dropdown } from "../src/components/index.ts";

const OPTIONS = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
];

function Harness() {
  const [value, setValue] = useState("free");
  return <Dropdown label="Tier" onChange={setValue} options={OPTIONS} value={value} />;
}

afterEach(() => {
  cleanup();
});

describe("Dropdown focus model", () => {
  it("keeps focus on the combobox and points aria-activedescendant at the option", () => {
    render(<Harness />);
    const trigger = screen.getByRole("combobox", { name: "Tier" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");

    fireEvent.keyDown(trigger, { key: "Enter" });
    const listbox = screen.getByRole("listbox", { name: "Tier" });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(trigger.getAttribute("aria-controls")).toBe(listbox.id);

    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(2);
    // roving is NOT used: every option is out of the Tab sequence and the
    // trigger keeps focus
    for (const option of options) expect(option.tabIndex).toBe(-1);
    expect(trigger.getAttribute("aria-activedescendant")).toBe(options[0]?.id);
    expect(options[0]?.getAttribute("aria-selected")).toBe("true");

    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(trigger.getAttribute("aria-activedescendant")).toBe(options[1]?.id);
    fireEvent.keyDown(trigger, { key: "End" });
    expect(trigger.getAttribute("aria-activedescendant")).toBe(options[1]?.id);
    fireEvent.keyDown(trigger, { key: "Home" });
    expect(trigger.getAttribute("aria-activedescendant")).toBe(options[0]?.id);

    fireEvent.keyDown(trigger, { key: "Enter" });
    expect(trigger.textContent).toContain("Free");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("selects through the arrow keys", () => {
    render(<Harness />);
    const trigger = screen.getByRole("combobox", { name: "Tier" });
    fireEvent.keyDown(trigger, { key: " " });
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(trigger, { key: "Enter" });
    expect(trigger.textContent).toContain("Pro");
  });
});
