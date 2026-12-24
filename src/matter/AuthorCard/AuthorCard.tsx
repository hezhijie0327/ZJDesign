import { UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { PaperSheet } from "../../elements/PaperSheet/index.ts";
import { useImgFallback } from "../../hooks/index.ts";
import { FailedImage } from "../../media/FailedImage.tsx";
import { Postmark } from "../../paper/Postmark.tsx";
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
    <div className={cn("print-hide mt-12", className)}>
      <PaperSheet className="flex items-center gap-4 p-5" tape={{ corner: "end", seed: seed ?? name }} tilt="auto">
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
          <Postmark
            className="pointer-events-none hidden shrink-0 sm:grid"
            date={postmark.top}
            label={postmark.bottom}
          />
        )}
      </PaperSheet>
    </div>
  );
}
