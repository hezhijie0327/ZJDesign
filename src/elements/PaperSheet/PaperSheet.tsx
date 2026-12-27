import type { ReactNode } from "react";

import type { TapeCorner } from "../../atoms/Tape/Tape.tsx";
import { cardTilt, Tape } from "../../atoms/Tape/Tape.tsx";
import { cn } from "../../styles/cn.ts";
import { DIVIDE_LIST } from "../../styles/fragments.ts";

export interface PaperTapeProps {
  /** Tape placement; omitted = the deterministic default side from seed */
  corner?: TapeCorner;
  /** Deterministic physics seed (content identity, never index) */
  seed: string;
  /** Extra tape classes (width etc.) — merged over w-28 bg-accent-soft/80 */
  className?: string;
}

export interface PaperSheetProps {
  /** Single-tape sugar (tapes wins when both given) */
  tape?: PaperTapeProps;
  /** Multi-corner tape composition */
  tapes?: PaperTapeProps[];
  /** Torque-aware tilt: "none" (default straight 0°), "ccw" -0.35deg, "cw" +0.35deg,
   *  "auto" = cardTilt(seed) ONLY for a single-corner notice slip (0 tapes, top-center
   *  or >=2 tapes stay straight) */
  tilt?: "none" | "ccw" | "cw" | "auto";
  /** Static-list horizontal rules (28px on the prose line box); default false */
  ruled?: boolean;
  /** Flat unruled cotton paper without the warm corner wash */
  blank?: boolean;
  /** Note body divides its rows (DIVIDE_LIST) */
  list?: boolean;
  className?: string;
  children?: ReactNode;
}

/** The family torn-paper sheet (DESIGN.md §4, family §7): ONE outer
 *  relative/tilt group holding sibling Tape atoms and an UNCLIPPED
 *  `.paper-contour` wrapper around the clipped `.paper-note` inner face —
 *  so tape never gets cut by clip-path and contour drop-shadow follows the
 *  torn silhouette. Content lies straight by default. */
export function PaperSheet({
  tape,
  tapes,
  tilt = "none",
  ruled = false,
  blank = false,
  list = false,
  className,
  children,
}: PaperSheetProps) {
  const items = tapes ?? (tape ? [tape] : []);
  const firstTapeSeed = items[0]?.seed;
  let tiltClass = "";
  if (tilt === "ccw") tiltClass = "-rotate-[0.35deg]";
  else if (tilt === "cw") tiltClass = "rotate-[0.35deg]";
  else if (tilt === "auto" && items.length === 1 && items[0]?.corner !== "center") {
    tiltClass = cardTilt(firstTapeSeed ?? "paper");
  }

  return (
    <div className={cn("relative", tiltClass)}>
      {items.map((t) => (
        <Tape className={cn("w-28 bg-accent-soft/80", t.className)} corner={t.corner} key={t.seed} seed={t.seed} />
      ))}
      <div className="paper-contour">
        <div
          className={cn(
            "paper-note",
            ruled && !blank ? "paper-note--ruled" : blank ? "paper-note--blank" : undefined,
            list && DIVIDE_LIST,
            className,
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
