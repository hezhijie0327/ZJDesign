import { createContext } from "react";

/** True inside a `LightboxRoot` (or `Prose` island mount) that already delegates
 *  clicks on `[data-zjs-figure]` into one document-order gallery. Figures read it
 *  to join the outer gallery instead of opening a duplicate local lightbox. */
export const LightboxDelegationContext = createContext(false);

/** Serialize a figure's <svg> for the lightbox stage with generous intrinsic
 *  width/height derived from its viewBox ratio (longest edge 960px): small
 *  intrinsic SVGs (e.g. a 128px QRCode) then open large on the stage, while
 *  w/h-auto + max-w/max-h-full fit wide figures to the stage by ratio without
 *  letterboxing the element box. Inline max-width caps from chart libraries
 *  are cleared on the clone only. */
export function stageSvgMarkup(svg: SVGSVGElement): string {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  const vb = (svg.getAttribute("viewBox") ?? "")
    .trim()
    .split(/[\s,]+/)
    .map(Number);
  const ratio = vb.length === 4 && Number(vb[2]) > 0 && Number(vb[3]) > 0 ? Number(vb[3]) / Number(vb[2]) : 1;
  const longest = 960;
  const w = ratio <= 1 ? longest : Math.round(longest / ratio);
  const h = ratio <= 1 ? Math.round(longest * ratio) : longest;
  clone.setAttribute("width", String(w));
  clone.setAttribute("height", String(h));
  clone.style.removeProperty("max-width");
  clone.style.removeProperty("width");
  clone.style.removeProperty("height");
  return clone.outerHTML;
}
