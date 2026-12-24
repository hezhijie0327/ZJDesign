import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

import { cn, INPUT, INPUT_INVALID } from "../../styles/index.ts";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "prefix" | "suffix"> {
  /** Leading slot (icon / unit); muted, non-interactive */
  prefix?: ReactNode;
  /** Trailing slot (unit / action) */
  suffix?: ReactNode;
  /** Invalid state (danger border) */
  invalid?: boolean;
}

/** Paper input: the INPUT fragment shell wrapped around the native field —
 *  the shell hosts the prefix/suffix slots on one baseline and carries the
 *  focus treatment itself (focus-within), so slots read as part of the
 *  field. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { prefix, suffix, invalid, disabled, className, ...props },
  ref,
) {
  return (
    <span
      className={cn(
        INPUT,
        "inline-flex h-10 items-center gap-2",
        invalid
          ? INPUT_INVALID
          : "border-line hover:border-ink-3/50 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25",
        disabled && "pointer-events-none opacity-40",
        className,
      )}
    >
      {prefix ? <span className="text-ink-3 [&>svg]:size-4">{prefix}</span> : null}
      <input
        ref={ref}
        aria-invalid={invalid || undefined}
        className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-3"
        disabled={disabled}
        {...props}
      />
      {suffix ? <span className="text-ink-3 [&>svg]:size-4">{suffix}</span> : null}
    </span>
  );
});
