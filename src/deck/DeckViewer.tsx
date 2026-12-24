import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Printer, StickyNote } from "lucide-react";
import { type ReactNode, useEffect, useMemo, useRef } from "react";

import { useMotionAllowed } from "../hooks/index.ts";
import { useZjLocale, useZjT, type ZjLocale } from "../i18n/index.ts";
import { CHIP, cn, GLASS_STRONG, ICON_BTN, META, PRESS } from "../styles/index.ts";
import { useDeckPlayer } from "./useDeckPlayer.ts";

/** No-JS `<noscript>` stylesheet for SSR-rendered decks: expands the paged
 *  16:9 stage into a stacked flow scaled by `zoom` so all slides stay readable
 *  when JavaScript is disabled. */
export const DECK_NOSCRIPT_CSS = `
.deck-root .deck-stage { aspect-ratio: auto !important; overflow: visible !important; }
.deck-root .deck-canvas { position: static !important; transform: none !important; zoom: var(--deck-scale); }
.deck-root .deck-canvas section + section { border-top: 1px solid var(--line) !important; }
.deck-root [data-deck-chrome] { display: none !important; }
`;

/** Host styles: only the rules utility classes cannot reach — they target
 *  the inert sections injected via dangerouslySetInnerHTML (mode show/hide,
 *  shiki dark-theme switching, decoration beyond marpit scoping); colors
 *  are always tokens. */
