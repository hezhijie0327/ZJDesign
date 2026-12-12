// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { SiTorbrowser } from "@icons-pack/react-simple-icons";
import { Globe } from "lucide-react";
import { isOnionHost } from "../../lib/onion.ts";

/** The default mark of a favicon slot that has no image to show: a
    hidden-service address draws the Tor glyph, everything else the globe.
    `address` accepts a full URL or a bare host — the call sites differ
    (result URLs, source netlocs), the rule does not. */
export function FaviconMark({
  address,
  className,
  size,
}: {
  address: string;
  className?: string;
  /** square size in px for the slots that size by number (the standalone
      atom's contract); the class-driven slots leave it unset */
  size?: number;
}) {
  let host = address;
  try {
    host = new URL(address).hostname;
  } catch {
    // not a URL — the argument already is a host
  }
  const style = size ? { width: size, height: size } : undefined;
  return isOnionHost(host) ? (
    <SiTorbrowser aria-hidden="true" className={className} size={size} style={style} />
  ) : (
    <Globe aria-hidden="true" className={className} style={style} />
  );
}
