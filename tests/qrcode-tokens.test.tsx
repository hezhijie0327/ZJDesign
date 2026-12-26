import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { encode } from "uqr";
import { afterEach, describe, expect, it } from "vitest";
import { ColorPicker } from "../src/elements/ColorPicker/ColorPicker.tsx";
import { QRCode } from "../src/elements/QRCode/QRCode.tsx";

afterEach(() => {
  cleanup();
  for (const el of Array.from(document.querySelectorAll("style[data-qr-token-test]"))) el.remove();
});

describe("QRCode token defaults and ColorPicker token support", () => {
  it("defaults QRCode ink and ground to family tokens and gives a 4-module ISO quiet zone", () => {
    const value = "test";
    const { container } = render(<QRCode value={value} version={3} />);
    const svg = container.querySelector("svg") as SVGSVGElement;
    const total = encode(value, { ecc: "M", minVersion: 3, maxVersion: 3 }).size + 6;
    expect(svg.getAttribute("viewBox")).toBe(`0 0 ${total} ${total}`); // version 3 + uqr border (2) + 2×margin (3+3)
    const ground = svg.querySelector(":scope > rect");
    expect(ground?.getAttribute("fill")).toBe("var(--paper)");
    const dataPath = svg.querySelector("svg > g > path:not([fill-rule])");
    expect(dataPath?.getAttribute("fill")).toBe("var(--ink)");
    expect(dataPath?.getAttribute("d")).toContain("M");
    const finders = svg.querySelectorAll('svg > g > path[fill-rule="evenodd"]');
    expect(finders).toHaveLength(3);
    for (const f of finders) expect(f.getAttribute("fill")).toBe("var(--accent)"); // default amber token eye
    const alignFill = svg.querySelector("[data-alignment] path")?.getAttribute("fill");
    expect(alignFill).toBe("var(--ok)"); // default pine token alignment
    // Top-left finder sits at margin + uqr border = 4
    expect(Array.from(finders).some((f) => f.getAttribute("transform") === "translate(4 4)")).toBe(true);
  });

  it("lets ColorPicker use var(--token) presets without NaN HSV geometry and emits token strings", () => {
    const style = document.createElement("style");
    style.dataset.qrTokenTest = "true";
    style.textContent = ":root { --ink: #1e1b16; --accent: #875b06; }";
    document.head.appendChild(style);

    const emitted: string[] = [];
    const { rerender } = render(
      <ColorPicker
        colors={[
          { color: "var(--ink)", name: "--ink" },
          { color: "var(--accent)", name: "--accent" },
        ]}
        label="Ink token"
        onValueChange={(c) => emitted.push(c)}
        value="var(--ink)"
      />,
    );
    expect(screen.getByRole("button", { name: "Ink token" }).textContent).toContain("--ink");
    fireEvent.click(screen.getByRole("button", { name: "Ink token" }));

    const dialog = screen.getByRole("dialog", { name: "Ink token" });
    expect(dialog.innerHTML).not.toContain("NaN");
    // CSS custom property names are case-sensitive: var(--ink) must not be CSS-uppercased.
    expect(screen.getByDisplayValue("var(--ink)").className).not.toContain("uppercase");
    const inkPad = within(dialog).getByRole("radio", { name: "--ink" });
    expect(inkPad.getAttribute("aria-checked")).toBe("true");
    // Swatch group pads its ring-offset outside the pads so Popover's inner overflow container cannot clip it.
    expect(inkPad.parentElement?.className).toContain("p-1");

    fireEvent.click(within(dialog).getByRole("radio", { name: "--accent" }));
    expect(emitted).toEqual(["var(--accent)"]);

    rerender(
      <ColorPicker
        colors={[
          { color: "var(--ink)", name: "--ink" },
          { color: "var(--accent)", name: "--accent" },
        ]}
        label="Ink token"
        value="var(--accent)"
      />,
    );
    expect(dialog.innerHTML).not.toContain("NaN");
    expect(within(dialog).getByRole("radio", { name: "--accent" }).getAttribute("aria-checked")).toBe("true");
  });
});
