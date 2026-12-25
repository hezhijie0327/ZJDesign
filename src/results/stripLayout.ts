// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { cn } from "../styles/cn.ts";
import { SCROLLBAR_NONE } from "../styles/fragments.ts";

/** Strip track: ONE horizontal scroller wrapping a max-content flex row
 *  (explicit grid `layout="strip"` prop — never descendant-selector CSS surgery). */
export const STRIP_TRACK = "flex w-max max-w-none flex-nowrap items-stretch gap-3 overflow-visible pb-1";

export const STRIP_SCROLLER = cn("overflow-x-auto pb-2", SCROLLBAR_NONE);

/** Explicit `TileCell` strip cell width class (`m-0` neutralizes the grid's -m-2 gutter overlap). */
export function stripCellClass(widthClass: string): string {
  return cn("m-0 shrink-0", widthClass);
}
