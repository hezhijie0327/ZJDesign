import { type ReactNode, useEffect, useRef, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import type { DeckViewerLabels, DeckViewerProps } from "../deck/DeckViewer.tsx";
import { DeckViewer } from "../deck/DeckViewer.tsx";
import { copyText } from "../hooks/useCopy.ts";
import type { ZjLocale } from "../i18n/context.tsx";
import { LocaleProvider, useZjLocale, useZjT } from "../i18n/context.tsx";
import { unmountRootAsync } from "../lib/unmountRoot.ts";
import { delegateImgFallback } from "../media/FailedImage.tsx";
import { mountImageReveal } from "../media/ImageReveal.tsx";
import type { LightboxItem, LightboxViewerProps } from "../media/LightboxViewer.tsx";
import { LightboxViewer } from "../media/LightboxViewer.tsx";
import { LightboxDelegationContext } from "../media/lightboxDelegation.ts";
import { cn } from "../styles/cn.ts";
import { MermaidBlock } from "./MermaidBlock.tsx";
import { mountDeckIslands } from "./mountDeckIslands.tsx";
import { StlBlock } from "./StlBlock.tsx";

export { mountDeckIslands } from "./mountDeckIslands.tsx";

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

/** Feedback window for imperative HTML `.copy-code` buttons — matches
 *  `CopyButton` / `useCopy`'s default feedbackMs (1600ms). */
const COPY_RESET_MS = 1600;

export interface ProseLabels {
  /** Idle label for delegated `.copy-code` buttons (defaults to "Copy") */
  copyCode?: string;
  /** Copied confirmation label (defaults to "Copied") */
  copied?: string;
  /** Night-tier figure reveal chip ("View original") — defaults to the
   *  package catalog's `lightbox.reveal` */
  imageReveal?: string;
  /** Localized labels forwarded to embedded `DeckViewer` islands */
  deck?: DeckViewerLabels;
  /** Accessible labels forwarded to the figure `LightboxViewer` */
  lightbox?: LightboxViewerProps["labels"];
}

export interface ProseProps {
  /** Pre-compiled HTML body (build-time output or decrypted plaintext) */
  html: string;
  /** Trigger `onNeedsKatex` when the article carries math formulas */
  needsKatex?: boolean;
  /** Host callback injecting the KaTeX stylesheet on demand */
  onNeedsKatex?: () => void;
  /** Localized labels for code-card copy buttons and embedded decks */
  labels?: ProseLabels;
  /** Print metadata forwarded to embedded decks */
  deckPrint?: DeckViewerProps["print"];
  className?: string;
}

/** Build-time HTML article renderer: injects pre-compiled HTML into `.prose`
 *  and progressively hydrates lazy islands (`.mermaid-placeholder` →
 *  `MermaidBlock`, `.deck-embed` → `DeckViewer`, `.stl-placeholder` →
 *  `StlBlock`), delegated `.copy-code` buttons, delegated image + Mermaid
 *  `LightboxViewer` gallery, and delegated `FailedImage` fallback. */
export function Prose({ html, needsKatex, onNeedsKatex, labels, deckPrint, className }: ProseProps) {
  const t = useZjT();
  const locale = useZjLocale().locale;
  const ref = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<{ items: LightboxItem[]; index: number } | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const copyLabel = labels?.copyCode ?? t("copy.idle");
  const copiedLabel = labels?.copied ?? t("copy.copied");
  const failedCopyLabel = t("copy.failed");
  const deckLabelsRef = useRef(labels?.deck);
  deckLabelsRef.current = labels?.deck;
  const deckPrintRef = useRef(deckPrint);
  deckPrintRef.current = deckPrint;
  const onNeedsKatexRef = useRef(onNeedsKatex);
  onNeedsKatexRef.current = onNeedsKatex;

  // biome-ignore lint/correctness/useExhaustiveDependencies: html is intentional so islands remount on body swap
  useEffect(() => {
    const container = ref.current;
    if (!container) {
      return;
    }
    if (needsKatex) {
      onNeedsKatexRef.current?.();
    }
    const roots: { root: Root; mountEl: HTMLDivElement }[] = [];
    const mountChild = (host: HTMLElement, node: ReactNode) => {
      const mountEl = document.createElement("div");
      host.appendChild(mountEl);
      const root = createRoot(mountEl);
      root.render(node);
      roots.push({ root, mountEl });
    };
    for (const el of container.querySelectorAll<HTMLElement>(".mermaid-placeholder")) {
      mountChild(
        el,
        <IslandLocale locale={locale}>
          <LightboxDelegationContext.Provider value={true}>
            <MermaidBlock chart={el.dataset.chart ?? ""} lightbox />
          </LightboxDelegationContext.Provider>
        </IslandLocale>,
      );
    }
    // Mount each embedded DeckViewer into an APPENDED child node so the
    // original `<style data-deck-css>` and `[data-deck-content]` source nodes
    // survive effect cleanups (locale/needsKatex switches, root.unmount()).
    // Mounting directly onto `el` wiped the source HTML so re-effects found
    // body === "" and decks permanently vanished on locale switch.
    const deckMounts: { root: Root; mountEl: HTMLDivElement; sourceContent: HTMLElement }[] = [];
    for (const el of container.querySelectorAll<HTMLElement>(".deck-embed")) {
      const css = el.querySelector("style[data-deck-css]")?.textContent ?? "";
      const sourceContent = el.querySelector<HTMLElement>("[data-deck-content]");
      const body = sourceContent?.innerHTML ?? "";
      if (!sourceContent || body === "") {
        continue;
      }
      const mountEl = document.createElement("div");
      sourceContent.style.display = "none";
      el.appendChild(mountEl);
      const root = createRoot(mountEl);
      root.render(
        <IslandLocale locale={locale}>
          <DeckViewer
            css={css}
            embedded
            html={body}
            labels={deckLabelsRef.current}
            mountExtras={mountDeckIslands}
            print={deckPrintRef.current}
          />
        </IslandLocale>,
      );
      deckMounts.push({ root, mountEl, sourceContent });
    }
    for (const el of container.querySelectorAll<HTMLElement>(".stl-placeholder")) {
      mountChild(
        el,
        <IslandLocale locale={locale}>
          <StlBlock code={el.dataset.stl ?? ""} />
        </IslandLocale>,
      );
    }
    return () => {
      for (const { root, mountEl, sourceContent } of deckMounts) {
        mountEl.remove();
        sourceContent.style.display = "";
        unmountRootAsync(root);
      }
      for (const { root, mountEl } of roots) {
        mountEl.remove();
        unmountRootAsync(root);
      }
    };
  }, [html, locale, needsKatex]);

  // Delegated copy-code buttons (updates static build-time button labels to
  // the current UI locale on mount/switch and copies on click).
  // biome-ignore lint/correctness/useExhaustiveDependencies: html is intentional so unlocked/swapped bodies sync labels
  useEffect(() => {
    const container = ref.current;
    if (!container) {
      return;
    }
    const timers = new Map<HTMLButtonElement, number>();
    for (const button of container.querySelectorAll<HTMLButtonElement>(".copy-code")) {
      if (!button.dataset.copied) {
        button.textContent = copyLabel;
      }
    }
    const flash = (button: HTMLButtonElement, text: string, markCopied: boolean) => {
      const prev = timers.get(button);
      if (prev !== undefined) window.clearTimeout(prev);
      button.textContent = text;
      if (markCopied) button.dataset.copied = "true";
      else delete button.dataset.copied;
      const timer = window.setTimeout(() => {
        timers.delete(button);
        button.textContent = copyLabel;
        delete button.dataset.copied;
      }, COPY_RESET_MS);
      timers.set(button, timer);
    };
    const onClick = (event: MouseEvent) => {
      const button = (event.target as HTMLElement).closest(".copy-code");
      const code = button?.closest(".code-card")?.querySelector("pre code");
      if (!(button instanceof HTMLButtonElement) || !code) {
        return;
      }
      const text = code.textContent ?? "";
      void copyText(text)
        .then(() => {
          flash(button, copiedLabel, true);
        })
        .catch(() => {
          flash(button, failedCopyLabel, false);
        });
    };
    container.addEventListener("click", onClick);
    return () => {
      container.removeEventListener("click", onClick);
      for (const timer of timers.values()) window.clearTimeout(timer);
      timers.clear();
    };
  }, [copyLabel, copiedLabel, failedCopyLabel, html]);

  // Delegated lightbox gallery for article images and rendered mermaid figures.
  useEffect(() => {
    const container = ref.current;
    if (!container) {
      return;
    }
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || !container.contains(target)) {
        return;
      }
      if (target.closest(".deck-embed") || target.closest("button")) {
        return;
      }
      const image = target.closest("img");
      const mermaid = image ? null : target.closest<HTMLElement>("[data-zjs-figure]");
      if (!image && !mermaid) {
        return;
      }
      const items: LightboxItem[] = [];
      let index = -1;
      for (const node of container.querySelectorAll("img, [data-zjs-figure]")) {
        if (node.closest(".deck-embed") || node.closest("button")) {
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
          if (node === mermaid) {
            index = items.length;
          }
          items.push({
            alt: node.getAttribute("aria-label") ?? "",
            html: svg.outerHTML,
            kind: "svg",
          });
        }
      }
      if (index === -1) {
        return;
      }
      event.preventDefault();
      lastTriggerRef.current = image ?? mermaid;
      setPreview({ items, index });
    };
    container.addEventListener("click", onClick);
    return () => {
      container.removeEventListener("click", onClick);
    };
  }, []);

  // Night-tier reveal chips: the hover eye that opens the raw (undimmed)
  // figure view through the gallery above
  useEffect(() => {
    const container = ref.current;
    if (!container) {
      return;
    }
    return mountImageReveal(container, labels?.imageReveal ?? t("lightbox.reveal"));
  }, [labels?.imageReveal, t]);

  // Delegated failed-image door for build-time HTML images.
  // biome-ignore lint/correctness/useExhaustiveDependencies: html is intentional so a new body's images go through the door
  useEffect(() => {
    const container = ref.current;
    if (!container) {
      return;
    }
    return delegateImgFallback(container);
  }, [html]);

  const closePreview = () => {
    const trigger = lastTriggerRef.current;
    if (trigger) {
      trigger.tabIndex = -1;
      trigger.focus({ preventScroll: true });
    }
    setPreview(null);
  };

  return (
    <>
      <div
        className={cn("prose max-w-none", className)}
        // biome-ignore lint/security/noDangerouslySetInnerHtml: trusted build-time or decrypted article HTML
        dangerouslySetInnerHTML={{ __html: html }}
        ref={ref}
      />
      {preview && preview.items.length > 0 && (
        <LightboxViewer
          initialIndex={preview.index}
          items={preview.items}
          labels={labels?.lightbox}
          onClose={closePreview}
        />
      )}
    </>
  );
}
