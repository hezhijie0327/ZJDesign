import { ArrowLeft, ArrowRight } from "lucide-react";
import { BareLink, type LinkComponent } from "../../atoms/link.tsx";
import { useZjT } from "../../i18n/index.ts";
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
  /** The host's SPA link (the family LinkComponent contract) */
  linkComponent?: LinkComponent;
  /** Localized labels (defaults to package i18n catalog) */
  labels?: Partial<{ nav: string; prev: string; next: string }>;
  className?: string;
}

/** The previous/next post navigation (the ZJBlog article footer,
 *  family-wide): two paper cards — the previous one reads left, the next
 *  one right — adjacent links computed by the host, hidden at the
 *  boundaries.  Off the paper (`.print-hide`). */
export function PostNav({ prev, next, hrefBase = "/", hrefFor, linkComponent, labels, className }: PostNavProps) {
  const t = useZjT();
  const hrefOf = (item: PostNavLinkItem): string => (hrefFor ? hrefFor(item) : `${hrefBase}${item.slug}/`);
  if (!prev && !next) {
    return null;
  }
  const L = {
    nav: labels?.nav ?? t("post.nav"),
    prev: labels?.prev ?? t("post.prev"),
    next: labels?.next ?? t("post.next"),
  };
  const Link = linkComponent ?? BareLink;
  const cardClass = cn(CARD, "p-4 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-pop");
  return (
    <nav
      aria-label={L.nav}
      className={cn("print-hide mt-12 grid grid-cols-1 gap-3 border-t border-line pt-8 sm:grid-cols-2", className)}
    >
      {prev ? (
        <Link className={cn(cardClass, "group")} href={hrefOf(prev)}>
          <span className="flex items-center gap-1.5 font-mono text-xs text-ink-3">
            <ArrowLeft aria-hidden="true" className="size-3" />
            {L.prev}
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
            {L.next}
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
