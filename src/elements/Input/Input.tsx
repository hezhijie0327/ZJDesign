import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

import { cn } from "../../styles/cn.ts";
import { INPUT, INPUT_FOCUS_WITHIN, INPUT_INVALID } from "../../styles/fragments.ts";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "prefix" | "suffix"> {
  /** Leading slot (icon / unit); muted, non-interactive */
  prefix?: ReactNode;
  /** Trailing slot (unit / action) */
  suffix?: ReactNode;
  /** Invalid state (danger border + focus ring) */
  invalid?: boolean;
  /** Extra classes on the inner native `<input>` (mono codes, uppercase hex…) */
  inputClassName?: string;
}

/** Paper input: the INPUT fragment shell wrapped around the native field —
 *  the shell hosts the prefix/suffix slots on one baseline and carries the
 *  focus treatment itself (focus-within), so slots read as part of the
 *  field. The inner input inherits the shell's font (`font: inherit`), so
 *  `className="text-xs font-mono"` on the wrapper scales the typed text.
 *  Hover lights only the neutral border; focus (`focus-within:hover:border-accent`
 *  guard) always wins accent border + ring over hover even while hovered. */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { prefix, suffix, invalid, disabled, className, inputClassName, ...props },
  ref,
) {
  return (
    <span
      className={cn(
        INPUT,
        "inline-flex h-10 items-center gap-2",
        invalid
          ? cn(INPUT_INVALID, "focus-within:border-danger focus-within:ring-2 focus-within:ring-danger/20")
          : cn(INPUT_FOCUS_WITHIN, "focus-within:hover:border-accent"),
        disabled && "pointer-events-none opacity-40",
        className,
      )}
    >
      {prefix ? <span className="shrink-0 text-ink-3 [&>svg]:size-4">{prefix}</span> : null}
      <input
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn("min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-ink-3", inputClassName)}
        disabled={disabled}
        {...props}
      />
      {suffix ? <span className="shrink-0 text-ink-3 [&>svg]:size-4">{suffix}</span> : null}
    </span>
  );
});
