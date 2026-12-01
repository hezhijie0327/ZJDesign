import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { CARD, cn } from "../../styles/index.ts";

export interface PostNavLinkItem {
  slug: string;
  title: string;
}

export interface PostNavProps {
  prev?: PostNavLinkItem;
  next?: PostNavLinkItem;
  /** The adjacent links stay inside their own section (blog/study/…) */
  hrefBase?: string;
  /** Full href override per link (a hash router, a query form) — defaults
   *  to `${hrefBase}${slug}/` */
  hrefFor?: (item: PostNavLinkItem) => string;
  /** The host's SPA link (href passthrough — ProjectCard's contract) */
  linkComponent?: (props: { href: string; className?: string; children: ReactNode }) => ReactNode;
  /** Localized labels: the nav's aria-label and the two direction words */
  labels: { nav: string; prev: string; next: string };
  className?: string;
}

/** The previous/next post navigation (the ZJBlog article footer,
 *  family-wide): two paper cards — the previous one reads left, the next
 *  one right — adjacent links computed by the host, hidden at the
 *  boundaries.  Off the paper (`.print-hide`). */
export function PostNav({ prev, next, hrefBase = "/", hrefFor, linkComponent, labels, className }: PostNavProps) {
  const hrefOf = (item: PostNavLinkItem): string => (hrefFor ? hrefFor(item) : `${hrefBase}${item.slug}/`);
  if (!prev && !next) {
    return null;
  }
  const Link =
    linkComponent ??
    ((props: { href: string; className?: string; children: ReactNode }) => (
      // no SPA router in a bare host — a plain anchor keeps the demo honest
      <a className={props.className} href={props.href}>
        {props.children}
      </a>
    ));
  const cardClass = cn(CARD, "p-4 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-pop");
  return (
    <nav
      aria-label={labels.nav}
      className={cn("print-hide mt-12 grid grid-cols-1 gap-3 border-t border-line pt-8 sm:grid-cols-2", className)}
    >
      {prev ? (
        <Link className={cn(cardClass, "group")} href={hrefOf(prev)}>
          <span className="flex items-center gap-1.5 font-mono text-xs text-ink-3">
            <ArrowLeft aria-hidden="true" className="size-3" />
            {labels.prev}
          </span>
          <span className="mt-1.5 block truncate text-sm font-medium text-ink transition-colors group-hover:text-accent">
            {prev.title}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link className={cn(cardClass, "group text-right")} href={hrefOf(next)}>
          <span className="flex items-center justify-end gap-1.5 font-mono text-xs text-ink-3">
            {labels.next}
            <ArrowRight aria-hidden="true" className="size-3" />
          </span>
          <span className="mt-1.5 block truncate text-sm font-medium text-ink transition-colors group-hover:text-accent">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  );
}
