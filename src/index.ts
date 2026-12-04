/** ZJDesign — main entry: React components + hooks.
 *  Styles fragments: `@hezhijie0327/zjdesign/styles`
 *  CSS tokens:       `@hezhijie0327/zjdesign/tokens` (import in global.css)
 *  Paper language:   `@hezhijie0327/zjdesign/paper`
 *  Brand:            `@hezhijie0327/zjdesign/brand`
 *  The markdown editor rides `@hezhijie0327/zjdesign/editor` — the main
 *  entry never drags the markdown stack into every consumer bundle. */

export * from "./components/index.ts";
export * from "./crypto/index.ts";
export * from "./hooks/index.ts";
export * from "./i18n/index.ts";
export * from "./layout/index.ts";
export {
  capitalize,
  formatClock,
  formatDate,
  formatDateISO,
  formatDuration,
  formatFilesize,
  formatLength,
  formatMs,
  formatScore,
  imageAlt,
  round1,
  setDateFormatLocale,
} from "./lib/format.ts";
export * from "./media/index.ts";
export * from "./mobile/index.ts";
export * from "./motion.ts";
