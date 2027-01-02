import { escapeHtml } from "../lib/escapeHtml.ts";
import type { FamilyMarkKey, FamilyMarkShape } from "./familyMarks.ts";
import { FAMILY_MARK_DOT, FAMILY_MARK_MATERIAL, FAMILY_MARKS } from "./familyMarks.ts";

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
  const dotGradId = `${gradId}Dot`;
  const filterId = `${gradId}Shadow`;
  const { inkStops, dotRadial, dotStops, shadow } = FAMILY_MARK_MATERIAL;
  const shapes = spec.shapes.map((shape) => `    ${serializeFamilyShape(shape, gradId)}`).join("\n");
  const dot = options.hideDot
    ? ""
    : `\n  <circle cx="${FAMILY_MARK_DOT.cx}" cy="${FAMILY_MARK_DOT.cy}" r="${FAMILY_MARK_DOT.r}" fill="url(#${dotGradId})" />`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <title>${escapeHtml(options.label ?? spec.name)}</title>
  <defs>
    <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
${inkStops.map((s) => `      <stop offset="${s.offset}" stop-color="${s.color}" />`).join("\n")}
    </linearGradient>
    <radialGradient id="${dotGradId}" cx="${dotRadial.cx}" cy="${dotRadial.cy}" r="${dotRadial.r}" fx="${dotRadial.fx}" fy="${dotRadial.fy}">
${dotStops.map((s) => `      <stop offset="${s.offset}" stop-color="${s.color}" />`).join("\n")}
    </radialGradient>
    <filter id="${filterId}" x="-20%" y="-20%" width="140%" height="145%" color-interpolation-filters="sRGB">
      <feDropShadow dx="${shadow.dx}" dy="${shadow.dy}" stdDeviation="${shadow.stdDeviation}" flood-color="${shadow.floodColor}" flood-opacity="${shadow.floodOpacity}" />
    </filter>
  </defs>
  <g filter="url(#${filterId})">
${shapes}
  </g>${dot}
</svg>
`;
}
