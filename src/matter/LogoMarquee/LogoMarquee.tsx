import type { ReactNode } from "react";
import { cn } from "../../styles/cn.ts";

export interface LogoMarqueeProps {
  logos: readonly ReactNode[];
  className?: string;
}

/** LogoMarquee: the logo strip — an infinite CSS scroll (paused under
 *  reduced motion). The ONE sanctioned content-conditional loop on a
 *  settled page (DESIGN.md §1); its keyframes live in tokens.css. */
export function LogoMarquee({ logos, className }: LogoMarqueeProps) {
  const counts = new Map<string, number>();
  return (
    <div
      className={cn(
        "overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]",
        className,
      )}
    >
      <div className="flex w-max items-center gap-10 animate-marquee">
        {[...logos.map((node) => ({ node, copy: false })), ...logos.map((node) => ({ node, copy: true }))].map(
          (entry) => {
            const k = `${entry.copy ? "clone" : "main"}`;
            const n = (counts.get(k) ?? 0) + 1;
            counts.set(k, n);
            const key = `${k}-${n}`;
            return (
              <span aria-hidden={entry.copy} className="text-ink-3" key={key}>
                {entry.node}
              </span>
            );
          },
        )}
      </div>
    </div>
  );
}
