import { type ReactNode, useEffect, useRef, useState } from "react";

import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { mountImageReveal } from "./ImageReveal.tsx";
import type { LightboxItem, LightboxViewerProps } from "./LightboxViewer.tsx";
import { LightboxViewer } from "./LightboxViewer.tsx";

export interface LightboxRootProps {
  children: ReactNode;
  /** Accessible labels forwarded to the viewer */
  labels?: LightboxViewerProps["labels"];
  /** Also delegate clicks on rendered figure blocks (`[data-zjs-figure]`
   *  — mermaid cards, photo frames); default true */
  figures?: boolean;
  className?: string;
}

/** The document-order figure lightbox (the ZJBlog Prose mechanism,
 *  family-wide): delegates clicks on body images (and rendered figure
 *  blocks) inside the container into one gallery — prev/next walks every
 *  member in document order. Buttons keep their own click semantics and
 *  are doubly excluded. SVG must be inline-cloned into the viewer's svg
 *  item (serialized at click time, consistent with the current theme):
 *  <img src>'s secure static mode does not render htmlLabels'
 *  foreignObject. Wrap ANY content — a markdown surface, a figure grid —
 *  and every image inside benefits automatically. */
/** Serialize a figure's <svg> for the lightbox stage with generous intrinsic
 *  width/height derived from its viewBox ratio (longest edge 960px): small
 *  intrinsic SVGs (e.g. a 128px QRCode) then open large on the stage, while
 *  w/h-auto + max-w/max-h-full fit wide figures to the stage by ratio without
 *  letterboxing the element box. Inline max-width caps from chart libraries
 *  are cleared on the clone only. */
function stageSvgMarkup(svg: SVGSVGElement): string {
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

export function LightboxRoot({ children, labels, figures = true, className }: LightboxRootProps) {
  const t = useZjT();
  const ref = useRef<HTMLDivElement | null>(null);
  const [preview, setPreview] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  // Focus returns to the trigger element after the lightbox closes
  // (keyboard/screen-reader users land back where they started)
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  // Night-tier reveal chips: the hover eye that opens the raw (undimmed)
  // figure view through the gallery below
  useEffect(() => {
    const container = ref.current;
    if (!container) {
      return;
    }
    return mountImageReveal(container, t("lightbox.reveal"));
  }, [t]);

  useEffect(() => {
    const container = ref.current;
    if (!container) {
      return;
    }
    const selector = figures ? "img, [data-zjs-figure]" : "img";
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !container.contains(target)) {
        return;
      }
      if (target.closest("button") || target.closest("[data-model-viewer]")) {
        return; // buttons & interactive 3D stages keep their own click semantics, out of the lightbox
      }
      const image = target.closest("img");
      const figure = image ? null : target.closest<HTMLElement>("[data-zjs-figure]");
      if (!image && !figure) {
        return;
      }
      // Gallery = every image (+ every rendered figure), in document order
      const items: LightboxItem[] = [];
      let index = -1;
      for (const node of container.querySelectorAll(selector)) {
        if (node.closest("button") || node.closest("[data-model-viewer]")) {
          continue;
        }
        if (node instanceof HTMLImageElement) {
          if (node === image) {
            index = items.length;
          }
          items.push({ alt: node.alt, kind: "img", src: node.currentSrc || node.src });
        } else {
          const svg = node.querySelector("svg");
          if (!svg) {
            continue;
          }
          if (node === figure) {
            index = items.length;
          }
          items.push({
            alt: node.getAttribute("aria-label") ?? "",
            html: stageSvgMarkup(svg),
            kind: "svg",
          });
        }
      }
      if (index === -1) {
        return;
      }
      event.preventDefault();
      lastTriggerRef.current = (image ?? figure) as HTMLElement;
      setPreview({ items, index });
    };
    container.addEventListener("click", onClick);
    return () => container.removeEventListener("click", onClick);
  }, [figures]);

  // The dialog's close event fires (top layer already released): return
  // focus to the trigger first, then unmount
  const closePreview = () => {
    const trigger = lastTriggerRef.current;
    if (trigger) {
      trigger.tabIndex = -1;
      trigger.focus({ preventScroll: true });
    }
    setPreview(null);
  };

  return (
    <div className={cn(className)} ref={ref}>
      {children}
      {preview && preview.items.length > 0 && (
        <LightboxViewer initialIndex={preview.index} items={preview.items} labels={labels} onClose={closePreview} />
      )}
    </div>
  );
}
