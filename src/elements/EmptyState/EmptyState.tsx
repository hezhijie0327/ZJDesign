import { cloneElement, isValidElement, type ReactNode } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { Meter } from "../../atoms/Meter/Meter.tsx";
import { cn } from "../../styles/cn.ts";
import { CARD, CARD_TITLE, EYEBROW, ICON_TILE_SOFT, META } from "../../styles/fragments.ts";

export interface EmptyStateProps {
  /** Top icon, rendered inside the accent-soft disc */
  icon?: ReactNode;
  /** Eyebrow line above the title (mono, tracked out) */
  eyebrow?: string;
  title?: ReactNode;
  /** The one muted line under the title */
  line?: ReactNode;
  /** Supporting copy under the title (the action slot lives in `action`) */
  children?: ReactNode;
  /** The ONE action slot (buttons/links render centred) */
  action?: ReactNode;
  /** A tertiary hint below the action (smaller, quieter) */
  hint?: ReactNode;
  /** Heading level: h1 for pages whose ONLY heading lives on the empty
   *  state; the default h2 keeps every other empty state out of the outline race */
  heading?: "h1" | "h2";
  /** Anchor id for the heading (the caller's aria-labelledby target) */
  id?: string;
  /** The import/read progress row: the host-localized label line, the
   *  progress bar and an optional cancel strip. */
  progress?: {
    label: ReactNode;
    done: number;
    total: number;
    cancelLabel?: string;
    onCancel?: () => void;
  };
  /** Drop the card shell (full-page scenes; the shell is supplied by the
   *  caller) */
  bare?: boolean;
  className?: string;
}

/** The family empty state: a clean surface card — accent-soft icon disc,
 *  serif title (only rendered when `title` is given — never an empty heading),
 *  one muted line, ONE action slot and an optional quieter hint. `bare` drops
 *  the card shell for full-page scenes whose shell the caller supplies. */
export function EmptyState({
  icon: Icon,
  eyebrow,
  title,
  line,
  children,
  action,
  hint,
  progress,
  heading = "h2",
  id,
  bare = false,
  className,
}: EmptyStateProps) {
  const Heading = heading;
  const glyph =
    isValidElement<{ className?: string }>(Icon) && (typeof Icon.type !== "string" || Icon.type === "svg")
      ? cloneElement(Icon, { className: cn("size-7 shrink-0", Icon.props.className) })
      : Icon;
  const body = (
    <>
      {Icon ? (
        <span aria-hidden="true" className={cn(ICON_TILE_SOFT, "mx-auto size-14 text-3xl leading-none")}>
          {glyph}
        </span>
      ) : null}
      {eyebrow ? <p className={cn(EYEBROW, "mt-3")}>{eyebrow}</p> : null}
      {title ? (
        <Heading
          className={cn(CARD_TITLE, heading === "h1" ? "text-3xl sm:text-4xl" : "text-xl", (Icon || eyebrow) && "mt-4")}
          id={id}
        >
          {title}
        </Heading>
      ) : null}
      {line ? <p className={cn("text-sm text-ink-2", (title || Icon || eyebrow) && "mt-1.5")}>{line}</p> : null}
      {children ? <div className="mx-auto mt-3 max-w-md text-sm text-ink-2">{children}</div> : null}
      {action ? <div className="mt-5 flex flex-wrap items-center justify-center gap-2">{action}</div> : null}
      {progress ? (
        <div className="mx-auto mt-5 grid w-56 justify-items-center gap-3">
          <p className={META}>{progress.label}</p>
          {progress.total > 0 ? (
            <Meter
              ariaLabel={typeof progress.label === "string" ? progress.label : undefined}
              max={progress.total}
              trackClassName="h-1 w-full"
              value={progress.done}
            />
          ) : (
            <div
              aria-label={typeof progress.label === "string" ? progress.label : undefined}
              aria-valuemax={0}
              aria-valuemin={0}
              aria-valuenow={0}
              className="h-1 w-full overflow-hidden rounded-full bg-surface-2"
              role="progressbar"
            />
          )}
          {progress.cancelLabel && progress.onCancel ? (
            <Button variant="ghost" size="sm" onClick={progress.onCancel}>
              {progress.cancelLabel}
            </Button>
          ) : null}
        </div>
      ) : null}
      {hint ? <p className="mt-3 text-control text-ink-3">{hint}</p> : null}
    </>
  );
  if (bare) {
    return <div className={cn("text-center", className)}>{body}</div>;
  }
  return <div className={cn(CARD, "mx-auto max-w-lg px-6 py-10 text-center", className)}>{body}</div>;
}
