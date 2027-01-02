import { UploadCloud } from "lucide-react";
import { type DragEvent, type ReactNode, useEffect, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { DUR } from "../../motion.ts";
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
 *  that lights up (`border-accent bg-accent-soft`) while a drag rides over it and
 *  draws a liquid capillary meniscus line along its bottom inner edge (scaleX +
 *  opacity from center); dropping accepted files fires a droplet impact absorb
 *  bounce (`liquid-drop-impact` transform-only squash/stretch settle, gated by
 *  `useMotionAllowed()`). Click (or keyboard Enter/Space via the native `<Button>`)
 *  opens the file dialog. Hidden native `type="file"` input rides beside it (Q2
 *  file native exemption); hint renders as a `<span>` so the button's content
 *  model stays phrasing-only. */
export function Upload({ onFiles, accept, multiple, disabled, hint, className, label }: UploadProps) {
  const [over, setOver] = useState(false);
  const [dropAnimating, setDropAnimating] = useState(false);
  const [dropAnimKey, setDropAnimKey] = useState(0);
  const pulseTimerRef = useRef<number | null>(null);
  const motionAllowed = useMotionAllowed();
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current);
    };
  }, []);

  const emit = (list: FileList | null) => {
    if (disabled || !list?.length) return false;
    onFiles(multiple === false ? [list[0]!] : Array.from(list));
    return true;
  };

  return (
    <div className="relative">
      <Button
        variant="bare"
        className={cn(
          "relative flex w-full cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-field border border-dashed p-6 text-center transition-[background-color,border-color,box-shadow] dur-base ease-standard focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/25 focus-visible:outline-none",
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
          const accepted = emit(event.dataTransfer.files);
          if (accepted && motionAllowed) {
            if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current);
            setDropAnimKey((k) => k + 1);
            setDropAnimating(true);
            pulseTimerRef.current = window.setTimeout(() => {
              setDropAnimating(false);
              pulseTimerRef.current = null;
            }, DUR.slow);
          }
        }}
      >
        <span
          aria-hidden="true"
          className={cn(
            "liquid-channel-fill pointer-events-none absolute inset-x-6 bottom-0 h-0.5 origin-center rounded-full transition-[transform,opacity] dur-base ease-standard",
            over || dropAnimating ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
          )}
        />
        <span
          key={dropAnimKey}
          className={cn(
            "inline-flex items-center justify-center",
            dropAnimating && motionAllowed && "liquid-drop-impact",
          )}
        >
          <UploadCloud
            aria-hidden="true"
            className={cn(
              "size-6 transition-[color,transform,translate,scale] dur-base ease-standard",
              over ? "-translate-y-0.5 scale-110 text-accent" : "text-ink-3",
            )}
          />
        </span>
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
