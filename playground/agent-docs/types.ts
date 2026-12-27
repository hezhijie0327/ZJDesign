// Node-only agent documentation types. Pure types: zero runtime code, no JSX.
// Never imported by browser runtime modules.

export interface CuratedPropInput {
  name: string;
  type?: string;
  typeDetail?: string;
  defaultValue?: unknown;
  default?: unknown;
  required?: boolean;
  descKey?: string;
  noteKey?: string;
  description?: string;
  desc?: string;
}

export interface CuratedNoteInput {
  titleKey?: string;
  title?: string;
  label?: string;
  bodyKey?: string;
  noteKey?: string;
  body?: string;
  descKey?: string;
  description?: string;
}

/** Pure-data DemoDoc spec accepted by the Markdown serializer.
 *  Supports both flat fields and the playground DemoDocData nested shape
 *  (`api.props`, `overview`, `behavior`, `materials`, `related`).
 *  `render`/`specimen` functions or JSX are ignored and never invoked. */
export interface CuratedRouteDocData {
  componentName?: string;
  importFrom?: string;
  sourcePath?: string;
  route?: string;
  routeKey?: string;
  overviewKeys?: readonly string[];
  overview?:
    | readonly (string | CuratedNoteInput)[]
    | {
        whenToUseKey?: string;
        variantGuide?: readonly CuratedNoteInput[];
      };
  props?: readonly CuratedPropInput[];
  api?: {
    props?: readonly CuratedPropInput[];
    types?: readonly { name: string; definition: string }[];
    inheritanceKeys?: readonly string[];
  };
  inheritsKey?: string;
  behavior?: readonly (string | CuratedNoteInput)[];
  behaviorKeys?: readonly (string | CuratedNoteInput)[];
  materialKeys?: readonly (string | CuratedNoteInput)[];
  materials?: {
    summaryKey?: string;
    items?: readonly CuratedNoteInput[];
    fragments?: readonly string[];
    fragmentsNoteKey?: string;
  };
  notes?: readonly (string | CuratedNoteInput)[];
  related?: readonly {
    route?: string;
    label?: string;
    noteKey?: string;
    description?: string;
  }[];
  examples?: readonly {
    titleKey?: string;
    title?: string;
    bodyKey?: string;
    rationaleKey?: string;
    description?: string;
    code?: string;
  }[];
}

export interface AgentDocCategory {
  id: string;
  label: string;
  groups: readonly string[];
}

export interface GeneratedAgentFile {
  /** Relative file path inside dist / dev URL without leading slash (e.g. "llms.txt"). */
  fileName: string;
  content: string;
  contentType: string;
}

export interface GenerateAgentDocsOptions {
  /** Absolute path to repository root (defaults to auto-detected root). */
  repoRoot?: string;
  /** Optional origin prefix for absolute links (e.g. "https://example.com").
   *  Defaults to root-relative links ("/skills/...") which resolve on any origin. */
  origin?: string;
  /** Pre-loaded curated DemoDoc data keyed by "<groupId>/<demoId>" route. */
  curatedDocs?: Readonly<Record<string, CuratedRouteDocData>>;
  /** Optional category label/group overrides (defaults to AGENT_DOC_CATEGORIES). */
  categories?: readonly AgentDocCategory[];
}
