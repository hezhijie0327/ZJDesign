import type { FormEvent, ReactNode } from "react";

import { BTN_GHOST, BTN_PRIMARY, cn } from "../../styles/index.ts";
import { Modal } from "../Modal/index.ts";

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
    cancel / submit pair and the enter-to-submit behaviour.  Every
    create-this-row form (a memory, an API key, a template) composes this
    shell instead of inventing its own inline editor -- one submit
    affordance, one busy lock, one panel width. */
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
        {description ? <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">{description}</p> : null}
        <div className="mt-4 space-y-3">{children}</div>
        <div className="mt-5 flex items-center justify-end gap-2">
          <button className={BTN_GHOST} onClick={onCancel} type="button">
            {cancelLabel}
          </button>
          <button className={BTN_PRIMARY} disabled={busy} type="submit">
            {submitLabel}
          </button>
        </div>
      </form>
    </Modal>
  );
}
