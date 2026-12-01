import { Check, Copy } from "lucide-react";
import type { ReactNode } from "react";

import { type CopyValue, useCopy } from "../../hooks/index.ts";
import { cn } from "../../styles/index.ts";
import { IconButton, type IconButtonProps } from "../IconButton/index.ts";

const PILL = "inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-[13px] transition-colors";
const PILL_IDLE = "text-ink-2 hover:border-accent hover:text-accent";

export interface CopyButtonProps extends Omit<IconButtonProps, "label" | "children" | "onClick" | "value"> {
  /** Text — or an async/computed getter (a markdown fetch, an export) */
  value: CopyValue;
  /** Accessibility label; defaults to "Copy" */
  label?: string;
  /** "icon" (default) renders the IconButton; "pill" renders the labelled
   *  action pill (the share-card / copy-markdown shape) */
  variant?: "icon" | "pill";
  /** Pill-only: content before the label (an icon node) */
  icon?: ReactNode;
  /** Pill-only: visible text; defaults to the label */
  text?: string;
  /** Success feedback duration in ms (default 1600) */
  feedbackMs?: number;
}

/** Copy-to-clipboard button: swaps the glyph for a check during the
 *  feedback window. Two shapes — the icon button (toolbars, meta rows)
 *  and the labelled pill (share cards, copy-markdown actions). */
export function CopyButton({
  value,
  label = "Copy",
  variant = "icon",
  icon,
  text,
  feedbackMs = 1600,
  className,
  ...props
}: CopyButtonProps) {
  const { copied, copy } = useCopy(feedbackMs);

  if (variant === "pill") {
    return (
      <button
        aria-label={label}
        className={cn(PILL, copied ? "border-ok text-ok" : PILL_IDLE, className)}
        onClick={() => {
          void copy(value);
        }}
        type="button"
      >
        {copied ? (
          <Check aria-hidden="true" className="size-4" />
        ) : (
          (icon ?? <Copy aria-hidden="true" className="size-4" />)
        )}
        {text ?? label}
      </button>
    );
  }
  return (
    <IconButton
      {...props}
      className={className}
      label={label}
      onClick={async () => {
        await copy(value);
      }}
    >
      {copied ? <Check aria-hidden="true" className="text-ok" /> : <Copy aria-hidden="true" />}
    </IconButton>
  );
}

export interface ClickToCopyProps {
  value: CopyValue;
  label?: string;
  children: ReactNode;
  className?: string;
}

/** Click-to-copy wrapper: the content itself is the copy trigger — click
 *  (or Enter/Space) copies; the affordance costs no layout (cursor +
 *  title only). Pair with a toast from the `copied`-capable `useCopy` or
 *  let the browser's own copy semantics speak. */
export function ClickToCopy({ value, label = "Copy", children, className }: ClickToCopyProps) {
  const { copy } = useCopy();
  return (
    <div
      aria-label={label}
      className={cn("cursor-pointer", className)}
      onClick={() => {
        void copy(value);
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          void copy(value);
        }
      }}
      role="button"
      tabIndex={0}
      title={label}
    >
      {children}
    </div>
  );
}
