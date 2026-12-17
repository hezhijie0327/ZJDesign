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
  /** Show the label above (default) or inline-left */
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
        horizontal ? "grid grid-cols-[10rem_1fr] items-start gap-x-4 gap-y-1" : "flex flex-col gap-1.5",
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
