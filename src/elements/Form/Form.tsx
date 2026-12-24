import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export interface FieldProps {
  /** The field label (bold, ink) */
  label: ReactNode;
  /** The muted helper line under the control */
  hint?: ReactNode;
  /** The error line (danger); overrides the hint visually */
  error?: ReactNode;
  /** Required marker (the mono asterisk) */
  required?: boolean;
  /** Stack the label above the control (default) or place it inline-left
   *  from `sm:` up (stacks on narrow screens so the control keeps room) */
  horizontal?: boolean;
  htmlFor?: string;
  className?: string;
  children: ReactNode;
}

/** Field: the form row furniture — label, control, hint/error line. No
 *  state, no context: one consistent wrapper around any control (Input,
 *  Select, Textarea, custom). */
export function Field({ label, hint, error, required, horizontal, htmlFor, className, children }: FieldProps) {
  return (
    <div
      className={cn(
        horizontal
          ? "flex flex-col gap-1.5 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)] sm:items-start sm:gap-x-4 sm:gap-y-1"
          : "flex flex-col gap-1.5",
        className,
      )}
    >
      <label className="text-sm font-medium text-ink" htmlFor={htmlFor}>
        {label}
        {required ? (
          <span aria-hidden="true" className="ms-0.5 text-danger">
            *
          </span>
        ) : null}
      </label>
      {/* the control wrapper stretches its direct span child (Input's
          inline-flex shell) to the field width — a form field fills its
          column like Textarea/Select do */}
      <div className="min-w-0 [&>span]:w-full">
        {children}
        {error ? (
          <p className="mt-1 text-xs text-danger" role="alert">
            {error}
          </p>
        ) : hint ? (
          <p className="mt-1 text-xs text-ink-3">{hint}</p>
        ) : null}
      </div>
    </div>
  );
}
