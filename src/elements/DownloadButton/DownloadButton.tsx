import { Download } from "lucide-react";
import { type AnchorHTMLAttributes, forwardRef } from "react";

import { cn } from "../../styles/cn.ts";
import { BTN_OUTLINE, BTN_PRIMARY, CHIP_SOLID } from "../../styles/fragments.ts";

export interface DownloadButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  /** The file URL (the `download` attribute rides along) */
  href: string;
  /** Size face: `solid` (CHIP_SOLID) or `outline` (BTN_OUTLINE), or `primary`
   *  (BTN_PRIMARY gold stamp) — kept for existing callers; `variant` wins */
  size?: "solid" | "outline" | "primary";
  /** Explicit face alias (`primary` = gold `BTN_PRIMARY`, `outline` = `BTN_OUTLINE`,
   *  `solid` = `CHIP_SOLID`) */
  variant?: "primary" | "outline" | "solid";
}

/** Download button: the anchor-based download action (native `download`
 *  attribute) wearing the family pill face. */
export const DownloadButton = forwardRef<HTMLAnchorElement, DownloadButtonProps>(function DownloadButton(
  { href, size = "outline", variant, className, children, ...props },
  ref,
) {
  const face = variant ?? size;
  const skin = face === "primary" ? BTN_PRIMARY : face === "solid" ? CHIP_SOLID : BTN_OUTLINE;
  return (
    <a className={cn(skin, className)} download href={href} ref={ref} {...props}>
      <Download aria-hidden="true" className="size-4" />
      {children}
    </a>
  );
});
