import type { FormEvent, ReactNode } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import { Modal } from "../Modal/Modal.tsx";

export interface FormDialogProps {
  open: boolean;
  title: string;
  description?: string;
  submitLabel: string;
  cancelLabel: string;
  /** The round trip is running: the submit locks (fields stay editable) */
  busy?: boolean;
  onSubmit: () => void;
  onCancel: () => void;
  className?: string;
  /** The fields: compose Field + Input / Textarea / Select */
  children: ReactNode;
}

/** The family FORM dialog: one titled modal hosting a field stack, the
    cancel / submit ink `Button` pair and the enter-to-submit behaviour.
    Every create-this-row form composes this shell instead of inventing its
    own inline editor -- one submit affordance, one busy lock, one panel width. */
export function FormDialog({
  open,
  title,
  description,
  submitLabel,
  cancelLabel,
  busy = false,
  onSubmit,
  onCancel,
  className,
  children,
}: FormDialogProps) {
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!busy) onSubmit();
  };
  return (
    <Modal className={cn("max-w-md", className)} label={title} onClose={onCancel} open={open}>
      <form className="p-5" onSubmit={submit}>
        <h3 className="text-base font-semibold text-ink">{title}</h3>
        {description ? <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{description}</p> : null}
        <div className="mt-4 space-y-3">{children}</div>
        <div className="mt-5 flex items-center justify-end gap-2">
          <Button variant="ghost" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant="primary" disabled={busy} type="submit">
            {submitLabel}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
