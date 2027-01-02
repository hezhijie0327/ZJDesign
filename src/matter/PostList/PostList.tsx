import { ArrowUpRight, Lock, Presentation } from "lucide-react";
import type { LinkComponent } from "../../atoms/BareLink/BareLink.tsx";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { Tag } from "../../atoms/Tag/Tag.tsx";
import { TagList } from "../../elements/TagList/TagList.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { DIVIDE_LIST, GHOST_DATE, META } from "../../styles/fragments.ts";

export interface PostListItem {
  slug: string;
  title: string;
  /** Raw ISO date string (sets `<time dateTime>`) */
  date?: string;
  /** Formatted date string for display and ghost watermark (falls back to `date`) */
  dateLabel?: string;
  /** Pre-formatted reading time / secondary meta (e.g. "5 min read") */
  meta?: string;
  category?: string;
  description?: string;
  tags?: string[];
  locked?: boolean;
  deck?: boolean;
  href?: string;
}

export interface PostListProps {
  items: PostListItem[];
  /** Base path used when neither `item.href` nor `hrefFor` is provided */
  hrefBase?: string;
  hrefFor?: (item: PostListItem) => string;
  /** The host's SPA link (the family LinkComponent contract) */
  linkComponent?: LinkComponent;
  /** Screen-reader labels for the locked and deck status icons */
  labels?: { locked?: string; deck?: string };
  className?: string;
}

/** Editorial post list (ZJBlog list pages): ghost date watermark + serif
 *  title + meta row + excerpt + tag row. The watermark is purely decorative
 *  (aria-hidden, clipped horizontally to prevent overflow). */
export function PostList({ items, hrefBase = "/blogs/", hrefFor, linkComponent, labels, className }: PostListProps) {
  const t = useZjT();
  const Link = linkComponent ?? BareLink;
  const hrefOf = (item: PostListItem): string => item.href ?? (hrefFor ? hrefFor(item) : `${hrefBase}${item.slug}/`);
  const lockedLabel = labels?.locked ?? t("post.locked");
  const deckLabel = labels?.deck ?? t("post.deck");

  return (
    <div className={cn(DIVIDE_LIST, className)}>
      {items.map((item) => {
        const displayDate = item.dateLabel ?? item.date;
        return (
          <article className="group relative overflow-x-clip py-8 first:pt-0" key={item.slug}>
            {/* Ghost date watermark (decorative): outlined text behind the
                title, clipped horizontally to prevent overflow on small screens */}
            {displayDate && (
              <span aria-hidden="true" className={GHOST_DATE}>
                {displayDate}
              </span>
            )}
            <div className="relative">
              <Link className="block" href={hrefOf(item)}>
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-serif text-xl font-semibold leading-snug text-ink transition-colors dur-fast ease-standard group-hover:text-accent sm:text-2xl">
                    {item.title}
                    {item.locked && (
                      <>
                        <span className="sr-only">({lockedLabel})</span>
                        <Lock aria-hidden="true" className="ms-1.5 inline size-4 align-baseline text-accent-strong" />
                      </>
                    )}
                    {item.deck && (
                      <>
                        <span className="sr-only">({deckLabel})</span>
                        <Presentation
                          aria-hidden="true"
                          className="ms-1.5 inline size-4 align-baseline text-accent-strong"
                        />
                      </>
                    )}
                  </h2>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 shrink-0 text-ink-3 transition-[transform,translate,color] dur-base ease-standard group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </div>

                {(displayDate || item.meta || item.category) && (
                  <div className={cn(META, "mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5")}>
                    {displayDate && <time dateTime={item.date ?? displayDate}>{displayDate}</time>}
                    {item.meta && <span>{item.meta}</span>}
                    {item.category && <Tag size="xs">{item.category}</Tag>}
                  </div>
                )}

                {item.description && (
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-2 sm:text-base">{item.description}</p>
                )}

                {item.tags && item.tags.length > 0 && (
                  <TagList className="mt-3" exclude={item.category} hoverable tags={item.tags} />
                )}
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
