import type { ReactNode } from "react";

import { cn, DIVIDE_LIST } from "../styles/index.ts";
import { Tape, type TapeCorner } from "./Tape.tsx";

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
  /** Deterministic slight tilt: "ccw" = -rotate-[0.35deg], "cw" = rotate-[0.35deg] */
  tilt?: "ccw" | "cw";
  /** The note body divides its rows (DIVIDE_LIST) */
  list?: boolean;
  /** Note body classes (padding etc.) */
  className?: string;
  children?: ReactNode;
}

/** Paper note sheet (§7 idiom): torn-edge note + optional tape, with the
 *  rotation carried by the outer layer — the torn-edge clip-path clips its
 *  children, so tape hovering off the paper must sit outside the note. */
export function NoteSheet({ tape, tapes, tilt, list, className, children }: NoteSheetProps) {
  return (
    <div className={cn("relative", tilt === "ccw" && "-rotate-[0.35deg]", tilt === "cw" && "rotate-[0.35deg]")}>
      {(tapes ?? (tape ? [tape] : [])).map((t) => (
        <Tape className={cn("bg-accent-soft/80", t.className)} corner={t.corner} key={t.seed} seed={t.seed} />
      ))}
      <div className={cn("paper-note", list && DIVIDE_LIST, className)}>{children}</div>
    </div>
  );
}
