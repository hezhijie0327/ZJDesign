import { Compass } from "lucide-react";
import type { ReactNode } from "react";
import { BareLink, type LinkComponent } from "../../atoms/link.tsx";
import { EmptyState } from "../../elements/EmptyState/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { BTN_PRIMARY, cn, PAPER_CARD } from "../../styles/index.ts";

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

/** Family 404 / not-found notice: a straight paper card (`PAPER_CARD`, 0°,
 *  no tape over interactive chrome) carrying a bare `EmptyState` and an
 *  ink gold-pill action button. */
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
      <div className={cn(PAPER_CARD, "w-full max-w-xl")}>
        <EmptyState
          action={
            onAction ? (
              <button className={BTN_PRIMARY} onClick={onAction} type="button">
                {label}
              </button>
            ) : (
              <Link className={BTN_PRIMARY} href={href}>
                {label}
              </Link>
            )
          }
          bare
          className="px-6 py-14 sm:px-10"
          heading="h1"
          icon={icon ?? <Compass className="size-7" />}
          line={description ?? t("notFound.description")}
          title={title}
        />
      </div>
    </div>
  );
}
