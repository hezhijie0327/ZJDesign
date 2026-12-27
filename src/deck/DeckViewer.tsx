import { type CSSProperties, type ReactNode, useEffect, useLayoutEffect, useMemo, useRef } from "react";

import { useMotionAllowed } from "../hooks/motion.ts";
import type { ZjLocale } from "../i18n/context.tsx";
import { useZjLocale, useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { DeckPlayerChrome, ensureDeckHostCss } from "./DeckPlayerChrome.tsx";
import { useDeckPlayer } from "./useDeckPlayer.ts";

export { HOST_CSS } from "./DeckPlayerChrome.tsx";

/** No-JS `<noscript>` stylesheet for SSR-rendered decks: expands the paged
 *  16:9 stage into a stacked flow scaled by `zoom` so all slides stay readable
 *  when JavaScript is disabled. */
export const DECK_NOSCRIPT_CSS = `
.deck-root .deck-stage { aspect-ratio: auto !important; overflow: visible !important; }
.deck-root .deck-canvas { position: static !important; transform: none !important; zoom: var(--deck-scale); }
.deck-root .deck-canvas section + section { border-top: 1px solid var(--line) !important; }
.deck-root [data-deck-chrome] { display: none !important; }
`;

export interface DeckViewerLabels {
  prev?: string;
  next?: string;
  modeStacked?: string;
  modePaged?: string;
  notes?: string;
  fullscreen?: string;
  exitFullscreen?: string;
  /** Print icon button label (defaults to `t("deck.print")`) */
  print?: string;
  /** aria-roledescription of the visible slide */
  slide?: string;
  /** aria-label of the visible slide — (m) total, (n) current, 1-based */
  slideN?: (m: number, n: number) => string;
}

export interface DeckViewerProps {
  /** The compiled slide stream (marpit sections; one deck's full DOM) */
  html: string;
  /** The deck theme css (marpit output — injected beside the hoisted HOST_CSS) */
  css?: string;
  /** Embed form: keyboard rides the focused container, no deep links */
  embedded?: boolean;
  /** Full-mode deep-link URL format (default "hash" = legacy bare `#N`).
   *  Pass "query" on route-based hosts so paging writes `?slide=N` on the current
   *  route (e.g. `#/markdown/deck-demo?slide=2`) instead of replacing the hash route. */
  deepLinkFormat?: "hash" | "query";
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
 *  ↔ stacked modes over the shared player state machine and the shared
 *  `DeckPlayerChrome`. The slides' mermaid placeholders, image fallbacks
 *  and other host artifacts mount via `mountExtras` on the canvas. */
export function DeckViewer({
  html,
  css,
  embedded = false,
  deepLinkFormat = "hash",
  labels,
  print,
  mountExtras,
  toolbarExtra,
  className,
}: DeckViewerProps) {
  const t = useZjT();
  const locale = useZjLocale().locale;
  const motionAllowed = useMotionAllowed();
  const L: Required<DeckViewerLabels> = {
    prev: t("deck.prev"),
    next: t("deck.next"),
    modeStacked: t("deck.modeStacked"),
    modePaged: t("deck.modePaged"),
    notes: t("deck.notes"),
    fullscreen: t("deck.fullscreen"),
    exitFullscreen: t("deck.exitFullscreen"),
    print: t("deck.print"),
    slide: t("deck.slide"),
    slideN: (m, n) => t("deck.slideN", { m, n }),
    ...labels,
  };
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Invariant host sheet hoisted once per document into <head> before paint
  // (never N per-instance copies of HOST_CSS; no unstyled first frame).
  useLayoutEffect(() => {
    ensureDeckHostCss();
  }, []);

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
    deepLinkFormat,
    labels: {
      slide: L.slide,
      slideN: (m: number, n: number) => (L.slideN ? L.slideN(m, n) : `${n} / ${m}`),
    },
  });

  // Direction of the latest slide change (`--deck-slide-dir` on CSS) so Back
  // slides in from the left and Next from the right, regardless of whether
  // paging came from buttons, keyboard, swipes or deep links.
  const dirRef = useRef(1);
  const prevActiveRef = useRef(active);
  if (prevActiveRef.current !== active) {
    dirRef.current = active > prevActiveRef.current ? 1 : -1;
    prevActiveRef.current = active;
  }

  // the host's canvas enhancements (mermaid islands, image fallbacks) —
  // re-armed whenever the slide html or the UI locale changes, always
  // reading the LATEST callback through the ref (never the mount closure).
  const mountExtrasRef = useRef(mountExtras);
  mountExtrasRef.current = mountExtras;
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
          style={{ "--deck-slide-dir": dirRef.current } as CSSProperties}
        />
      </div>

      <DeckPlayerChrome
        active={active}
        fullscreen={fullscreen}
        labels={{
          prev: L.prev,
          next: L.next,
          modeStacked: L.modeStacked,
          modePaged: L.modePaged,
          notes: L.notes,
          fullscreen: L.fullscreen,
          exitFullscreen: L.exitFullscreen,
          print: L.print,
        }}
        mode={mode}
        notesHtml={current?.notes ?? ""}
        onModeChange={setMode}
        onNext={() => goTo((p) => p + 1)}
        onPrev={() => goTo((p) => p - 1)}
        onToggleFullscreen={toggleFullscreen}
        onToggleNotes={() => setShowNotes((v) => !v)}
        print={print}
        rootRef={rootRef}
        showNotes={showNotes}
        toolbarExtra={toolbarExtra}
        total={total}
      />
    </div>
  );
}
