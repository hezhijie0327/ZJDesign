import { UploadCloud } from "lucide-react";
import { type DragEvent, type ReactNode, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";

export interface UploadProps {
  /** Accepted files fired per pick / drop (the caller owns the upload) */
  onFiles: (files: File[]) => void;
  /** Native accept attribute */
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  /** The empty-zone message */
  hint?: ReactNode;
  className?: string;
  label: string;
}

/** Paper upload: the drop zone — a straight dashed hairline tray (`rounded-field`)
 *  that lights up (`border-accent bg-accent-soft`, no paper tilt on controls)
 *  while a drag rides over it; click (or keyboard Enter/Space via the native
 *  `<Button>`) opens the file dialog. Hidden native `type="file"` input rides
 *  beside it (Q2 file native exemption); hint renders as a `<span>` so the
 *  button's content model stays phrasing-only. */
export function Upload({ onFiles, accept, multiple, disabled, hint, className, label }: UploadProps) {
  const [over, setOver] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const emit = (list: FileList | null) => {
    if (disabled || !list?.length) return;
    onFiles(multiple === false ? [list[0]!] : Array.from(list));
  };
  return (
    <div className="relative">
      <Button
        variant="bare"
        className={cn(
          "flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-field border border-dashed p-6 text-center transition-colors dur-base focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/25 focus-visible:outline-none",
          over ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-ink-3/50",
          disabled && "cursor-default opacity-40",
          className,
        )}
        disabled={disabled}
        aria-label={label}
        onClick={() => {
          if (!disabled) ref.current?.click();
        }}
        onDragLeave={() => setOver(false)}
        onDragOver={(event: DragEvent) => {
          event.preventDefault();
          if (!disabled) setOver(true);
        }}
        onDrop={(event: DragEvent) => {
          event.preventDefault();
          setOver(false);
          emit(event.dataTransfer.files);
        }}
      >
        <UploadCloud
          aria-hidden="true"
          className={cn("size-6 transition-colors", over ? "text-accent" : "text-ink-3")}
        />
        <span className="text-sm text-ink-2">{hint}</span>
      </Button>
      <input
        accept={accept}
        className="sr-only"
        disabled={disabled}
        multiple={multiple}
        onChange={(event) => {
          emit(event.target.files);
          event.target.value = "";
        }}
        ref={ref}
        tabIndex={-1}
        type="file"
      />
    </div>
  );
}
