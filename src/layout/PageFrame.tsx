import type { ReactNode } from "react";

import { cn } from "../styles/cn.ts";
import { MEASURE, RAIL_ASIDE, RAIL_STICKY } from "../styles/fragments.ts";

export interface PageFrameProps {
  /** The rail column (docs nav, TOC, metadata). Hidden below `lg` — the
   *  phone reads the main column only (the shell's mobile sheet carries
   *  the navigation). Docks flush on the MEASURE content track edge. */
  aside?: ReactNode;
  /** Which edge the rail docks to: `start` (docs nav, default) or `end`
   *  (TOC / metadata rail) */
  asideSide?: "start" | "end";
  /** Main column width cap: `reading` (48rem, default), `wide` (64rem), `full`
   *  (fills the MEASURE track beside the rail, or the whole MEASURE track) */
  width?: "reading" | "wide" | "full";
  /** Sticky-dock the rail below the app bar (default true). The rail column
   *  owns stickiness and one internal vertical scroll track; rail children
   *  (e.g. `TableOfContents` `variant="rail"`) do not need their own `sticky`. */
  sticky?: boolean;
  className?: string;
  /** Optional classes on the bounded main content column (e.g. custom reading
   *  measure `max-w-[72ch]`); the outer flex track still fills to the rail. */
  mainClassName?: string;
  children?: ReactNode;
}

const WIDTHS = {
  reading: "max-w-3xl",
  wide: "max-w-6xl",
  full: "",
} as const;

/* A PageFrame mounted directly in another PageFrame's main content column
   (Reader inside an app shell's main track) reuses that track instead of
   stacking a second px-4 gutter. Only the DIRECT parent body column matches,
   so a boxed PageFrame preview inside a card keeps its own px-4 to align with
   the preview's own NavBar and Footer. Specificity (0,2,0) beats base px-4. */
const NESTED_MEASURE = "[.zj-page-frame-body_>&]:px-0 [.zj-page-frame-body_>&]:pt-4 [.zj-page-frame-body_>&]:pb-8";

/** The family page frame — the chassis body between AppShell's header and
 *  footer: rides the same MEASURE column as NavBar / StoryBar / Footer, with
 *  an optional rail docked flush on the MEASURE content edge (15rem on lg,
 *  18rem on xl+, both on the 4px grid). Bounded `reading` / `wide` columns sit
 *  next to the rail (`ml-auto` for an end rail so body and TOC stay one
 *  `gap-10` pair; start-aligned for a start rail) or center in MEASURE when
 *  there is no rail. Below `lg` the rail hides and main uses the full track. */
export function PageFrame({
  aside,
  asideSide = "start",
  width = "reading",
  sticky = true,
  className,
  mainClassName,
  children,
}: PageFrameProps) {
  const rail = aside ? (
    <div className={cn(RAIL_ASIDE, "lg:w-60 xl:w-72", sticky && RAIL_STICKY, "self-start")}>
      <div
        className={cn(
          "min-w-0",
          sticky && "max-h-[calc(100dvh-6rem-env(safe-area-inset-top))] overflow-y-auto overscroll-contain pb-4",
        )}
      >
        {aside}
      </div>
    </div>
  ) : null;
  const align = !aside ? (width === "full" ? "" : "mx-auto") : asideSide === "end" ? "ml-auto" : "";
  const main = (
    <div className="min-w-0 flex-1">
      <div className={cn("zj-page-frame-body w-full min-w-0", WIDTHS[width], align, mainClassName)}>{children}</div>
    </div>
  );
  return (
    <div className={cn(MEASURE, "flex flex-col gap-10 pb-20 pt-8 lg:flex-row", NESTED_MEASURE, className)}>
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
