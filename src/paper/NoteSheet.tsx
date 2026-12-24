import type { ReactNode } from "react";

import { PaperSheet } from "../elements/PaperSheet/index.ts";
import type { TapeCorner } from "./Tape.tsx";

export interface NoteTapeProps {
  /** Tape placement; omitted = the deterministic default corner */
  corner?: TapeCorner;
  /** Deterministic physics seed */
  seed: string;
  /** Extra tape classes (width); the accent tint is the default */
  className?: string;
}

export interface NoteSheetProps {
  /** Tape composition; omitted = bare note */
  tape?: NoteTapeProps;
  /** Several tapes (a two-corner press); `tape` stays the single-tape sugar */
  tapes?: NoteTapeProps[];
  /** Tilt mode: "none" (default straight), "ccw" -0.35deg, "cw" +0.35deg, "auto" torque-aware */
  tilt?: "none" | "ccw" | "cw" | "auto";
  /** Optional 28px rules (static lists only); default false (unruled cotton paper) */
  ruled?: boolean;
  /** Flat unruled paper alias */
  blank?: boolean;
  /** The note body divides its rows (DIVIDE_LIST) */
  list?: boolean;
  /** Note body classes (padding etc.) */
  className?: string;
  children?: ReactNode;
}

/** Compatibility wrapper over PaperSheet (./paper): same tape/tilt/list props,
 *  now sharing the unclipped `.paper-contour` + unruled `.paper-note` structure. */
export function NoteSheet({
  tape,
  tapes,
  tilt = "none",
  ruled = false,
  blank = false,
  list = false,
  className,
  children,
}: NoteSheetProps) {
  return (
    <PaperSheet blank={blank} className={className} list={list} ruled={ruled} tape={tape} tapes={tapes} tilt={tilt}>
      {children}
    </PaperSheet>
  );
}
