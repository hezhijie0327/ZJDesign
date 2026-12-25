// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Check } from "lucide-react";
import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import { CHIP_SOLID, CHIP_SOLID_SM } from "../../styles/fragments.ts";
import type { MirrorSend } from "./mirrorParts.tsx";

export interface MirrorDoneButtonProps {
  /** Sender from `useMirrorFrame().send` so returned frame merges locally. */
  send: MirrorSend;
  label: string;
  hint?: string;
  /** Explicit session target (e.g. `"lead"` — the wait window owner). */
  session?: string;
  /** Explicit close policy after a successful Done:
   *  - card header / mobile bar: `closeAfter=false` (takeover may be minimized;
   *    the window closes when the server's next frame clears `waitLeft`).
   *  - takeover status bar: `closeAfter=true` + `onCloseAfter=requestClose`
   *    (finishing the operation hands the session back and closes takeover). */
  closeAfter: boolean;
  onCloseAfter?: () => void;
  variant?: "chip" | "pill" | "primary";
  ariaLabel?: string;
  className?: string;
}

/** The ONE mirror Done control: replaces the three hand-skinned Done buttons
 *  that bypassed `useMirrorFrame` via direct `postBrowserInput`. */
export function MirrorDoneButton({
  send,
  label,
  hint,
  session,
  closeAfter,
  onCloseAfter,
  variant = "chip",
  ariaLabel,
  className,
}: MirrorDoneButtonProps) {
  const onClick = () => {
    const payload = session ? { session, type: "done" as const } : { type: "done" as const };
    void send(payload)
      .then((ok) => {
        if (closeAfter && ok !== false) {
          onCloseAfter?.();
        }
      })
      .catch(() => {});
  };

  if (variant === "pill") {
    return (
      <Button
        aria-label={ariaLabel}
        className={cn(CHIP_SOLID, "shrink-0 px-3.5 py-2", className)}
        onClick={onClick}
        title={hint}
        variant="bare"
      >
        <Check aria-hidden="true" className="size-3.5" />
        {label}
      </Button>
    );
  }

  if (variant === "primary") {
    return (
      <Button
        aria-label={ariaLabel}
        className={cn("h-9 shrink-0 px-3", className)}
        onClick={onClick}
        size="sm"
        title={hint}
        variant="primary"
      >
        <Check aria-hidden="true" className="size-3.5" />
        {label}
      </Button>
    );
  }

  return (
    <Button
      aria-label={ariaLabel}
      className={cn(CHIP_SOLID_SM, "shrink-0", className)}
      onClick={onClick}
      title={hint}
      variant="bare"
    >
      <Check aria-hidden="true" className="size-3" />
      {label}
    </Button>
  );
}
