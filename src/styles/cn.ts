import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** Semantic tokens that live outside tailwind-merge's default literal lists:
 *  - named font tiers (`text-control` / `text-chip` / `text-micro`) — without
 *    registration tw-merge files `text-control` under COLOR and eats font size;
 *  - semantic radius roles (`rounded-card` / `rounded-field` / `rounded-t-sheet`) —
 *    without registration `cn(CARD, "rounded-field")` keeps BOTH classes;
 *  - custom `dur-*` utilities and `ease-*` curves from tokens.css. */
const RADIUS_ROLES = ["xs", "card", "panel", "menu", "field", "sheet"];
const DUR_TIERS = ["press", "fast", "base", "slow", "elaborate"];
const EASE_VOICES = ["enter", "exit", "standard", "spring"];

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["control", "chip", "micro"] }],
      rounded: [{ rounded: RADIUS_ROLES }],
      "rounded-s": [{ "rounded-s": RADIUS_ROLES }],
      "rounded-e": [{ "rounded-e": RADIUS_ROLES }],
      "rounded-t": [{ "rounded-t": RADIUS_ROLES }],
      "rounded-r": [{ "rounded-r": RADIUS_ROLES }],
      "rounded-b": [{ "rounded-b": RADIUS_ROLES }],
      "rounded-l": [{ "rounded-l": RADIUS_ROLES }],
      "rounded-ss": [{ "rounded-ss": RADIUS_ROLES }],
      "rounded-se": [{ "rounded-se": RADIUS_ROLES }],
      "rounded-ee": [{ "rounded-ee": RADIUS_ROLES }],
      "rounded-es": [{ "rounded-es": RADIUS_ROLES }],
      duration: [{ dur: DUR_TIERS }],
      ease: [{ ease: EASE_VOICES }],
    },
  },
});

/** Combine class names with family token awareness; later arguments win on conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
