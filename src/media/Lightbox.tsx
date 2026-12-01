import { type ReactNode, useEffect, useRef } from "react";

import { cn } from "../styles/index.ts";

export interface LightboxProps {
  open: boolean;
  onClose: () => void;
  /** Accessible label for the dialog */
  label: string;
  children: ReactNode;
  className?: string;
}

/** The family lightbox: a native <dialog> over the --scrim backdrop (the
 *  .lightbox[open] enter animation lives in behaviors.css). Esc and backdrop
 *  clicks close it; content is free-form (an <img>, a video, a gallery). */
export function Lightbox({ open, onClose, label, children, className }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose_ = () => onClose();
    const onClick = (event: MouseEvent) => {
      // backdrop clicks land on the <dialog> itself (the content box is the target otherwise)
      if (event.target === dialog) onClose();
    };
    dialog.addEventListener("close", onClose_);
    dialog.addEventListener("click", onClick);
    return () => {
      dialog.removeEventListener("close", onClose_);
      dialog.removeEventListener("click", onClick);
    };
  }, [onClose]);

  return (
    <dialog
      aria-label={label}
      className={cn("lightbox m-auto max-h-[92dvh] max-w-[92vw] bg-transparent p-0 backdrop:bg-transparent", className)}
      ref={dialogRef}
    >
      {children}
    </dialog>
  );
}
