/** Escape a string for safe interpolation into an HTML text or attribute context
 *  (the family one-liner renderer contract: escape first, then pair markdown spans). */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Escape a string for double-quoted HTML attribute values. */
export function escapeAttr(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

/** Decode character references emitted by rehype-stringify / markdown-it
 *  (restores original source before feeding shiki or TOC text). Order-sensitive:
 *  resolve named/numeric entities first and `&amp;` last so `&amp;lt;` is never
 *  double-decoded. */
export function decodeEntities(text: string): string {
  return text
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&#x27;", "'")
    .replaceAll("&#x3C;", "<")
    .replaceAll("&#x3c;", "<")
    .replaceAll("&#x26;", "&")
    .replaceAll("&#x60;", "`")
    .replaceAll("&amp;", "&");
}
