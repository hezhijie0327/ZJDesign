import { ChevronLeft, ChevronRight, Printer, StickyNote } from "lucide-react";
import { type ReactNode, type RefObject, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { Collapse } from "../elements/Collapse/Collapse.tsx";
import { MorphIcon } from "../elements/MorphIcon/MorphIcon.tsx";
import { Segmented } from "../elements/Segmented/Segmented.tsx";
import { useZjT } from "../i18n/context.tsx";
import { DECK_PLATE_PRINT_VARS, DECK_PLATE_VARS } from "../lib/brandDeck.ts";
import { MORPH_GLYPHS } from "../lib/morphGlyphs.ts";
import type { PrintSource } from "../print/print.ts";
import { cn } from "../styles/cn.ts";
import { GLASS_STRONG, META } from "../styles/fragments.ts";
import type { DeckMode } from "./useDeckPlayer.ts";

/** Host styles: only the rules utility classes cannot reach — they target
 *  the inert sections injected via dangerouslySetInnerHTML (mode show/hide,
 *  shiki dark-theme switching, decoration beyond marpit scoping); colors
 *  are always tokens. Hoisted ONCE per document via `ensureDeckHostCss()`
 *  so an article with N decks never injects N copies of this sheet. */
const MARP_PAPER_VARS = `
  --plate-ground: #ffffff;
  --plate-ink: var(--ink);
  --plate-muted: var(--ink-2);
  --plate-faint: var(--ink-3);
  --plate-accent: var(--accent);
  ${DECK_PLATE_PRINT_VARS}
`;

/** Physical white-paper hygiene for Marp slides: used in BOTH native @media print
 *  and the on-screen print-preview face (.zjs-print-preview). Registered color
 *  tokens (--ink, --ink-2, --accent, --code-bg, --shiki-light, --highlight-bg)
 *  are already reset to their light palette by tokens/print.css in both contexts. */
function marpPaperRules(scope: string): string {
  return `
${scope} .marpit section {
  ${MARP_PAPER_VARS}
  background-color: #ffffff !important;
  background-image: none !important;
  color: var(--ink) !important;
}
${scope} .marpit section,
${scope} .marpit section * {
  animation: none !important;
  transition: none !important;
  box-shadow: none !important;
  text-shadow: none !important;
  filter: none !important;
  backdrop-filter: none !important;
}
${scope} .marpit section::before {
  background: none !important;
  background-image: none !important;
  color: var(--ink) !important;
  -webkit-text-fill-color: var(--ink) !important;
}
${scope} .marpit section::after {
  color: var(--ink-3) !important;
}
${scope} .marpit section.lead h1,
${scope} .marpit section.lead h2,
${scope} .marpit section.lead h3,
${scope} .marpit section.lead h4,
${scope} .marpit section.lead h5,
${scope} .marpit section.lead strong {
  color: var(--ink) !important;
}
${scope} .marpit section.lead p,
${scope} .marpit section.lead blockquote p {
  color: var(--ink-2) !important;
}
${scope} .marpit section.lead a,
${scope} .marpit section a {
  color: var(--accent) !important;
}
${scope} .marpit section blockquote,
${scope} .marpit section .callout {
  background-color: #ffffff !important;
  background-image: none !important;
  clip-path: none !important;
}
${scope} .marpit section blockquote p {
  color: var(--ink-2) !important;
}
${scope} .marpit section pre,
${scope} .marpit section pre code {
  background-color: var(--code-bg) !important;
  background-image: none !important;
  color: var(--shiki-light, var(--ink)) !important;
}
${scope} .marpit section pre span {
  color: var(--shiki-light, var(--ink)) !important;
}
${scope} .marpit section th,
${scope} .marpit section td {
  background-color: transparent !important;
}
`;
}

export const HOST_CSS = `
.deck-root { --deck-canvas-w: 1280px; --deck-slide-dir: 1; ${DECK_PLATE_VARS} }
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
   the origin and scaled. Slide entrance slides from the navigation
   direction (--deck-slide-dir: 1 next, -1 back — 16px on the 4px grid) with
   backwards fill so end-frame natural styles release. */
.deck-root[data-mode="paged"] .deck-stage { aspect-ratio: 16 / 9; }
.deck-root[data-mode="paged"] .deck-canvas { position: absolute; left: 0; top: 0; }
.deck-root[data-mode="paged"] .deck-canvas section { animation: deck-slide-in var(--dur-base) var(--ease-enter) backwards; }
@keyframes deck-slide-in {
  from { opacity: 0; transform: translateX(calc(var(--deck-slide-dir, 1) * 16px)); }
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
.dark .deck-root .marpit section pre,
.black .deck-root .marpit section pre { color: var(--shiki-dark); }
.dark .deck-root .marpit section pre span,
.black .deck-root .marpit section pre span { color: var(--shiki-dark); }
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
/* ── Print / preview paper: fixed 16:9 white sheets, one slide per page.
 * Marpit's own print sheet emits break-before: page on EVERY section and
 * inline <p:bg>/_color overrides on slides; both are neutralized below with
 * !important so paper is always physical #ffffff with light ink and never
 * starts with a blank page or merges slides. ── */
@media print {
  .deck-root [data-deck-chrome] {
    display: none !important;
  }
  /* Direct browser print of a page containing a deck (not printDocument):
     strip surrounding site furniture and page padding. */
  body:not(.zjs-print-view):has(.deck-root) header:not(:has(.deck-root)),
  body:not(.zjs-print-view):has(.deck-root) footer:not(:has(.deck-root)),
  body:not(.zjs-print-view):has(.deck-root) aside:not(:has(.deck-root)),
  body:not(.zjs-print-view):has(.deck-root) [role="toolbar"] {
    display: none !important;
  }
  body:not(.zjs-print-view):has(.deck-root) main,
  body:not(.zjs-print-view):has(.deck-root) main > div,
  body:not(.zjs-print-view):has(.deck-root) main .container {
    max-width: none !important;
    margin: 0 !important;
    padding: 0 !important;
  }
  .deck-root .deck-stage {
    aspect-ratio: auto !important;
    overflow: visible !important;
    height: auto !important;
    border: none;
    box-shadow: none;
    border-radius: 0;
    margin: 0 auto !important;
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
    break-before: auto !important;
    page-break-before: auto !important;
    break-inside: avoid;
    page-break-inside: avoid;
    break-after: page;
    page-break-after: always;
  }
  .deck-root .deck-canvas section:last-child {
    break-after: auto;
    page-break-after: auto;
  }
${marpPaperRules(".deck-root")}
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
  margin: 0 auto !important;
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
  break-before: auto !important;
  page-break-before: auto !important;
  break-inside: avoid;
  break-after: page;
  page-break-after: always;
}
.zjs-print-preview .deck-root .deck-canvas section:last-child {
  break-after: auto;
  page-break-after: auto;
}
${marpPaperRules(".zjs-print-preview .deck-root")}
`;

export const DECK_HOST_STYLE_ID = "zjs-deck-host-css";

/** Idempotently mount the invariant deck host stylesheet once into
 *  `doc.head` (before body-level marpit theme `<style>` tags, matching the
 *  original in-tree cascade order). Pure on import — never touches DOM at
 *  module load time; SSR-safe. */
export function ensureDeckHostCss(doc?: Document): HTMLStyleElement | null {
  const target = doc ?? (typeof document !== "undefined" ? document : undefined);
  if (!target) return null;
  const existing = target.getElementById(DECK_HOST_STYLE_ID);
  if (existing instanceof HTMLStyleElement) return existing;
  const style = target.createElement("style");
  style.id = DECK_HOST_STYLE_ID;
  style.dataset.deckHostCss = "";
  style.textContent = HOST_CSS;
  (target.head ?? target.documentElement).appendChild(style);
  return style;
}

export interface DeckPrintPaperOptions {
  brand?: string;
  title: string;
  hint?: string;
  closeLabel: string;
  dropSelectors?: string[];
  sources?: PrintSource[];
  sourcesLabel?: string;
}

/** Build the deck-paper print document from an already-stacked root element.
 *  Dynamically imports the physical print pipeline (`../print/print.ts`,
 *  never the barrel) so `./deck` stays print-pipeline-free until printing. */
export async function printDeckRoot(source: HTMLElement, options: DeckPrintPaperOptions): Promise<() => void> {
  const { printDocument } = await import("../print/print.ts");
  return printDocument({
    brand: options.brand,
    closeLabel: options.closeLabel,
    dropSelectors: options.dropSelectors ?? ["[data-deck-chrome]"],
    hint: options.hint,
    paper: "deck",
    source,
    sources: options.sources ?? [],
    sourcesLabel: options.sourcesLabel,
    title: options.title,
    wordmark: false,
  });
}

export interface DeckPlayerChromeLabels {
  prev: string;
  next: string;
  modeStacked: string;
  modePaged: string;
  notes: string;
  fullscreen: string;
  exitFullscreen: string;
  print: string;
}

export interface DeckPlayerChromeProps {
  mode: DeckMode;
  onModeChange: (mode: DeckMode) => void;
  /** 0-based active slide index */
  active: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  showNotes: boolean;
  onToggleNotes: () => void;
  /** Current slide speaker notes HTML (escaped at compile time) */
  notesHtml?: string;
  fullscreen: boolean;
  onToggleFullscreen: () => void;
  labels: DeckPlayerChromeLabels;
  /** Deck print options (hides the print button when omitted or false unless
   *  `onPrint` is provided) */
  print?: { brand?: string; title?: string; hint?: string } | false;
  /** Custom print action (overrides default flushSync + `printDeckRoot` flow;
   *  receives `setMode` so custom callers can flush their own stacked switch) */
  onPrint?: () => void;
  printDisabled?: boolean;
  /** Root `.deck-root` element ref used as default print clone source */
  rootRef?: RefObject<HTMLDivElement | null>;
  /** Optional status slot before notes (e.g. streaming "writing" indicator) */
  status?: ReactNode;
  /** Host actions appended after fullscreen */
  toolbarExtra?: ReactNode;
}

/** Shared deck player chrome: speaker notes `<Collapse>` + glass control bar
 *  composed ONLY from `IconButton` and `Segmented` atoms/elements and
 *  fragments. Used by `DeckViewer` and available for `ai`'s `DeckView` (via
 *  physical import — intentionally NOT barrel-exported so `./deck` adds no
 *  new public component coverage obligation). */
export function DeckPlayerChrome({
  mode,
  onModeChange,
  active,
  total,
  onPrev,
  onNext,
  showNotes,
  onToggleNotes,
  notesHtml = "",
  fullscreen,
  onToggleFullscreen,
  labels,
  print,
  onPrint,
  printDisabled = false,
  rootRef,
  status,
  toolbarExtra,
}: DeckPlayerChromeProps) {
  const t = useZjT();
  const toolbarRef = useRef<HTMLDivElement | null>(null);
  const printTeardownRef = useRef<(() => void) | null>(null);
  const printGenRef = useRef(0);
  useEffect(
    () => () => {
      printGenRef.current += 1;
      printTeardownRef.current?.();
    },
    [],
  );

  const hasNotes = mode === "paged" && notesHtml !== "";
  const showPrint = Boolean(onPrint) || Boolean(print);

  const handlePrint = () => {
    if (onPrint) {
      onPrint();
      return;
    }
    if (!print) return;
    const source = rootRef?.current ?? toolbarRef.current?.closest<HTMLElement>(".deck-root") ?? null;
    if (!source) return;
    printTeardownRef.current?.();
    // Synchronously commit stacked mode (React flushes the mode effects and
    // their overflow fit inside flushSync) before snapshotting the DOM —
    // replaces the old setTimeout(120) race with zero arbitrary timer.
    flushSync(() => onModeChange("stacked"));
    const gen = ++printGenRef.current;
    void printDeckRoot(source, {
      brand: print.brand,
      closeLabel: t("print.close"),
      hint: print.hint,
      title: print.title ?? labels.print,
    }).then((dispose) => {
      if (gen !== printGenRef.current) {
        dispose();
        return;
      }
      printTeardownRef.current = dispose;
    });
  };

  return (
    <>
      <div data-deck-chrome>
        <Collapse open={showNotes && hasNotes} unmountAfterHide>
          <div
            className="mt-3 rounded-field border border-line bg-surface-2 px-4 py-3 text-sm leading-relaxed text-ink-2 [&_p]:m-0 [&_p+p]:mt-1.5"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: speaker notes HTML is escaped at compile time (same contract as DeckViewer)
            dangerouslySetInnerHTML={{ __html: notesHtml }}
            data-deck-notes=""
          />
        </Collapse>
      </div>

      {total > 0 ? (
        <div
          className={cn(GLASS_STRONG, "mt-3 flex flex-wrap items-center gap-1.5 rounded-full px-2 py-1")}
          data-deck-chrome
          ref={toolbarRef}
        >
          {mode === "paged" ? (
            <>
              <IconButton disabled={active === 0} label={labels.prev} onClick={onPrev}>
                <ChevronLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
              </IconButton>
              <span className={cn(META, "min-w-14 text-center tabular-nums")}>
                {active + 1} / {total}
              </span>
              <IconButton disabled={active === total - 1} label={labels.next} onClick={onNext}>
                <ChevronRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
              </IconButton>
            </>
          ) : null}

          <div className="ms-auto flex flex-wrap items-center gap-1.5">
            {status}
            {mode === "paged" ? (
              <IconButton active={showNotes} label={labels.notes} onClick={onToggleNotes}>
                <StickyNote aria-hidden="true" className="size-4" />
              </IconButton>
            ) : null}
            <Segmented<DeckMode>
              label={`${labels.modePaged} / ${labels.modeStacked}`}
              onChange={onModeChange}
              options={[
                { value: "paged", label: labels.modePaged },
                { value: "stacked", label: labels.modeStacked },
              ]}
              size="sm"
              value={mode}
            />
            {showPrint ? (
              <IconButton disabled={printDisabled} label={labels.print} onClick={handlePrint}>
                <Printer aria-hidden="true" className="size-4" />
              </IconButton>
            ) : null}
            <IconButton
              active={fullscreen}
              label={fullscreen ? labels.exitFullscreen : labels.fullscreen}
              onClick={onToggleFullscreen}
            >
              <MorphIcon
                className={fullscreen ? "size-4 lucide-minimize-2" : "size-4 lucide-maximize-2"}
                icon={fullscreen ? MORPH_GLYPHS.minimize2 : MORPH_GLYPHS.maximize2}
              />
            </IconButton>
            {toolbarExtra}
          </div>
        </div>
      ) : null}
    </>
  );
}
