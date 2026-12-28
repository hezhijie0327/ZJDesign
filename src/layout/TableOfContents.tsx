import { ListTree, PanelRightClose } from "lucide-react";
import { type MouseEvent, useEffect, useMemo, useRef, useState } from "react";

import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { useOverlayPanel } from "../elements/Drawer/overlayPanel.ts";
import { Popover } from "../elements/Popover/Popover.tsx";
import { Tooltip } from "../elements/Tooltip/Tooltip.tsx";
import { jumpToSection } from "../hooks/animateScroll.ts";
import { useScrollSpy } from "../hooks/useScrollSpy.ts";
import { useZjT } from "../i18n/context.tsx";
import { FAB_STACK } from "../lib/fabStack.ts";
import { type HeadingInlineLabel, headingInlineLabel, unwrapTocHtml } from "../lib/tocLabel.ts";
import { cn } from "../styles/cn.ts";
import { EYEBROW } from "../styles/fragments.ts";
import { usePageNav } from "./pageNavContext.ts";

export interface TocItem {
  /** The heading's anchor id (the same origin as rehype-slug anchors) */
  id: string;
  text: string;
  /** Optional pre-rendered inline HTML label (from the body renderer, with
   *  nested `<a>` links unwrapped); when omitted or before mount, the label
   *  resolves from the live `#id` heading DOM so math/inline formatting match
   *  the body renderer automatically. */
  html?: string;
  /** 2 = top level, 3 = one indent in */
  depth: 2 | 3;
  /** Optional full href override (e.g. hash-router deep links "#/route?section=id");
   *  defaults to "#<id>" */
  href?: string;
}

