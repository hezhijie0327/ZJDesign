import { ImagePlus, X } from "lucide-react";
import { useRef, useState } from "react";

import { CHIP_BTN, cn } from "../../styles/index.ts";

export interface ImageSelectProps {
  /** Chosen image (object URL / url) */
  value?: string;
  defaultValue?: string;
  onValueChange?: (src: string | null) => void;
  /** Fixed choices beside the upload slot */
  options?: readonly string[];
  disabled?: boolean;
  className?: string;
  label: string;
}

/** ImageSelect: the image picker — a tile row (fixed options + the upload
 *  tile), the pick wearing the gold ring, a clear token on the value. */
export function ImageSelect({
  value,
  defaultValue,
  onValueChange,
  options,
  disabled,
  className,
  label,
}: ImageSelectProps) {
  const t = useZjT();
  const [inner, setInner] = useState(defaultValue);
  const ref = useRef<HTMLInputElement>(null);
  const current = value ?? inner;
  const pick = (src: string | null) => {
    if (value === undefined) setInner(src ?? undefined);
    onValueChange?.(src);
  };
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)} role="radiogroup" aria-label={label}>
      {options?.map((src) => (
        <button
          aria-checked={src === current}
          className={cn(
            "relative size-16 overflow-hidden rounded-lg border transition-all",
            src === current ? "border-accent-strong ring-2 ring-accent/40" : "border-line hover:border-ink-3/40",
          )}
          key={src}
          onClick={() => pick(src)}
          role="radio"
          type="button"
        >
          <img alt="" className="size-full object-cover" src={src} />
        </button>
      ))}
      <button
        aria-label={current ? label : "upload"}
        className={cn(
          "grid size-16 place-items-center rounded-lg border border-dashed text-ink-3 transition-colors hover:border-accent hover:text-accent",
          current && "opacity-50",
        )}
        disabled={disabled}
        onClick={() => ref.current?.click()}
        type="button"
      >
        <ImagePlus className="size-5" />
      </button>
      <input
        accept="image/*"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) pick(URL.createObjectURL(file));
          event.target.value = "";
        }}
        ref={ref}
        tabIndex={-1}
        type="file"
      />
      {current ? (
        <button
          aria-label={t("imageselect.clear")}
          className={cn(CHIP_BTN, "text-ink-3")}
          onClick={() => pick(null)}
          type="button"
        >
          <X className="size-4" />
        </button>
      ) : null}
    </div>
  );
}

import { useZjT } from "../../i18n/index.ts";
