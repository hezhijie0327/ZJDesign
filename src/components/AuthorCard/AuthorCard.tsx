import { UserRound } from "lucide-react";
import type { ReactNode } from "react";

import { useImgFallback } from "../../hooks/index.ts";
import { FailedImage } from "../../media/FailedImage.tsx";
import { Tape } from "../../paper/index.ts";
import { cn } from "../../styles/index.ts";

export interface AuthorCardProps {
  /** Author / signer name (used for avatar alt text and default tape seed) */
  name: string;
  /** Primary signature line (defaults to `name`) */
  title?: ReactNode;
  /** Secondary line (license link, bio, etc.) */
  subtitle?: ReactNode;
  /** Avatar image URL */
  avatar?: string;
  /** Decorative round postmark on sm+ screens (top + bottom mono lines) */
  postmark?: { top: string; bottom: string };
  /** Deterministic tape seed (defaults to `name`) */
  seed?: string;
  className?: string;
}

/** End-of-article letter-signoff card (DESIGN.md §7): blank torn-edge paper,
 *  single corner tape, avatar with failed-image fallback, and optional
 *  decorative postmark. Hidden on print (`.print-hide`). */
export function AuthorCard({ name, title, subtitle, avatar, postmark, seed, className }: AuthorCardProps) {
  const [avatarFailed, markAvatarFailed, avatarRef] = useImgFallback(avatar);

  return (
    <div className={cn("print-hide relative mt-12 rotate-[0.35deg]", className)}>
      {/* Single tape on one corner (§7: sibling of the clipped element) */}
      <Tape className="w-20 bg-accent-soft/60" corner="end" seed={seed ?? name} />
      <div className="paper-note paper-note--blank flex items-center gap-4 p-5">
        {avatarFailed || !avatar ? (
          <FailedImage alt={name} className="size-12 shrink-0 rounded-full ring-1 ring-line">
            <UserRound aria-hidden="true" className="size-5" />
          </FailedImage>
        ) : (
          <img
            alt={name}
            className="size-12 shrink-0 rounded-full object-cover ring-1 ring-line"
            height={48}
            loading="lazy"
            onError={markAvatarFailed}
            ref={avatarRef}
            src={avatar}
            width={48}
          />
        )}
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-ink">{title ?? name}</p>
          {subtitle && <p className="mt-0.5 text-xs text-ink-3">{subtitle}</p>}
        </div>
        {postmark && (
          <div
            aria-hidden="true"
            className="paper-postmark pointer-events-none hidden size-16 shrink-0 rotate-12 text-ink-3 sm:grid"
          >
            <span className="font-mono text-xs font-semibold">{postmark.top}</span>
            <span className="-mr-[0.18em] font-mono text-[7px] leading-none tracking-[0.18em]">{postmark.bottom}</span>
          </div>
        )}
      </div>
    </div>
  );
}
