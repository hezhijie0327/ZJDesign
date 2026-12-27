import type { StringKey } from "../en.ts";

// Domain wordbook module: docsA — owned exclusively by detail-page agent A
// (General + Forms (general, forms-input)). Append-only entries: mirror every key appended to en/docsA.ts in
// exact parity; never edit, reorder or duplicate keys owned by another module.
export const zhDocsA = {} satisfies Partial<Record<StringKey, string>>;
