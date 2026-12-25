import { escapeHtml } from "../markdown/escapeHtml.ts";
import type { FamilyMarkKey, FamilyMarkShape } from "./familyMarks.ts";
import { FAMILY_MARK_COLORS, FAMILY_MARK_DOT, FAMILY_MARKS } from "./familyMarks.ts";

export function familyGradientId(product: FamilyMarkKey): string {
  return `zj${product.charAt(0).toUpperCase()}${product.slice(1)}Grad`;
}

export function serializeFamilyShape(shape: FamilyMarkShape, gradId: string): string {
  const paint = `url(#${gradId})`;
  switch (shape.kind) {
    case "path":
      return `<path d="${shape.d}" fill="none" stroke="${paint}" stroke-width="${shape.strokeWidth}" stroke-linecap="round" stroke-linejoin="round" />`;
    case "fillPath":
      return `<path d="${shape.d}" fill="${paint}" stroke="${paint}" stroke-width="${shape.strokeWidth}" stroke-linejoin="round" />`;
    case "circle":
      return `<circle cx="${shape.cx}" cy="${shape.cy}" r="${shape.r}" fill="none" stroke="${paint}" stroke-width="${shape.strokeWidth}" />`;
    case "line":
      return `<line x1="${shape.x1}" y1="${shape.y1}" x2="${shape.x2}" y2="${shape.y2}" stroke="${paint}" stroke-width="${shape.strokeWidth}" stroke-linecap="round" />`;
    case "rect":
      return `<rect x="${shape.x}" y="${shape.y}" width="${shape.width}" height="${shape.height}" rx="${shape.rx}" fill="${paint}" />`;
  }
}

/** Standalone favicon SVG string. With default options its output is
 *  byte-identical to the committed `favicons/<product>.svg` file. */
export function familyMarkSvg(
  product: FamilyMarkKey,
  options: { label?: string; hideDot?: boolean; gradientId?: string } = {},
): string {
  const spec = FAMILY_MARKS[product];
  const gradId = options.gradientId ?? familyGradientId(product);
  const body = spec.shapes.map((shape) => serializeFamilyShape(shape, gradId));
  if (!options.hideDot) {
    body.push(
      `<circle cx="${FAMILY_MARK_DOT.cx}" cy="${FAMILY_MARK_DOT.cy}" r="${FAMILY_MARK_DOT.r}" fill="${FAMILY_MARK_COLORS.dot}" />`,
    );
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <title>${escapeHtml(options.label ?? spec.name)}</title>
  <defs>
    <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${FAMILY_MARK_COLORS.from}" />
      <stop offset="100%" stop-color="${FAMILY_MARK_COLORS.to}" />
    </linearGradient>
  </defs>
  ${body.join("\n  ")}
</svg>
`;
}
