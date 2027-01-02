import { X } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { ProgressBar } from "../atoms/ProgressBar/ProgressBar.tsx";
import { MorphIcon } from "../elements/MorphIcon/MorphIcon.tsx";
import { NavBar } from "../elements/NavBar/NavBar.tsx";
import { useExitPresence } from "../hooks/useExitPresence.ts";
import { useScrollLock } from "../hooks/useScrollLock.ts";
import { useZjT } from "../i18n/context.tsx";
import { MORPH_GLYPHS } from "../lib/morphGlyphs.ts";
import { useOverlayLayer } from "../lib/overlayStack.ts";
import { cn } from "../styles/cn.ts";
import { GLASS_STRONG, SCRIM } from "../styles/fragments.ts";
import { Footer } from "./Footer.tsx";
import { PageNavDock, type PageNavDockProps } from "./PageNavDock.tsx";
import { PageNavProvider } from "./pageNavContext.ts";

export interface AppShellProps {
  /** Custom top header (e.g. `SiteNav`); omitted/`null` renders a built-in `NavBar` from `brand`/`center`/`actions`; pass `false` to render NO header (immersive/fullBleed surfaces that own their chrome) */
  header?: ReactNode;
  /** NavBar brand zone (wordmark) — ignored when `header` is supplied */
  brand?: ReactNode;
  /** NavBar center slot — ignored when `header` is supplied */
  center?: ReactNode;
  /** NavBar center visibility classes — ignored when `header` is supplied */
  centerClass?: string;
  /** NavBar right action area — ignored when `header` is supplied */
  actions?: ReactNode;
  /** The mobile sheet's content (the nav tree); when present the shell
   *  renders its own burger button (below `lg`, after the user actions or
   *  in a mobile trigger strip under a custom header) and owns open state */
  menu?: ReactNode;
  /** The mobile sheet's accessible label (defaults to the package i18n) */
  menuLabel?: string;
  /** Render the top indeterminate loading bar */
  loading?: boolean;
  /** Skip-to-content link label, or `true` to use the package i18n default */
  skipLabel?: string | boolean;
  /** Main landmark id (defaults to "main-content") */
  mainId?: string;
  /** Page content */
  children: ReactNode;
  /** Optional footer body rendered inside the family `Footer` (hidden when `fullBleed`) */
  footer?: ReactNode;
  /** Standard family copyright for the footer band — `© {year} Zhijie Online`
   *  by default; a string overrides the holder, `null` ships no footer at all
   *  (hidden when `fullBleed` regardless); a custom `footer` body replaces the
   *  band body */
  footerCopyright?: string | null;
  /** Back-to-top accessible label for the unified page navigation dock (string overrides the label, `true` uses the package default, `false` disables the dock when `pageNav` is omitted) */
  backToTopLabel?: string | boolean;
  /** Unified floating page navigation capsule (TOC + top/bottom): enabled by default on non-`fullBleed` shells; pass `false` to disable or `PageNavDockProps` to customize */
  pageNav?: boolean | PageNavDockProps;
  /** Viewport-owning canvas mode: hides footer, page navigation dock, and default bottom padding */
  fullBleed?: boolean;
  className?: string;
}

/** The family chassis: optional progress bar + skip link, glass NavBar (or
 *  custom `header` — which still gets a mobile menu trigger strip when `menu`
 *  is supplied so the menu can never open only through dead state), a mobile
 *  glass nav sheet on shared `SCRIM`/`GLASS_STRONG` fragments riding the
 *  shared overlay stack for Escape, a scrollable main region, optional family
 *  `Footer`, and the unified `PageNavDock` floating page navigation capsule. */
