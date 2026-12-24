import { CircleCheck, Info, ShieldAlert, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export type AlertTone = "info" | "ok" | "warning" | "danger";

const TONES: Record<AlertTone, { box: string; Icon: typeof Info }> = {
  info: { box: "border-accent/30 bg-accent-soft text-accent", Icon: Info },
  ok: { box: "border-ok/30 bg-ok-soft text-ok", Icon: CircleCheck },
  warning: { box: "border-warning/30 bg-warning-soft text-warning", Icon: TriangleAlert },
  danger: { box: "border-danger/30 bg-danger-soft text-danger", Icon: ShieldAlert },
};

export interface AlertProps {
  tone?: AlertTone;
  /** The headline (font-medium); optional */
  title?: ReactNode;
  /** The body */
  children?: ReactNode;
  /** Trailing actions row (buttons/chips) */
  actions?: ReactNode;
  className?: string;
}

/** Alert: solid soft-tone ground (`bg-<tone>-soft text-<tone>`) with a matching
 *  hairline border, `rounded-field` radius, `text-sm` type and the tone icon
 *  in the reading gutter. */
export function Alert({ tone = "info", title, children, actions, className }: AlertProps) {
  const { box, Icon } = TONES[tone];
  return (
    <div
      className={cn("flex gap-3 rounded-field border p-4 text-sm", box, className)}
      role={tone === "danger" ? "alert" : "status"}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <div className="min-w-0 flex-1 leading-relaxed">
        {title ? <p className={cn("font-medium", actions && "mb-1")}>{title}</p> : null}
        {children ? <div className={cn(actions && "mb-2")}>{children}</div> : null}
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
    </div>
  );
}
