// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The family AI surfaces: the wire contract types, the tool-row
 *  framework and its per-tool views, the run rail's cards, the browser
 *  mirror and the answer rendering.  ZJSearch is the first consumer;
 *  the components speak a wide `AiTranslate` so a host hands its own
 *  translator down without coupling the package to its catalog. */

export * from "./calls/bodyParts.tsx";
export { TOOL_VIEWS } from "./calls/registry.ts";
export * from "./calls/rowBase.tsx";
export * from "./calls/types.ts";
export * from "./calls/views/browseParts.tsx";
export { categoryLabel } from "./categories.ts";
export * from "./citations.ts";
export { useCopyToast } from "./copy.ts";
export * from "./rail/AiSearchSources.tsx";
export * from "./rail/DecisionsCard.tsx";
export * from "./rail/ledgerCards.tsx";
export * from "./rail/PhaseStrip.tsx";
export * from "./rail/taskCards.tsx";
export { TEMPLATE_SHAPE_ICONS } from "./reportTemplates.ts";
export * from "./types.ts";
export { hostnameOf, resultHost } from "./url.ts";
export { weekdayKey } from "./weekdays.ts";
