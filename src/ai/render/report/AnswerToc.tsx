import { ListTree } from "lucide-react";
import { type RefObject, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useOverlayPanel } from "../../../elements/Drawer/overlayPanel.ts";
import { Popover } from "../../../elements/Popover/Popover.tsx";
import { scrollIntoViewAnimated } from "../../../hooks/animateScroll.ts";
import { useMotionAllowed } from "../../../hooks/motion.ts";
import { useZjT } from "../../../i18n/index.ts";
import { extractToc } from "../../../markdown/slug.ts";
import { RunHeader } from "../../../matter/run/RunHeader.tsx";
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

/** The AI answer's "on this page": the report's h2/h3 outline on a hairline
 *  rail with an accent active rule (`border-accent`), jumping through
 *  `scrollIntoViewAnimated` when motion is allowed and an instant jump
 *  otherwise. "card" rides the run rail; "floating" is the phones' glass
 *  trigger (one instance per answer recommended). */
export function AnswerToc({ markdown, scopeRef, label, minItems = 3, variant = "card", className }: AnswerTocProps) {
  const t = useZjT();
  const motionAllowed = useMotionAllowed();
  const slugItems = useMemo(() => extractToc(markdown), [markdown]);
  const [domRows, setDomRows] = useState<TocRow[] | null>(null);
  const [activeText, setActiveText] = useState<string | null>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const [floatingOpen, setFloatingOpen] = useState(false);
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
      const next: TocRow[] = [];
      for (const el of root.querySelectorAll<HTMLElement>("h2, h3")) {
        const text = (el.textContent ?? "").trim();
        if (!text || el.hasAttribute("data-zjs-pane-title")) {
          continue;
        }
        const parent = el.parentElement;
        const anchor = parent && parent.tagName === "SECTION" && parent.id ? parent : el;
        next.push({ el: anchor, text, depth: el.tagName === "H3" ? 3 : 2 });
      }
      setDomRows(next);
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

  const rows: TocRow[] = useMemo(
    () =>
      scopeRef && domRows && domRows.length > 0
        ? domRows
        : slugItems.map((item) => ({
            el: null as unknown as HTMLElement,
            text: item.text,
            depth: item.depth,
          })),
    [scopeRef, domRows, slugItems],
  );

  // active section tracking (accent rule on the current heading's row)
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }
    const targets = rows.map((row) => row.el).filter((el) => Boolean(el?.isConnected));
    if (targets.length === 0) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) {
          return;
        }
        const first = visible[0]?.target;
        const match = rows.find((row) => row.el === first);
        if (match) {
          setActiveText(match.text);
        }
      },
      { rootMargin: "-10% 0px -75% 0px" },
    );
    for (const target of targets) {
      observer.observe(target);
    }
    return () => {
      observer.disconnect();
    };
  }, [rows]);

  const jump = (row: TocRow) => {
    setActiveText(row.text);
    const slug = slugItems.find((item) => item.text === row.text);
    const target = row.el ?? (slug ? document.getElementById(slug.id) : null);
    if (!target) {
      return;
    }
    if (motionAllowed) {
      scrollIntoViewAnimated(target, "start");
    } else {
      target.scrollIntoView({ behavior: "instant", block: "start" });
    }
  };
  if (rows.length < minItems) {
    return null;
  }

  if (variant === "floating") {
    // PORTAL past the host tree: hosts wrap answers in transformed ancestors
    // (stream animations, draggable docks) — a fixed FAB inside one would
    // position against that ancestor. Inside an overlay Drawer, portal into
    // its panel so the FAB clears the drawer's z-60 surface.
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
                    "block w-full cursor-pointer border-s-2 py-1 ps-2 text-start text-sm transition-colors dur-fast",
                    row.text === activeText
                      ? "border-accent font-medium text-ink"
                      : "border-transparent text-ink-3 hover:border-accent hover:text-ink",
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
      <RunHeader count={rows.length} icon={ListTree} title={label ?? t("toc.label")} />
      <ul className="mt-2.5 space-y-1 px-1">
        {rows.map((row, index) => {
          const active = row.text === activeText;
          return (
            <li key={`${index}-${row.text}`}>
              <button
                className={cn(
                  "block w-full cursor-pointer rounded-field py-1.5 text-start text-control leading-5 transition-colors dur-fast",
                  row.depth === 3 ? "ps-6 pe-2.5" : "ps-2.5 pe-2.5",
                  active ? "bg-accent-soft font-medium text-accent" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
                )}
                onClick={() => {
                  jump(row);
                }}
                title={row.text}
                type="button"
              >
                <span className="line-clamp-2 break-words" dir="auto">
                  {row.text}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
