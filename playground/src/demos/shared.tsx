import { CARD, cn } from "@hezhijie0327/zjdesign/styles";
import type { ReactNode } from "react";

/** One demo per page (the lobehub component-page rhythm): the page header
 *  (title + description) is rendered by the App from the demo registry —
 *  a page's body is just the demo, sitting in a paper card. */
export function DemoCard({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn(CARD, "p-6", className)}>{children}</section>;
}

/** A labelled subsection inside a demo (variant groups, states rows). */
export function DemoRow({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="border-t border-line/60 pt-4 [&:first-child]:border-t-0 [&:first-child]:pt-0">
      {label ? <p className="mb-3 font-mono text-xs text-ink-3">{label}</p> : null}
      {children}
    </div>
  );
}
