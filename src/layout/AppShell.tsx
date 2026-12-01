import type { ReactNode } from "react";

import { cn } from "../styles/index.ts";
import { NavBar } from "./NavBar.tsx";

export interface AppShellProps {
  /** NavBar brand zone (wordmark) */
  brand?: ReactNode;
  /** NavBar right action area */
  actions?: ReactNode;
  /** Page content */
  children: ReactNode;
  /** Optional single-line footer (copyright etc.) */
  footer?: ReactNode;
  className?: string;
}

/** The family app shell: glass NavBar, a scrollable main region, and an
 *  optional one-line footer. Content pages keep the document flow; the
 *  viewport-fixed app layout (ZJStudio/ZJKVM style) composes NavBar with its
 *  own overflow region instead. */
export function AppShell({ brand, actions, children, footer, className }: AppShellProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-ink">
      <NavBar actions={actions}>{brand}</NavBar>
      <main className={cn("min-w-0 flex-1", className)}>{children}</main>
      {footer ? (
        <footer className="container mx-auto flex h-9 items-center justify-center px-4 text-xs text-ink-3">
          {footer}
        </footer>
      ) : null}
    </div>
  );
}