export const HOST_CSS = `
.deck-root { --deck-canvas-w: 1280px; }
.deck-stage {
  position: relative;
  container-type: inline-size;
  --deck-scale: calc(tan(atan2(100cqw, var(--deck-canvas-w))));
  border: 1px solid var(--line);
  border-radius: var(--radius-card);
  background: var(--bg);
  overflow: hidden;
  box-shadow: var(--shadow-card);
}
.deck-canvas {
  width: var(--deck-canvas-w);
  transform: scale(var(--deck-scale));
  transform-origin: top left;
}
/* Paged mode: the stage locks 16:9; the canvas is absolutely positioned at
   the origin and scaled */
.deck-root[data-mode="paged"] .deck-stage { aspect-ratio: 16 / 9; }
.deck-root[data-mode="paged"] .deck-canvas { position: absolute; left: 0; top: 0; }
.deck-root[data-mode="paged"] .deck-canvas section { animation: deck-slide-in var(--dur-base) var(--ease-standard); }
@keyframes deck-slide-in {
  from { opacity: 0; transform: translateX(14px); }
  to { opacity: 1; transform: none; }
}
.deck-root[data-motion="off"] .deck-canvas section { animation: none !important; transition: none !important; }
/* Stacked: sections stack vertically (JS syncs the stage height to the
   scaled canvas) */
.deck-root[data-mode="stacked"] .deck-canvas section + section { border-top: 1px solid var(--line); }
/* Speaker notes never enter the canvas (paged mode shows them in the React
   panel) */
.deck-root .marpit section .deck-notes { display: none; }
/* shiki dual theme: light defaults live in the deck theme CSS (marpit scoping
 * cannot write .dark ancestor selectors); dark switching is handled here */
.dark .deck-root .marpit section pre { color: var(--shiki-dark); }
.dark .deck-root .marpit section pre span { color: var(--shiki-dark); }
/* Fullscreen show: styles are driven by React state (data-fullscreen) instead
 * of the :fullscreen pseudo-class — in webview/preview environments the
 * native Fullscreen API is often half-broken (DOM state gets set, the view
 * never expands, fullscreenchange never fires); hanging styles on state
 * guarantees a visible reaction when the button is clicked in any
 * environment. Pseudo-fullscreen = a fixed overlay; it applies equally under
 * real fullscreen. The control bar stays on screen, inset within the safe
 * area (DESIGN §18). */
.deck-root[data-fullscreen] {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: var(--bg);
  padding: max(24px, env(safe-area-inset-top)) max(24px, env(safe-area-inset-right))
    max(24px, env(safe-area-inset-bottom)) max(24px, env(safe-area-inset-left));
  overflow: auto;
}
.deck-root[data-fullscreen] .deck-stage {
  width: min(100%, calc((100dvh - 48px - 64px) * 16 / 9));
  margin-inline: auto;
}
/* On the stage, horizontal swipes go to JS paging; vertical stays with page
   scrolling */
.deck-stage {
  touch-action: pan-y;
}
/* Non-active pages in paged mode: Tailwind preflight's [hidden] is layered
 * !important (unlayered rules always lose to layered ones in the cascade),
 * so page swaps use a custom attribute + a rule of our own */
.deck-canvas section[data-slide-hidden] {
  display: none !important;
}
/* ── Print / preview paper: **a viewport-independent, uniformly scaled
 * flow**. Desktop Chrome/Edge lays out with marpit's built-in @page 1280×720
 * (landscape), so the scale naturally resolves to 1 and slides fill pages
 * one-to-one; in pipelines that do **not support @page size** (iOS AirPrint
 * and the like), the scale follows the print layout width (cqw adapts),
 * laying out proportionally for the user-selected paper, one slide per page,
 * uncut. So never hardcode width: 1280px — pipelines whose layout width
 * ≠ 1280 (iOS printing is exactly this) would truncate horizontally and
 * produce blank pages. Chrome hidden, hidden pages revealed, blocks kept
 * unsplit; the embed form follows the same rules (zoom's cqw baseline is
 * already the host column width). ── */
@media print {
  .deck-root [data-deck-chrome] {
    display: none !important;
  }
  /* Print paper is always light: code highlighting is forced back to the
     shiki light variables */
  .dark .deck-root .marpit section pre,
  .dark .deck-root .marpit section pre span {
    color: var(--shiki-light) !important;
  }
  .deck-root .deck-stage {
    aspect-ratio: auto !important;
    overflow: visible !important;
    height: auto !important;
    border: none;
    box-shadow: none;
    border-radius: 0;
    /* Center when the scaled slide is narrower than the paper (non-@page
       layout pipelines) */
    margin-inline: auto !important;
  }
  .deck-root .deck-canvas {
    position: static !important;
    transform: none !important;
    zoom: var(--deck-scale) !important;
  }
  .deck-root .deck-canvas section[data-slide-hidden] {
    display: block !important;
  }
  .deck-root .deck-canvas section {
    break-inside: avoid;
    page-break-inside: avoid;
    /* One slide per page: the section's fixed 720px height shares the @page
       frame, and an explicit break pins the boundary (overflow by even one
       pixel will not merge pages); the last section's auto avoids a trailing
       blank page */
    break-after: page;
  }
  .deck-root .deck-canvas section:last-child {
    break-after: auto;
  }
}
/* The print pipeline's on-screen preview face (the package's
   .zjs-print-preview, print.ts/print.css): the clone rides under it, so the
   paper geometry rules mirror the @media print block above. */
.zjs-print-preview .deck-root [data-deck-chrome] {
  display: none !important;
}
.zjs-print-preview .deck-root .deck-stage {
  aspect-ratio: auto !important;
  overflow: visible !important;
  height: auto !important;
  border: none;
  box-shadow: none;
  border-radius: 0;
  margin-inline: auto !important;
}
.zjs-print-preview .deck-root .deck-canvas {
  position: static !important;
  transform: none !important;
  zoom: var(--deck-scale) !important;
}
.zjs-print-preview .deck-root .deck-canvas section[data-slide-hidden] {
  display: block !important;
}
.zjs-print-preview .deck-root .deck-canvas section {
  break-inside: avoid;
  break-after: page;
}
.zjs-print-preview .deck-root .deck-canvas section:last-child {
  break-after: auto;
}
/* Preview paper is always light: code highlighting is forced back to the
   shiki light variables */
.dark .zjs-print-preview .deck-root .marpit section pre,
.dark .zjs-print-preview .deck-root .marpit section pre span {
  color: var(--shiki-light) !important;
}
`;

export interface DeckViewerLabels {
  prev?: string;
  next?: string;
  modeStacked?: string;
  modePaged?: string;
  notes?: string;
  fullscreen?: string;
  exitFullscreen?: string;
  /** aria-roledescription of the visible slide */
  slide?: string;
  /** aria-label of the visible slide — (m) total, (n) current, 1-based */
  slideN?: (m: number, n: number) => string;
}

