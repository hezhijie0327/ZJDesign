// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Calendar, Eye, ImageOff, type LucideIcon, User, X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "../atoms/Button/Button.tsx";
import { Favicon } from "../atoms/Favicon/Favicon.tsx";
import { FaviconMark } from "../atoms/Favicon/FaviconMark.tsx";
import { Image } from "../atoms/Image/Image.tsx";
import { isOnionUrl } from "../lib/onion.ts";
import { cn } from "../styles/cn.ts";
import {
  FAVICON_PLATE,
  ICON_TILE_SOFT,
  TILE_BADGE,
  TILE_CENTER_ACTION,
  TILE_CLOSE_ACTION,
} from "../styles/fragments.ts";
import { EnginesLine, ResultLink } from "./cardParts.tsx";
import type { GlobalData, ResultItem } from "./types.ts";

/** Corner badge on a media tile — duration, filesize (dark pill, bottom-right). */
export function TileBadge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={cn(TILE_BADGE, "bottom-2 right-2", className)}>{children}</span>;
}

/** Source favicon pinned to the bottom-left of a media tile; falls back to the
    placeholder icon when the engine favicon is missing or blocked by the proxy.
    A hidden-service result falls back to the Tor glyph — and a tile with neither
    a favicon nor an onion address renders no badge at all. */
export function TileFavicon({ src, url }: { src?: string; url?: string }) {
  const onion = url ? isOnionUrl(url) : false;
  if (!src && !onion) {
    return null;
  }
  const plate = cn("size-full rounded-full", FAVICON_PLATE);
  return (
    <span className="absolute bottom-2 left-2 size-6 rounded-full">
      <Favicon
        address={url ?? ""}
        className={cn(plate, "object-contain")}
        fallbackClassName={plate}
        fallbackIcon={<FaviconMark address={url ?? ""} className="size-3.5 text-ink-2" />}
        graceMs={8000}
        src={src}
      />
    </span>
  );
}

/** Compact engine attribution for tile views: the unified EnginesLine
    ([score] [first engine] [+N]); the cached link is icon-only so the row
    stays on one line. */
export function TileEngines({ result }: { result: ResultItem }) {
  return <EnginesLine compact result={result} />;
}

/** Tile thumbnail with graceful failure: a missing/broken/hung thumbnail
    (12s grace) renders the caller's placeholder glyph instead of an error
    image.  The first four cells of a page pass `eager` (LCP rule). */
export function TileThumb({
  src,
  alt,
  placeholder,
  eager = false,
  imgClassName = "size-full object-cover",
}: {
  src?: string;
  alt: string;
  placeholder: ReactNode;
  eager?: boolean;
  imgClassName?: string;
}) {
  return (
    <Image
      alt={alt}
      className={imgClassName}
      eager={eager}
      fade={!eager}
      fallback={placeholder ?? <ImageOff aria-hidden="true" className="size-6 text-ink-3" />}
      fallbackClassName={placeholder ? "size-full" : "size-full bg-surface-2"}
      fetchPriority={eager ? "high" : undefined}
      graceMs={12000}
      src={src}
    />
  );
}

/** Close chip over playing media (28px icon-chip tier) — identical in every
    grid and card that swaps a tile for an embed/player. */
export function TileCloseAction({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button
      aria-label={label}
      className={cn(TILE_CLOSE_ACTION, "absolute end-2 top-2 z-20")}
      onClick={onClick}
      title={label}
      variant="bare"
    >
      <X aria-hidden="true" className="size-3.5" />
    </Button>
  );
}

/** Tile meta footer (below the title, above the engines row): an author /
    health slot left and views/date slots right — one rhythm for every grid,
    with fixed min height so cells align when a slot is empty. */
export function TileMeta({ left, right }: { left?: ReactNode; right?: ReactNode }) {
  return (
    <div className="mt-1.5 flex min-h-5 items-center justify-between gap-2 text-xs text-ink-3">
      <span className="inline-flex min-w-0 items-center">{left}</span>
      <span className="flex shrink-0 items-center gap-2">{right}</span>
    </div>
  );
}

