import { type ButtonHTMLAttributes, forwardRef } from "react";

import { cn, ICON_BTN, ICON_BTN_SQUARE } from "../../styles/index.ts";

/** The decorative status dot's tones: accent = working/unread, ok = done,
    danger = needs attention. */
export type IconButtonDotTone = "accent" | "ok" | "danger";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** accessibility label (aria-label + title) */
  label: string;
  active?: boolean;
  /** aria-expanded passthrough for triggers (popovers / drawers) */
  expanded?: boolean;
  /** A status dot on the icon's top-end corner (a background job, an
      unread state, a failed service).  Decorative by default -- the
      caller keeps the meaning in the label/title when it matters. */
  dot?: IconButtonDotTone;
  /** Pulse the dot: a job that is still running. */
  dotPulse?: boolean;
  /** md = 36px chrome tier (default), sm = 28px compact in-row tier */
  size?: "md" | "sm";
  /** round = floating circle (default), square = rounded-field ghost button
   *  for fixed frame chrome (monitor bars, media toolbars) */
  shape?: "round" | "square";
}

const DOT_TONE: Record<IconButtonDotTone, string> = {
  accent: "bg-accent-strong",
  ok: "bg-ok",
  danger: "bg-danger",
};

/** Round icon button (ICON_BTN fragment); `active` lights the accent. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    label,
    active = false,
    expanded,
    dot,
    dotPulse = false,
    size = "md",
    shape = "round",
    className,
    type = "button",
    children,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      aria-pressed={expanded === undefined ? active || undefined : undefined}
      aria-expanded={expanded}
      className={cn(
        shape === "square" ? ICON_BTN_SQUARE : ICON_BTN,
        "relative",
        size === "sm" && "size-7",
        active && "bg-accent-soft text-accent hover:text-accent",
        className,
      )}
      {...props}
    >
      {children}
      {dot ? (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute end-1 top-1 size-2 rounded-full ring-2 ring-surface",
            DOT_TONE[dot],
            dotPulse && "animate-pulse",
          )}
        />
      ) : null}
    </button>
  );
});
