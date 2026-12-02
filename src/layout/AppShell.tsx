import type { ReactNode } from "react";

import { ProgressBar } from "../components/ProgressBar/index.ts";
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
  /** Accessible skip-to-content link label; renders a focus-only jump link to `#${mainId}` */
  skipLabel?: string;
  /** Main landmark id (defaults to "main-content") */
  mainId?: string;
  /** Page content */
  children: ReactNode;
  /** Optional footer body rendered inside the family `Footer` (hidden when `fullBleed`) */
  footer?: ReactNode;
  /** Floating `BackToTop` accessible label (hidden when omitted or `fullBleed`) */
  backToTopLabel?: string;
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
  backToTopLabel,
  fullBleed = false,
  className,
}: AppShellProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-ink">
      {loading ? <ProgressBar /> : null}
      {skipLabel ? (
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-100 focus:rounded-full focus:bg-accent-strong focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-contrast"
          href={`#${mainId}`}
        >
          {skipLabel}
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
      {!fullBleed && footer ? <Footer>{footer}</Footer> : null}
      {!fullBleed && backToTopLabel ? <BackToTop label={backToTopLabel} /> : null}
    </div>
  );
}
