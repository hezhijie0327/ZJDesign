import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Barcode } from "../src/elements/Barcode/Barcode.tsx";
import { BARCODE_FORMATS, encodeBarcode } from "../src/elements/Barcode/barcodeEncoders.ts";
import { LightboxRoot } from "../src/media/LightboxRoot.tsx";

afterEach(() => {
  cleanup();
});

describe("encodeBarcode symbologies", () => {
  it("encodes Code 128 with auto sub-code B/C selection, checksum and stop pattern", () => {
    expect(BARCODE_FORMATS).toEqual(["code128", "code39", "ean13", "ean8", "upca"]);
    const ab = encodeBarcode("code128", "AB");
    // Start B (104) + A (33) + B (34) + checksum 102 + stop (106)
    expect(ab.pattern).toBe("11010010000" + "10100011000" + "10001011000" + "11110101110" + "1100011101011");
    expect(ab.text).toBe("AB");
    expect(ab.quietZone).toBe(10);
    expect(ab.guards.some(Boolean)).toBe(false);

    const digits = encodeBarcode("code128", "123456");
    expect(digits.pattern.startsWith("11010011100")).toBe(true); // Start C
    expect(digits.pattern.length).toBe(68); // 4 symbols × 11 + stop 13 + checksum 11
    expect(digits.pattern.endsWith("1100011101011")).toBe(true);
    expect(digits.pattern.length).toBeLessThan(encodeBarcode("code128", "abcdef").pattern.length);

    // Control chars switch to Code A and render clean human-readable text.
    const control = encodeBarcode("code128", "A\u0001B");
    expect(control.pattern.startsWith("11010010000")).toBe(true);
    expect(control.text).toBe("AB");
    expect(() => encodeBarcode("code128", "")).toThrow(/empty/);
    expect(() => encodeBarcode("code128", "é")).toThrow(/ASCII/);
  });

  it("encodes Code 39 with start/stop stars, narrow gap and uppercase normalization", () => {
    const zj = encodeBarcode("code39", "zj-1");
    expect(zj.text).toBe("ZJ-1");
    expect(zj.pattern.startsWith("1000101110111010")).toBe(true);
    expect(zj.pattern.endsWith("0100010111011101")).toBe(true);
    // start 15 + 4 chars × (gap 1 + 15) + gap 1 + stop 15 = 95 modules
    expect(zj.pattern.length).toBe(95);
    expect(zj.quietZone).toBe(10);
    expect(() => encodeBarcode("code39", "bad@char")).toThrow(/cannot encode/);
  });

  it("derives EAN-13 check digit, parity halves, guards and module count", () => {
    const fromPayload = encodeBarcode("ean13", "590123412345");
    expect(fromPayload.text).toBe("5901234123457");
    expect(fromPayload.pattern).toBe(encodeBarcode("ean13", "5901234123457").pattern);
    expect(fromPayload.pattern.length).toBe(95);
    expect(fromPayload.quietZone).toBe(11);
    // Guards: 3 + 5 + 3 modules flagged
    expect(fromPayload.guards.filter(Boolean)).toHaveLength(11);
    expect(fromPayload.pattern.startsWith("101")).toBe(true);
    expect(fromPayload.pattern.slice(45, 50)).toBe("01010");
    expect(fromPayload.pattern.endsWith("101")).toBe(true);
    // Leading digit 5 → parity LGGLLG; left group starts 9 (L) then 0 (G)
    expect(fromPayload.pattern.slice(3, 10)).toBe("0001011");
    expect(fromPayload.pattern.slice(10, 17)).toBe("0100111");
    expect(() => encodeBarcode("ean13", "5901234123450")).toThrow(/check digit should be 7/);
    expect(() => encodeBarcode("ean13", "59012341234")).toThrow(/expects 12 or 13/);
    expect(() => encodeBarcode("ean13", "59012341234a")).toThrow(/digits only/);
  });

  it("encodes EAN-8 (67 modules, 7-module quiet zone) and UPC-A (95 modules, 9-module quiet zone)", () => {
    const ean8 = encodeBarcode("ean8", "96385074");
    expect(ean8.text).toBe("96385074");
    expect(ean8.pattern.length).toBe(67);
    expect(ean8.quietZone).toBe(7);
    expect(ean8.pattern.slice(0, 3)).toBe("101");
    expect(ean8.pattern.slice(3, 10)).toBe("0001011"); // L9
    expect(ean8.pattern.slice(31, 36)).toBe("01010");
    expect(ean8.guards.filter(Boolean)).toHaveLength(11);
    expect(encodeBarcode("ean8", "9638507").text).toBe("96385074");

    const upca = encodeBarcode("upca", "03600029145");
    expect(upca.text).toBe("036000291452");
    expect(upca.pattern.length).toBe(95);
    expect(upca.quietZone).toBe(9);
    expect(upca.pattern.slice(3, 10)).toBe("0001101"); // L0
    expect(upca.pattern.slice(50, 57)).toBe("1101100"); // R2 (first right digit)
    expect(upca.pattern.slice(50 + 5 * 7, 50 + 6 * 7)).toBe("1101100"); // R2 (check digit)
    expect(upca.guards.filter(Boolean)).toHaveLength(11);
  });
});

