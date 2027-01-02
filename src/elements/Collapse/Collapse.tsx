import { type HTMLAttributes, useEffect, useRef, useState } from "react";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { DUR } from "../../motion.ts";
import { cn } from "../../styles/cn.ts";

export interface CollapseProps extends HTMLAttributes<HTMLDivElement> {
  open: boolean;
  /** unmount the children once the closing transition has finished */
  unmountAfterHide?: boolean;
  /** an initially-open panel also plays its 0fr → 1fr reveal on mount (default
   *  false: initially-open mounts stay already expanded; reopening from closed
   *  always animates 0fr → 1fr when motion is allowed) */
  animateOnMount?: boolean;
}

/**
 * The family animated disclosure: children fold via a grid-template-rows
 * 0fr → 1fr transition at dur-base — smooth in BOTH directions, no max-height
 * guessing. `animateOnMount` gates ONLY whether an initially-open panel plays
 * its mount reveal; every subsequent false→true open mounts (or stays) at 0fr
 * and expands via double-rAF (DUR.fast timeout fallback) so the opening fold
 * never snaps. Folded content is
 * inert + aria-hidden; `unmountAfterHide` unmounts after DUR.base (the exact CSS
 * fold duration). Motion disallowed (MotionProvider off or prefers-reduced-motion)
 * unmounts immediately without timers.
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
  const presentRef = useRef(present);
  const expandedRef = useRef(expanded);

  useEffect(() => {
    if (open) {
      if (!motionAllowed) {
        presentRef.current = true;
        expandedRef.current = true;
        setPresent(true);
        setExpanded(true);
        return;
      }
      // Already open and expanded (e.g. initial mount with default animateOnMount=false):
      // never fold and re-open an expanded panel.
      if (presentRef.current && expandedRef.current) {
        return;
      }
      presentRef.current = true;
      expandedRef.current = false;
      setPresent(true);
      setExpanded(false);
      let done = false;
      let innerFrame = 0;
      const expand = () => {
        if (!done) {
          done = true;
          expandedRef.current = true;
          setExpanded(true);
        }
      };
      const frame = requestAnimationFrame(() => {
        innerFrame = requestAnimationFrame(expand);
      });
      const timer = window.setTimeout(expand, DUR.fast);
      return () => {
        done = true;
        cancelAnimationFrame(frame);
        cancelAnimationFrame(innerFrame);
        window.clearTimeout(timer);
      };
    }
    expandedRef.current = false;
    setExpanded(false);
    if (unmountAfterHide) {
      if (!motionAllowed) {
        presentRef.current = false;
        setPresent(false);
        return;
      }
      const timer = window.setTimeout(() => {
        presentRef.current = false;
        setPresent(false);
      }, DUR.base);
      return () => {
        window.clearTimeout(timer);
      };
    }
    return undefined;
  }, [open, motionAllowed, unmountAfterHide]);

  if (!present) {
    return null;
  }
  return (
    <div
      {...rest}
      aria-hidden={!open}
      className={cn("grid transition-[grid-template-rows] dur-base ease-standard", className)}
      data-collapse={open ? "open" : "closed"}
      id={id}
      inert={!open}
      style={{ ...style, gridTemplateRows: expanded ? "1fr" : "0fr" }}
    >
      <div
        className={cn(
          "min-h-0 overflow-hidden transition-[opacity,translate] dur-base ease-enter",
          expanded ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0",
        )}
      >
        {children}
      </div>
    </div>
  );
}
