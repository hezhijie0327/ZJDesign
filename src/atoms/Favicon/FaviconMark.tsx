import { faviconFallbackGlyph } from "./faviconGlyph.tsx";

export interface FaviconMarkProps {
  address: string;
  className?: string;
  /** square size in px for slots sized by number; leave unset for class-sized slots */
  size?: number;
}

/** Standalone Tor/globe fallback glyph for custom favicon loaders that only
 *  need the mark itself (use `Favicon` for the full image+loader atom).
 *  `address` accepts a full URL or a bare host. */
export function FaviconMark({ address, className, size }: FaviconMarkProps) {
  return faviconFallbackGlyph(address, size, className);
}
