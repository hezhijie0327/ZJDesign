// Category taxonomy used by the machine-readable agent index.
// Pure Node-safe data (no React, no CSS, no browser imports).

import type { AgentDocCategory } from "./types.ts";

/** Twelve functional categories covering every registry group exactly once.
 *  Group ids match `playground/src/lib/demos.ts` `RAW_GROUPS` ids. */
export const AGENT_DOC_CATEGORIES: readonly AgentDocCategory[] = [
  { id: "tokens", label: "Design Tokens", groups: ["tokens"] },
  { id: "atoms", label: "Atoms", groups: ["atoms"] },
  { id: "form", label: "Form Controls & Inputs", groups: ["controls"] },
  { id: "navigation", label: "Navigation & Layout", groups: ["navigation", "layout"] },
  { id: "data", label: "Data Display & Scenes", groups: ["data", "scenes"] },
  { id: "charts", label: "Charts", groups: ["charts"] },
  { id: "feedback", label: "Feedback & Overlays", groups: ["feedback"] },
  { id: "paper", label: "Paper, Markdown & Print", groups: ["paper", "markdown", "print"] },
  { id: "media", label: "Media", groups: ["media"] },
  { id: "ai", label: "AI, Chat & Results", groups: ["ai", "results"] },
  { id: "brand", label: "Brand & Landing", groups: ["brand"] },
  { id: "virtual", label: "Virtual Input", groups: ["virtual-input"] },
  { id: "utilities", label: "i18n, Crypto & Utilities", groups: ["i18n", "crypto", "skills"] },
];

export function categoryForGroup(
  groupId: string,
  categories: readonly AgentDocCategory[] = AGENT_DOC_CATEGORIES,
): AgentDocCategory {
  for (const category of categories) {
    if (category.groups.includes(groupId)) return category;
  }
  return { id: "other", label: "Other", groups: [groupId] };
}