export function AppShell({
  header,
  brand,
  center,
  centerClass,
  actions,
  menu,
  menuLabel,
  loading = false,
  skipLabel,
  mainId = "main-content",
  children,
  footer,
  footerCopyright,
  backToTopLabel,
  pageNav,
  fullBleed = false,
  className,
}: AppShellProps) {
  const t = useZjT();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuNavRef = useRef<HTMLElement>(null);
  const sheetId = `zj-sheet-${useId().replaceAll(":", "")}`;
  const { render: sheetRender, closing: sheetClosing } = useExitPresence(menuOpen);
  useScrollLock(menuOpen);

  // Escape rides the shared overlay stack (only the topmost layer closes);
  // hash navigation (navigating from a menu link) also closes the sheet.
  useOverlayLayer({
    active: Boolean(menu && menuOpen && !sheetClosing),
    nodeRef: menuNavRef,
    onEscape: () => setMenuOpen(false),
    escapeEnabled: true,
    trapFocus: false,
  });

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const onHash = () => setMenuOpen(false);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [menuOpen]);

  const resolvedSkip = skipLabel === true ? t("misc.skipToContent") : skipLabel || undefined;
  const pageNavProps = typeof pageNav === "object" ? pageNav : undefined;
  const showPageNav = !fullBleed && pageNav !== false && (pageNav !== undefined || backToTopLabel !== false);
  const resolvedMenuLabel = menuLabel ?? t("nav.mobileNav");
  const burger = menu ? (
    <IconButton
      aria-controls={sheetId}
      aria-expanded={menuOpen}
      aria-label={resolvedMenuLabel}
      className="lg:hidden"
      label={resolvedMenuLabel}
      onClick={() => {
        setMenuOpen((v) => !v);
      }}
    >
      <MorphIcon className="size-4" icon={menuOpen ? MORPH_GLYPHS.x : MORPH_GLYPHS.menu} />
    </IconButton>
  ) : null;

  return (
    <PageNavProvider>
      <div className="flex min-h-dvh flex-col bg-bg text-ink">
        {loading ? <ProgressBar /> : null}
        {resolvedSkip ? (
          <a
            className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-100 focus:rounded-full focus:bg-accent-strong focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-contrast"
            href={`#${mainId}`}
          >
            {resolvedSkip}
          </a>
        ) : null}
        {header === false ? null : header ? (
          <>
            {header}
            {menu ? (
              <div className="relative z-50 flex items-center justify-end border-b border-line/60 bg-surface px-4 py-1.5 lg:hidden">
                {burger}
              </div>
            ) : null}
          </>
        ) : (
          <NavBar
            actions={
              <>
                {actions}
                {burger}
              </>
            }
            center={center}
            centerClass={centerClass}
          >
            {brand}
          </NavBar>
        )}
        {menu && sheetRender ? (
          <div
            className={cn("fixed inset-0 z-40 lg:hidden", sheetClosing && "pointer-events-none")}
            inert={sheetClosing || undefined}
          >
            <div
              aria-hidden="true"
              className={cn(
                SCRIM,
                "absolute inset-0 transition-opacity dur-fast",
                sheetClosing ? "pointer-events-none opacity-0" : "opacity-100",
              )}
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  setMenuOpen(false);
                }
              }}
              role="presentation"
            />
            <nav
              aria-label={resolvedMenuLabel}
              className={cn(
                GLASS_STRONG,
                "relative mt-[calc(3.5rem+env(safe-area-inset-top))] flex max-h-[calc(100dvh-3.5rem-env(safe-area-inset-top))] flex-col overflow-hidden border-x-0 border-t-0",
                sheetClosing ? "animate-glass-out pointer-events-none" : "animate-glass-in",
              )}
              id={sheetId}
              inert={sheetClosing || undefined}
              ref={menuNavRef}
            >
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-glass-line px-4 py-2">
                <span className="text-control font-medium text-ink">{resolvedMenuLabel}</span>
                <IconButton label={t("nav.closeMenu")} onClick={() => setMenuOpen(false)} size="sm">
                  <X aria-hidden="true" className="size-4" />
                </IconButton>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3">
                <div className="flex flex-col py-1">{menu}</div>
              </div>
            </nav>
          </div>
        ) : null}
        <main className={cn("min-w-0 flex-1", className)} id={mainId} tabIndex={-1}>
          {children}
        </main>
        {!fullBleed && (footer != null || footerCopyright !== null) ? (
          <Footer copyright={footerCopyright ?? undefined}>{footer}</Footer>
        ) : null}
        {showPageNav ? (
          <PageNavDock
            {...pageNavProps}
            topLabel={typeof backToTopLabel === "string" ? backToTopLabel : pageNavProps?.topLabel}
          />
        ) : null}
      </div>
    </PageNavProvider>
  );
}
