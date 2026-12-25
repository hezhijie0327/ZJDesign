import type { ReactNode } from "react";
import { cn } from "../../styles/cn.ts";

/** The landing/awesome bricks (lobe's `awesome` tier redrawn onto the
 *  paper): hero, feature grids, showcase cards. Animated WebGL glows
 *  (Aurora/Fluid/Grainient) are deliberately NOT ported — the paper's
 *  physics are deterministic; depth comes from paper stock, hairlines and
 *  the ruled ground instead. */

export interface GridBackgroundProps {
  children: ReactNode;
  className?: string;
}

/** GridBackground: the ruled-paper page ground (the family's answer to
 *  gradient mesh backgrounds) — faint warm rules behind a hero. */
export function GridBackground({ children, className }: GridBackgroundProps) {
  return (
    <div
      className={cn("relative", className)}
      style={{
        backgroundImage:
          "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
        maskImage: "radial-gradient(ellipse 90% 80% at 50% 0%, black 40%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 50% 0%, black 40%, transparent 100%)",
      }}
    >
      <div className="relative">{children}</div>
    </div>
  );
}
