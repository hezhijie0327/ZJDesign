import type { LinkComponent } from "../../atoms/BareLink/BareLink.tsx";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { cn } from "../../styles/cn.ts";

export interface TagListProps {
  tags: string[];
  /** Tags equal to this value are not rendered (usually the category name) */
  exclude?: string;
  /** Inside list-page cards, enables color change along with the card hover */
  hoverable?: boolean;
  /** When supplied, each tag renders as a link to the returned href */
  hrefFor?: (tag: string) => string;
  /** The host's SPA link (the family LinkComponent contract) */
  linkComponent?: LinkComponent;
  className?: string;
}

/** Row of `#tags` shared by detail headers and list pages. */
export function TagList({ tags, exclude, hoverable, hrefFor, linkComponent, className }: TagListProps) {
  const visible = exclude ? tags.filter((tag) => tag !== exclude) : tags;
  if (visible.length === 0) {
    return null;
  }
  const Link = linkComponent ?? BareLink;
  return (
    <div className={cn("flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-3", className)}>
      {visible.map((tag) => {
        const tagClass = cn(hoverable && "transition-colors group-hover:text-ink-2");
        return hrefFor ? (
          <Link className={cn(tagClass, "transition-colors hover:text-accent")} href={hrefFor(tag)} key={tag}>
            #{tag}
          </Link>
        ) : (
          <span className={tagClass} key={tag}>
            #{tag}
          </span>
        );
      })}
    </div>
  );
}
