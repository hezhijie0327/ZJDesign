/** ZJDesign — main entry: React components + hooks.
 *  Styles fragments: `@hezhijie0327/zjdesign/styles`
 *  CSS tokens:       `@hezhijie0327/zjdesign/tokens` (import in global.css)
 *  Paper language:   `@hezhijie0327/zjdesign/paper`
 *  Brand:            `@hezhijie0327/zjdesign/brand`
 *  Bundle contract: the markdown RENDERING stack (react-markdown / katex /
 *  shiki / marp) stays behind lazy boundaries; the TipTap INPUT engine
 *  rides the main entry by design — every family input is the one editor
 *  engine (SearchBox, Composer). The full editor surface (bubble menu,
 *  toolbar, slash menu) rides `@hezhijie0327/zjdesign/editor`. */

export * from "./components/index.ts";
export * from "./crypto/index.ts";
export * from "./hooks/index.ts";
export * from "./i18n/index.ts";
export * from "./layout/index.ts";
export type { Hsv } from "./lib/color.ts";
export { hexToHsv, hsvToHex, reliabilityColor } from "./lib/color.ts";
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
export type {
  WifiQrEncryption,
  WifiQrEnterpriseEncryption,
  WifiQrOptions,
  WifiQrPersonalEncryption,
} from "./lib/wifiQr.ts";
export { wifiQrValue } from "./lib/wifiQr.ts";
export * from "./media/index.ts";
export * from "./mobile/index.ts";
export * from "./motion.ts";
