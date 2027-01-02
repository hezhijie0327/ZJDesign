// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Maximize2 } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { Button } from "../atoms/Button/Button.tsx";
import { Image } from "../atoms/Image/Image.tsx";
import { LightboxViewer } from "../media/LightboxViewer.tsx";
import { cn } from "../styles/cn.ts";
import { CARD_FLAT } from "../styles/fragments.ts";

export interface ImagePreviewCardProps {
  src: string;
  alt: string;
  /** Accessible label of the zoom trigger button */
  zoomLabel: string;
  /** Max-height utility on the fitted image (default "max-h-64") */
  maxHeightClassName?: string;
  /** Optional caption row under the image (origin host + outbound link, etc.) */
  footer?: ReactNode;
  className?: string;
  /** Compact square thumbnail trigger (for judged image strips) instead of full plate */
  thumb?: boolean;
}

/** ONE image-preview card for browser shots, inspected images and judged
 *  thumbnails: `CARD_FLAT` frame, pure `Button variant="bare"` zoom trigger
 *  (never a fake `<span>` button nested inside), `Image` atom (load fade +
 *  slot-preserving failure tile) and an inline native `<dialog>`
 *  `LightboxViewer`. Lightbox opens ONLY when a live `<img>` is mounted
 *  inside the trigger — a failed tile never opens an empty viewer. */
export function ImagePreviewCard({
  src,
  alt,
  zoomLabel,
  maxHeightClassName = "max-h-64",
  footer,
  className,
  thumb = false,
}: ImagePreviewCardProps) {
  const [open, setOpen] = useState(false);
  const viewer = open ? (
    <LightboxViewer initialIndex={0} items={[{ alt, kind: "img", src }]} onClose={() => setOpen(false)} />
  ) : null;

  if (thumb) {
    return (
      <>
        <Button
          aria-label={zoomLabel}
          className={cn(
            "group relative block size-14 shrink-0 cursor-zoom-in overflow-hidden rounded-field border border-line bg-surface p-0",
            className,
          )}
          onClick={(event) => {
            if (event.currentTarget.querySelector("img")) setOpen(true);
          }}
          variant="bare"
        >
          <Image alt={alt} className="size-14" fallbackClassName="size-14 border-0" fit="cover" src={src} />
          <span className="pointer-events-none absolute end-0.5 top-0.5 grid size-5 place-items-center rounded bg-surface/90 text-ink-2 opacity-0 transition-opacity dur-fast ease-standard group-hover:opacity-100 group-focus-visible:opacity-100">
            <Maximize2 aria-hidden="true" className="size-3" />
          </span>
        </Button>
        {viewer}
      </>
    );
  }

  return (
    <div className={cn("mt-1", className)}>
      <div className={cn(CARD_FLAT, "p-2")}>
        <Button
          aria-label={zoomLabel}
          className="group relative block w-full cursor-zoom-in overflow-hidden rounded-field bg-surface-2 p-0 text-left"
          onClick={(event) => {
            if (event.currentTarget.querySelector("img")) setOpen(true);
          }}
          variant="bare"
        >
          <Image
            alt={alt}
            className={cn("mx-auto", maxHeightClassName)}
            fallbackClassName="mx-auto h-32 w-full"
            fit="contain"
            src={src}
          />
          <span className="pointer-events-none absolute end-2 top-2 grid size-7 place-items-center rounded-lg bg-surface/90 text-ink-2 shadow-card transition-colors dur-fast ease-standard group-hover:bg-accent-soft group-hover:text-accent group-focus-visible:bg-accent-soft group-focus-visible:text-accent">
            <Maximize2 aria-hidden="true" className="size-3.5" />
          </span>
        </Button>
        {footer ? <div className="mt-2 flex min-w-0 items-center justify-between gap-2 px-1">{footer}</div> : null}
      </div>
      {viewer}
    </div>
  );
}
