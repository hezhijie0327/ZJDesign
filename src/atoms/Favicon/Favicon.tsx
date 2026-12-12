import { SiTorbrowser } from "@icons-pack/react-simple-icons";
import { useState } from "react";

import { isOnionHost } from "../../lib/onion.ts";
import { cn } from "../../styles/index.ts";

export interface FaviconProps {
  /** The site origin (protocol optional — `github.com` works) */
  url: string;
  size?: number;
  className?: string;
}

const FAVICON_SERVICE = "https://icons.duckduckgo.com/ip3/%DOMAIN%.ico";

/** Favicon: the site mark from a public favicon service, degrading to the
 *  first-letter disc when the fetch fails (offline / unknown domain). */
export function Favicon({ url, size = 16, className }: FaviconProps) {
  const [failed, setFailed] = useState(false);
  const domain = url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  const letter = domain
    .replace(/^www\./, "")
    .charAt(0)
    .toUpperCase();
  if (failed && isOnionHost(domain)) {
    return <SiTorbrowser aria-hidden="true" className={cn("shrink-0", className)} size={size} />;
  }
  if (failed) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "grid shrink-0 place-items-center rounded bg-surface-2 font-mono text-[10px] font-medium text-ink-2",
          className,
        )}
        style={{ width: size, height: size }}
      >
        {letter}
      </span>
    );
  }
  return (
    <img
      alt=""
      className={cn("shrink-0 rounded", className)}
      height={size}
      onError={() => setFailed(true)}
      src={FAVICON_SERVICE.replace("%DOMAIN%", domain)}
      width={size}
    />
  );
}
