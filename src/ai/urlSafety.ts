// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** Pure URL protocol safety helpers for AI links and mirror navigation.
 *  Zero imports, never in the public barrel. */

/** Resolve a user-typed mirror address to an `http:`/`https:` URL (bare hosts
 *  get `https://`), returning null for non-http schemes (`javascript:`, `data:`)
 *  or unparseable input. */
export function httpNavigationUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;
  // Reject explicit non-http schemes and dangerous scheme prefixes while
  // allowing bare `host:port/path` inputs such as `localhost:8080/admin`.
  if (/^(?:javascript|data|vbscript|about|file|ftp|ws|wss|blob|mailto|tel):/i.test(trimmed)) return null;
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(candidate);
    if ((url.protocol !== "http:" && url.protocol !== "https:") || !url.hostname) return null;
    return url.href;
  } catch {
    return null;
  }
}

/** Classify an existing markdown URL for safe rendering: external http(s)
 *  (opens in a new tab with noopener/noreferrer), safe same-document/relative
 *  link (same tab), or null for dangerous schemes (never rendered as a link). */
export function classifyMarkdownHref(href: string | undefined): { href: string; external: boolean } | null {
  if (!href) return null;
  const trimmed = href.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("//")) {
    try {
      const parsed = new URL(`https:${trimmed}`);
      return parsed.protocol === "http:" || parsed.protocol === "https:" ? { href: trimmed, external: true } : null;
    } catch {
      return null;
    }
  }
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(trimmed)?.[1]?.toLowerCase();
  if (scheme) {
    if (scheme === "http" || scheme === "https") {
      return httpNavigationUrl(trimmed) ? { href: trimmed, external: true } : null;
    }
    if (scheme === "mailto" || scheme === "tel") {
      return { href: trimmed, external: false };
    }
    // javascript:, data:, vbscript:, file: and any unknown protocol are never links
    return null;
  }
  // hash anchors and relative paths stay same-tab
  return { href: trimmed, external: false };
}
