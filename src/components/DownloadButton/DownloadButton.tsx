import { Download } from "lucide-react";
import { type AnchorHTMLAttributes, forwardRef } from "react";

import { BTN_OUTLINE, CHIP_SOLID, cn } from "../../styles/index.ts";

export interface DownloadButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  /** The file URL (the `download` attribute rides along) */
  href: string;
  /** Size face: `solid` (CHIP_SOLID) or `outline` (BTN_OUTLINE) */
  size?: "solid" | "outline";
}

/** Download button: the anchor-based download action (native `download`
 *  attribute) wearing the family pill face. */
export const DownloadButton = forwardRef<HTMLAnchorElement, DownloadButtonProps>(function DownloadButton(
  { href, size = "outline", className, children, ...props },
  ref,
) {
  return (
    <a className={cn(size === "solid" ? CHIP_SOLID : BTN_OUTLINE, className)} download href={href} ref={ref} {...props}>
      <Download aria-hidden="true" className="size-4" />
      {children}
    </a>
  );
});
