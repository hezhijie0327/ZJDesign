import { useEffect, useState } from "react";

import { formatDuration } from "../../lib/format.ts";
import { cn } from "../../styles/index.ts";

export interface ElapsedTimeProps {
  /** Start timestamp (ms epoch) or Date; live ticks to Date.now() */
  from: number | Date;
  /** End timestamp; omitted = live counting (default ticking every second) */
  to?: number | Date;
  /** Freeze the live tick (running=false stops advancing) */
  running?: boolean;
  className?: string;
}

/** ElapsedTime: the running clock — from→to span, live when `to` is
 *  absent, rendered through the family duration formatter. */
export function ElapsedTime({ from, to, running = true, className }: ElapsedTimeProps) {
  const start = typeof from === "number" ? from : from.getTime();
  const [, setNow] = useState(Date.now());
  const live = to === undefined && running;
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [live]);
  const end = to === undefined ? (running ? Date.now() : start) : typeof to === "number" ? to : to.getTime();
  const ms = Math.max(0, end - start);
  // formatDuration expects milliseconds — passing seconds rounded everything under ~16m40s to 0s
  return <span className={cn("tabular-nums", className)}>{formatDuration(ms)}</span>;
}