export function TileMetaAuthor({ author }: { author?: string }) {
  if (!author) {
    return null;
  }
  return (
    <span className="inline-flex min-w-0 items-center gap-1 truncate" dir="auto">
      <User className="size-3 shrink-0" />
      {author}
    </span>
  );
}

export function TileMetaViews({ views }: { views?: string }) {
  if (!views) {
    return null;
  }
  return (
    <span className="inline-flex items-center gap-1">
      <Eye className="size-3 shrink-0" />
      {views}
    </span>
  );
}

export function TileMetaDate({ date }: { date?: string | null }) {
  if (!date) {
    return null;
  }
  return (
    <span className="inline-flex items-center gap-1">
      <Calendar className="size-3 shrink-0" />
      {date}
    </span>
  );
}

// ------------------------------------------------- shared grid-cell anatomy

/** Shared grid-cell scaffold — every media/product/package grid renders its
    cells through this wrapper so the hotkey contract (data-hotkey-index +
    selection ring) and the hover surface stay identical everywhere. */
export function TileCell({
  selected,
  hotkeyIndex,
  className,
  children,
}: {
  selected?: number;
  hotkeyIndex: number;
  /** Optional cell width overrides (e.g. fixed strip cell width + `m-0`) */
  className?: string;
  children: ReactNode;
}) {
  return (
    <article
      className={cn(
        "group -m-2 flex flex-col rounded-card bg-transparent p-2 ring-1 ring-accent-strong/0 transition-[background-color,box-shadow] dur-fast ease-standard",
        selected === hotkeyIndex && "bg-surface ring-accent-strong",
        className,
      )}
      data-hotkey-index={hotkeyIndex}
    >
      {children}
    </article>
  );
}

/** Two-line tile title (fixed slots so every cell in a grid aligns). */
export function TileTitle({
  result,
  globals,
  className = "mt-2.5 min-h-[2.75rem]",
}: {
  result: ResultItem;
  globals: GlobalData;
  className?: string;
}) {
  return (
    <h2 className={cn("line-clamp-2 font-sans text-base font-medium leading-snug", className)}>
      <ResultLink
        className="text-ink decoration-accent/50 underline-offset-2 transition-colors dur-fast ease-standard hover:text-accent hover:underline"
        globals={globals}
        result={result}
      >
        <span dangerouslySetInnerHTML={{ __html: result.title_html }} dir="auto" />
      </ResultLink>
    </h2>
  );
}

/** Centered disc action on a tile (play / magnet / download): hover-revealed
    emphasis, accent-strong fill on hover with accent-contrast icon. */
export function TileCenterAction({
  label,
  icon,
  href,
  download,
  onClick,
}: {
  label: string;
  icon: ReactNode;
  /** renders an <a> when set (magnet / download); a play <button> otherwise */
  href?: string;
  download?: boolean;
  onClick?: () => void;
}) {
  const className = cn(
    TILE_CENTER_ACTION,
    "absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 opacity-90 shadow-pop group-hover:opacity-100",
  );
  if (href !== undefined) {
    return (
      <a
        aria-label={label}
        className={className}
        href={href}
        {...(download ? { download: true } : {})}
        rel={download ? undefined : "noreferrer"}
        title={label}
      >
        {icon}
      </a>
    );
  }
  return (
    <Button aria-label={label} className={className} onClick={onClick} title={label} variant="bare">
      {icon}
    </Button>
  );
}

/** The empty-tile placeholder: ONE composition for every grid (muted
    surface + accent-soft disc + glyph) — the per-grid bare glyphs used to
    drift in size and tone. */
export function TilePlaceholder({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="grid size-full place-items-center bg-surface-2 text-ink-3">
      <span className={cn(ICON_TILE_SOFT, "size-12")}>
        <Icon className="size-6" />
      </span>
    </span>
  );
}
