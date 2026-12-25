import type { ReactNode } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { Modal } from "../Modal/Modal.tsx";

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
    line and the cancel/confirm ink `Button` pair (cancel on the left, the
    action on the right). The dialog owns nothing but the composition; the
    caller owns the copy and the handler. */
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
          <Button variant="ghost" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant={danger ? "danger" : "primary"} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
