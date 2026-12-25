import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { FAMILY_MARK_KEYS } from "../src/brand/familyMarks.ts";
import { FAMILY_GLYPHS, FamilyMark, familyMarkSvg } from "../src/brand/index.ts";

afterEach(cleanup);

const SHAPE_TAGS = new Set(["path", "circle", "line", "rect"]);
const ATTRS = [
  "d",
  "cx",
  "cy",
  "r",
  "x",
  "y",
  "width",
  "height",
  "rx",
  "fill",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
];

function shapeSignature(svgRoot: Element): { tag: string; attrs: Record<string, string> }[] {
  return Array.from(svgRoot.children)
    .filter((el) => SHAPE_TAGS.has(el.localName.toLowerCase()))
    .map((el) => {
      const attrs: Record<string, string> = {};
      for (const name of ATTRS) {
        const value = el.getAttribute(name);
        if (value !== null) {
          attrs[name] = value.replace(/^url\(#[^)]+\)$/, "url(#grad)");
        }
      }
      return { tag: el.localName.toLowerCase(), attrs };
    });
}

describe("FamilyMark & favicon single-source contract", () => {
  it("familyMarkSvg() reproduces every committed favicon SVG byte-for-byte (+ playground copies)", () => {
    for (const key of FAMILY_MARK_KEYS) {
      const expected = readFileSync(join(process.cwd(), "favicons", `${key}.svg`), "utf8");
      expect(familyMarkSvg(key), key).toBe(expected);
      const publicCopy = readFileSync(join(process.cwd(), "playground", "public", "favicons", `${key}.svg`), "utf8");
      expect(publicCopy, `playground copy ${key}`).toBe(expected);
    }
  });

  it("renders inline React shapes identical to favicons/<product>.svg for all five products", () => {
    for (const key of FAMILY_MARK_KEYS) {
      const fileSvg = new DOMParser().parseFromString(
        readFileSync(join(process.cwd(), "favicons", `${key}.svg`), "utf8"),
        "image/svg+xml",
      ).documentElement;
      const { container, unmount } = render(<FamilyMark label={`${key} mark`} product={key} size={56} />);
      const rendered = container.querySelector("svg")!;
      expect(shapeSignature(rendered), key).toEqual(shapeSignature(fileSvg));
      unmount();
    }
  });

  it("maps FAMILY_GLYPHS tokens and legacy glyph strings back to canonical favicon artwork", () => {
    for (const key of FAMILY_MARK_KEYS) {
      const { container, unmount } = render(<FamilyMark glyph={FAMILY_GLYPHS[key]} strokeWidth={10} />);
      const canonical = render(<FamilyMark product={key} />);
      expect(shapeSignature(container.querySelector("svg")!), `token ${key}`).toEqual(
        shapeSignature(canonical.container.querySelector("svg")!),
      );
      unmount();
      canonical.unmount();
    }

    // Old magnet literal from pre-unification releases heals to the star sparkle
    const legacyMagnet =
      "M25 15 H64 A10 10 0 0 1 74 25 V64 A10 10 0 0 1 64 74 H25 A10 10 0 0 1 15 64 V25 A10 10 0 0 1 25 15 Z M74 54.5 L64 44.5 A6.5 6.5 0 0 0 55 44.5 L25 74 M60 32 L60.01 32";
    const healed = render(<FamilyMark glyph={legacyMagnet} strokeWidth={10} />);
    const paths = healed.container.querySelectorAll("path");
    expect(paths).toHaveLength(1);
    expect(paths[0]?.getAttribute("stroke-width")).toBe("4");
    expect(paths[0]?.getAttribute("fill")).toMatch(/^url\(#/);
  });

  it("still renders custom glyph paths with caller strokeWidth, and mints unique gradient ids", () => {
    const { container } = render(
      <>
        <FamilyMark glyph="M10 10 L50 50" strokeWidth={9} />
        <FamilyMark product="design" size={24} />
        <FamilyMark product="design" size={24} />
      </>,
    );
    const svgs = container.querySelectorAll("svg");
    expect(svgs[0]?.querySelector("path")?.getAttribute("stroke-width")).toBe("9");
    expect(svgs[1]?.querySelectorAll("rect")).toHaveLength(2);

    const ids = Array.from(container.querySelectorAll("linearGradient")).map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