export interface TableOfContentsProps {
  items: TocItem[];
  /** The nav's accessible label / eyebrow (defaults to "On this page") */
  label?: string;
  /** "rail" (default) is the wide-screen list docked by `PageFrame`'s sticky
   *  rail track (custom hosts outside PageFrame may pass `sticky top-…` via
   *  className); "collapse" is the small-screen floating trigger (docked above
   *  BackToTop via FAB_STACK) that opens the section list as an anchored panel */
  variant?: "rail" | "collapse";
  /** Controlled active section override; omit (undefined) for built-in scroll-spy + click tracking */
  activeId?: string | null;
  /** Custom unmodified left-click navigation (e.g. hash-router scroll + replaceState);
   *  called after preventDefault. Omit for default jumpToSection behavior */
  onSelect?: (id: string, event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

/** The reading pane's table of contents: a rail list docked by the host's
 *  sticky rail track (`PageFrame` `aside` owns stickiness and the single
 *  overflow scroll container, so this nav never nests a second sticky or
 *  scrollbar); the active section tracks the shared `useScrollSpy` hook (band
 *  + page-bottom fallback so the last short section highlights). Real
 *  `<a href="#id">` links jump via `jumpToSection`. Empty items render nothing. */
export function TableOfContents({
  items,
  label,
  variant = "rail",
  activeId,
  onSelect,
  className,
}: TableOfContentsProps) {
  const t = useZjT();
  const nav = usePageNav();
  const heading = label ?? t("toc.label");
  const ids = useMemo(() => items.map((item) => item.id), [items]);
  const { activeId: spyActiveId } = useScrollSpy(ids);
  const liveSpyId = spyActiveId ?? ids[0] ?? null;
  const [clickedId, setClickedId] = useState<string | null>(null);
  const clickTimerRef = useRef<number | null>(null);
  useEffect(() => {
    return () => {
      if (clickTimerRef.current !== null) window.clearTimeout(clickTimerRef.current);
    };
  }, []);
  // Keep clicked item lit through the smooth-scroll window, then hand back to live spy.
  const effectiveActiveId = activeId !== undefined ? activeId : (clickedId ?? liveSpyId);
  const [tocOpen, setTocOpen] = useState(false);
  const tocFabRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const overlayPanel = useOverlayPanel();
  const [domLabels, setDomLabels] = useState<Record<string, HeadingInlineLabel>>({});

  // Labels come from the rendered body headings themselves — the same renderer
  // output as the article body (KaTeX formulas once lazy math mounts, inline
  // code/bold/mark formatting intact). Observe document heading mutations and
  // ignore mutations inside this nav so label updates never self-trigger.
  useEffect(() => {
    if (typeof document === "undefined") return;
    let raf = 0;
    let disposed = false;
    const collect = () => {
      raf = 0;
      if (disposed) return;
      const next: Record<string, HeadingInlineLabel> = {};
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const label = headingInlineLabel(el);
        if (label.text) next[item.id] = label;
      }
      setDomLabels((prev) => {
        const prevKeys = Object.keys(prev);
        const nextKeys = Object.keys(next);
        if (prevKeys.length === nextKeys.length && nextKeys.every((k) => prev[k]?.html === next[k]?.html)) {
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
    const observer = new MutationObserver((records) => {
      const nav = navRef.current;
      if (nav && records.every((r) => nav.contains(r.target))) return;
      schedule();
    });
    if (document.body) observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    return () => {
      disposed = true;
      observer.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [items]);

  if (items.length === 0 || (variant === "rail" && nav && nav.railCount > 0 && !nav.railOpen)) {
    return null;
  }

  const list = (
    <ul className="space-y-1 border-l border-line">
      {items.map((item) => {
        const active = item.id === effectiveActiveId;
        const label = domLabels[item.id];
        const domHtml = label?.html;
        const labelHtml = domHtml?.includes("<") ? domHtml : item.html ? unwrapTocHtml(item.html) : undefined;
        const plainText = label?.text || item.text;
        return (
          <li key={item.id}>
            <a
              aria-current={active ? "location" : undefined}
              className={cn(
                "-ml-px block border-l py-1 text-sm transition-colors",
                item.depth === 3 ? "pl-7" : "pl-4",
                active
                  ? "border-accent font-medium text-accent"
                  : "border-transparent text-ink-3 hover:border-line hover:text-ink",
              )}
              href={item.href ?? `#${item.id}`}
              title={item.text || undefined}
              onClick={(event) => {
                const modified =
                  event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || (event.button ?? 0) !== 0;
                if (modified) {
                  return;
                }
                if (activeId === undefined) {
                  setClickedId(item.id);
                  if (clickTimerRef.current !== null) window.clearTimeout(clickTimerRef.current);
                  clickTimerRef.current = window.setTimeout(() => {
                    setClickedId(null);
                    clickTimerRef.current = null;
                  }, 800);
                }
                if (onSelect) {
                  event.preventDefault();
                  onSelect(item.id, event);
                } else {
                  jumpToSection(event, item.id);
                }
                if (variant === "collapse") {
                  setTocOpen(false);
                }
              }}
            >
              {labelHtml ? (
                <span
                  className="zjs-toc-label"
                  // biome-ignore lint/security/noDangerouslySetInnerHtml: inline label cloned from the rendered body heading (or host build HTML) with nested <a> links unwrapped
                  dangerouslySetInnerHTML={{ __html: labelHtml }}
                />
              ) : (
                <span className="zjs-toc-label">{plainText}</span>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );

  if (variant === "collapse") {
    return (
      <nav aria-label={heading} className={cn("print-hide", className)} ref={navRef}>
        <div className={cn("fixed end-6 z-40 print-hide", FAB_STACK.aboveBottom)}>
          <Tooltip content={heading}>
            <IconButton
              ref={tocFabRef}
              className="size-10 rounded-full"
              expanded={tocOpen}
              label={heading}
              onClick={() => setTocOpen(!tocOpen)}
              title=""
              variant="glass"
            >
              <ListTree aria-hidden="true" className="size-4" />
            </IconButton>
          </Tooltip>
          <Popover
            align="end"
            anchorRef={tocFabRef}
            container={overlayPanel}
            onClose={() => setTocOpen(false)}
            open={tocOpen}
            role="dialog"
            side="top"
          >
            <div className="p-3 text-sm">{list}</div>
          </Popover>
        </div>
      </nav>
    );
  }

  const showRailHide = Boolean(nav && nav.railCount > 0);
  return (
    <nav aria-label={heading} className={cn("py-2", className)} ref={navRef}>
      {showRailHide ? (
        <div className="mb-3 flex h-6 items-center justify-between gap-2">
          <p className={EYEBROW}>{heading}</p>
          <IconButton label={t("toc.hideRail")} onClick={() => nav?.setRailOpen(false)} size="xs" variant="ghost">
            <PanelRightClose aria-hidden="true" className="size-3.5" />
          </IconButton>
        </div>
      ) : (
        <p className={cn(EYEBROW, "mb-3")}>{heading}</p>
      )}
      {list}
    </nav>
  );
}
