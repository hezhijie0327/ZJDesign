import type { CSSProperties, ReactNode } from "react";

export interface ProgressiveBlurProps {
  children: ReactNode;
  /** Blur height in px (default 48) */
  height?: number;
  /** Which edge blurs (default top) */
  side?: "top" | "bottom";
  className?: string;
}

/** ProgressiveBlur: the depth-of-field veil — a backdrop-blur strip that
 *  strengthens toward one edge (backdrop-filter + mask). Overlays content
 *  behind it: place it as an absolutely-positioned sibling over scrolling
 *  content. */
export function ProgressiveBlur({ children, height = 48, side = "top", className }: ProgressiveBlurProps) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={
        {
          height,
          position: "absolute",
          insetInline: 0,
          [side]: 0,
          pointerEvents: "none",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          maskImage: `linear-gradient(to ${side === "top" ? "bottom" : "top"}, black 0%, transparent 100%)`,
          WebkitMaskImage: `linear-gradient(to ${side === "top" ? "bottom" : "top"}, black 0%, transparent 100%)`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
