import { useMotionAllowed } from "../../hooks/motion.ts";
import { cn } from "../../styles/cn.ts";

/** The run's "this is happening" dot: the accent ping (outer ring expands,
 *  inner core stays) while the run streams, the settled static accent dot
 *  once it does, or the hollow pending dot for work not yet reached. The
 *  ping animates ONLY while live AND motion is allowed -- a settled run's
 *  never-finished item must not leave a permanent animation on the page,
 *  and reduced-motion users get a still dot. */
export function PingDot({
  state = "active",
  live = true,
  className,
}: {
  /** active = the accent dot (pinging while live); pending = the hollow
   *  grey dot (work not yet reached) */
  state?: "active" | "pending";
  /** the run is streaming — gates the ping animation */
  live?: boolean;
  className?: string;
}) {
  const motionAllowed = useMotionAllowed();
  if (state === "pending") {
    return (
      <span
        aria-hidden="true"
        className={cn("size-1.5 shrink-0 rounded-full border border-ink-3 bg-transparent", className)}
      />
    );
  }
  return (
    // the halo stays INSIDE the 12px box: `animate-ping` doubles the
    // element's painted size, so a 12px halo would spill 6px past the dot
    // and any clipping / later-painted neighbour eats it (a row with
    // `overflow-hidden`, the panel beside it).  A 6px halo peaks at exactly
    // the box, so the ping reads as a glow around the core, never as a
    // clipped arc.
    <span aria-hidden="true" className={cn("relative flex size-3 shrink-0 items-center justify-center", className)}>
      {live && motionAllowed ? (
        <span
          aria-hidden="true"
          className="absolute size-1.5 animate-ping rounded-full border border-accent bg-transparent"
        />
      ) : null}
      <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
    </span>
  );
}
