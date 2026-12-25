import { type HTMLAttributes, useEffect, useState } from "react";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { DUR } from "../../motion.ts";
import { cn } from "../../styles/cn.ts";

export interface CollapseProps extends HTMLAttributes<HTMLDivElement> {
  open: boolean;
  /** unmount the children once the closing transition has finished */
  unmountAfterHide?: boolean;
  /** an initially-open panel still plays its 0fr → 1fr reveal on mount */
  animateOnMount?: boolean;
}

/**
 * The family animated disclosure: children fold via a grid-template-rows
 * 0fr → 1fr transition at dur-base — smooth in BOTH directions, no max-height
 * guessing. Folded content is inert + aria-hidden; `unmountAfterHide` unmounts
 * after DUR.base (the exact CSS fold duration). Motion disallowed (MotionProvider
 * off or prefers-reduced-motion) unmounts immediately without timers.
 * Extra `data-*` / ARIA attributes pass through to the fold container.
 */
export function Collapse({
  open,
  unmountAfterHide = false,
  animateOnMount = false,
  className,
  id,
  children,
  style,
  ...rest
}: CollapseProps) {
  const motionAllowed = useMotionAllowed();
  const [present, setPresent] = useState(open);
  const [expanded, setExpanded] = useState(open && !animateOnMount);

  useEffect(() => {
    if (open) {
      if (!motionAllowed || !animateOnMount) {
        setPresent(true);
        setExpanded(true);
        return;
      }
      if (!present) setPresent(true);
      let done = false;
      const expand = () => {
        if (!done) {
          done = true;
          setExpanded(true);
        }
      };
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(expand);
      });
      const timer = window.setTimeout(expand, 120);
      return () => {
        cancelAnimationFrame(frame);
        window.clearTimeout(timer);
      };
    }
    setExpanded(false);
    if (unmountAfterHide) {
      if (!motionAllowed) {
        setPresent(false);
        return;
      }
      const timer = window.setTimeout(() => {
        setPresent(false);
      }, DUR.base);
      return () => {
        window.clearTimeout(timer);
      };
    }
    return undefined;
  }, [open, present, unmountAfterHide, motionAllowed, animateOnMount]);

  if (!present) {
    return null;
  }
  return (
    <div
      {...rest}
      aria-hidden={!expanded}
      className={cn("grid transition-[grid-template-rows] dur-base ease-standard", className)}
      data-collapse={open ? "open" : "closed"}
      id={id}
      inert={!expanded}
      style={{ ...style, gridTemplateRows: expanded ? "1fr" : "0fr" }}
    >
      <div
        className={cn("min-h-0 overflow-hidden transition-opacity dur-base", expanded ? "opacity-100" : "opacity-0")}
      >
        {children}
      </div>
    </div>
  );
}
