// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The AI surfaces' URL display helpers (the source cards, the mirror's
    address row): hostname extraction and the compact host form. */

/** target/rel attributes for outbound links, following the
    "open results in new tabs" preference (Shell nav, results, infobox
    urls, answers' sources — everywhere an external link is rendered). */
export function newTabLinkProps(onNewTab: boolean | undefined): { target?: string; rel: string } {
  return onNewTab ? { target: "_blank", rel: "noopener noreferrer" } : { rel: "noreferrer" };
}

/** True when the click carries a modifier (new tab / window) or is not a
    plain left click — SPA link handlers must let the browser take over. */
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
    (plain-text "url" the server could not parse) is shown as-is. */
export function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

/** The result card's pretty address: host (www stripped) + the first two
    path segments — the tail that identifies the page, rendered " › " in
    the address row exactly like the classic result card.  A malformed URL
    degrades to a truncated literal. */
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
    hostname; www stripped on request; a malformed URL degrades to a
    truncated literal. */
export function resultHost(url: string, netloc: string | undefined, stripWww = false): string {
  let host = netloc || hostnameOf(url);
  if (stripWww) {
    host = host.replace(/^www\./, "");
  }
  return host || url.slice(0, 24);
}
