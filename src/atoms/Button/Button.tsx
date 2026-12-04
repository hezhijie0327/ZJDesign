import { type ButtonHTMLAttributes, forwardRef } from "react";

import { BTN_DANGER, BTN_GHOST, BTN_OUTLINE, BTN_PRIMARY, cn } from "../../styles/index.ts";

type Variant = "primary" | "outline" | "ghost" | "danger";

const VARIANTS: Record<Variant, string> = {
  primary: BTN_PRIMARY,
  outline: BTN_OUTLINE,
  ghost: BTN_GHOST,
  danger: BTN_DANGER,
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

/** Pill button in the family language (BTN_PRIMARY / BTN_OUTLINE / BTN_GHOST
 *  fragments + the danger state). */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "outline", className, type = "button", ...props },
  ref,
) {
  return <button ref={ref} type={type} className={cn(VARIANTS[variant], className)} {...props} />;
});
