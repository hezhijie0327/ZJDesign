import type { CSSProperties, ReactNode } from "react";

export interface MaskShadowProps {
  children: ReactNode;
  /** Fade height in px on each side (default 24) */
  fade?: number;
  className?: string;
  style?: CSSProperties;
}

/** MaskShadow: content fading out toward an edge (the poster text runs
 *  under a veil) — CSS mask-image linear gradient, one direction. */
export function MaskShadow({ children, fade = 24, className, style }: MaskShadowProps) {
  return (
    <div
      className={className}
      style={{
        ...style,
        maskImage: `linear-gradient(to bottom, black 0%, black calc(100% - ${fade}px), transparent 100%)`,
        WebkitMaskImage: `linear-gradient(to bottom, black 0%, black calc(100% - ${fade}px), transparent 100%)`,
      }}
    >
      {children}
    </div>
  );
}
