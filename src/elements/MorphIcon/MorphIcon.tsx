import type { IconInput } from "morphicons";
import { useLayoutEffect, useRef, useState } from "react";

import { useMotionAllowed } from "../../hooks/motion.ts";
import { canonicalIconD, createMorphBuffers, morphDAt } from "../../lib/morphGeometry.ts";
import { animateNumber, type MotionHandle } from "../../lib/motionEngine.ts";
import { MOTION_SPRINGS, type MotionSpringSpec } from "../../lib/motionPresets.ts";
import { cn } from "../../styles/cn.ts";

interface MorphIconProps {
  /** Target icon (`IconNode` tuples or raw `d` path on a 24×24 grid). Changes morph in place. */
  icon: IconInput;
  className?: string;
  strokeWidth?: number;
  /** Accessible name — omitted = decorative `aria-hidden="true"`. */
  label?: string;
  /** Spring voice (default `MOTION_SPRINGS.snappy`). */
  spec?: MotionSpringSpec;
}

/** Internal non-barrel icon morph primitive (like TocList — never exported from package barrels).
 *  Geometry correspondence & polar rotation alignment come from morphicons' pure core;
 *  spring timing comes from ONE anime.js spring via `animateNumber` — zero crossfading between
 *  two SVGs, zero extra rAF engine. SSR renders the exact target `d`; first mount paints
 *  without animating; interruptions morph from the live on-screen path to the new target;
 *  reduced motion / motion off writes the exact target `d` synchronously. */
export function MorphIcon({ icon, className, strokeWidth = 2, label, spec = MOTION_SPRINGS.snappy }: MorphIconProps) {
  const motionAllowed = useMotionAllowed();
  const initialD = useState(() => canonicalIconD(icon))[0];
  const pathRef = useRef<SVGPathElement | null>(null);
  const mountedRef = useRef(false);
  const liveDRef = useRef(initialD);
  const handleRef = useRef<MotionHandle | null>(null);

  useLayoutEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const targetD = canonicalIconD(icon);

    if (!mountedRef.current) {
      mountedRef.current = true;
      el.setAttribute("d", targetD);
      liveDRef.current = targetD;
      return;
    }

    handleRef.current?.cancel();
    handleRef.current = null;

    if (!motionAllowed) {
      el.setAttribute("d", targetD);
      liveDRef.current = targetD;
      return;
    }

    const fromD = liveDRef.current;
    if (fromD === targetD) return;
    const buffers = createMorphBuffers(fromD, icon);

    handleRef.current = animateNumber({
      from: 0,
      to: 1,
      spec,
      onUpdate: (t) => {
        const d = morphDAt(buffers, fromD, targetD, t, false);
        el.setAttribute("d", d);
        liveDRef.current = d;
      },
      onComplete: () => {
        el.setAttribute("d", targetD);
        liveDRef.current = targetD;
        handleRef.current = null;
      },
    });

    return () => {
      handleRef.current?.cancel();
      handleRef.current = null;
    };
  }, [icon, motionAllowed, spec]);

  return (
    <svg
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={cn("shrink-0", className)}
      fill="none"
      height={24}
      role={label ? "img" : undefined}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
      viewBox="0 0 24 24"
      width={24}
    >
      <path d={initialD} ref={pathRef} />
    </svg>
  );
}
