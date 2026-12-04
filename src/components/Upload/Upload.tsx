import { UploadCloud } from "lucide-react";
import { type DragEvent, type ReactNode, useRef, useState } from "react";

import { cn } from "../../styles/index.ts";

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

/** Paper upload: the drop zone — a dashed hairline tray that lights up
 *  (accent-soft + tilt) while a drag rides over it; click opens the file
 *  dialog. Pure intake surface, the transfer is the caller's. */
export function Upload({ onFiles, accept, multiple, disabled, hint, className, label }: UploadProps) {
  const [over, setOver] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const emit = (list: FileList | null) => {
    if (!list?.length) return;
    onFiles(multiple === false ? [list[0]!] : Array.from(list));
  };
  return (
    <div
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-6 text-center transition-all",
        over ? "rotate-[-0.5deg] border-accent bg-accent-soft" : "border-line bg-surface hover:border-ink-3/40",
        disabled && "pointer-events-none opacity-40",
        className,
      )}
      onClick={() => ref.current?.click()}
      onDragLeave={() => setOver(false)}
      onDragOver={(event: DragEvent) => {
        event.preventDefault();
        setOver(true);
      }}
      onDrop={(event: DragEvent) => {
        event.preventDefault();
        setOver(false);
        emit(event.dataTransfer.files);
      }}
      role="button"
      aria-label={label}
      tabIndex={disabled ? -1 : 0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") ref.current?.click();
      }}
    >
      <UploadCloud aria-hidden="true" className={cn("size-6 transition-colors", over ? "text-accent" : "text-ink-3")} />
      <p className="text-sm text-ink-2">{hint}</p>
      <input
        accept={accept}
        className="sr-only"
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
