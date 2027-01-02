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
const EASE_VOICES = ["enter", "exit", "standard", "spring", "color"];

const twMerge = extendTailwindMerge<"optical-paint">({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "control",
            "chip",
            "micro",
            "watermark",
            "watermark-lg",
            "caption",
            "label",
            "body",
            "lead",
            "subtitle",
            "title",
            "display",
            "og-meta",
            "og-host",
            "og-motto",
            "og-title",
          ],
        },
      ],
      size: [{ size: ["mod-xs", "mod-sm", "mod-md", "mod-lg", "mod-xl", "mod-2xl"] }],
      w: ["float-w-xs", "float-w-sm", "float-w-md", "float-w-lg", "float-w-xl"],
      // Tailwind v4 `text-pretty`/`text-balance` emit `text-wrap: <style>` shorthand,
      // which resets `white-space` in Chromium's cascade — and `truncate` expands
      // to `white-space: nowrap`. Register `truncate` under `whitespace` and mark
      // the two groups mutually conflicting so LAST argument wins cleanly instead
      // of leaving `text-pretty truncate` with computed white-space: normal.
      whitespace: ["truncate"],
      // Optical background-image skins are mutually exclusive on one host:
      // later fragment/class wins so a sheen utility never has its radial
      // layers clobbered by a static paper/glass/ink background-image class.
      "optical-paint": [
        "paper-optics",
        "glass-optics",
        "ink-stamp",
        "field-optics",
        "card-sheen",
        "glass-sheen",
        "glass-disc-sheen",
      ],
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
      // Custom material utilities must merge with Tailwind's built-ins
      // (backdrop-blur-none overrides backdrop-blur-glass; shadow-none
      // overrides shadow-glass; one enter/exit animation class at a time;
      // transition-colors/shadow overrides the shared press-motion track list).
      transition: ["press-motion"],
      "backdrop-blur": ["backdrop-blur-glass", "backdrop-blur-scrim"],
      shadow: [
        "shadow-card",
        "shadow-pop",
        "shadow-glass",
        "shadow-pressed",
        "shadow-tape",
        "shadow-keycap",
        "shadow-keycap-held",
        "shadow-switch-thumb",
      ],
      animate: [
        "animate-fade-up",
        "animate-fade-in",
        "animate-fade-out",
        "animate-paper-in",
        "animate-paper-out",
        "animate-glass-in",
        "animate-glass-out",
        "animate-pop",
        "animate-stamp",
        "animate-typing",
        "animate-progress",
        "animate-shimmer",
        "animate-slide-in-right",
        "animate-slide-out-right",
        "animate-slide-in-inline",
        "animate-slide-out-inline",
        "animate-marquee",
      ],
    },
    conflictingClassGroups: {
      "text-wrap": ["whitespace"],
      whitespace: ["text-wrap"],
    },
  },
});

/** Combine class names with family token awareness; later arguments win on conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
