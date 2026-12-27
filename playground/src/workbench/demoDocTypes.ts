// Pure types and serializable section metadata for component Workbench detail docs.
// Type-only imports only — safe to import from Node (agent-docs generator) with zero runtime cost.

import type { ReactNode } from "react";
import type { StringKey } from "../lib/i18n/en.ts";

export type DemoDocSectionId = "overview" | "playground" | "examples" | "api" | "behavior" | "materials" | "related";

/** Canonical section order; Playground is the only section required to render. */
export const DEMO_DOC_SECTION_ORDER: readonly DemoDocSectionId[] = [
  "overview",
  "playground",
  "examples",
  "api",
  "behavior",
  "materials",
  "related",
];

export const DEMO_DOC_SECTION_TITLE_KEYS: Record<DemoDocSectionId, StringKey> = {
  overview: "workbench.docSectionOverview",
  playground: "workbench.docSectionPlayground",
  examples: "workbench.docSectionExamples",
  api: "workbench.docSectionApi",
  behavior: "workbench.docSectionBehavior",
  materials: "workbench.docSectionMaterials",
  related: "workbench.docSectionRelated",
};

export interface DemoDocPropDoc {
  name: string;
  type: string;
  /** Optional literal-union detail shown under the type alias (language-neutral). */
  typeDetail?: string;
  /** Language-neutral default literal, e.g. `"ghost"`, `false`, `undefined`, `—`. */
  defaultValue: string;
  required?: boolean;
  noteKey: StringKey;
}

export interface DemoDocTypeDoc {
  name: string;
  definition: string;
}

export interface DemoDocApiData {
  props: readonly DemoDocPropDoc[];
  types?: readonly DemoDocTypeDoc[];
  inheritanceKeys?: readonly StringKey[];
}

export interface DemoDocOverviewData {
  whenToUseKey: StringKey;
  variantGuide: readonly { label: string; noteKey: StringKey }[];
}

export interface DemoDocMaterialsData {
  summaryKey: StringKey;
  items: readonly { label: string; noteKey: StringKey }[];
  fragments: readonly string[];
  fragmentsNoteKey: StringKey;
}

export interface DemoDocRelatedItem {
  /** Route key such as "controls/button" (resolved via #/controls/button). */
  route: string;
  /** Component display name (language-neutral identifier). */
  label: string;
  noteKey: StringKey;
}

/** Pure serializable document payload — safe to JSON.stringify and share with Node doc generators. */
export interface DemoDocData {
  componentName: string;
  /** Route key without leading "#/", e.g. "controls/icon-button". */
  routeKey: string;
  sourcePath?: string;
  /** Package subpath or main entry that exports the component (metadata for generators). */
  importFrom: string;
  overview?: DemoDocOverviewData;
  api?: DemoDocApiData;
  behavior?: readonly StringKey[];
  materials?: DemoDocMaterialsData;
  related?: readonly DemoDocRelatedItem[];
}

/** JSX example card definition — lives in lazy demo chunks, never in pure data modules. */
export interface DemoDocExample {
  id: string;
  titleKey: StringKey;
  rationaleKey: StringKey;
  /** Unique example filename (never the Workbench's own IconButton.tsx). */
  filename: string;
  /** Import-complete, Shiki-free runnable module source. */
  code: string;
  specimen: ReactNode;
}
