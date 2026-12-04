import { Compass } from "lucide-react";
import type { ReactNode } from "react";
import { BareLink, type LinkComponent } from "../../atoms/link.tsx";
import { EmptyState } from "../../elements/SectionHeading/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { Tape } from "../../paper/index.ts";
import { cn, PAPER_STRIP, STRIP_PRIMARY } from "../../styles/index.ts";

export interface NotFoundProps {
  /** Large status heading (defaults to "404") */
  title?: string;
  /** Supporting notice text (defaults to package i18n catalog) */
  description?: string;
  /** Return-home button label (defaults to package i18n catalog) */
  actionLabel?: string;
  /** Return destination href (defaults to "/"; ignored when `onAction` is supplied) */
  href?: string;
  /** Optional button click handler replacing the link action (e.g. imperative router navigation) */
  onAction?: () => void;
  /** Host SPA link component (defaults to plain anchor) */
  linkComponent?: LinkComponent;
  /** Custom leading icon (defaults to Compass) */
  icon?: ReactNode;
  className?: string;
}

/** Family 404 / not-found notice sheet (DESIGN.md §7 & §9): torn-edge note
 *  paper pinned with two corner tapes + bare EmptyState + gold paper-strip
 *  action button. */
export function NotFound({
  title = "404",
  description,
  actionLabel,
  href = "/",
  onAction,
  linkComponent,
  icon,
  className,
}: NotFoundProps) {
  const t = useZjT();
  const Link = linkComponent ?? BareLink;
  const label = actionLabel ?? t("notFound.action");

  return (
    <div
      className={cn(
        "mx-auto flex w-full flex-1 flex-col items-center justify-center px-4 pb-24 pt-24 animate-fade-up",
        className,
      )}
    >
      {/* Tape hangs on the untilted/clipped outer layer (§7: sibling of .paper-note) */}
      <div className="relative w-full max-w-xl rotate-[0.6deg]">
        <Tape className="-top-3 left-10 w-24 -rotate-3 bg-accent-soft/80" />
        <Tape className="-top-3 right-10 w-20 rotate-[4deg] bg-accent-soft/60" />
        <EmptyState
          action={
            onAction ? (
              <button className={cn(PAPER_STRIP, STRIP_PRIMARY)} onClick={onAction} type="button">
                {label}
              </button>
            ) : (
              <Link className={cn(PAPER_STRIP, STRIP_PRIMARY)} href={href}>
                {label}
              </Link>
            )
          }
          bare
          className="paper-note px-6 py-14 sm:px-10"
          heading="h1"
          icon={icon ?? <Compass className="size-7" />}
          line={description ?? t("notFound.description")}
          title={title}
        />
      </div>
    </div>
  );
}
