import type { StringKey } from "../en.ts";

// Domain wordbook module: docsD — owned exclusively by detail-page agent D
// (AI + Scenes/Integration (ai-conversation, scenes-integration)). Append-only entries: mirror every key appended to en/docsD.ts in
// exact parity; never edit, reorder or duplicate keys owned by another module.
export const zhDocsD = {} satisfies Partial<Record<StringKey, string>>;
