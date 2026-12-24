import type { FormEvent, ReactNode } from "react";

import { cn } from "../styles/index.ts";

export interface ComposerShellProps {
  /** editor slot (TipTap editor, AutoGrowTextarea, plain textarea…) */
  children: ReactNode;
  /** attachment / context strip above the editor */
  header?: ReactNode;
  /** full custom bottom bar override (skips the default toolbar/actions row) */
  footer?: ReactNode;
  /** left actions slot in the bottom toolbar row */
  toolbar?: ReactNode;
  /** right actions slot in the bottom toolbar row (send / stop capsule) */
  actions?: ReactNode;
  /** validation / error hint rendered below the editor (text-danger) */
  error?: ReactNode;
  className?: string;
  /** when provided, the shell renders a <form> that prevents default and
   *  calls onSubmit — omit to render a plain <div> (no nested forms) */
  onSubmit?: () => void;
  disabled?: boolean;
  invalid?: boolean;
}

/** Presentational composer surface shared by Composer and custom-editor
 *  hosts: an elevated opaque control card (never glass, never torn paper)
 *  with a focus-within accent ring, header / editor / toolbar / error slots. */
export function ComposerShell({
  children,
  header,
  footer,
  toolbar,
  actions,
  error,
  className,
  onSubmit,
  disabled = false,
  invalid = false,
}: ComposerShellProps) {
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
      ) : toolbar || actions ? (
        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-1">{toolbar}</div>
          <div className="flex shrink-0 items-center gap-1.5">{actions}</div>
        </div>
      ) : null}
    </>
  );
  const shellClass = cn(
    "rounded-card border bg-surface p-3 shadow-card transition-all dur-base focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20",
    invalid ? "border-danger focus-within:border-danger" : "border-line",
    disabled && "opacity-60",
    className,
  );

  if (onSubmit) {
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!disabled) onSubmit();
    };
    return (
      <form className={shellClass} onSubmit={handleSubmit}>
        {content}
      </form>
    );
  }
  return <div className={shellClass}>{content}</div>;
}
