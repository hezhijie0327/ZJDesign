import { type ButtonHTMLAttributes, forwardRef } from "react";

import { cn, ICON_BTN } from "../../styles/index.ts";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** accessibility label (aria-label + title) */
  label: string;
  active?: boolean;
}

/** Round icon button (ICON_BTN fragment); `active` lights the accent. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, active = false, className, type = "button", children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      aria-pressed={active || undefined}
      className={cn(ICON_BTN, active && "bg-accent-soft text-accent hover:text-accent", className)}
      {...props}
    >
      {children}
    </button>
  );
});
