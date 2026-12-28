// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ListTree } from "lucide-react";
import { type RefObject, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BareLink } from "../../../atoms/BareLink/BareLink.tsx";
import { IconButton } from "../../../atoms/IconButton/IconButton.tsx";
import { useOverlayPanel } from "../../../elements/Drawer/overlayPanel.ts";
import { Popover } from "../../../elements/Popover/Popover.tsx";
import { scrollIntoViewAnimated } from "../../../hooks/animateScroll.ts";
import { useMotionAllowed } from "../../../hooks/motion.ts";
import { useScrollSpy } from "../../../hooks/useScrollSpy.ts";
import { useZjT } from "../../../i18n/context.tsx";
import { headingInlineLabel } from "../../../lib/tocLabel.ts";
import { extractToc, slugifyHeading } from "../../../markdown/slug.ts";
import { RunHeader } from "../../../matter/run/RunHeader.tsx";
import { cn } from "../../../styles/cn.ts";

export interface AnswerTocProps {
  /** The answer's raw markdown — the FALLBACK outline when no scope is given */
  markdown: string;
  /** The rendered answer column — reads live h2/h3 headings from it */
  scopeRef?: RefObject<HTMLElement | null>;
  label?: string;
  /** Below this many headings the toc renders nothing */
  minItems?: number;
  /** "card" (rail card) or "floating" (glass FAB + Popover for phones) */
  variant?: "card" | "floating";
  className?: string;
}

interface TocRow {
  /** Unique anchor id on the target element (stamped onto heading if absent) */
  id: string;
  /** Element the row scrolls to (or null before DOM mount / slug fallback) */
  el: HTMLElement | null;
  text: string;
  /** Inline HTML cloned from the rendered heading (links unwrapped) — matches body */
  html?: string;
  depth: 2 | 3;
}

function uniqueId(base: string, taken: Set<string>): string {
  const root = base.trim() || "section";
  let id = root;
  let n = 2;
  while (taken.has(id)) {
    id = `${root}-${n}`;
    n += 1;
  }
  taken.add(id);
  return id;
}

/** The AI answer's "on this page": heading outline keyed by unique element
 *  `id` (never heading text — duplicate "Overview" headings never highlight
 *  together), real `<BareLink href="#id">` anchors with `aria-current`,
 *  shared `useScrollSpy` tracking (including page-bottom fallback), ONE
 *  shared row renderer for `"card"` and `"floating"` (both keep depth
 *  indentation) and Drawer-aware `Popover` container. */