export interface DeckViewerProps {
  /** The compiled slide stream (marpit sections; one deck's full DOM) */
  html: string;
  /** The deck theme css (marpit output — injected beside HOST_CSS) */
  css?: string;
  /** Embed form: keyboard rides the focused container, no deep links */
  embedded?: boolean;
  /** Localized labels (defaults are the English forms) */
  labels?: DeckViewerLabels;
  /** The print action (the family deck-paper pipeline); omit to hide the
   *  button — brand/title name the saved PDF */
  print?: { brand?: string; title?: string; hint?: string } | false;
  /** Extra chrome after the print button (host-owned actions) */
  toolbarExtra?: ReactNode;
  /** Host enhancements mounted onto the canvas once its content lands
   *  (mermaid islands, image fallbacks) — return the detach function.
   *  Re-runs when the slide html changes. The options carry the active UI
   *  locale: islands mount through their own React root, so they need the
   *  locale re-provided (a root outside this tree sees no
   *  LocaleProvider). */
  mountExtras?: (canvas: HTMLElement, options: { locale: ZjLocale }) => (() => void) | undefined;
  className?: string;
}

export interface ParsedSlide {
  slide: string;
  notes: string;
}

/** Split into per-slide pages (marpit sections never nest, so non-greedy
 *  matching is safe). Shared with the ai domain's DeckView (./deck is the
 *  single source of the slide-splitting contract). */
export function splitSlides(html: string): ParsedSlide[] {
  return [...html.matchAll(/<section\b[\s\S]*?<\/section>/g)].map((match) => {
    const raw = match[0] ?? "";
    const notes = /<aside class="deck-notes">([\s\S]*?)<\/aside>/.exec(raw)?.[1] ?? "";
    return { slide: raw.replace(/<aside class="deck-notes">[\s\S]*?<\/aside>/, ""), notes };
  });
}

/** The slide player (the ZJBlog DeckViewer's shell, family-wide): paged
 *  ↔ stacked modes with the toggle chip, page counter, speaker notes and
 *  the optional print action, over the shared player state machine.  The
 *  slides' mermaid placeholders, image fallbacks and other host artifacts
 *  stay with the host (mount them onto the canvas after render). */
