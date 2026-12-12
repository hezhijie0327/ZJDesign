// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** A hidden-service address: its default mark is the Tor glyph, not the
    generic globe — the favicon channel has nothing to offer for it. */
export function isOnionHost(host: string): boolean {
  return host.endsWith(".onion");
}

export function isOnionUrl(url: string): boolean {
  try {
    return isOnionHost(new URL(url).hostname);
  } catch {
    return false;
  }
}
