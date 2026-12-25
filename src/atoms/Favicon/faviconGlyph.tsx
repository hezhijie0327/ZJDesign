import { SiTorbrowser } from "@icons-pack/react-simple-icons";
import { Globe } from "lucide-react";
import type { ReactNode } from "react";
import { isOnionHost } from "../../lib/onion.ts";

/** Pure glyph helper (not a component): Tor glyph for hidden-service hosts,
 *  globe otherwise. Shared by `Favicon` fallback slot and `FaviconMark`. */
export function faviconFallbackGlyph(address: string, size?: number, className?: string): ReactNode {
  let host = address;
  try {
    host = new URL(address).hostname;
  } catch {
    // bare host
  }
  const style = size ? { width: size, height: size } : undefined;
  return isOnionHost(host) ? (
    <SiTorbrowser aria-hidden="true" className={className} size={size} style={style} />
  ) : (
    <Globe aria-hidden="true" className={className} size={size} style={style} />
  );
}
