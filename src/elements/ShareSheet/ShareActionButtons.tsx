import { Share } from "lucide-react";
import { Button } from "../../atoms/Button/Button.tsx";
import { MORPH_GLYPHS } from "../../lib/morphGlyphs.ts";
import { cn } from "../../styles/cn.ts";
import { EYEBROW } from "../../styles/fragments.ts";
import { MorphIcon } from "../MorphIcon/MorphIcon.tsx";

/** Internal shared heading block for `ShareSheet` (`compact`) and
 *  `PosterShareSheet` (`wide`) — mono eyebrow, serif title, hint line. */
export function ShareSheetHeading({
  eyebrow,
  title,
  hint,
  variant,
}: {
  eyebrow?: string;
  title: string;
  hint: string;
  variant: "compact" | "wide";
}) {
  const compact = variant === "compact";
  return (
    <div className={compact ? undefined : "px-6 text-center"}>
      {eyebrow ? <p className={cn(EYEBROW, compact && "text-center")}>{eyebrow}</p> : null}
      <h2
        className={cn(
          compact
            ? "text-center font-serif text-xl font-semibold tracking-tight text-ink"
            : "font-serif text-xl font-semibold tracking-editorial text-ink sm:text-2xl",
          eyebrow && "mt-2",
        )}
      >
        {title}
      </h2>
      <p className={cn("mt-2 text-sm leading-relaxed text-ink-2", compact ? "text-center" : "mx-auto max-w-lg")}>
        {hint}
      </p>
    </div>
  );
}

/** Internal shared copy-link button (`Button` atom) used by both share sheets. */
export function CopyLinkButton({
  copied,
  label,
  copiedLabel,
  onClick,
  primary = false,
  className,
}: {
  copied: boolean;
  label: string;
  copiedLabel: string;
  onClick: () => void;
  /** Gold stamp face when no composed card is downloadable yet */
  primary?: boolean;
  className?: string;
}) {
  return (
    <Button variant={primary ? "primary" : "outline"} className={className} onClick={onClick} type="button">
      <MorphIcon
        className={copied ? "size-4 shrink-0 text-ok lucide-check" : "size-4 shrink-0 lucide-copy"}
        icon={copied ? MORPH_GLYPHS.check : MORPH_GLYPHS.copy}
      />
      <span className="truncate">{copied ? copiedLabel : label}</span>
    </Button>
  );
}

/** Internal shared native-`navigator.share` button (`Button` atom). */
export function SystemShareButton({
  label,
  onClick,
  className,
}: {
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <Button variant="outline" className={className} onClick={onClick} type="button">
      <Share aria-hidden="true" className="size-4 shrink-0" />
      <span className="truncate">{label}</span>
    </Button>
  );
}
