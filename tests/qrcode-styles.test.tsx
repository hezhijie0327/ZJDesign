import { cleanup, fireEvent, render } from "@testing-library/react";
import { encode } from "uqr";
import { afterEach, describe, expect, it } from "vitest";
import { QRCode } from "../src/elements/QRCode/QRCode.tsx";
import { QRCODE_DOT_STYLES, QRCODE_EYE_STYLES } from "../src/elements/QRCode/qrShapes.ts";
import { LightboxRoot } from "../src/media/LightboxRoot.tsx";

afterEach(() => {
  cleanup();
});

const value = "https://zj.design/qr";

describe("QRCode dot/eye style customization", () => {
  it("keeps the default square/squares path on the legacy matrix renderer", () => {
    const { container } = render(<QRCode value={value} />);
    expect(container.querySelector("svg path")).toBeNull();
    expect(container.querySelectorAll("svg > g[shape-rendering='crispEdges'] > rect").length).toBeGreaterThan(0);
    expect(QRCODE_DOT_STYLES).toHaveLength(14);
    expect(QRCODE_EYE_STYLES).toHaveLength(13);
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

  it("suppresses finder modules from the data path and draws custom colored finders at the three corners", () => {
    const { container } = render(
      <QRCode color="#111" dotStyle="dots" eyeColor="#0a0" eyeStyle="rounded" margin={2} value={value} />,
    );
    const data = container.querySelector("svg > g > path:not([fill-rule])");
    expect(data?.getAttribute("fill")).toBe("#111");
    // Isolated "dots" style uses arcs, not square module rects.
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
    const v3Total = encode(value, { ecc: "M", maxVersion: 3, minVersion: 3 }).size + 4;
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe(`0 0 ${v3Total} ${v3Total}`);

    const longValue = `https://zj.design/${"a".repeat(120)}`;
    rerender(<QRCode version={1} value={longValue} />);
    const autoTotal = encode(longValue, { ecc: "M" }).size + 4;
    expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe(`0 0 ${autoTotal} ${autoTotal}`);
  });

  it("clones styled dot/eye paths into the LightboxRoot stage svg", () => {
    const { container } = render(
      <LightboxRoot>
        <QRCode lightbox dotStyle="diamond" eyeColor="#07C160" eyeStyle="bubble" value={value} />
      </LightboxRoot>,
    );
    fireEvent.click(container.querySelector("[data-zjs-figure] svg") as SVGElement);
    const dialog = document.querySelector("dialog[open]");
    expect(dialog).not.toBeNull();
    expect(dialog?.querySelectorAll('path[fill-rule="evenodd"]')).toHaveLength(3);
  });
});
