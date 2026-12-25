import { ChevronDown, Waypoints } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { Badge } from "../../atoms/Badge/Badge.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { Collapse } from "../../elements/Collapse/Collapse.tsx";
import { cn } from "../../styles/cn.ts";

export interface RunProcessProps {
  /** Bold header title (e.g. "Ran 4 steps" or the host's process label) */
  label: ReactNode;
  /** Leading header icon (defaults to Waypoints per DESIGN run grammar) */
  icon?: ReactNode;
  /** Live run flag (Waypoints accent icon + section aria-busy) */
  streaming?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Uncontrolled settle auto-collapse unless the user manually toggled (default true) */
  collapseOnSettle?: boolean;
  /** Optional neutral soft Badge beside the title (e.g. tool call count) */
  callCountLabel?: string;
  /** Optional accent Badge (e.g. round counter) */
  roundLabel?: string;
  /** Right-aligned meta node (elapsed timer / duration readout) */
  meta?: ReactNode;
  /** Extra right-side actions (wrap-up / stop IconButtons) */
  actions?: ReactNode;
  /** Render `emptyText` inside the open box (e.g. planning placeholder before first step) */
  empty?: boolean;
  emptyText?: string;
  className?: string;
  bodyClassName?: string;
  children?: ReactNode;
}

/** The unified run/research process shell (shared by ./chat and ZJSearch's
 *  research section): Waypoints + bold label + count Badge on the left,
 *  elapsed/duration meta + actions on the right, and a flat steps timeline
 *  on a soft `bg-surface-2/40` paper ground. */
export function RunProcess({
  label,
  icon,
  streaming = false,
  open,
  defaultOpen,
  onOpenChange,
  collapseOnSettle = true,
  callCountLabel,
  roundLabel,
  meta,
  actions,
  empty = false,
  emptyText,
  className,
  bodyClassName,
  children,
}: RunProcessProps) {
  const isControlled = open !== undefined;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(() => defaultOpen ?? streaming);
  const isOpen = open ?? uncontrolledOpen;
  const manualRef = useRef(false);
  const prevStreamingRef = useRef(streaming);

  useEffect(() => {
    const prev = prevStreamingRef.current;
    prevStreamingRef.current = streaming;
    if (isControlled || prev === streaming) return;
    if (streaming) {
      manualRef.current = false;
      setUncontrolledOpen(true);
    } else if (collapseOnSettle && !manualRef.current) {
      setUncontrolledOpen(false);
    }
  }, [streaming, isControlled, collapseOnSettle]);

  const toggle = () => {
    const next = !isOpen;
    manualRef.current = true;
    if (!isControlled) setUncontrolledOpen(next);
    onOpenChange?.(next);
  };

  return (
    <section aria-busy={streaming || undefined} className={cn("min-w-0", className)}>
      <div className="flex flex-wrap items-center gap-2 px-1">
        <Button
          aria-expanded={isOpen}
          className="inline-flex min-h-7 max-w-full items-center gap-2 text-start text-sm font-semibold text-ink transition-colors dur-fast hover:text-ink-2"
          onClick={toggle}
          variant="bare"
        >
          {icon ?? (
            <Waypoints aria-hidden="true" className={cn("size-4 shrink-0", streaming ? "text-accent" : "text-ink-3")} />
          )}
          <span className="truncate">{label}</span>
          <ChevronDown
            aria-hidden="true"
            className={cn("size-3.5 shrink-0 text-ink-3 transition-transform dur-base", isOpen && "rotate-180")}
          />
        </Button>
        {callCountLabel ? (
          <Badge tone="neutral" variant="soft">
            {callCountLabel}
          </Badge>
        ) : null}
        {roundLabel ? (
          <Badge className="tabular-nums" tone="accent" variant="soft">
            {roundLabel}
          </Badge>
        ) : null}
        {meta ? <div className="ms-auto flex shrink-0 items-center gap-2 text-xs text-ink-3">{meta}</div> : null}
        {actions ? <div className={cn("flex shrink-0 items-center gap-1", !meta && "ms-auto")}>{actions}</div> : null}
      </div>
      <Collapse className={isOpen ? "mt-2" : ""} open={isOpen} unmountAfterHide={false}>
        <div className={cn("w-full break-words rounded-field bg-surface-2/40 p-2", bodyClassName)}>
          {children}
          {empty && emptyText ? <p className="px-1 py-1 text-xs text-ink-3">{emptyText}</p> : null}
        </div>
      </Collapse>
    </section>
  );
}
