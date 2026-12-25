import type { ReactNode } from "react";

import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { READ_PANE } from "../../styles/fragments.ts";

export interface DebugPaneProps {
  /** The muted label above the pane ("Arguments" / "Raw feed") */
  label: string;
  /** The pane's text */
  content: string;
  /** "ltr" (default) for code-shaped args, "auto" for prose feeds */
  dir?: "ltr" | "auto";
  /** The scroll cap (the raw feed's full output gets the taller cap) */
  maxH?: string;
  /** Error feeds wear the danger text */
  error?: boolean;
  className?: string;
  /** Optional extra content under the text (a timing line) */
  children?: ReactNode;
}

/** One machine-voice pane (the model's raw tool-call arguments, the
 *  executor's receipt feed): a muted label over the boxed READ_PANE ground
 *  with an absolutely-positioned `CopyButton` corner chip on named
 *  `group/debug` hover/focus-within (never triggered by outer row groups,
 *  never leaving a phantom in-flow box, coarse pointers always revealed).
 *  Copy feedback and failure toast ride `CopyButton` itself. */
export function DebugPane({
  label,
  content,
  dir = "ltr",
  maxH = "max-h-40",
  error = false,
  className,
  children,
}: DebugPaneProps) {
  const t = useZjT();
  return (
    <div className={cn("mt-1", className)}>
      <div className="px-1 pb-1 text-xs font-medium text-ink-3">{label}</div>
      <div className="group/debug relative">
        <div className={cn(READ_PANE, maxH, "overflow-y-auto overscroll-contain", error && "text-danger")} dir={dir}>
          {content}
        </div>
        <CopyButton
          className="pointer-events-none absolute end-2 top-2 z-10 rounded-lg bg-surface text-ink-3 opacity-0 shadow-card transition-opacity dur-base hover:bg-surface-2 hover:text-ink focus-visible:pointer-events-auto focus-visible:opacity-100 group-hover/debug:pointer-events-auto group-hover/debug:opacity-100 group-focus-within/debug:pointer-events-auto group-focus-within/debug:opacity-100 [@media(pointer:coarse)]:pointer-events-auto [@media(pointer:coarse)]:opacity-100 [&>svg]:size-3.5"
          feedback="toast"
          label={t("copy.idle")}
          shape="square"
          size="sm"
          value={content}
          variant="icon"
        />
      </div>
      {children}
    </div>
  );
}
