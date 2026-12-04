import { CircleCheck, Info, ShieldAlert, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "../../styles/index.ts";

export type AlertTone = "info" | "ok" | "warning" | "danger";

const TONES: Record<AlertTone, { box: string; text: string; Icon: typeof Info }> = {
  info: { box: "border-line bg-surface", text: "text-ink-2", Icon: Info },
  ok: { box: "border-ok/40 bg-ok/8", text: "text-ok", Icon: CircleCheck },
  warning: { box: "border-warning/40 bg-warning/8", text: "text-warning", Icon: TriangleAlert },
  danger: { box: "border-danger/50 bg-danger/10", text: "text-danger", Icon: ShieldAlert },
};

export interface AlertProps {
  tone?: AlertTone;
  /** The headline (font-medium, ink); optional */
  title?: ReactNode;
  /** The body (muted); when no title, the body renders on the ink tier */
  children?: ReactNode;
  /** Trailing actions row (buttons/chips) */
  actions?: ReactNode;
  className?: string;
}

/** Paper alert: an annotated-margin note — hairline box, tone-tinted ground,
 *  and the tone icon in the reading gutter. Replaces the raw ALERT_DANGER
 *  fragment for everything that carries a message. */
export function Alert({ tone = "info", title, children, actions, className }: AlertProps) {
  const { box, text, Icon } = TONES[tone];
  return (
    <div
      className={cn("flex gap-3 rounded-xl border p-4", box, className)}
      role={tone === "danger" ? "alert" : "status"}
    >
      <Icon aria-hidden="true" className={cn("mt-0.5 size-4 shrink-0", text)} />
      <div className="min-w-0 flex-1 text-sm leading-relaxed">
        {title ? <p className={cn("font-medium text-ink", actions && "mb-1")}>{title}</p> : null}
        {children ? <div className={cn(title ? text : "text-ink-2", actions && "mb-2")}>{children}</div> : null}
        {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
      </div>
    </div>
  );
}
