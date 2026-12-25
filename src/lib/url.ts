// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** Shared pure URL display & click helpers (results, answers, AI cards,
 *  mirror address rows). Single source: `src/ai/url.ts` re-exports these so
 *  neither domain forks URL behavior. */

/** target/rel attributes for outbound links, following the
 *  "open results in new tabs" preference (Shell nav, results, infobox
 *  urls, answers' sources — everywhere an external link is rendered). */
export function newTabLinkProps(onNewTab: boolean | undefined): { target?: string; rel: string } {
  return onNewTab ? { target: "_blank", rel: "noopener noreferrer" } : { rel: "noreferrer" };
}

/** True when the click carries a modifier (new tab / window) or is not a
 *  plain left click — SPA link handlers must let the browser take over. */
export function isModifiedClick(event: {
  altKey: boolean;
  button: number;
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
}): boolean {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

/** Hostname of an arbitrary URL for compact source labels; a malformed URL
 *  (plain-text "url" the server could not parse) is shown as-is. */
export function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

/** The result card's pretty address: host (www stripped) + the first two
 *  path segments — the tail that identifies the page, rendered " › " in
 *  the address row exactly like the classic result card. A malformed URL
 *  degrades to a truncated literal. */
export function prettyPartsOf(url: string): string[] {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    const segments = parsed.pathname.split("/").filter(Boolean).slice(0, 2);
    return [host, ...segments];
  } catch {
    return [url.slice(0, 40)];
  }
}

/** The source card's host form: an explicit netloc wins, else the URL's
 *  hostname; www stripped on request; a malformed URL degrades to a
 *  truncated literal. */
export function resultHost(url: string, netloc: string | undefined, stripWww = false): string {
  let host = netloc || hostnameOf(url);
  if (stripWww) {
    host = host.replace(/^www\./, "");
  }
  return host || url.slice(0, 24);
}

/** Return the URL only when it parses as a strict http: or https: URL (original trimmed string preserved). */
export function safeHttpUrl(url?: string): string | undefined {
  if (!url) return undefined;
  const trimmed = url.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return undefined;
    return trimmed;
  } catch {
    return undefined;
  }
}

/** True for external http(s) URLs including uppercase schemes (`HTTPS://`)
 *  and protocol-relative `//host` links; false for relative/unsafe links. */
export function isExternalHttpHref(href?: string): boolean {
  if (!href) return false;
  const trimmed = href.trim();
  if (!trimmed) return false;
  try {
    const origin =
      typeof window !== "undefined" && window.location?.origin ? window.location.origin : "https://local.invalid";
    const parsed = trimmed.startsWith("//") ? new URL(trimmed, origin) : new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/** One shared domain label rule across citation chips and source lists:
 *  explicit domain (stripping leading `www.`) or URL hostname, else "". */
export function citationDomain(citation: { domain?: string; url?: string }): string {
  const explicit = citation.domain?.trim();
  if (explicit) return explicit.replace(/^www\./i, "");
  const safe = safeHttpUrl(citation.url);
  if (safe) {
    try {
      const host = new URL(safe).hostname.replace(/^www\./i, "");
      if (host) return host;
    } catch {
      return "";
    }
  }
  return "";
}
