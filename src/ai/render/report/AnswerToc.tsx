import { ListTree } from "lucide-react";
import { type RefObject, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { RunHeader } from "../../../components/index.ts";
import { useOverlayPanel } from "../../../elements/Drawer/overlayPanel.ts";
import { Popover } from "../../../elements/Popover/Popover.tsx";
import { scrollIntoViewAnimated } from "../../../hooks/index.ts";
import { useZjT } from "../../../i18n/index.ts";
import { extractToc } from "../../../markdown/slug.ts";
import { cn, GLASS, ICON_BTN } from "../../../styles/index.ts";

export interface AnswerTocProps {
  /** The answer's raw markdown — the FALLBACK outline when no scope is
   *  given (hosts that stamp slug ids on their headings) */
  markdown: string;
  /** The rendered answer column. When present the toc reads the LIVE
   *  heading elements instead of parsing markdown: every renderer's anchor
   *  scheme works (MarkdownAnswer stamps no ids at all; DocumentView's
   *  anchors ride its <section> wrappers), and a row scrolls to the
   *  element itself — no id convention to drift. */
  scopeRef?: RefObject<HTMLElement | null>;
  label?: string;
  /** Below this many headings the toc renders nothing (a short answer
   *  needs no in-page navigation) */
  minItems?: number;
  /** "card" (default) is the rail card; "floating" is the phones' trigger —
   *  a glass FAB docked above the host's bottom furniture that opens the
   *  outline as an anchored panel (dock adjustments ride className) */
  variant?: "card" | "floating";
  className?: string;
}

interface TocRow {
  /** the element the row scrolls to (the heading, or its anchored section) */
  el: HTMLElement;
  text: string;
  depth: 2 | 3;
}

/** The AI answer's "on this page": the settled report's h2/h3 outline,
 *  each row an animated jump to the heading in the answer column. Reads
 *  the live DOM when a scope is given (renderer-agnostic), else falls
 *  back to the markdown slugs. "card" rides the run rail wherever the
 *  host puts its structure/attachments cards; "floating" keeps phones
 *  covered, where the rail stacks below a full screen of report. */
export function AnswerToc({ markdown, scopeRef, label, minItems = 3, variant = "card", className }: AnswerTocProps) {
  const t = useZjT();
  const slugItems = useMemo(() => extractToc(markdown), [markdown]);
  const [domRows, setDomRows] = useState<TocRow[] | null>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const [floatingOpen, setFloatingOpen] = useState(false);
  // inside the overlay drawer the FAB portals into the PANEL (Modal's
  // pattern): at body level it would sit under the drawer's z-[60] surface
  // and never show; inside, the entrance animation's residual transform
  // makes `fixed` panel-relative — docked to the drawer's bottom corner,
  // above its content, and it unmounts with the drawer
  const overlayPanel = useOverlayPanel();

  // live collection: the answer streams and folds, so the outline re-reads
  // its headings on every settled mutation (timer-coalesced — a starved
  // compositor never fires rAF, and a stale outline silently downgrades
  // every jump to the slug fallback, which hosts without anchor ids
  // cannot serve)
  useEffect(() => {
    const root = scopeRef?.current;
    if (!root) {
      return;
    }
    let timer = 0;
    const collect = () => {
      const rows: TocRow[] = [];
      for (const el of root.querySelectorAll<HTMLElement>("h2, h3")) {
        const text = (el.textContent ?? "").trim();
        if (!text || el.hasAttribute("data-zjs-pane-title")) {
          continue;
        }
        // the anchor: DocumentView's section wrapper (the heading is its
        // DIRECT child — a further ancestor is some enclosing card, not
        // this heading's target), else the heading itself (MarkdownAnswer
        // stamps no ids)
        const parent = el.parentElement;
        const anchor = parent && parent.tagName === "SECTION" && parent.id ? parent : el;
        rows.push({ el: anchor, text, depth: el.tagName === "H3" ? 3 : 2 });
      }
      setDomRows(rows);
    };
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(collect, 120);
    };
    collect();
    const observer = new MutationObserver(schedule);
    observer.observe(root, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [scopeRef]);

  const rows: TocRow[] =
    scopeRef && domRows && domRows.length > 0
      ? domRows
      : slugItems.map((item) => ({
          el: null as unknown as HTMLElement,
          text: item.text,
          depth: item.depth,
        }));
  const jump = (row: TocRow) => {
    if (row.el) {
      scrollIntoViewAnimated(row.el);
      return;
    }
    // slug fallback: hosts that stamp matching ids
    const slug = slugItems.find((item) => item.text === row.text);
    const heading = slug ? document.getElementById(slug.id) : null;
    if (heading) {
      scrollIntoViewAnimated(heading);
    }
  };
  if (rows.length < minItems) {
    return null;
  }

  if (variant === "floating") {
    // PORTAL past the host tree: hosts wrap answers in transformed ancestors
    // (stream animations, draggable docks) — a fixed FAB inside one would
    // position against that ancestor and land mid-document.  The overlay
    // drawer's panel wins when one wraps this tree (useOverlayPanel): the
    // body-level FAB would sit under the drawer's z-[60] surface.
    return createPortal(
      <div className={cn("fixed end-6 bottom-6 z-40 print-hide", className)}>
        <button
          ref={fabRef}
          aria-expanded={floatingOpen}
          aria-label={label ?? t("toc.label")}
          className={cn(ICON_BTN, GLASS, "transition-all")}
          onClick={() => setFloatingOpen(!floatingOpen)}
          type="button"
        >
          <ListTree aria-hidden="true" className="size-4" />
        </button>
        <Popover open={floatingOpen} onClose={() => setFloatingOpen(false)} anchorRef={fabRef} side="top" align="end">
          <ul className="space-y-0.5 p-3">
            {rows.map((row, index) => (
              <li key={`${index}-${row.text}`}>
                <button
                  className={cn(
                    "block w-full cursor-pointer py-1 text-start text-sm text-ink-3 transition-colors hover:text-ink",
                    row.depth === 3 ? "ps-7" : "ps-2",
                  )}
                  onClick={() => {
                    setFloatingOpen(false);
                    jump(row);
                  }}
                  type="button"
                >
                  {row.text}
                </button>
              </li>
            ))}
          </ul>
        </Popover>
      </div>,
      overlayPanel ?? document.body,
    );
  }
  return (
    <section aria-label={label ?? t("toc.label")} className={cn("mb-5", className)}>
      {/* the same module-header voice as every rail card (RunHeader):
          icon 4.5 + text-base semibold — never a lone mono eyebrow */}
      <RunHeader icon={ListTree} title={label ?? t("toc.label")} />
      <div className="mt-3 rounded-xl border border-line/80 bg-surface-2/20 p-1.5">
        <ul className="space-y-0.5">
          {rows.map((row, index) => (
            <li key={`${index}-${row.text}`}>
              <button
                className="flex w-full cursor-pointer items-start gap-2 rounded-lg px-2 py-1.5 text-start text-control leading-relaxed text-ink-2 transition-colors hover:bg-surface-2/60 hover:text-ink"
                onClick={() => {
                  jump(row);
                }}
                type="button"
              >
                <span className="mt-0.5 shrink-0 font-mono text-[11px] tabular-nums text-ink-3">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={cn("min-w-0 flex-1 break-words", row.depth === 3 && "ps-3")}>{row.text}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
