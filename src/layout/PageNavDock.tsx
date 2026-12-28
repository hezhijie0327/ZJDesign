import { ChevronDown, ChevronUp, ListTree, PanelRightOpen } from "lucide-react";
import {
  type CSSProperties,
  type MouseEvent,
  type RefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import { Button } from "../atoms/Button/Button.tsx";
import { Divider } from "../atoms/Divider/Divider.tsx";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { useOverlayPanel } from "../elements/Drawer/overlayPanel.ts";
import { Popover } from "../elements/Popover/Popover.tsx";
import { animateScroll, jumpToSection } from "../hooks/animateScroll.ts";
import { useScrollSpy } from "../hooks/useScrollSpy.ts";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { GLASS } from "../styles/fragments.ts";
import { PageNavProvider, usePageNav } from "./pageNavContext.ts";
import type { TocItem } from "./TableOfContents.tsx";

const EDGE_EPSILON = 8;
const DESKTOP_QUERY = "(min-width: 1024px)";
const DEFAULT_BOTTOM = "var(--zj-page-nav-bottom, calc(1.5rem + env(safe-area-inset-bottom)))";

export interface PageNavDockProps {
  /** Explicit outline for the TOC popover; omit to use the page-registered
   *  outline (from `Reader` / a rail host via context) or auto-collected DOM
   *  headings; pass `false` (or `[]`) to hide the TOC button. */
  toc?: TocItem[] | false;
  /** TOC accessible label / popover title (defaults to package i18n `toc.label`) */
  label?: string;
  /** Back-to-top button accessible label (defaults to `misc.backToTop`) */
  topLabel?: string;
  /** Jump-to-bottom button accessible label (defaults to `misc.jumpToBottom`) */
  bottomLabel?: string;
  /** Custom unmodified left-click outline navigation (called after preventDefault) */
  onSelect?: (id: string, event: MouseEvent<HTMLAnchorElement>) => void;
  /** Explicit inner scroll container for up/down jumps (default: nearest window
   *  scroll, or the surrounding overlay/Drawer `[data-zjs-scroller]`). */
  scroller?: HTMLElement | null;
  /** Root scope for automatic heading collection (default: surrounding overlay
   *  panel, else `#main-content` / `<main>`). */
  scopeRef?: RefObject<HTMLElement | null>;
  /** `fixed` viewport corner (default outside overlays) or `absolute` inside a
   *  positioned parent / overlay panel. When `absolute` without an overlay panel
   *  the dock renders inline without portaling so the host container anchors it. */
  position?: "fixed" | "absolute";
  /** Extra icon controls rendered above the built-in TOC / jump controls */
  actions?: React.ReactNode;
  style?: CSSProperties;
  className?: string;
}

function slugLocal(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

/** Collect visible section headings in document order. Prefers `h2, h3` inside
 *  prose containers (`.prose`, `.zjs-prose`, `.zjs-answer-body`, `[data-toc-scope]`),
 *  falling back to top-level `h2`s on non-prose pages so card-grid `h3` titles
 *  never flood the outline. Stamps unique ids onto untagged headings. */
function collectDomToc(scope: HTMLElement, excludeDialogs: boolean): TocItem[] {
  const skip = (el: HTMLElement): boolean => {
    if (el.closest("nav, aside, [data-toc-ignore], [data-zj-page-nav], [data-zj-page-nav-popover]")) return true;
    return excludeDialogs && Boolean(el.closest('[role="dialog"]'));
  };
  const proseSelector = ".prose, .zjs-prose, .zjs-answer-body, [data-toc-scope]";
  const candidates = [
    ...(scope.matches(proseSelector) ? [scope] : []),
    ...scope.querySelectorAll<HTMLElement>(proseSelector),
  ];
  const proseRoots = candidates.filter((el) => !skip(el));
  const hasProse = proseRoots.length > 0;
  const out: TocItem[] = [];
  const taken = new Set<string>();

  for (const el of scope.querySelectorAll<HTMLElement>("h2, h3")) {
    if (skip(el)) continue;
    if (el.hasAttribute("data-zjs-pane-title") || el.getAttribute("aria-hidden") === "true") continue;
    if (!hasProse && el.tagName !== "H2") continue;
    if (hasProse && !proseRoots.some((root) => root.contains(el))) continue;
    const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
    if (!text) continue;

    const base = el.id || slugLocal(text) || "section";
    let id = base;
    let suffix = 2;
    while (taken.has(id) || (document.getElementById(id) !== null && document.getElementById(id) !== el)) {
      id = `${base}-${suffix}`;
      suffix += 1;
    }
    if (el.id !== id) el.id = id;
    taken.add(id);
    out.push({ id, text, depth: el.tagName === "H3" ? 3 : 2 });
  }
  return out;
}

function sameItems(a: TocItem[], b: TocItem[]): boolean {
  return (
    a.length === b.length &&
    a.every((item, i) => {
      const other = b[i];
      return other !== undefined && item.id === other.id && item.text === other.text && item.depth === other.depth;
    })
  );
}

/** Find the active inner scroll track marked with `[data-zjs-scroller]`: inside
 *  an overlay panel (root = panel) or on a fixed inner-scroller workspace. Only
 *  matches when its computed `overflow-y` actually scrolls (so responsive
 *  `lg:overflow-y-auto` columns fall back to window scrolling below `lg`). */
function findActiveScroller(root: HTMLElement): HTMLElement | null {
  const isDialog = root.getAttribute("role") === "dialog";
  for (const el of root.querySelectorAll<HTMLElement>("[data-zjs-scroller]")) {
    if (el.closest("[data-zj-page-nav]")) continue;
    if (!isDialog && el.closest('[role="dialog"]')) continue;
    const oy = window.getComputedStyle(el).overflowY;
    if ((oy === "auto" || oy === "scroll") && el.clientHeight > 0) return el;
  }
  return null;
}

/** Unified page navigation dock: ONE vertical optical-glass capsule holding
 *  `[TOC] [↑ top] [↓ bottom]` (+ optional extra `actions`), fixed at the
 *  bottom-end corner of every page (and inside the active overlay panel for
 *  Drawer bodies). Up/down stay mounted in fixed slots and dim at their end of
 *  the scroll track — they never pop in/out at different thresholds. The TOC
 *  button hides the desktop right rail in one click (and reflows the page via
 *  `PageNavContext`); once the rail is hidden — or on viewports below `lg`, or
 *  on pages without a registered rail — the same button opens the opaque paper
 *  TOC Popover, which offers re-pinning to the sidebar when the page has a rail. */
export function PageNavDock(props: PageNavDockProps) {
  const nav = usePageNav();
  if (!nav) {
    return (
      <PageNavProvider>
        <PageNavDockView {...props} />
      </PageNavProvider>
    );
  }
  return <PageNavDockView {...props} />;
}

function PageNavDockView({
  toc,
  label,
  topLabel,
  bottomLabel,
  onSelect,
  scroller,
  scopeRef,
  position,
  actions,
  style,
  className,
}: PageNavDockProps) {
  const t = useZjT();
  const ctx = usePageNav();
  const overlayPanel = useOverlayPanel();
  const posMode = position ?? (overlayPanel ? "absolute" : "fixed");
  const heading = label ?? t("toc.label");

  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [autoBox, setAutoBox] = useState<HTMLElement | null>(null);
  const [autoItems, setAutoItems] = useState<TocItem[]>([]);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const clickTimerRef = useRef<number | null>(null);
  const tocBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (clickTimerRef.current !== null) window.clearTimeout(clickTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const mql = window.matchMedia(DESKTOP_QUERY);
    const sync = () => setIsDesktop(mql.matches);
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, []);

  // Resolve the active inner scroll track (drawer scroller or host-marked
  // `[data-zjs-scroller]` workspace column); null = window scrolling.
  useEffect(() => {
    if (!mounted || scroller !== undefined) {
      setAutoBox(null);
      return;
    }
    const compute = () => {
      const root =
        overlayPanel ??
        scopeRef?.current ??
        document.getElementById("main-content") ??
        document.querySelector("main") ??
        document.body;
      setAutoBox(root ? findActiveScroller(root) : null);
    };
    compute();
    const raf = window.requestAnimationFrame(compute);
    window.addEventListener("resize", compute, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", compute);
    };
  }, [mounted, scroller, overlayPanel, scopeRef]);

  const targetBox = scroller !== undefined ? scroller : autoBox;
  const contextItems = ctx?.tocItems ?? null;
  const autoEnabled = toc === undefined && contextItems === null;

  // Auto-collect outline from rendered headings when neither explicit nor
  // context-registered items are provided; observe body prose mounts.
  useEffect(() => {
    if (!mounted || !autoEnabled || typeof document === "undefined") return;
    // Inside a Drawer scope to the scrolling content box so drawer chrome
    // headers and the dock/popover (portaled outside it) never enter the outline.
    const scope =
      scopeRef?.current ??
      (overlayPanel
        ? (overlayPanel.querySelector<HTMLElement>("[data-zjs-scroller]") ?? overlayPanel)
        : (document.getElementById("main-content") ?? document.querySelector("main") ?? document.body));
    if (!scope) return;
    let raf = 0;
    const collect = () => {
      raf = 0;
      const next = collectDomToc(scope, !overlayPanel);
      setAutoItems((prev) => (sameItems(prev, next) ? prev : next));
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(collect);
    };
    collect();
    const observer = new MutationObserver(schedule);
    observer.observe(scope, { childList: true, characterData: true, subtree: true });
    return () => {
      observer.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [mounted, autoEnabled, scopeRef, overlayPanel]);

  const items = useMemo<TocItem[]>(() => {
    if (toc === false) return [];
    if (toc !== undefined) return toc;
    if (contextItems !== null) return contextItems;
    return autoItems;
  }, [toc, contextItems, autoItems]);

  const ids = useMemo(() => items.map((item) => item.id), [items]);
  const { activeId: spyId } = useScrollSpy(ids);
  const effectiveActiveId = pickedId ?? spyId ?? ids[0] ?? null;

  // Scroll boundary tracking on window or an explicit inner scroller.
  const [bounds, setBounds] = useState({ scrollable: false, atTop: true, atBottom: true });
  useEffect(() => {
    if (!mounted) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const top = targetBox ? targetBox.scrollTop : window.scrollY;
      const viewH = targetBox ? targetBox.clientHeight : window.innerHeight;
      const fullH = targetBox ? targetBox.scrollHeight : document.documentElement.scrollHeight;
      const max = Math.max(0, fullH - viewH);
      const next = { scrollable: max > EDGE_EPSILON, atTop: top <= EDGE_EPSILON, atBottom: max - top <= EDGE_EPSILON };
      setBounds((prev) =>
        prev.scrollable === next.scrollable && prev.atTop === next.atTop && prev.atBottom === next.atBottom
          ? prev
          : next,
      );
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(read);
    };
    read();
    const scrollTarget: Window | HTMLElement = targetBox ?? window;
    scrollTarget.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(schedule);
      resizeObserver.observe(targetBox ?? document.documentElement);
    }
    return () => {
      scrollTarget.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resizeObserver?.disconnect();
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [mounted, targetBox]);

  const railOpen = ctx?.railOpen ?? true;
  const railCount = ctx?.railCount ?? 0;
  const popoverOpen = ctx?.popoverOpen ?? false;
  const setRailOpen = ctx?.setRailOpen;
  const setPopoverOpen = ctx?.setPopoverOpen;
  const hasToc = toc !== false && items.length > 0;
  const railActive = isDesktop && railCount > 0 && railOpen;
  const tocTriggerLabel = railActive ? t("toc.hideRail") : heading;

  const handleTocClick = () => {
    if (railActive) {
      setRailOpen?.(false);
      setPopoverOpen?.(false);
      return;
    }
    setPopoverOpen?.(!popoverOpen);
  };

  const handleJump = useCallback(
    (direction: "top" | "bottom") => {
      if (targetBox) {
        animateScroll(targetBox, { top: direction === "top" ? 0 : targetBox.scrollHeight });
      } else {
        animateScroll(window, { top: direction === "top" ? 0 : document.documentElement.scrollHeight });
      }
    },
    [targetBox],
  );

  if (!mounted) return null;
  // Non-scrolling pages without an outline (short forms, KVM video stages) stay clean.
  if (!bounds.scrollable && !hasToc) return null;

  const popoverNode = (
    <Popover
      align="end"
      anchorRef={tocBtnRef}
      container={overlayPanel}
      onClose={() => setPopoverOpen?.(false)}
      open={popoverOpen}
      role="dialog"
      side="top"
      title={heading}
    >
      <div className="p-3 text-sm" data-zj-page-nav-popover="">
        {isDesktop && railCount > 0 && setRailOpen ? (
          <div className="mb-3">
            <Button
              className="w-full justify-center gap-1.5"
              onClick={() => {
                setRailOpen(!railOpen);
                setPopoverOpen?.(false);
              }}
              size="xs"
              variant="outline"
            >
              <PanelRightOpen aria-hidden="true" className="size-3.5" />
              {railOpen ? t("toc.hideRail") : t("toc.showRail")}
            </Button>
          </div>
        ) : null}
        <nav aria-label={heading}>
          <ul className="space-y-1 border-l border-line">
            {items.map((item) => {
              const active = item.id === effectiveActiveId;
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
                    onClick={(event) => {
                      const modified =
                        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || (event.button ?? 0) !== 0;
                      if (modified) return;
                      if (event.defaultPrevented) return;
                      setPickedId(item.id);
                      if (clickTimerRef.current !== null) window.clearTimeout(clickTimerRef.current);
                      clickTimerRef.current = window.setTimeout(() => {
                        setPickedId(null);
                        clickTimerRef.current = null;
                      }, 800);
                      if (onSelect) {
                        event.preventDefault();
                        onSelect(item.id, event);
                      } else if (!item.href || item.href === `#${item.id}`) {
                        jumpToSection(event, item.id);
                      }
                      setPopoverOpen?.(false);
                    }}
                  >
                    <span className="line-clamp-2 break-words" title={item.text}>
                      {item.text}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </Popover>
  );

  const dockNode = (
    <>
      <div
        className={cn(
          GLASS,
          "flex flex-col items-center gap-0.5 rounded-full p-1.5 print-hide",
          posMode === "fixed" ? "fixed end-6 z-40" : "absolute end-6 z-40",
          className,
        )}
        data-zj-page-nav=""
        style={{ bottom: DEFAULT_BOTTOM, ...style }}
      >
        {actions ? <div className="flex flex-col items-center gap-0.5">{actions}</div> : null}
        {actions ? <Divider className="w-5" /> : null}
        {hasToc ? (
          <>
            <IconButton
              ref={tocBtnRef}
              active={popoverOpen || railActive}
              className="size-10"
              expanded={popoverOpen || railActive}
              label={tocTriggerLabel}
              onClick={handleTocClick}
              variant="ghost"
            >
              <ListTree aria-hidden="true" className="size-4" />
            </IconButton>
            <Divider className="w-5" />
          </>
        ) : null}
        <IconButton
          className="size-10"
          disabled={bounds.atTop}
          label={topLabel ?? t("misc.backToTop")}
          onClick={() => handleJump("top")}
          variant="ghost"
        >
          <ChevronUp aria-hidden="true" className="size-4" />
        </IconButton>
        <IconButton
          className="size-10"
          disabled={bounds.atBottom}
          label={bottomLabel ?? t("misc.jumpToBottom")}
          onClick={() => handleJump("bottom")}
          variant="ghost"
        >
          <ChevronDown aria-hidden="true" className="size-4" />
        </IconButton>
      </div>
      {hasToc ? popoverNode : null}
    </>
  );

  if (posMode === "fixed") {
    return createPortal(dockNode, overlayPanel ?? document.body);
  }
  if (overlayPanel) {
    return createPortal(dockNode, overlayPanel);
  }
  return dockNode;
}
