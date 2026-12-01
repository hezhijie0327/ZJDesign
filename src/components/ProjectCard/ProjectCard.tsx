import { ArrowUpRight, ImageOff } from "lucide-react";
import type { ReactNode } from "react";
import { useImgFallback } from "../../hooks/index.ts";
import { Tape } from "../../paper/index.ts";
import { CARD_HOVER, cn } from "../../styles/index.ts";

/** The domain line for a project link: GitHub links show owner/repo,
 *  everything else uses the hostname. Pure helper — the host supplies its
 *  own fallback (usually the slug). */
export function projectDomain(link: string | undefined, fallback: string): string {
  if (link) {
    try {
      const url = new URL(link);
      if (url.hostname === "github.com") {
        const segments = url.pathname.split("/").filter(Boolean);
        if (segments.length > 0) {
          return segments
            .slice(0, 2)
            .join("/")
            .replace(/\.git$/, "");
        }
      }
      return url.hostname.replace(/^www\./, "");
    } catch {
      // invalid link falls back to the slug
    }
  }
  return fallback;
}

export interface ProjectCardProps {
  title: string;
  description?: string;
  /** Cover image path; without one a branded paper cover renders */
  image?: string;
  /** The card's destination — rendered through the `link` render prop */
  link: string;
  /** The link wrapper: the host's SPA Link (href passthrough) */
  linkComponent?: (props: { href: string; className?: string; children: ReactNode }) => ReactNode;
  domain?: string;
  /** ISO date printed under the description */
  date?: string;
  /** Card index (mono decorative number, counted from 0) */
  index: number;
  /** Heading tag for the card title: h2 on a list page, h3 inside a section */
  heading?: "h2" | "h3";
  /** Compact variant: shorter cover, smaller type */
  compact?: boolean;
  /** Print the date under the description (the home row leaves it out) */
  showDate?: boolean;
  className?: string;
}

/** The project card (the ZJBlog SELECTED-WORK card, family-wide): tape +
 *  cover (image, or a branded paper cover with the initial letter) + index/
 *  domain + serif title + description + external-link arrow. Pinned cards
 *  each carry a slight deterministic tilt; the cover prefers `image`, and a
 *  dead one keeps its slot as the failed tile. */
export function ProjectCard({
  title,
  description,
  image,
  link,
  linkComponent,
  domain,
  date,
  index,
  heading = "h2",
  compact = false,
  showDate = true,
  className,
}: ProjectCardProps) {
  const [coverFailed, markCoverFailed] = useImgFallback(image);
  const Heading = heading;
  // Short name for the cover: the main name before " - " so long titles do
  // not wrap on the cover
  const shortName = title.split(/\s+[-—]\s+/)[0] ?? title;
  // Physical feel: pinned cards each carry a slight tilt, varying
  // deterministically with the index (seed physics — never random)
  const tilt = index % 2 === 0 ? "-rotate-[0.35deg]" : "rotate-[0.45deg]";
  const LinkTag = linkComponent;
  const body = (
    <div
      className={cn(CARD_HOVER, "group relative flex flex-col", compact ? "pt-4" : "pt-5", tilt, !LinkTag && className)}
    >
      {/* Tape (purely decorative): pressed on the card's top edge */}
      <Tape className="w-24 bg-accent-soft/80" seed={title} />
      <div className="relative overflow-hidden border-b border-line">
        {image ? (
          coverFailed ? (
            <div
              className={cn(
                "grid w-full place-items-center bg-surface-2 text-ink-3",
                compact ? "aspect-[16/9]" : "aspect-[2/1] sm:aspect-[16/10]",
              )}
            >
              <ImageOff aria-hidden="true" className="size-6" />
            </div>
          ) : (
            <img
              alt={title}
              className={cn(
                "w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                compact ? "aspect-[16/9]" : "aspect-[2/1] sm:aspect-[16/10]",
              )}
              height={360}
              loading="lazy"
              onError={markCoverFailed}
              src={image}
              width={640}
            />
          )
        ) : (
          <div
            className={cn(
              "project-cover relative flex flex-col items-center justify-center gap-1 transition-transform duration-500 group-hover:scale-[1.03]",
              compact ? "h-24 sm:h-28" : "h-32 sm:h-40",
            )}
          >
            <span
              aria-hidden="true"
              className={cn("font-serif font-black leading-none text-accent/20", compact ? "text-5xl" : "text-6xl")}
            >
              {shortName.charAt(0)}
            </span>
            <span className="font-mono text-xs tracking-[0.18em] text-ink-3">{shortName}</span>
          </div>
        )}
      </div>

      <div className={cn("flex flex-1 flex-col", compact ? "p-3.5" : "p-4 sm:p-5")}>
        <div className={cn("flex items-center gap-2 font-mono text-xs text-ink-3", compact ? "mb-1.5" : "mb-2.5")}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden="true" className="h-3 w-px bg-line" />
          <span className="truncate">{domain ?? ""}</span>
        </div>
        <div className="flex items-start justify-between gap-3">
          <Heading
            className={cn(
              "font-serif font-semibold leading-snug text-ink transition-colors group-hover:text-accent",
              compact ? "text-base" : "text-lg",
            )}
          >
            {title}
          </Heading>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 size-4 shrink-0 text-ink-3 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </div>
        {description && (
          // The flex item is the wrapper: line-clamp needs -webkit-box, and a
          // flex item gets blockified to flow-root, which silently drops the clamp
          <div className="flex-1">
            <p className={cn("line-clamp-2 leading-relaxed text-ink-2", compact ? "text-xs" : "text-sm")}>
              {description}
            </p>
          </div>
        )}
        {showDate && date && <p className={cn("font-mono text-xs text-ink-3", compact ? "mt-2.5" : "mt-4")}>{date}</p>}
      </div>
    </div>
  );
  if (LinkTag) {
    return (
      <LinkTag className={cn(!LinkTag && className)} href={link}>
        {body}
      </LinkTag>
    );
  }
  return body;
}
