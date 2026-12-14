import type { ReactNode } from "react";

import { cn, MEASURE, RAIL_ASIDE, RAIL_STICKY } from "../styles/index.ts";

export interface PageFrameProps {
  /** The rail column (docs nav, TOC, metadata). Hidden below `lg` — the
   *  phone reads the main column only (the shell's mobile sheet carries
   *  the navigation). */
  aside?: ReactNode;
  /** Which edge the rail docks to: `start` (docs nav, default) or `end`
   *  (TOC / metadata rail) */
  asideSide?: "start" | "end";
  /** Main column width: `reading` (48rem, default), `wide` (64rem), `full`
   *  (whatever the measure gives) */
  width?: "reading" | "wide" | "full";
  /** Sticky-dock the rail below the app bar (default true) */
  sticky?: boolean;
  className?: string;
  children?: ReactNode;
}

const WIDTHS = {
  reading: "max-w-3xl",
  wide: "max-w-6xl",
  full: "",
} as const;

/** The family page frame — the chassis body between AppShell's header and
 *  footer: the content measure, an optional sticky rail on the φ² split
 *  (288px aside against the 48rem reading column, DESIGN.md §9.4), the
 *  responsive collapse (rail vanishes below `lg`, main keeps full width).
 *  A new page imports AppShell + PageFrame and designs nothing else. */
export function PageFrame({
  aside,
  asideSide = "start",
  width = "reading",
  sticky = true,
  className,
  children,
}: PageFrameProps) {
  const rail = aside ? (
    <div className={cn(RAIL_ASIDE, sticky && RAIL_STICKY, "self-start")}>
      <div className={cn(sticky && "max-h-[calc(100dvh-7rem)] overflow-y-auto pb-8")}>{aside}</div>
    </div>
  ) : null;
  const main = <div className={cn("min-w-0 flex-1", width !== "full" && WIDTHS[width])}>{children}</div>;
  return (
    <div className={cn(MEASURE, "flex flex-col gap-10 pb-20 pt-8 lg:flex-row", className)}>
      {asideSide === "start" ? (
        <>
          {rail}
          {main}
        </>
      ) : (
        <>
          {main}
          {rail}
        </>
      )}
    </div>
  );
}
