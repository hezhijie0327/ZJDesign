// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";

import { useExitPresence } from "../hooks/useExitPresence.ts";
import { cn } from "../styles/cn.ts";
import { TileCloseAction } from "./tileParts.tsx";

export interface TilePreviewOverlayProps {
  open: boolean;
  /** "overlay" = absolute fill of the tile slot with close chip;
   *  "inline" = in-flow block below content (no absolute box of its own). */
  variant?: "overlay" | "inline";
  className?: string;
  closeLabel?: string;
  onClose?: () => void;
  children: ReactNode;
}

/** ONE exit-presence preview wrapper shared by inline video/music tile
 *  previews and VideoCard inline previews: opens with `animate-fade-in` and
 *  closes with `animate-fade-out` before unmounting (`useExitPresence`), so
 *  previews never snap out of the DOM and never leak playing media after
 *  the exit window. */
export function TilePreviewOverlay({
  open,
  variant = "overlay",
  className,
  closeLabel,
  onClose,
  children,
}: TilePreviewOverlayProps) {
  const { render, closing } = useExitPresence(open);
  if (!render) return null;
  return (
    <div
      className={cn(
        variant === "overlay" ? "absolute inset-0 z-10 overflow-hidden rounded-xl border border-line" : "mt-2 w-full",
        closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
        className,
      )}
      inert={closing || undefined}
    >
      {children}
      {variant === "overlay" && onClose && closeLabel ? <TileCloseAction label={closeLabel} onClick={onClose} /> : null}
    </div>
  );
}
