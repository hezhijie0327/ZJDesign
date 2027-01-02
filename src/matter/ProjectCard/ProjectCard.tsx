import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { LinkComponent } from "../../atoms/BareLink/BareLink.tsx";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { Divider } from "../../atoms/Divider/Divider.tsx";
import { Image } from "../../atoms/Image/Image.tsx";
import { cn } from "../../styles/cn.ts";
import { CARD_TITLE, META, PAPER_CARD } from "../../styles/fragments.ts";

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
  /** Cover aspect preset: "phi" (default, --aspect-phi 1.618:1) or "wide" (21:9 banner
   *  for compact grids — canonical replacement for a deep `[&_.aspect-phi]` override). */
  mediaAspect?: "phi" | "wide";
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
 *  paper content card (`PAPER_CARD`, 0° tilt, no tape) on an outer `Link` with
 *  shared `group-lift` paper lift (fine hover only, never focus-within/touch/
 *  reduced motion) and inner `article` owning `group-lift-face` shadow-pop. Cover
 *  rides `mediaAspect` (`aspect-phi` default or 21:9 `"wide"`, load-aware `Image`
 *  atom or branded paper cover with initial letter) + index/domain + serif title
 *  + description + link arrow. `BareLink` anchors when no SPA link is given. */
export function ProjectCard({
  title,
  description,
  image,
  mediaAspect = "phi",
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
  const Heading = heading;
  // Short name for the cover: the main name before " - " so long titles do
  // not wrap on the cover
  const shortName = title.split(/\s+[-—]\s+/)[0] ?? title;
  const Link = linkComponent ?? BareLink;
  const isExternal = /^https?:\/\//i.test(link);
  const LinkGlyph = isExternal ? ExternalLink : ArrowUpRight;

  return (
    <Link className={cn("group group-lift block h-full rounded-card", className)} href={link}>
      <article className={cn(PAPER_CARD, "group-lift-face flex h-full flex-col p-2")}>
        {/* Concentric cover: outer radius 17px inset by p-2 (8px) -> 17 - 8 = 9px */}
        <div
          className={cn(
            "relative w-full overflow-hidden rounded-[calc(var(--radius-card)-0.5rem)] bg-paper",
            mediaAspect === "wide" ? "aspect-[21/9]" : "aspect-phi",
          )}
        >
          {image ? (
            <Image
              alt={title}
              className="size-full"
              fallbackClassName="size-full"
              fit="cover"
              height={396}
              src={image}
              width={640}
            />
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
            <Divider className="h-3 self-center" orientation="vertical" />
            <span className="truncate">{domain ?? ""}</span>
          </div>
          <div className="flex items-start justify-between gap-3">
            <Heading
              className={cn(
                CARD_TITLE,
                "min-w-0 break-words leading-snug transition-colors dur-fast ease-standard group-hover:text-accent",
                compact && "text-base",
              )}
            >
              {title}
            </Heading>
            <LinkGlyph
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-ink-3 transition-[color,transform,translate] dur-base ease-standard group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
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
