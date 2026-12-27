import type { StringKey } from "../en.ts";

// Domain wordbook module: docsB — owned exclusively by detail-page agent B
// (Navigation/Layout + Data + Charts (navigation-layout, data-display, charts-visualization)). Append-only entries: mirror every key appended to en/docsB.ts in
// exact parity; never edit, reorder or duplicate keys owned by another module.
export const zhDocsB = {} satisfies Partial<Record<StringKey, string>>;
