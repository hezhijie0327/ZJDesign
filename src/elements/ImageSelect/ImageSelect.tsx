import { ImagePlus, X } from "lucide-react";
import { type KeyboardEvent, useRef, useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { Image } from "../../atoms/Image/Image.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";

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
 *  tile), the pick wearing the gold ring, a clear token on the value.
 *  `disabled` locks every control (options, upload tile and clear button),
 *  and options ride a roving Tab stop with Arrow keys. */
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
  const fileRef = useRef<HTMLInputElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const current = value ?? inner;
  const pick = (src: string | null) => {
    if (disabled) return;
    if (value === undefined) setInner(src ?? undefined);
    onValueChange?.(src);
  };

  const optionCount = options?.length ?? 0;
  const currentIndex = options ? options.indexOf(current ?? "") : -1;
  const tabIndexFor = (index: number) => (index === Math.max(currentIndex, 0) ? 0 : -1);

  const onOptionKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (disabled || optionCount === 0 || !options) return;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = (index + 1) % optionCount;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = (index - 1 + optionCount) % optionCount;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = optionCount - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const src = options[next];
    if (!src) return;
    pick(src);
    groupRef.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus();
  };

  return (
    <div
      ref={groupRef}
      className={cn("flex flex-wrap items-center gap-2", className)}
      role="radiogroup"
      aria-label={label}
    >
      {options?.map((src, index) => (
        <Button
          variant="bare"
          aria-checked={src === current}
          disabled={disabled}
          tabIndex={tabIndexFor(index)}
          className={cn(
            "relative size-16 overflow-hidden rounded-lg border transition-colors",
            src === current ? "border-accent-strong ring-2 ring-accent/40" : "border-line hover:border-ink-3/40",
          )}
          key={src}
          onClick={() => pick(src)}
          onKeyDown={(event) => onOptionKeyDown(event, index)}
          role="radio"
          type="button"
        >
          <Image alt="" className="size-full" fade={false} fallbackClassName="size-full" src={src} />
        </Button>
      ))}
      <Button
        variant="bare"
        aria-label={label ?? t("imageselect.upload")}
        title={label ?? t("imageselect.upload")}
        className={cn(
          "grid size-16 place-items-center rounded-lg border border-dashed text-ink-3 transition-colors hover:border-accent hover:text-accent",
          current && "opacity-50",
        )}
        disabled={disabled}
        onClick={() => fileRef.current?.click()}
        type="button"
      >
        <ImagePlus aria-hidden="true" className="size-5" />
      </Button>
      <input
        accept="image/*"
        className="sr-only"
        disabled={disabled}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) pick(URL.createObjectURL(file));
          event.target.value = "";
        }}
        ref={fileRef}
        tabIndex={-1}
        type="file"
      />
      <span className="inline-flex size-7 shrink-0 items-center justify-center">
        {current ? (
          <IconButton
            size="sm"
            label={t("imageselect.clear")}
            className="text-ink-3"
            disabled={disabled}
            onClick={() => pick(null)}
          >
            <X aria-hidden="true" className="size-4" />
          </IconButton>
        ) : null}
      </span>
    </div>
  );
}
