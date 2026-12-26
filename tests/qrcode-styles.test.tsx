import { cleanup, fireEvent, render } from "@testing-library/react";
import { encode } from "uqr";
import { afterEach, describe, expect, it } from "vitest";
import { QRCode } from "../src/elements/QRCode/QRCode.tsx";
import {
  ALIGNMENT_BULLSEYE_D,
  bullseyeOrigins,
  dotStylePath,
  finderPathD,
  QRCODE_DOT_STYLES,
  QRCODE_EYE_STYLES,
} from "../src/elements/QRCode/qrShapes.ts";
import { LightboxRoot } from "../src/media/LightboxRoot.tsx";

afterEach(() => {
  cleanup();
});

const value = "https://zj.design/qr";

describe("QRCode curated dot/eye styles", () => {
  it("curates four dot styles and three eye styles and keeps the default square/squares legacy renderer", () => {
    const { container } = render(<QRCode value={value} />);
    expect(container.querySelector("svg path")).toBeNull();
    expect(container.querySelectorAll("svg > g[shape-rendering='crispEdges'] > rect").length).toBeGreaterThan(0);
    expect(QRCODE_DOT_STYLES).toEqual(["square", "rounded", "dots", "grid"]);
    expect(QRCODE_EYE_STYLES).toEqual(["square", "rounded", "circle"]);
  });

  it("renders every dot style and eye style as pure vector SVG with three finder paths", () => {
    for (const dotStyle of QRCODE_DOT_STYLES) {
      const { container, unmount } = render(<QRCode dotStyle={dotStyle} eyeColor="#f00" value={value} />);
      expect(container.querySelector("svg path")).not.toBeNull();
      expect(container.querySelector("foreignObject")).toBeNull();
      unmount();
    }
    for (const eyeStyle of QRCODE_EYE_STYLES) {
      const { container, unmount } = render(<QRCode eyeColor="#f00" eyeStyle={eyeStyle} value={value} />);
      const finders = container.querySelectorAll('svg path[fill-rule="evenodd"]');
      expect(finders).toHaveLength(3);
      for (const finder of finders) {
        expect(finder.getAttribute("fill")).toBe("#f00");
        expect(finder.getAttribute("d")).toBeTruthy();
      }
      unmount();
    }
  });

  it("uses φ-derived concentric radii for the rounded eye and golden partitions for dot tiles", () => {
    const rounded = finderPathD("rounded");
    // Outer radius φ = 1.618; hole inset by 1 module has radius 1/φ = 0.618 and starts at x = 1 + 1/φ = φ.
    expect(rounded.startsWith("M1.618 0")).toBe(true);
    expect(rounded).toContain("M1.618 1");
    expect(rounded).toContain("A0.618 0.618");
    expect(rounded).toContain("M2.382 2"); // squircle 3×3 pupil with radius 1/φ² = 0.382

    const circle = finderPathD("circle");
    expect(circle.match(/a/g)).toHaveLength(6); // 3 circles × 2 arc segments
    expect(circle).toContain("a1.5 1.5");
    expect(circle).toContain("a2.5 2.5");
    expect(circle).toContain("a3.5 3.5");

    // Dots: radius 1/φ² = 0.382, leaving a 1/φ³ gutter between centers.
    expect(dotStylePath("dots", [[true]], 0, 0)).toContain("a0.382 0.382");
    // Grid: tile side 1/φ = 0.618 centered in the 1-module cell (inset 0.191).
    const gridTile = dotStylePath("grid", [[true]], 0, 0);
    expect(gridTile.startsWith("M0.382 0.191")).toBe(true);
    expect(gridTile).toContain("H0.618");
    expect(gridTile).toContain("A0.191 0.191");
  });

  it("suppresses finder modules from the data path and draws custom colored finders at the three corners", () => {
    const { container } = render(
      <QRCode color="#111" dotStyle="dots" eyeColor="#0a0" eyeStyle="rounded" margin={2} value={value} />,
    );
    const data = container.querySelector("svg > g > path:not([fill-rule])");
    expect(data?.getAttribute("fill")).toBe("#111");
    expect(data?.getAttribute("d")).toContain("a");
    const finders = Array.from(container.querySelectorAll('svg path[fill-rule="evenodd"]'));
    expect(finders).toHaveLength(3);
    const expectedOrigins = [
      "translate(3 3)",
      `translate(${encode(value, { ecc: "M" }).size - 2 - 4} 3)`,
      `translate(3 ${encode(value, { ecc: "M" }).size - 2 - 4})`,
    ];
    expect(finders.map((f) => f.getAttribute("transform")).sort()).toEqual(expectedOrigins.sort());
    expect(container.querySelector("foreignObject")).toBeNull();
  });

  it("styles data/format/timing modules with dotStyle and keeps canonical ISO alignment bullseyes in module ink", () => {
    const longValue = `https://zj.design/${"functional-pattern".repeat(3)}`;
    const { container, rerender } = render(
      <QRCode color="#111" dotStyle="dots" eyeColor="#b00" eyeStyle="circle" margin={2} value={longValue} />,
    );
    const modulePath = container.querySelector("svg > g > path:not([fill-rule])");
    const d = modulePath?.getAttribute("d") ?? "";
    expect(d).toContain("a"); // styled circular modules (data + format + timing)
    expect(d).not.toContain("h1.02"); // zero square format/timing specks mixed into dots
    const bullseyes = container.querySelectorAll('svg > g > g[fill-rule="evenodd"] > path');
    expect(bullseyes.length).toBeGreaterThan(0);
    expect(bullseyes[0]?.getAttribute("d")).toBe(ALIGNMENT_BULLSEYE_D); // crisp square 5x5 / 3x3 / 1x1 bullseye
    expect(bullseyes[0]?.getAttribute("fill")).toBe("#111"); // module ink, not eye accent #b00
    expect(container.querySelectorAll('svg path[fill-rule="evenodd"]')).toHaveLength(3); // exactly 3 finder eyes

    rerender(<QRCode dotStyle="rounded" eyeStyle="rounded" margin={2} value={longValue} />);
    const roundedBullseyes = container.querySelectorAll('svg > g > g[fill-rule="evenodd"] > path');
    expect(roundedBullseyes.length).toBeGreaterThan(0);
    expect(roundedBullseyes[0]?.getAttribute("d")).toBe(ALIGNMENT_BULLSEYE_D);
    // Default data module ink on default QR
    expect(roundedBullseyes[0]?.getAttribute("fill")).toBe("var(--ink)");
  });

  it("ALIGNMENT_BULLSEYE_D and bullseyeOrigins define the exact 5×5 bullseye geometry and origins", () => {
    expect(ALIGNMENT_BULLSEYE_D).toBe("M0 0H5V5H0V0ZM1 1H4V4H1V1ZM2 2H3V3H2V2Z");
    expect(
      bullseyeOrigins([
        [false, false],
        [false, false],
      ]),
    ).toEqual([]);
    // 7×7 footprint with one 5×5 block at (2, 3)
    const grid = Array.from({ length: 9 }, (_, y) =>
      Array.from({ length: 9 }, (_, x) => x >= 2 && x < 7 && y >= 3 && y < 8),
    );
    expect(bullseyeOrigins(grid)).toEqual([[2, 3]]);
  });

  it("supports eyeColor with the default square eye shape by coloring finder paths separately", () => {
    const { container } = render(<QRCode color="#111" eyeColor="#c00" value={value} />);
    const data = container.querySelector("svg > g > path:not([fill-rule])");
    expect(data?.getAttribute("fill")).toBe("#111");
    const finders = Array.from(container.querySelectorAll('svg path[fill-rule="evenodd"]'));
    expect(finders).toHaveLength(3);
    for (const finder of finders) {
      expect(finder.getAttribute("fill")).toBe("#c00");
      expect(finder.getAttribute("shape-rendering")).toBe("crispEdges");
    }
  });

  it("forces a requested QR version when the payload fits and falls back to auto when it does not", () => {
    const { container, rerender } = render(<QRCode version={3} value={value} />);
    const v3Total = encode(value, { ecc: "M", maxVersion: 3, minVersion: 3 }).size + 6;
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe(`0 0 ${v3Total} ${v3Total}`);

    const longValue = `https://zj.design/${"a".repeat(120)}`;
    rerender(<QRCode version={1} value={longValue} />);
    const autoTotal = encode(longValue, { ecc: "M" }).size + 6;
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe(`0 0 ${autoTotal} ${autoTotal}`);
  });

  it("clones styled dot/eye paths into the LightboxRoot stage svg", () => {
    const { container } = render(
      <LightboxRoot>
        <QRCode lightbox dotStyle="dots" eyeColor="#07C160" eyeStyle="rounded" value={value} />
      </LightboxRoot>,
    );
    fireEvent.click(container.querySelector("[data-zjs-figure] svg") as SVGElement);
    const dialog = document.querySelector("dialog[open]");
    expect(dialog).not.toBeNull();
    expect(dialog?.querySelectorAll('path[fill-rule="evenodd"]')).toHaveLength(3);
  });
});
