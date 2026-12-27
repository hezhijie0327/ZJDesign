import { Compass } from "lucide-react";
import type { ReactNode } from "react";
import type { LinkComponent } from "../../atoms/BareLink/BareLink.tsx";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { EmptyState } from "../../elements/EmptyState/EmptyState.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { BTN_PRIMARY, PAPER_CARD } from "../../styles/fragments.ts";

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
              <Button onClick={onAction} variant="primary">
                {label}
              </Button>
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
