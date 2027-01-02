import { Download } from "lucide-react";
import { type AnchorHTMLAttributes, forwardRef } from "react";

import { cn } from "../../styles/cn.ts";
import { BTN_OUTLINE, BTN_PRIMARY, PRESS } from "../../styles/fragments.ts";

/** Compact face of the ONE solid amber stamp: chip geometry (`px-4 py-2 text-control`)
 *  wearing `BTN_PRIMARY`'s exact ink lift/press physics (satin crest, hover `-translate-y-px`
 *  + `shadow-pop`, active `shadow-pressed` — never darkens on hover). */
const SOLID_STAMP = cn(
  "ink-stamp inline-flex items-center gap-1.5 rounded-full bg-accent-strong px-4 py-2 text-control font-semibold text-accent-contrast shadow-card hover:-translate-y-px hover:shadow-pop active:translate-y-0 active:shadow-pressed disabled:pointer-events-none disabled:opacity-50",
  PRESS,
);

export interface DownloadButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  /** The file URL (the `download` attribute rides along) */
  href: string;
  /** Face selector: `solid` (compact solid stamp, chip geometry with BTN_PRIMARY
   *  lift physics), `outline` (BTN_OUTLINE, default) or `primary` (BTN_PRIMARY) —
   *  kept for existing callers; `variant` wins */
  size?: "solid" | "outline" | "primary";
  /** Explicit face alias (`primary` = `BTN_PRIMARY`, `outline` = `BTN_OUTLINE`,
   *  `solid` = compact solid stamp sharing `BTN_PRIMARY` physics) */
  variant?: "primary" | "outline" | "solid";
}

/** Download button: the anchor-based download action (native `download`
 *  attribute) wearing the family action-button DNA (`outline` quiet paper
 *  outline, `solid` compact amber stamp, `primary` full-height amber stamp). */
export const DownloadButton = forwardRef<HTMLAnchorElement, DownloadButtonProps>(function DownloadButton(
  { href, size = "outline", variant, className, children, ...props },
  ref,
) {
  const face = variant ?? size;
  const skin = face === "primary" ? BTN_PRIMARY : face === "solid" ? SOLID_STAMP : BTN_OUTLINE;
  return (
    <a className={cn(skin, className)} download href={href} ref={ref} {...props}>
      <Download aria-hidden="true" className="size-4" />
      {children}
    </a>
  );
});