export function DeckViewer({
  html,
  css,
  embedded = false,
  labels,
  print,
  mountExtras,
  toolbarExtra,
  className,
}: DeckViewerProps) {
  const t = useZjT();
  const locale = useZjLocale().locale;
  const motionAllowed = useMotionAllowed();
  const L: Required<Omit<DeckViewerLabels, "slideN">> & Pick<DeckViewerLabels, "slideN"> = {
    prev: t("deck.prev"),
    next: t("deck.next"),
    modeStacked: t("deck.modeStacked"),
    modePaged: t("deck.modePaged"),
    notes: t("deck.notes"),
    fullscreen: t("deck.fullscreen"),
    exitFullscreen: t("deck.exitFullscreen"),
    slide: t("deck.slide"),
    slideN: (m, n) => t("deck.slideN", { m, n }),
    ...labels,
  };
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const printTeardownRef = useRef<(() => void) | null>(null);
  useEffect(() => () => printTeardownRef.current?.(), []);

  const slides = useMemo(() => splitSlides(html), [html]);
  const total = slides.length;

  const {
    mode,
    setMode,
    active,
    goTo,
    showNotes,
    setShowNotes,
    fullscreen,
    toggleFullscreen,
    onKey,
    onTouchStart,
    onTouchEnd,
  } = useDeckPlayer({
    total,
    rootRef,
    stageRef,
    canvasRef,
    embedded,
    contentKey: html,
    deepLink: !embedded,
    labels: {
      slide: L.slide,
      slideN: (m: number, n: number) => (L.slideN ? L.slideN(m, n) : `${n} / ${m}`),
    },
  });

  // the host's canvas enhancements (mermaid islands, image fallbacks) —
  // re-armed whenever the slide html or the UI locale changes
  const mountExtrasRef = useRef(mountExtras);
  void mountExtras;
  // biome-ignore lint/correctness/useExhaustiveDependencies: html is intentional — new slide content re-arms the host enhancements
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !mountExtrasRef.current) {
      return;
    }
    const detach = mountExtrasRef.current(canvas, { locale });
    return () => {
      if (typeof detach === "function") {
        detach();
      }
    };
  }, [html, locale, canvasRef]);

  const current = slides[active];

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: the root hosts the embed keyboard handler (embedded form)
    <div
      className={cn("deck-root", className)}
      data-embedded={embedded || undefined}
      data-fullscreen={fullscreen || undefined}
      data-mode={mode}
      data-motion={motionAllowed ? undefined : "off"}
      onKeyDown={embedded ? (event) => onKey(event) : undefined}
      ref={rootRef}
      tabIndex={embedded ? 0 : undefined}
    >
      <style dangerouslySetInnerHTML={{ __html: HOST_CSS }} />
      {css ? <style dangerouslySetInnerHTML={{ __html: css }} /> : null}

      {/* Slide canvas: always the full DOM (slide changes toggle hidden per
          section via the shared player) */}
      <div className="deck-stage" onTouchEnd={onTouchEnd} onTouchStart={onTouchStart} ref={stageRef}>
        {/* marpit theme CSS scopes under div.marpit > section, so this
            container class is required */}
        <div
          className="deck-canvas marpit"
          dangerouslySetInnerHTML={{ __html: html }}
          data-deck-content
          ref={canvasRef}
        />
      </div>

      {/* Speaker notes panel: follows the current slide in paged mode
          (escaped at compile time) */}
      {showNotes && mode === "paged" && (current?.notes ?? "") !== "" ? (
        <div
          className="mt-3 rounded-field border border-line bg-surface-2 px-4 py-3 text-sm leading-relaxed text-ink-2 [&_p]:m-0 [&_p+p]:mt-1.5"
          dangerouslySetInnerHTML={{ __html: current?.notes ?? "" }}
          data-deck-chrome
        />
      ) : null}

      {/* Control bar: always rendered (mount-time insertion would push the
          content below down, counting as CLS). Stacked mode keeps only the
          mode toggle and fullscreen. */}
      {total > 0 ? (
        <div
          className={cn(GLASS_STRONG, "mt-3 flex flex-wrap items-center gap-1.5 rounded-full px-2 py-1")}
          data-deck-chrome
        >
          {mode === "paged" ? (
            <>
              <button
                aria-label={L.prev}
                className={ICON_BTN}
                disabled={active === 0}
                onClick={() => goTo((p) => p - 1)}
                type="button"
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
              </button>
              <span className={cn(META, "min-w-14 text-center tabular-nums")}>
                {active + 1} / {total}
              </span>
              <button
                aria-label={L.next}
                className={ICON_BTN}
                disabled={active === total - 1}
                onClick={() => goTo((p) => p + 1)}
                type="button"
              >
                <ChevronRight aria-hidden="true" className="size-4" />
              </button>
            </>
          ) : null}

          <span className="flex-1" />

          {mode === "paged" ? (
            <button
              aria-label={L.notes}
              aria-pressed={showNotes}
              className={cn(ICON_BTN, showNotes && "bg-surface-2 text-ink")}
              onClick={() => setShowNotes((v) => !v)}
              type="button"
            >
              <StickyNote aria-hidden="true" className="size-4" />
            </button>
          ) : null}
          <button
            className={cn(CHIP, PRESS, "shrink-0 whitespace-nowrap hover:border-accent hover:text-accent")}
            onClick={() => setMode(mode === "paged" ? "stacked" : "paged")}
            type="button"
          >
            {mode === "paged" ? L.modeStacked : L.modePaged}
          </button>
          {print ? (
            <button
              aria-label={t("deck.print")}
              className={ICON_BTN}
              onClick={() => {
                // the deck paper: flip to stacked, then clone the root into
                // the family print document (motion mode lets the flip flush
                // to the DOM first; reduced motion skips the delay)
                setMode("stacked");
                printTeardownRef.current?.();
                window.setTimeout(
                  () => {
                    const source = rootRef.current;
                    if (!source) {
                      return;
                    }
                    void import("../print/index.ts").then(({ printDocument }) => {
                      printTeardownRef.current = printDocument({
                        brand: print.brand,
                        closeLabel: t("print.close"),
                        dropSelectors: ["[data-deck-chrome]"],
                        hint: print.hint ?? t("deck.printHint"),
                        paper: "deck",
                        source,
                        sources: [],
                        title: print.title ?? t("deck.print"),
                        wordmark: false,
                      });
                    });
                  },
                  motionAllowed ? 120 : 0,
                );
              }}
              title={t("deck.print")}
              type="button"
            >
              <Printer aria-hidden="true" className="size-4" />
            </button>
          ) : null}
          <button
            aria-label={fullscreen ? L.exitFullscreen : L.fullscreen}
            className={ICON_BTN}
            onClick={toggleFullscreen}
            title={fullscreen ? L.exitFullscreen : L.fullscreen}
            type="button"
          >
            {fullscreen ? (
              <Minimize2 aria-hidden="true" className="size-4" />
            ) : (
              <Maximize2 aria-hidden="true" className="size-4" />
            )}
          </button>
          {toolbarExtra}
        </div>
      ) : null}
    </div>
  );
}
