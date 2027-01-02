import { useMotionAllowed } from "../../hooks/motion.ts";
import { cn } from "../../styles/cn.ts";

/** Top-of-page liquid loading bar: 2px gold capillary strip on a surface-2 track.
 *  With `value` (0–100) it is a determinate strip with a rounded liquid meniscus
 *  nose (`rounded-r-full` + `.liquid-progress-fill` optical crest) advancing on a
 *  spring detent (`ease-spring` overshoot/recoil). Without `value` it rides the
 *  `progress` droplet keyframes — a sliding chunk that stretches mid-glide and
 *  necks at the ends (the route transport). Reduced motion or `MotionProvider
 *  enabled={false}` collapses the slide to a full-width solid strip and skips
 *  transitions. Sits on `z-70`: above NavBar (z-50) and Drawer (z-60), below
 *  popovers/menus (z-90). */
export interface ProgressBarProps {
  value?: number;
  className?: string;
}

export function ProgressBar({ value, className }: ProgressBarProps) {
  const motionAllowed = useMotionAllowed();
  if (value !== undefined) {
    return (
      <div
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={Math.round(value)}
        className={cn("fixed inset-x-0 top-0 z-70 h-0.5 bg-surface-2", className)}
        role="progressbar"
      >
        <span
          className={cn(
            "liquid-progress-fill block h-full rounded-r-full bg-accent-strong",
            motionAllowed && "transition-[width] dur-base ease-spring",
          )}
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      className={cn("fixed inset-x-0 top-0 z-70 h-0.5 overflow-hidden bg-surface-2", className)}
      role="presentation"
    >
      <span
        className={
          motionAllowed
            ? "liquid-progress-fill block h-full w-1/3 animate-progress rounded-full bg-accent-strong"
            : "liquid-progress-fill block h-full w-full rounded-r-full bg-accent-strong"
        }
      />
    </div>
  );
}
