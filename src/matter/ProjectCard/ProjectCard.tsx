import { ArrowUpRight, ExternalLink } from "lucide-react";
import { BareLink, type LinkComponent } from "../../atoms/link.tsx";
import { useImgFallback } from "../../hooks/index.ts";
import { FailedImage } from "../../media/FailedImage.tsx";
import { CARD_TITLE, cn, META, PAPER_CARD } from "../../styles/index.ts";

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
  /** The link wrapper: the host's SPA link (the family LinkComponent contract) */
  linkComponent?: LinkComponent;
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

/** The project card (the ZJBlog SELECTED-WORK card, family-wide): a straight
 *  paper content card (`PAPER_CARD`, 0° tilt, no tape) with a concentric
 *  `aspect-phi` cover (image, or a branded paper cover with the initial
 *  letter) + index/domain + serif title + description + link arrow. A dead
 *  cover keeps its slot as the failed tile; `BareLink` anchors when the host
 *  supplies no SPA link component. */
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
  const [coverFailed, markCoverFailed, coverRef] = useImgFallback(image);
  const Heading = heading;
  // Short name for the cover: the main name before " - " so long titles do
  // not wrap on the cover
  const shortName = title.split(/\s+[-—]\s+/)[0] ?? title;
  const Link = linkComponent ?? BareLink;
  const isExternal = /^https?:\/\//i.test(link);
  const LinkGlyph = isExternal ? ExternalLink : ArrowUpRight;

  return (
    <Link className={cn("group block h-full rounded-card", className)} href={link}>
      <article className={cn(PAPER_CARD, "flex h-full flex-col p-2 transition-shadow dur-base group-hover:shadow-pop")}>
        {/* Concentric cover: outer radius 17px inset by p-2 (8px) -> 17 - 8 = 9px */}
        <div className="relative aspect-phi w-full overflow-hidden rounded-[calc(var(--radius-card)-0.5rem)] bg-paper">
          {image ? (
            coverFailed ? (
              <FailedImage alt={title} className="size-full" />
            ) : (
              <img
                alt={title}
                className="size-full object-cover"
                height={396}
                loading="lazy"
                onError={markCoverFailed}
                ref={coverRef}
                src={image}
                width={640}
              />
            )
          ) : (
            <div className="project-cover relative flex size-full flex-col items-center justify-center gap-1">
              <span
                aria-hidden="true"
                className={cn("font-serif font-semibold leading-none text-accent", compact ? "text-4xl" : "text-5xl")}
              >
                {shortName.charAt(0)}
              </span>
              <span className="font-mono text-xs tracking-[0.18em] text-ink-3">{shortName}</span>
            </div>
          )}
        </div>

        <div className={cn("flex flex-1 flex-col", compact ? "px-2 pt-3 pb-2" : "px-2.5 pt-3.5 pb-2.5")}>
          <div className={cn(META, "flex items-center gap-2", compact ? "mb-1.5" : "mb-2.5")}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="h-3 w-px bg-line" />
            <span className="truncate">{domain ?? ""}</span>
          </div>
          <div className="flex items-start justify-between gap-3">
            <Heading
              className={cn(
                CARD_TITLE,
                "leading-snug transition-colors group-hover:text-accent",
                compact && "text-base",
              )}
            >
              {title}
            </Heading>
            <LinkGlyph
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-ink-3 transition-colors group-hover:text-accent"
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
          {showDate && date && <p className={cn(META, compact ? "mt-2.5" : "mt-4")}>{date}</p>}
        </div>
      </article>
    </Link>
  );
}