describe("Barcode component", () => {
  it("defaults ink and ground to family tokens with an ISO quiet zone and no text", () => {
    const value = "ZJDesign";
    const { container } = render(<Barcode value={value} />);
    const symbol = encodeBarcode("code128", value);
    const svg = container.querySelector("svg") as SVGSVGElement;
    expect(svg.getAttribute("aria-label")).toBe("Barcode");
    expect(svg.getAttribute("role")).toBe("img");
    expect(svg.getAttribute("viewBox")).toBe(`0 0 ${(symbol.pattern.length + 20) * 2} 104`);
    const ground = svg.querySelector(":scope > rect");
    expect(ground?.getAttribute("fill")).toBe("var(--paper)");
    expect(ground?.getAttribute("height")).toBe("104");
    const bars = Array.from(svg.querySelectorAll("svg > g > rect"));
    expect(bars.length).toBeGreaterThan(10);
    for (const bar of bars) {
      expect(bar.getAttribute("fill")).toBe("var(--ink)");
      expect(bar.getAttribute("height")).toBe("64");
      expect(bar.getAttribute("y")).toBe("20"); // 10-module ISO quiet zone on every side
    }
    expect(svg.querySelector("g")?.getAttribute("shape-rendering")).toBe("crispEdges");
    expect(svg.querySelector("text")).toBeNull();
    expect(container.querySelector("foreignObject")).toBeNull();
  });

  it("colors and extends EAN/UPC guard bars with amber accent default and renders human-readable text", () => {
    const value = "5901234123457";
    const { container, rerender } = render(<Barcode format="ean13" value={value} />);
    const symbol = encodeBarcode("ean13", value);
    const svg = container.querySelector("svg") as SVGSVGElement;
    expect(svg.getAttribute("viewBox")).toBe(`0 0 ${(95 + 22) * 2} ${22 + 64 + 10 + 22}`);
    const bars = Array.from(svg.querySelectorAll("svg > g > rect"));
    const guards = bars.filter((bar) => bar.getAttribute("fill") === "var(--accent)");
    const data = bars.filter((bar) => bar.getAttribute("fill") === "var(--ink)");
    expect(guards.length).toBe(6); // two bars per 101 guard + two bars in 01010 center guard
    expect(data.length).toBeGreaterThan(20);
    for (const bar of guards) {
      expect(bar.getAttribute("height")).toBe("74");
      expect(bar.getAttribute("y")).toBe("22");
    }
    for (const bar of data) {
      expect(bar.getAttribute("height")).toBe("64");
      expect(bar.getAttribute("y")).toBe("22");
    }
    // 6 guard bars only (the 11 flagged modules include the guard spaces)
    expect(bars.length).toBe(data.length + guards.length);
    expect(symbol.guards.filter(Boolean)).toHaveLength(11);

    rerender(<Barcode format="ean13" guardColor="#222" showText value={value} />);
    const withText = container.querySelector("svg") as SVGSVGElement;
    expect(withText.querySelector("text")?.textContent).toBe(value);
    expect(withText.querySelector("text")?.getAttribute("font-family")).toBe("var(--font-mono)");
    expect(withText.querySelector("text")?.getAttribute("fill")).toBe("var(--ink)");
    expect(Number(withText.getAttribute("height"))).toBeGreaterThan(118);
    expect(Number(withText.querySelector("text")?.getAttribute("y"))).toBeGreaterThan(96);
    const recoloredGuards = Array.from(withText.querySelectorAll("svg > g > rect")).filter(
      (bar) => bar.getAttribute("fill") === "#222",
    );
    expect(recoloredGuards.length).toBe(6);
  });

  it("honors moduleWidth, height, margin, color, bg and textColor overrides", () => {
    const value = "ZJDesign";
    const symbol = encodeBarcode("code128", value);
    const { container } = render(
      <Barcode
        bg="#fffefb"
        color="#1e1b16"
        height={80}
        margin={4}
        moduleWidth={3}
        showText
        textColor="#5f5a50"
        value={value}
      />,
    );
    const svg = container.querySelector("svg") as SVGSVGElement;
    const width = (symbol.pattern.length + 8) * 3;
    expect(Number(svg.getAttribute("width"))).toBe(width);
    expect(Number(svg.getAttribute("height"))).toBeGreaterThan(80);
    expect(svg.querySelector("svg > g > rect")?.getAttribute("y")).toBe("12"); // 4-module margin × 3px
    expect(svg.querySelector(":scope > rect")?.getAttribute("fill")).toBe("#fffefb");
    for (const bar of Array.from(svg.querySelectorAll("svg > g > rect"))) {
      expect(bar.getAttribute("fill")).toBe("#1e1b16");
    }
    const text = svg.querySelector("text");
    expect(text?.textContent).toBe(value);
    expect(text?.getAttribute("fill")).toBe("#5f5a50");
  });

  it("supports square vs rounded bar terminals with the shared golden corner radius", () => {
    const { container, rerender } = render(<Barcode barStyle="square" moduleWidth={4} value="ZJ" />);
    expect(container.querySelector("g")?.getAttribute("shape-rendering")).toBe("crispEdges");
    expect(container.querySelector("svg > g > rect")?.getAttribute("rx")).toBeNull();

    rerender(<Barcode barStyle="rounded" moduleWidth={4} value="ZJ" />);
    const group = container.querySelector("svg > g");
    expect(group?.getAttribute("shape-rendering")).toBeNull();
    const rx = Number(container.querySelector("svg > g > rect")?.getAttribute("rx"));
    expect(rx).toBeCloseTo(4 / (2 * 1.61803398875), 2);
  });

  it("throws on invalid payloads for the chosen symbology", () => {
    expect(() => encodeBarcode("ean8", "12345678")).toThrow(/check digit should be 0/);
    expect(() => encodeBarcode("upca", "12345")).toThrow(/expects 11 or 12/);
    expect(() => encodeBarcode("code39", "")).toThrow(/empty/);
  });
});

