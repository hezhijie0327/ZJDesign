import { cleanup, fireEvent, render } from "@testing-library/react";
import { encode } from "uqr";
import { afterEach, describe, expect, it } from "vitest";
import { QRCode } from "../src/elements/QRCode/QRCode.tsx";
import {
  alignmentPathD,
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
const SAMPLE_GRID = [
  [true, true, false, true],
  [false, true, true, false],
  [true, false, true, true],
  [false, true, false, true],
];

describe("QRCode 3x2 dot primitives and matching eye styles", () => {
  it("curates three base dot styles and three matching eye styles rendered purely as vector paths", () => {
    const { container } = render(<QRCode value={value} />);
    expect(container.querySelectorAll("svg > rect")).toHaveLength(1); // ground rect only
    expect(container.querySelector("svg > g > path:not([fill-rule])")).not.toBeNull();
    expect(container.querySelectorAll('svg > g > path[fill-rule="evenodd"]')).toHaveLength(3);
    expect(QRCODE_DOT_STYLES).toEqual(["square", "rounded", "circle"]);
    expect(QRCODE_EYE_STYLES).toEqual(["square", "rounded", "circle"]);
  });

  it("renders every dot style × dotFusion × eyeStyle combination as pure vector SVG with three finder paths", () => {
    for (const dotStyle of QRCODE_DOT_STYLES) {
      for (const dotFusion of [false, true]) {
        for (const eyeStyle of QRCODE_EYE_STYLES) {
          const { container, unmount } = render(
            <QRCode dotFusion={dotFusion} dotStyle={dotStyle} eyeColor="#f00" eyeStyle={eyeStyle} value={value} />,
          );
          expect(container.querySelector("svg > g > path:not([fill-rule])")).not.toBeNull();
          expect(container.querySelector("foreignObject")).toBeNull();
          expect(container.querySelectorAll('svg > g > path[fill-rule="evenodd"]')).toHaveLength(3);
          unmount();
        }
      }
    }
  });

  it("keeps intrinsic dot size and silhouette IDENTICAL between fusion modes — fusion only adds bridges", () => {
    for (const style of QRCODE_DOT_STYLES) {
      // Isolated module byte-identical whether fusion is on or off
      const sepOne = dotStylePath(style, [[true]], 0, 0, false);
      const fusOne = dotStylePath(style, [[true]], 0, 0, true);
      expect(fusOne).toBe(sepOne);

      // Universal invariant: separate dot subpaths are an exact prefix of fused output
      const sep = dotStylePath(style, SAMPLE_GRID, 4, 4, false);
      const fused = dotStylePath(style, SAMPLE_GRID, 4, 4, true);
      expect(fused.startsWith(sep)).toBe(true);
      expect(fused.length).toBeGreaterThan(sep.length);
    }
  });

  it("uses master dot scale DOT_SCALE = 1/sqrt(phi) and exact per-primitive dot sizes", () => {
    // square: side = 1/√φ ≈ 0.786, inset ≈ 0.107 → module area ratio = 1/φ ≈ 61.8%
    expect(dotStylePath("square", [[true]], 0, 0, false)).toBe("M0.107 0.107h0.786v0.786h-0.786Z");

    // rounded: same 0.786 side with golden corner radius d/(2φ) ≈ 0.243
    const rDot = dotStylePath("rounded", [[true]], 0, 0, false);
    expect(rDot.startsWith("M0.35 0.107")).toBe(true);
    expect(rDot).toContain("A0.243 0.243");

    // circle: radius 1/φ² ≈ 0.382 (diameter 0.764 ≈ 97% of square side)
    expect(dotStylePath("circle", [[true]], 0, 0, false)).toContain("a0.382 0.382");
  });

  it("fuses dense square/rounded clusters solidly (2x2 crossroads filled, outer silhouette unchanged) and supports non-square grids", () => {
    // 2×2 all-dark block fills its interior 1×1 crossroads square
    const sq2x2 = dotStylePath(
      "square",
      [
        [true, true],
        [true, true],
      ],
      0,
      0,
      true,
    );
    expect(sq2x2).toContain("M0.5 0.5h1v1h-1Z");
    // Without a 2×2 diagonal block, no crossroads square is emitted
    const lShape = dotStylePath(
      "square",
      [
        [true, true],
        [true, false],
      ],
      0,
      0,
      true,
    );
    expect(lShape).not.toContain("h1v1h-1Z");
    // Non-square rectangular grid emits every dark module (no grid.length column bug)
    expect((dotStylePath("square", [[true, true, true]], 0, 0, false).match(/M/g) ?? []).length).toBe(3);
  });

  it("emits smooth G1-tangent liquid bridges only between adjacent circle dots when fused", () => {
    const lone = dotStylePath("circle", [[true]], 0, 0, true);
    expect(lone).toContain("a0.382 0.382");
    expect(lone).not.toContain("L"); // isolated circle: zero bridges

    const rowPair = dotStylePath("circle", [[true, true]], 0, 0, true);
    const colPair = dotStylePath("circle", [[true], [true]], 0, 0, true);
    expect(rowPair).toContain("A0.191 0.191"); // concave fillet arcs
    expect(rowPair).toContain("L");
    expect(colPair).toContain("A0.191 0.191");
  });

  it("derives eye radii from shared dot constants and golden proportions", () => {
    const rounded = finderPathD("rounded");
    expect(rounded.startsWith("M1.5 0")).toBe(true);
    expect(rounded).toContain("M1.5 1");
    expect(rounded).toContain("A0.5 0.5");
    expect(rounded).toContain("M2.5 2");

    const circle = finderPathD("circle");
    expect(circle.match(/a/g)).toHaveLength(6); // 3 circles × 2 arc segments
    expect(circle).toContain("a1.378 1.378");
    expect(circle).toContain("a2.5 2.5");
    expect(circle).toContain("a3.5 3.5");

    expect(finderPathD("square")).toBe("M0 0H7V7H0V0ZM1 1H6V6H1V1ZM2 2H5V5H2V2Z");
  });

  it("suppresses finder modules from data path and draws custom colored finders at the three corners", () => {
    const { container } = render(
      <QRCode
        color="#111"
        dotFusion={false}
        dotStyle="circle"
        eyeColor="#0a0"
        eyeStyle="rounded"
        margin={2}
        value={value}
      />,
    );
    const data = container.querySelector("svg > g > path:not([fill-rule])");
    expect(data?.getAttribute("fill")).toBe("#111");
    expect(data?.getAttribute("d")).toContain("a");
    const finders = Array.from(container.querySelectorAll('svg > g > path[fill-rule="evenodd"]'));
    expect(finders).toHaveLength(3);
    const expectedOrigins = [
      "translate(3 3)",
      `translate(${encode(value, { ecc: "M" }).size - 2 - 4} 3)`,
      `translate(3 ${encode(value, { ecc: "M" }).size - 2 - 4})`,
    ];
    expect(finders.map((f) => f.getAttribute("transform")).sort()).toEqual(expectedOrigins.sort());
  });

  it("derives alignment bullseyes from dotStyle in ISO 1:1 crosshair proportions and supports alignmentColor", () => {
    const longValue = `https://zj.design/${"functional-pattern".repeat(3)}`;
    const { container, rerender } = render(
      <QRCode
        color="#111"
        dotFusion={false}
        dotStyle="circle"
        eyeColor="#b00"
        eyeStyle="circle"
        margin={2}
        value={longValue}
      />,
    );
    const alignGroup = container.querySelector("svg > g > g[data-alignment]");
    expect(alignGroup?.getAttribute("fill-rule")).toBe("evenodd"); // same evenodd rule for all 3 families
    const bullseyes = container.querySelectorAll("svg > g > g[data-alignment] > path");
    expect(bullseyes.length).toBeGreaterThan(0);
    expect(bullseyes[0]?.getAttribute("d")).toBe(alignmentPathD("circle"));
    expect(bullseyes[0]?.getAttribute("fill")).toBe("var(--ok)"); // default pine alignment token
    expect(container.querySelectorAll('svg path[fill-rule="evenodd"]')).toHaveLength(3); // only finders carry fill-rule on <path>

    rerender(
      <QRCode
        alignmentColor="#123456"
        color="#111"
        dotFusion={false}
        dotStyle="circle"
        eyeColor="#b00"
        eyeStyle="circle"
        margin={2}
        value={longValue}
      />,
    );
    expect(container.querySelector("svg > g > g[data-alignment] > path")?.getAttribute("fill")).toBe("#123456");
    expect(container.querySelector("svg > g > path:not([fill-rule])")?.getAttribute("fill")).toBe("#111");
  });

  it("alignmentPathD keeps ISO 1:1:1:1:1 crosshair widths in each family's corner language", () => {
    // Concentric circles 2.5 / 1.5 / 0.5 → ring 1 module, gap 1 module, core 1 module
    expect(alignmentPathD("circle")).toContain("a2.5 2.5");
    expect(alignmentPathD("circle")).toContain("a1.5 1.5");
    expect(alignmentPathD("circle")).toContain("a0.5 0.5");
    // Rounded-square bullseye: outer r = 1 on 5×5, square hole at (1,1), rounded-square center r ≈ 0.243 (never r = 0.5 circle)
    expect(alignmentPathD("rounded").startsWith("M1 0")).toBe(true);
    expect(alignmentPathD("rounded")).toContain("M1 1H4V4H1V1Z");
    expect(alignmentPathD("rounded")).toContain("A0.243 0.243");
    expect(alignmentPathD("square").startsWith("M0 0H5")).toBe(true);
    expect(
      bullseyeOrigins([
        [false, false],
        [false, false],
      ]),
    ).toEqual([]);
    const grid = Array.from({ length: 9 }, (_, y) =>
      Array.from({ length: 9 }, (_, x) => x >= 2 && x < 7 && y >= 3 && y < 8),
    );
    expect(bullseyeOrigins(grid)).toEqual([[2, 3]]);
  });

  it("supports eyeColor with the default square eye shape by coloring finder paths separately", () => {
    const { container } = render(<QRCode color="#111" eyeColor="#c00" value={value} />);
    const data = container.querySelector("svg > g > path:not([fill-rule])");
    expect(data?.getAttribute("fill")).toBe("#111");
    const finders = Array.from(container.querySelectorAll('svg > g > path[fill-rule="evenodd"]'));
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
        <QRCode lightbox dotFusion={false} dotStyle="circle" eyeColor="#07C160" eyeStyle="rounded" value={value} />
      </LightboxRoot>,
    );
    fireEvent.click(container.querySelector("[data-zjs-figure] svg") as SVGElement);
    const dialog = document.querySelector("dialog[open]");
    expect(dialog).not.toBeNull();
    expect(dialog?.querySelectorAll('path[fill-rule="evenodd"]')).toHaveLength(3);
  });
});
