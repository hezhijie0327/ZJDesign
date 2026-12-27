import { ArrowUpRight, Lock, Presentation } from "lucide-react";
import type { LinkComponent } from "../atoms/BareLink/BareLink.tsx";
import { BareLink } from "../atoms/BareLink/BareLink.tsx";
import { Tag } from "../atoms/Tag/Tag.tsx";
import { useZjT } from "../i18n/context.tsx";
import { formatDateISO } from "../lib/format.ts";
import { cn } from "../styles/cn.ts";
import { LIST_ROW, META } from "../styles/fragments.ts";

export interface NoteRowProps {
  href: string;
  /** The host's SPA link (the family LinkComponent contract) */
  linkComponent?: LinkComponent;
  /** Raw ISO date (sets `<time dateTime>`) */
  date?: string;
  /** Optional range end rendered after the date (hidden on small screens) */
  dateEnd?: string;
  title: string;
  locked?: boolean;
  deck?: boolean;
  /** Category chip (hidden on small screens) */
  category?: string;
  /** Screen-reader labels for the locked / deck icons; fall back to the
   *  package catalog */
  labels?: { locked?: string; deck?: string };
  className?: string;
}

/** Paper note row (§7 idiom): a compact LIST_ROW line for note sheets —
 *  mono date, serif title, locked/deck status, category chip, trailing ↗.
 *  The lighter sibling of PostList for teasers and short paper lists. */
export function NoteRow({
  href,
  linkComponent,
  date,
  dateEnd,
  title,
  locked,
  deck,
  category,
  labels,
  className,
}: NoteRowProps) {
  const t = useZjT();
  const Link = linkComponent ?? BareLink;
  const lockedLabel = labels?.locked ?? t("post.locked");
  const deckLabel = labels?.deck ?? t("post.deck");

  return (
    <Link className={cn(LIST_ROW, className)} href={href}>
      {date && (
        <time className={cn(META, "shrink-0 sm:text-sm")} dateTime={date}>
          {formatDateISO(date)}
          {dateEnd && <span className="hidden sm:inline"> – {formatDateISO(dateEnd)}</span>}
        </time>
      )}
      <span className="min-w-0 flex-1 truncate font-serif text-base font-medium text-ink transition-colors group-hover:text-accent sm:text-lg">
        {title}
      </span>
      {locked && (
        <>
          <span className="sr-only">({lockedLabel})</span>
          <Lock aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
        </>
      )}
      {deck && (
        <>
          <span className="sr-only">({deckLabel})</span>
          <Presentation aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
        </>
      )}
      {category && (
        <Tag className="hidden shrink-0 sm:inline-flex" size="xs">
          {category}
        </Tag>
      )}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 shrink-0 text-ink-3 transition-colors group-hover:text-accent"
      />
    </Link>
  );
}
