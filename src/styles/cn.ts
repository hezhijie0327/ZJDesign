import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** Combine class names; designed to pair with the design fragments — later
 *  arguments win on conflicts.
 *
 *  The merger knows the family's named font tiers (text-control / text-chip /
 *  text-micro — tokens.css §9). Without this it files an unknown `text-x`
 *  under the COLOR group, so `cn(SEGMENT_ITEM_ON)` silently ATE the
 *  fragment's font-size (text-control lost to the trailing text-accent
 *  color and the segmented control rendered at 16px). */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["control", "chip", "micro"] }],
    },
  },
});

/** Combine class names (see the merger note above). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
