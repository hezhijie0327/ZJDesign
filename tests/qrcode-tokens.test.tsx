import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ColorPicker } from "../src/elements/ColorPicker/ColorPicker.tsx";
import { QRCode } from "../src/elements/QRCode/QRCode.tsx";

afterEach(() => {
  cleanup();
  for (const el of Array.from(document.querySelectorAll("style[data-qr-token-test]"))) el.remove();
});

describe("QRCode token defaults and ColorPicker token support", () => {
  it("defaults QRCode ink and ground to family tokens and gives a 4-module ISO quiet zone", () => {
    const { container } = render(<QRCode value="test" />);
    const svg = container.querySelector("svg") as SVGSVGElement;
    expect(svg.getAttribute("viewBox")).toBe("0 0 29 29"); // version 1 (21) + uqr border (2) + 2×margin (3+3)
    const ground = svg.querySelector(":scope > rect");
    expect(ground?.getAttribute("fill")).toBe("var(--paper)");
    const modules = Array.from(svg.querySelectorAll("svg > g > rect"));
    expect(modules.length).toBeGreaterThan(0);
    for (const m of modules.slice(0, 10)) expect(m.getAttribute("fill")).toBe("var(--ink)");
    expect(svg.querySelectorAll('rect[x="4"][y="4"]')).toHaveLength(1); // pure module (0,0) at margin + uqr border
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
