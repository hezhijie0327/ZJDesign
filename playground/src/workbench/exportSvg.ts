// Browser SVG -> SVG/PNG export helpers for Workbench Stage consumers (no React).
// Computed fills/strokes/fonts are inlined so exported files render identically
// outside the page where CSS variables do not reach.

export function serializeSvgForExport(svg: SVGSVGElement, width: number, height: number): string {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  // XMLSerializer emits the single xmlns for this namespace-aware clone; setting a literal
  // xmlns attribute as well duplicates the namespace declaration and breaks XML parsing.
  const sources = [svg, ...Array.from(svg.querySelectorAll("*"))];
  const targets = [clone, ...Array.from(clone.querySelectorAll("*"))];
  for (let i = 0; i < sources.length; i++) {
    const source = sources[i];
    const target = targets[i];
    if (!source || !(target instanceof Element)) continue;
    const tag = source.tagName.toLowerCase();
    const cs = window.getComputedStyle(source);
    if (
      source.hasAttribute("fill") ||
      ["path", "rect", "circle", "ellipse", "polygon", "polyline", "svg", "text"].includes(tag)
    ) {
      target.setAttribute("fill", cs.fill);
    }
    if (source.hasAttribute("stroke") || ["path", "circle", "line", "polyline", "svg"].includes(tag)) {
      target.setAttribute("stroke", cs.stroke);
      target.setAttribute("stroke-width", cs.strokeWidth);
    }
    if (source.hasAttribute("color")) target.setAttribute("color", cs.color);
    if (tag === "text") {
      target.setAttribute("font-family", cs.fontFamily);
      target.setAttribute("font-size", cs.fontSize);
      target.setAttribute("font-weight", cs.fontWeight);
    }
  }
  clone.removeAttribute("class");
  clone.setAttribute("width", String(width));
  clone.setAttribute("height", String(height));
  return new XMLSerializer().serializeToString(clone);
}

/** 1024px-wide (default) proportional target box from the live SVG viewBox (attribute fallback). */
export function proportionalExportSize(svg: SVGSVGElement, targetWidth = 1024): { width: number; height: number } {
  const viewBox = svg.viewBox.baseVal;
  const sourceWidth = viewBox?.width || Number(svg.getAttribute("width")) || 1;
  const sourceHeight = viewBox?.height || Number(svg.getAttribute("height")) || 1;
  const width = targetWidth;
  const height = Math.max(1, Math.round(width * (sourceHeight / sourceWidth)));
  return { width, height };
}

export function triggerBlobDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/** Rasterizes exported SVG markup to a PNG Blob; revokes its temporary object URL on all outcomes. */
export async function rasterizeSvgToPngBlob(markup: string, width: number, height: number): Promise<Blob | null> {
  const svgBlob = new Blob([markup], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, width, height);
    return await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  } finally {
    URL.revokeObjectURL(url);
  }
}
