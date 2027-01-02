// Pure section outline data for the non-component reference pages (Design Tokens
// and Skills & Guides). Imported by App.tsx (TOC nav) and the domain demos
// (section ids + h2 labels) so anchors and labels never drift. Pure data only.

import type { StringKey } from "./i18n/en.ts";

export interface DocsSectionItem {
  id: string;
  labelKey: StringKey;
}

export const TOKEN_PAGE_SECTIONS: Readonly<Record<string, readonly DocsSectionItem[]>> = {
  "tokens/palette": [
    { id: "surface", labelKey: "tokenRef.secSurface" },
    { id: "ink", labelKey: "tokenRef.secInk" },
    { id: "accent", labelKey: "tokenRef.secAccent" },
    { id: "line", labelKey: "tokenRef.secLine" },
    { id: "status", labelKey: "tokenRef.secStatus" },
    { id: "chart", labelKey: "tokenRef.secChart" },
    { id: "materials", labelKey: "tokenRef.secMaterials" },
    { id: "shadow", labelKey: "tokenRef.secShadow" },
  ],
  "tokens/spacing": [
    { id: "rhythm", labelKey: "tokenRef.secRhythm" },
    { id: "grid", labelKey: "tokenRef.secGrid" },
    { id: "frame", labelKey: "tokenRef.secFrame" },
  ],
  "tokens/phi": [
    { id: "font", labelKey: "tokenRef.secFont" },
    { id: "constants", labelKey: "tokenRef.secConstants" },
    { id: "type-scale", labelKey: "tokenRef.secTypeScale" },
    { id: "type-roles", labelKey: "tokenRef.secTypeRoles" },
    { id: "modulor", labelKey: "tokenRef.secModulor" },
    { id: "radius", labelKey: "tokenRef.secRadius" },
    { id: "duration", labelKey: "tokenRef.secDuration" },
    { id: "brand-phi", labelKey: "tokenRef.secBrandPhi" },
  ],
  "tokens/motion": [
    { id: "easing", labelKey: "tokenRef.secEasing" },
    { id: "duration-tracks", labelKey: "tokenRef.secMotionDur" },
    { id: "keyframes", labelKey: "tokenRef.secKeyframes" },
  ],
  "tokens/liquid": [
    { id: "transfer", labelKey: "tokenRef.secLiquidTransfer" },
    { id: "meniscus", labelKey: "tokenRef.secLiquidMeniscus" },
    { id: "streaming", labelKey: "tokenRef.secLiquidStream" },
    { id: "compose", labelKey: "tokenRef.secLiquidCompose" },
  ],
  "tokens/fragments": [
    { id: "fragments-composer", labelKey: "fragmentsLab.composerTitle" },
    { id: "fragments-gallery", labelKey: "fragmentsLab.galleryTitle" },
  ],
  "data/token-scales": [
    { id: "scales", labelKey: "tokenRef.secScales" },
    { id: "cssvar", labelKey: "tokenRef.secCssVar" },
  ],
};

export const SKILL_PAGE_SECTIONS: readonly DocsSectionItem[] = [
  { id: "skill-overview", labelKey: "skillsPage.secOverview" },
  { id: "skill-guides", labelKey: "skillsPage.secGuides" },
  { id: "skill-brand", labelKey: "skillsPage.secBrandSkills" },
  { id: "skill-reader", labelKey: "skillsPage.secReader" },
  { id: "skill-index", labelKey: "skillsPage.secIndex" },
];

/** Hash-router-safe deep link to a section (?section=<id> on a route, never bare #id). */
export function sectionHashHref(routeId: string, sectionId: string): string {
  return `#/${routeId}?section=${encodeURIComponent(sectionId)}`;
}

/** Parse ?section=<id> out of a hash string (full window.location.hash or hash body). */
export function sectionIdFromHash(hash: string): string | null {
  const qIdx = hash.indexOf("?");
  if (qIdx === -1) return null;
  const params = new URLSearchParams(hash.slice(qIdx + 1));
  const raw = params.get("section");
  return raw && /^[a-z0-9-]+$/i.test(raw) ? raw : null;
}
