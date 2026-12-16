import type { ReactNode } from "react";

import { CHIP_DANGER, CHIP_GHOST, cn } from "../../styles/index.ts";
import { Modal } from "../Modal/index.ts";

export interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: ReactNode;
  confirmLabel: string;
  cancelLabel: string;
  /** Destructive actions wear the danger fill (the default) */
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** The family CONFIRM dialog: the one question shape every destructive or
    irreversible action asks -- a titled paper modal, one muted message
    line and the cancel/confirm pair (cancel on the left, the action on
    the right).  The dialog owns nothing but the composition; the caller
    owns the copy and the handler. */
export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  danger = true,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Modal className="max-w-md" label={title} onClose={onCancel} open={open}>
      <div className="p-5">
        <h3 className="text-base font-semibold text-ink">{title}</h3>
        <p className="mt-2 break-words text-sm leading-relaxed text-ink-2">{message}</p>
        <div className="mt-4 flex items-center justify-end gap-2">
          <button className={CHIP_GHOST} onClick={onCancel} type="button">
            {cancelLabel}
          </button>
          <button className={cn(danger ? CHIP_DANGER : CHIP_GHOST)} onClick={onConfirm} type="button">
            {confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
}
