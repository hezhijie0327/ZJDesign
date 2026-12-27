import type { StringKey } from "../en.ts";

// Domain wordbook module: docsC — owned exclusively by detail-page agent C
// (Feedback + Paper + Media (feedback-overlays, paper-editorial, media-devices)). Append-only entries: mirror every key appended to en/docsC.ts in
// exact parity; never edit, reorder or duplicate keys owned by another module.
export const zhDocsC = {} satisfies Partial<Record<StringKey, string>>;
