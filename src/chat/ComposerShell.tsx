import type { FormEvent, ReactNode } from "react";

import { cn } from "../styles/cn.ts";

export interface ComposerShellProps {
  /** editor slot (TipTapEditor surface, SearchBox, plain textarea…) */
  children: ReactNode;
  /** attachment / context strip above the editor */
  header?: ReactNode;
  /** full custom bottom bar override (skips the default toolbar/actions row) */
  footer?: ReactNode;
  /** left actions slot in the bottom toolbar row (horizontal scroll on narrow widths) */
  toolbar?: ReactNode;
  /** compact status / context meter slot between the toolbar and the actions */
  status?: ReactNode;
  /** right actions slot in the bottom toolbar row (send / stop stamps) */
  actions?: ReactNode;
  /** validation / error hint rendered below the editor (text-danger) */
  error?: ReactNode;
  /** docked paper tray content above the editor (shares ONE outer card outline and dividers) */
  above?: ReactNode;
  className?: string;
  /** when provided, the shell renders a <form> that prevents default and
   *  calls onSubmit — omit to render a plain <div> (no nested forms) */
  onSubmit?: () => void;
  disabled?: boolean;
  invalid?: boolean;
}

/** Presentational composer surface: ONE elevated opaque paper card with a
 *  warm accent hairline on focus-within. Bottom bar holds two coherent groups
 *  (start toolbar vs `status` + `actions` cluster): on narrow widths the whole
 *  status+send cluster wraps together onto a clean right-aligned second row
 *  rather than interleaving into a staircase. Docked trays sit inside the card's
 *  top rounded region separated by hairline rules (never overlapping card
 *  shadows or stacked corner seams). Outer overflow stays visible so rich
 *  editor slash palettes anchored inside the surface are never clipped. */
export function ComposerShell({
  children,
  header,
  footer,
  toolbar,
  status,
  actions,
  error,
  above,
  className,
  onSubmit,
  disabled = false,
  invalid = false,
}: ComposerShellProps) {
  const hasAbove = above !== undefined && above !== null;

  const content = (
    <>
      {header ? <div className="mb-2 flex min-w-0 flex-col gap-2">{header}</div> : null}
      <div className="flex min-w-0 items-end gap-2">{children}</div>
      {error !== undefined && error !== null ? (
        <div className="mt-2 px-1 text-xs text-danger" role="alert">
          {error}
        </div>
      ) : null}
      {footer !== undefined ? (
        footer
      ) : toolbar || actions || status ? (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-2">
          {toolbar ? (
            <div className="flex min-w-0 flex-1 basis-56 flex-row flex-wrap items-center gap-1.5">{toolbar}</div>
          ) : null}
          {status || actions ? (
            <div className="ms-auto flex shrink-0 items-center gap-2">
              {status ? <div className="flex shrink-0 items-center">{status}</div> : null}
              {actions ? <div className="flex shrink-0 items-center gap-1.5">{actions}</div> : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </>
  );

  const innerClass = cn("p-3", disabled && "opacity-60");
  const shell = onSubmit ? (
    <form
      className={innerClass}
      onSubmit={(event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!disabled) onSubmit();
      }}
    >
      {content}
    </form>
  ) : (
    <div className={innerClass}>{content}</div>
  );

  return (
    <div
      className={cn(
        "relative flex min-w-0 flex-col rounded-card border bg-surface shadow-card transition-colors dur-base ease-standard focus-within:border-accent-strong/50 focus-within:shadow-pop",
        invalid ? "border-danger focus-within:border-danger" : "border-line",
        disabled && "opacity-60",
        className,
      )}
    >
      {hasAbove ? <div className="rounded-t-card">{above}</div> : null}
      {shell}
    </div>
  );
}
