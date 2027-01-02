import { CopyButton } from "@hezhijie0327/zjdesign";
import { CARD, cn, META } from "@hezhijie0327/zjdesign/styles";
import type { ReactNode } from "react";

/** One demo per page (the lobehub component-page rhythm): the page header
 *  (title + description) is rendered by the App from the demo registry —
 *  a page's body is just the demo, sitting in a paper card. Below `sm` the
 *  card keeps a 12px (p-3) inset on top of the page's px-4 MEASURE gutter so
 *  nested specimens keep a real 320px work area on the 4px grid. Self-framed
 *  components (which draw their own CARD frame) should not be re-wrapped in
 *  a padded DemoCard — use a plain section + DemoRow instead. */
export function DemoCard({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn(CARD, "min-w-0 p-3 sm:p-6", className)}>{children}</section>;
}

/** A labelled subsection inside a demo (variant groups, states rows). */
export function DemoRow({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="border-t border-line/70 pt-5 [&:first-child]:border-t-0 [&:first-child]:pt-0">
      {label ? (
        <p className={cn(META, "mb-3 flex items-center gap-2 text-ink-2")}>
          <span aria-hidden="true" className="h-3 w-0.5 shrink-0 rounded-full bg-accent-strong" />
          <span className="min-w-0 break-words">{label}</span>
        </p>
      ) : null}
      {children}
    </div>
  );
}

/** The variant matrix: a labelled grid of specimen cells (variant × state),
 *  the standard shape every component page sweeps its variants with. */
export function VariantGrid({
  cols = 3,
  items,
}: {
  /** Column tiers for the responsive grid (default 3) */
  cols?: 2 | 3 | 4;
  items: readonly { readonly caption: string; readonly node: ReactNode }[];
}) {
  const tier =
    cols === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : cols === 4
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={cn("grid grid-cols-1 gap-4", tier)}>
      {items.map((item) => (
        <figure
          className="flex min-w-0 flex-col items-center gap-3 rounded-field border border-line bg-surface-2/35 p-4"
          key={item.caption}
        >
          <div className="flex min-h-20 w-full flex-1 flex-wrap items-center justify-center gap-2.5 [&>*]:max-w-full">
            {item.node}
          </div>
          <figcaption className="rounded-full border border-line/70 bg-surface px-2.5 py-0.5 text-center font-mono text-xs text-ink-3">
            {item.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** The usage snippet: a plain family code block + CopyButton (no shiki on
 *  demo pages — the markdown stack stays off the playground's hot path). */
export function CodeSnippet({ code, lang }: { code: string; lang?: string }) {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-code-bg">
      <div className="flex h-9 items-center justify-between border-b border-line/60 px-3">
        <span className="font-mono text-xs text-ink-3">{lang ?? "tsx"}</span>
        <CopyButton value={code} variant="icon" />
      </div>
      <pre className="m-0 overflow-x-auto bg-transparent p-3 font-mono text-xs leading-relaxed text-code-fg">
        <code>{code}</code>
      </pre>
    </div>
  );
}
