import { PaperSheet, type PaperSheetProps, type PaperTapeProps } from "../elements/PaperSheet/index.ts";

export type NoteTapeProps = PaperTapeProps;

/** Same contract as PaperSheetProps (type alias, never a hand-copied subset). */
export type NoteSheetProps = PaperSheetProps;

/** Compatibility delegate of PaperSheet on the ./paper subpath: spreads the
 *  full PaperSheet prop bag straight through so every PaperSheet capability
 *  (`tape`/`tapes` seeds, `tilt`, ruled/blank/list, className)
 *  reaches the one physical implementation unchanged. */
export function NoteSheet(props: NoteSheetProps) {
  return <PaperSheet {...props} />;
}
