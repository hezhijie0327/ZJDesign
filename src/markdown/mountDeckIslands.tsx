import type { ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";

import type { ZjLocale } from "../i18n/context.tsx";
import { LocaleProvider } from "../i18n/context.tsx";
import { unmountRootAsync } from "../lib/unmountRoot.ts";
import { delegateImgFallback } from "../media/FailedImage.tsx";
import { MermaidBlock } from "./MermaidBlock.tsx";

/** Islands mount through their own React root — outside this tree, so the
 *  active UI locale must be re-provided (a bare root sees no
 *  LocaleProvider and the labels fall back to English). */
function IslandLocale({ locale, children }: { locale: ZjLocale; children: ReactNode }) {
  return (
    <LocaleProvider locale={locale} syncDocumentLang={false}>
      {children}
    </LocaleProvider>
  );
}

/** Mounts lazy Mermaid islands and the delegated failed-image fallback inside
 *  a rendered slide deck canvas (`DeckViewer`'s `mountExtras` hook). Returns
 *  the cleanup function. */
export function mountDeckIslands(canvas: HTMLElement, options?: { locale?: ZjLocale }): () => void {
  const roots: { root: Root; mountEl: HTMLDivElement }[] = [];
  for (const el of canvas.querySelectorAll<HTMLElement>(".mermaid-placeholder")) {
    const mountEl = document.createElement("div");
    el.appendChild(mountEl);
    const root = createRoot(mountEl);
    root.render(
      <IslandLocale locale={options?.locale ?? "en"}>
        <MermaidBlock bare chart={el.dataset.chart ?? ""} zoomable={false} />
      </IslandLocale>,
    );
    roots.push({ root, mountEl });
  }
  const stopFallback = delegateImgFallback(canvas);
  return () => {
    for (const { root, mountEl } of roots) {
      mountEl.remove();
      unmountRootAsync(root);
    }
    stopFallback();
  };
}
