import { ChevronDown, ChevronUp, ListTree } from "lucide-react";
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

import { Divider } from "../atoms/Divider/Divider.tsx";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { useOverlayPanel } from "../elements/Drawer/overlayPanel.ts";
import { Popover } from "../elements/Popover/Popover.tsx";
import { TocList } from "../elements/TocList/TocList.tsx";
import { animateScroll, jumpToSection } from "../hooks/animateScroll.ts";
import { useScrollSpy } from "../hooks/useScrollSpy.ts";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { GLASS_STRONG } from "../styles/fragments.ts";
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
  /** Extra icon controls rendered above the built-in TOC / jump controls inside
   *  ONE capsule (never mount a second fixed FAB that overlaps the dock). */
  actions?: React.ReactNode;
  /** Classes applied to BOTH the `actions` wrapper and its divider (e.g. `"lg:hidden"`
   *  for mobile-only navigation triggers that must leave zero divider on desktop). */
  actionsClassName?: string;
  /** Fade the whole capsule out after `idleMs` without scroll/interaction so
   *  screenshots stay unobstructed; any scroll wakes it immediately (default true). */
  autoHide?: boolean;
  /** Idle delay in ms before auto-hide (default 2500). */
  idleMs?: number;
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
 *  the scroll track — they never pop in/out at different thresholds. Compact
 *  Modulor `size-mod-sm` (32px) slots on a `gap-0.5` / `p-1` 42px outer strong-glass
 *  (`GLASS_STRONG`, 92% surface — underlying icons never bleed through) capsule with
 *  zero-margin 14px hairline dividers keep the dock slim instead
 *  of covering corner links. When a desktop
 *  right rail is visible (`isDesktop && railCount > 0 && railOpen`) the dock's
 *  TOC trigger hides (the rail's own header carries the hide control); once
 *  rail hidden the dock's TOC button restores it directly. On viewports below
 *  `lg` or on pages without a registered rail, the TOC button opens the opaque
 *  paper TOC Popover (pure outline list, no rail pin controls). */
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
  actionsClassName,
  autoHide = true,
  idleMs = 2500,
  style,
  className,
}: PageNavDockProps) {
  const t = useZjT();
  const ctx = usePageNav();
  const overlayPanel = useOverlayPanel();
  const posMode = position ?? (overlayPanel ? "absolute" : "fixed");
  const heading = label ?? t("toc.label");
  const railOpen = ctx?.railOpen ?? true;
  const railCount = ctx?.railCount ?? 0;
  const popoverOpen = ctx?.popoverOpen ?? false;
  const setRailOpen = ctx?.setRailOpen;
  const setPopoverOpen = ctx?.setPopoverOpen;

  const [mounted, setMounted] = useState(false);
  const registerDock = ctx?.registerDock;
  useEffect(() => {
    if (!registerDock) return;
    return registerDock();
  }, [registerDock]);
  // Dock renders null until `mounted` so initialising from matchMedia never
  // causes an SSR hydration mismatch and avoids a first-frame TOC flash.
  const [isDesktop, setIsDesktop] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia(DESKTOP_QUERY).matches,
  );
  const [autoBox, setAutoBox] = useState<HTMLElement | null>(null);
  const [autoItems, setAutoItems] = useState<TocItem[]>([]);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [idleHidden, setIdleHidden] = useState(false);
  const clickTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const hoveredRef = useRef(false);
  const focusedRef = useRef(false);
  const tocBtnRef = useRef<HTMLButtonElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (clickTimerRef.current !== null) window.clearTimeout(clickTimerRef.current);
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
    };
  }, []);

  // Idle auto-hide: (re)arm the timer on wake; never hide while the pointer
  // hovers the capsule, focus is inside it, or the TOC popover is open.
  const wakeChrome = useCallback(() => {
    setIdleHidden(false);
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (!autoHide) return;
    hideTimerRef.current = window.setTimeout(() => {
      hideTimerRef.current = null;
      if (hoveredRef.current || focusedRef.current || popoverOpen) return;
      setIdleHidden(true);
    }, idleMs);
  }, [autoHide, idleMs, popoverOpen]);

  useEffect(() => {
    if (!mounted) return;
    wakeChrome();
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };
  }, [mounted, wakeChrome]);

  // Any scroll (window or inner scroller via capture) or wheel/touch input wakes it.
  useEffect(() => {
    if (!mounted || !autoHide) return;
    window.addEventListener("scroll", wakeChrome, { passive: true, capture: true });
    window.addEventListener("wheel", wakeChrome, { passive: true });
    window.addEventListener("touchstart", wakeChrome, { passive: true });
    return () => {
      window.removeEventListener("scroll", wakeChrome, { capture: true } as EventListenerOptions);
      window.removeEventListener("wheel", wakeChrome);
      window.removeEventListener("touchstart", wakeChrome);
    };
  }, [mounted, autoHide, wakeChrome]);

  // While hidden, approaching the capsule's corner region wakes it too (cached
  // rect read once per hidden period — zero layout reads on pointermove).
  useEffect(() => {
    if (!mounted || !autoHide || !idleHidden) return;
    const rect = dockRef.current?.getBoundingClientRect();
    if (!rect) return;
    const onMove = (e: PointerEvent) => {
      if (
        e.clientX >= rect.left - 24 &&
        e.clientX <= rect.right + 24 &&
        e.clientY >= rect.top - 24 &&
        e.clientY <= rect.bottom + 24
      ) {
        wakeChrome();
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mounted, autoHide, idleHidden, wakeChrome]);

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

  const hasToc = toc !== false && items.length > 0;
  const resolvedOnSelect = onSelect ?? ctx?.tocOnSelect;
  // Desktop rail already visible -> its own rail TOC suffices and the dock's
  // TOC trigger hides. Once rail is hidden, the dock button restores it directly.
  const railActive = isDesktop && railCount > 0 && railOpen;
  const restoresRail = isDesktop && railCount > 0 && !railOpen;
  const showTocTrigger = hasToc && !railActive;
  const tocTriggerLabel = restoresRail ? t("toc.showRail") : heading;

  const handleTocClick = () => {
    if (restoresRail) {
      setRailOpen?.(true);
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
  if (!bounds.scrollable && !hasToc && !actions) return null;

  const chromeHidden = autoHide && idleHidden;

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
        <nav aria-label={heading}>
          <TocList
            items={items.map((item) => ({
              id: item.id,
              text: item.text,
              href: item.href ?? `#${item.id}`,
              depth: item.depth,
            }))}
            activeId={effectiveActiveId}
            onItemSelect={(id, event) => {
              const item = items.find((entry) => entry.id === id);
              if (!item) return;
              const modified =
                event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || (event.button ?? 0) !== 0;
              if (modified || event.defaultPrevented) return;
              setPickedId(item.id);
              if (clickTimerRef.current !== null) window.clearTimeout(clickTimerRef.current);
              clickTimerRef.current = window.setTimeout(() => {
                setPickedId(null);
                clickTimerRef.current = null;
              }, 800);
              if (resolvedOnSelect) {
                event.preventDefault();
                resolvedOnSelect(item.id, event);
              } else if (!item.href || item.href === `#${item.id}`) {
                jumpToSection(event, item.id);
              }
              setPopoverOpen?.(false);
            }}
          />
        </nav>
      </div>
    </Popover>
  );

  const dockNode = (
    <>
      <div
        ref={dockRef}
        aria-hidden={chromeHidden || undefined}
        className={cn(
          GLASS_STRONG,
          "flex flex-col items-center gap-0.5 rounded-full p-1 transition-opacity dur-slow print-hide",
          posMode === "fixed" ? "fixed end-6 z-40" : "absolute end-6 z-40",
          chromeHidden ? "pointer-events-none opacity-0" : "opacity-100",
          className,
        )}
        data-zj-page-nav=""
        inert={chromeHidden || undefined}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            focusedRef.current = false;
            wakeChrome();
          }
        }}
        onFocusCapture={() => {
          focusedRef.current = true;
          wakeChrome();
        }}
        onPointerEnter={() => {
          hoveredRef.current = true;
          wakeChrome();
        }}
        onPointerLeave={() => {
          hoveredRef.current = false;
          wakeChrome();
        }}
        style={{ bottom: DEFAULT_BOTTOM, ...style }}
      >
        {actions ? <div className={cn("flex flex-col items-center gap-0.5", actionsClassName)}>{actions}</div> : null}
        {actions ? <Divider className={cn("my-0 w-3.5", actionsClassName)} /> : null}
        {showTocTrigger ? (
          <>
            <IconButton
              ref={tocBtnRef}
              active={popoverOpen}
              className="size-mod-sm"
              expanded={popoverOpen}
              label={tocTriggerLabel}
              onClick={handleTocClick}
              variant="ghost"
            >
              <ListTree aria-hidden="true" className="size-4" />
            </IconButton>
            <Divider className="my-0 w-3.5" />
          </>
        ) : null}
        <IconButton
          className="size-mod-sm"
          disabled={bounds.atTop}
          label={topLabel ?? t("misc.backToTop")}
          onClick={() => handleJump("top")}
          variant="ghost"
        >
          <ChevronUp aria-hidden="true" className="size-4" />
        </IconButton>
        <IconButton
          className="size-mod-sm"
          disabled={bounds.atBottom}
          label={bottomLabel ?? t("misc.jumpToBottom")}
          onClick={() => handleJump("bottom")}
          variant="ghost"
        >
          <ChevronDown aria-hidden="true" className="size-4" />
        </IconButton>
      </div>
      {showTocTrigger ? popoverNode : null}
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
