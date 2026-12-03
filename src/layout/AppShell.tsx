import type { ReactNode } from "react";

import { ProgressBar } from "../components/ProgressBar/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn } from "../styles/index.ts";
import { BackToTop } from "./BackToTop.tsx";
import { Footer } from "./Footer.tsx";
import { NavBar } from "./NavBar.tsx";

export interface AppShellProps {
  /** Custom top header (e.g. `SiteNav`); when omitted a built-in `NavBar` renders from `brand`/`center`/`actions` */
  header?: ReactNode;
  /** NavBar brand zone (wordmark) — ignored when `header` is supplied */
  brand?: ReactNode;
  /** NavBar center slot — ignored when `header` is supplied */
  center?: ReactNode;
  /** NavBar center visibility classes — ignored when `header` is supplied */
  centerClass?: string;
  /** NavBar right action area — ignored when `header` is supplied */
  actions?: ReactNode;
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
  /** Floating `BackToTop` accessible label, or `true` to use the package i18n default (hidden when omitted/false or `fullBleed`) */
  backToTopLabel?: string | boolean;
  /** Viewport-owning canvas mode: hides footer, back-to-top, and default bottom padding */
  fullBleed?: boolean;
  className?: string;
}

/** The family app shell: optional progress bar + skip link, glass NavBar (or
 *  custom `header` such as `SiteNav`), a scrollable main region, optional
 *  family `Footer`, and optional floating `BackToTop`. */
export function AppShell({
  header,
  brand,
  center,
  centerClass,
  actions,
  loading = false,
  skipLabel,
  mainId = "main-content",
  children,
  footer,
  footerCopyright,
  backToTopLabel,
  fullBleed = false,
  className,
}: AppShellProps) {
  const t = useZjT();
  const resolvedSkip = skipLabel === true ? t("misc.skipToContent") : skipLabel || undefined;
  const resolvedBackToTop = backToTopLabel === true ? t("misc.backToTop") : backToTopLabel || undefined;
  return (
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
      {header ?? (
        <NavBar actions={actions} center={center} centerClass={centerClass}>
          {brand}
        </NavBar>
      )}
      <main className={cn("min-w-0 flex-1", className)} id={mainId} tabIndex={-1}>
        {children}
      </main>
      {!fullBleed && (footer != null || footerCopyright !== null) ? (
        <Footer copyright={footerCopyright ?? undefined}>{footer}</Footer>
      ) : null}
      {!fullBleed && resolvedBackToTop ? <BackToTop label={resolvedBackToTop} /> : null}
    </div>
  );
}