describe("Barcode lightbox integration", () => {
  it("renders a bare svg without lightbox by default", () => {
    const { container } = render(
      <LightboxRoot>
        <Barcode value="ZJDesign" />
      </LightboxRoot>,
    );
    expect(container.querySelector("[data-zjs-figure]")).toBeNull();
    fireEvent.click(container.querySelector("svg") as SVGElement);
    expect(document.querySelector("dialog[open]")).toBeNull();
  });

  it("delegates lightbox clicks into the shared SVG gallery with prev/next", () => {
    const { container } = render(
      <LightboxRoot>
        <Barcode format="ean13" lightbox value="5901234123457" />
        <Barcode lightbox value="ZJDesign" />
      </LightboxRoot>,
    );
    const figures = container.querySelectorAll("[data-zjs-figure]");
    expect(figures).toHaveLength(2);
    const firstSvg = figures[0]?.querySelector("svg");
    expect(firstSvg).not.toBeNull();
    fireEvent.click(firstSvg as SVGElement);
    const dialog = document.querySelector("dialog[open]");
    expect(dialog).not.toBeNull();
    expect(dialog?.querySelector("svg")).not.toBeNull();
    expect(dialog?.querySelectorAll("svg > g > rect").length).toBeGreaterThan(10);
    expect(screen.getByText("1 / 2")).toBeTruthy();
    fireEvent.keyDown(dialog as HTMLElement, { key: "ArrowRight" });
    expect(screen.getByText("2 / 2")).toBeTruthy();
  });
});