export function AnswerToc({ markdown, scopeRef, label, minItems = 3, variant = "card", className }: AnswerTocProps) {
  const t = useZjT();
  const motionAllowed = useMotionAllowed();
  const slugItems = useMemo(() => extractToc(markdown), [markdown]);
  const [domRows, setDomRows] = useState<TocRow[] | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const [floatingOpen, setFloatingOpen] = useState(false);
  const overlayPanel = useOverlayPanel();

  useEffect(() => {
    const root = scopeRef?.current;
    if (!root) {
      setDomRows(null);
      return;
    }
    let raf = 0;
    let disposed = false;
    const collect = () => {
      raf = 0;
      if (disposed) return;
      const next: TocRow[] = [];
      const taken = new Set<string>();
      for (const el of root.querySelectorAll<HTMLElement>("h2, h3")) {
        const label = headingInlineLabel(el);
        const text = label.text;
        if (!text || el.hasAttribute("data-zjs-pane-title")) {
          continue;
        }
        const parent = el.parentElement;
        const anchor = parent && parent.tagName === "SECTION" && parent.id ? parent : el;
        // Guarantee a UNIQUE id on the exact target element (duplicate heading
        // slugs or duplicate section ids get -2, -3 suffixes stamped in place).
        const desired = anchor.id || slugifyHeading(text) || "section";
        let id = desired;
        if (taken.has(id) || (document.getElementById(id) && document.getElementById(id) !== anchor)) {
          let suffix = 2;
          while (taken.has(`${desired}-${suffix}`) || document.getElementById(`${desired}-${suffix}`)) {
            suffix += 1;
          }
          id = `${desired}-${suffix}`;
        }
        if (anchor.id !== id) {
          anchor.id = id;
        }
        taken.add(id);
        next.push({ id, el: anchor, text, html: label.html, depth: el.tagName === "H3" ? 3 : 2 });
      }
      setDomRows((prev) => {
        if (
          prev &&
          prev.length === next.length &&
          prev.every(
            (row, i) =>
              row.id === next[i]?.id &&
              row.text === next[i]?.text &&
              row.html === next[i]?.html &&
              row.depth === next[i]?.depth,
          )
        ) {
          return prev;
        }
        return next;
      });
    };
    const schedule = () => {
      if (raf) window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(collect);
    };
    collect();
    const observer = new MutationObserver(schedule);
    observer.observe(root, { childList: true, characterData: true, subtree: true });
    return () => {
      disposed = true;
      observer.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [scopeRef]);

  const rows: TocRow[] = useMemo(() => {
    if (scopeRef && domRows && domRows.length > 0) {
      return domRows;
    }
    const taken = new Set<string>();
    return slugItems.map((item) => ({
      id: uniqueId(item.id, taken),
      el: null,
      text: item.text,
      depth: item.depth,
    }));
  }, [scopeRef, domRows, slugItems]);

  const ids = useMemo(() => rows.map((row) => row.id), [rows]);
  const { activeId: spyId } = useScrollSpy(ids);
  useEffect(() => {
    if (spyId) {
      setActiveId(spyId);
    }
  }, [spyId]);

  const jump = useCallback(
    (row: TocRow) => {
      setActiveId(row.id);
      const target = row.el?.isConnected ? row.el : document.getElementById(row.id);
      if (!target) {
        return;
      }
      if (motionAllowed) {
        scrollIntoViewAnimated(target, "start");
      } else {
        target.scrollIntoView({ behavior: "instant", block: "start" });
      }
    },
    [motionAllowed],
  );

  if (rows.length < minItems) {
    return null;
  }

  const renderRows = (closeAfter: boolean) =>
    rows.map((row) => {
      const active = row.id === activeId;
      return (
        <li key={row.id}>
          <BareLink
            aria-current={active ? "location" : undefined}
            className={cn(
              "block w-full cursor-pointer border-s-2 py-1.5 pe-2.5 text-start text-control leading-5 transition-colors dur-fast",
              row.depth >= 3 ? "ps-6" : "ps-3",
              active
                ? "border-accent bg-accent-soft font-medium text-accent"
                : "border-transparent text-ink-3 hover:border-accent hover:text-ink",
            )}
            href={`#${row.id}`}
            onClick={(event) => {
              event.preventDefault();
              if (closeAfter) setFloatingOpen(false);
              jump(row);
            }}
            title={row.text}
          >
            {row.html?.includes("<") ? (
              <span
                className="zjs-toc-label line-clamp-2 break-words"
                dir="auto"
                // biome-ignore lint/security/noDangerouslySetInnerHtml: inline label cloned from the rendered answer heading DOM with nested <a> unwrapped
                dangerouslySetInnerHTML={{ __html: row.html }}
              />
            ) : (
              <span className="line-clamp-2 break-words" dir="auto">
                {row.text}
              </span>
            )}
          </BareLink>
        </li>
      );
    });

  if (variant === "floating") {
    // Portal past transformed host wrappers so the fixed FAB docks to viewport;
    // Popover rides the SAME container so Drawer top-layer context is kept.
    return createPortal(
      <div className={cn("fixed end-6 bottom-6 z-40 print-hide", className)}>
        <IconButton
          expanded={floatingOpen}
          label={label ?? t("toc.label")}
          onClick={() => setFloatingOpen(!floatingOpen)}
          ref={fabRef}
          variant="glass"
        >
          <ListTree aria-hidden="true" className="size-4" />
        </IconButton>
        <Popover
          align="end"
          anchorRef={fabRef}
          container={overlayPanel}
          onClose={() => setFloatingOpen(false)}
          open={floatingOpen}
          side="top"
        >
          <ul className="space-y-0.5 p-3">{renderRows(true)}</ul>
        </Popover>
      </div>,
      overlayPanel ?? document.body,
    );
  }
  return (
    <section aria-label={label ?? t("toc.label")} className={cn("mb-5", className)}>
      <RunHeader count={rows.length} icon={ListTree} title={label ?? t("toc.label")} />
      <ul className="mt-2.5 space-y-1 px-1">{renderRows(false)}</ul>
    </section>
  );
}
