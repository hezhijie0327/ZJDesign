import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "prefix" | "suffix"> {
  /** Leading slot (icon / unit); muted, non-interactive */
  prefix?: ReactNode;
  /** Trailing slot (unit / action) */
  suffix?: ReactNode;
  /** Invalid state (danger border) */
  invalid?: boolean;
}

/** Paper input: the INPUT fragment field wrapped in an inline shell that
 *  hosts the prefix/suffix slots on one baseline. The focus ring rides the
 *  shell (border + ring on focus-within), so slots read as part of the
 *  field. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { prefix, suffix, invalid, className, ...props },
  ref,
) {
  return (
    <span
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-lg border bg-surface px-3 transition-colors focus-within:ring-2 focus-within:ring-accent/30",
        invalid ? "border-danger/60" : "border-line focus-within:border-ink-3/40",
        className,
      )}
    >
      {prefix ? <span className="text-ink-3 [&>svg]:size-4">{prefix}</span> : null}
      <input
        ref={ref}
        className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-3 disabled:opacity-40"
        {...props}
      />
      {suffix ? <span className="text-ink-3 [&>svg]:size-4">{suffix}</span> : null}
    </span>
  );
});
