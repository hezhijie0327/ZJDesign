import { ImageOff } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { cn } from "../../styles/cn.ts";
import { MEDIA_FAILED } from "../../styles/fragments.ts";

export interface FailedImageProps {
  /** The dead <img>'s alt: names the tile when non-empty, decorative when empty */
  alt?: string;
  /** Show the alt under the glyph (article figures) */
  caption?: boolean;
  className?: string;
  style?: CSSProperties;
  /** The site's own glyph (defaults to ImageOff) */
  children?: ReactNode;
}

/** Failed-image tile: the ONE slot a dead image leaves behind (`MEDIA_FAILED`
 *  ground, `data-media-failed` marker, alt→role=img/aria-label contract).
 *  Physical primitive lives in atoms so the Image atom can render it without
 *  importing upward from media; `media/FailedImage.tsx` re-exports it publicly. */
export function FailedImage({ alt = "", caption = false, className, style, children }: FailedImageProps) {
  return (
    <span
      {...(alt ? { "aria-label": alt, role: "img" } : { "aria-hidden": true })}
      className={cn(MEDIA_FAILED, className)}
      data-media-failed=""
      style={style}
    >
      {children ?? <ImageOff aria-hidden="true" className="size-6" />}
      {caption && alt ? <span className="px-4 text-center text-xs">{alt}</span> : null}
    </span>
  );
}
