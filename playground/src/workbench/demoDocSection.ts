// Pure helpers for hash-safe Workbench doc deep links and section scrolling.
// Links always use "#/<routeKey>?section=<id>" — never bare "#api" hashes.

import { scrollIntoViewAnimated } from "@hezhijie0327/zjdesign/hooks";
import { DEMO_DOC_SECTION_ORDER, type DemoDocSectionId } from "./demoDocTypes.ts";

export function isDemoDocSectionId(value: string | null | undefined): value is DemoDocSectionId {
  return typeof value === "string" && (DEMO_DOC_SECTION_ORDER as readonly string[]).includes(value);
}

/** Builds "#/controls/icon-button?section=api" from a route key (accepts "#/..." or bare route key). */
export function demoDocSectionHref(routeKey: string, sectionId: string): string {
  const cleanRoute = routeKey.replace(/^#\/?/, "").split("?")[0]!.replace(/\/+$/, "");
  return `#/${cleanRoute}?section=${sectionId}`;
}

/** Extracts ?section=<value> from a full hash string ("#/controls/icon-button?section=api") or query string. */
export function sectionParamFromHash(hash: string): string | null {
  const qIndex = hash.indexOf("?");
  if (qIndex < 0) return null;
  return new URLSearchParams(hash.slice(qIndex + 1)).get("section");
}

export function resolveDocSectionFromHash(hash: string, allowed: readonly string[]): string | null {
  const raw = sectionParamFromHash(hash);
  return raw !== null && allowed.includes(raw) ? raw : null;
}

/** Instant alignment used by bounded cold-mount layout passes; native scrollIntoView honours scroll-margin-top. */
export function instantScrollToSection(sectionId: string): boolean {
  const el = document.getElementById(sectionId);
  if (!el) return false;
  el.scrollIntoView({ behavior: "instant", block: "start" });
  return true;
}

/** Family animated scroll (honours scroll-margin-top and collapses under reduced motion). */
export function animatedScrollToSection(sectionId: string, motionAllowed = true): boolean {
  const el = document.getElementById(sectionId);
  if (!el) return false;
  if (motionAllowed) {
    scrollIntoViewAnimated(el, "start");
  } else {
    el.scrollIntoView({ behavior: "instant", block: "start" });
  }
  return true;
}
