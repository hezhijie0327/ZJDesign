import { Check, Copy } from "lucide-react";
import type { ReactNode } from "react";
import { IconButton, type IconButtonProps } from "../../atoms/IconButton/index.ts";
import { type CopyValue, useCopy } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, OUTLINE_PILL } from "../../styles/index.ts";
import { toast } from "../Toast/index.ts";

export type CopyFeedback = "swap" | "toast";

export interface CopyButtonProps extends Omit<IconButtonProps, "label" | "children" | "onClick" | "value"> {
  /** Text — or an async/computed getter (a markdown fetch, an export) */
  value: CopyValue;
  /** Accessibility label; defaults to "Copy" */
  label?: string;
  /** Optional label used during the copied feedback window (icon variant:
   *  switches aria-label + sr-only text alongside the check swap) */
  copiedLabel?: string;
  /** "icon" (default) renders the IconButton; "pill" renders the labelled
   *  action pill (the share-card / copy-markdown shape) */
  variant?: "icon" | "pill";
  /** Pill-only: content before the label (an icon node) */
  icon?: ReactNode;
  /** Pill-only: visible text; defaults to the label */
  text?: string;
  /** Success feedback duration in ms (default 1600) */
  feedbackMs?: number;
  /** "swap" (default) flips the glyph for a check during the feedback
   *  window; "toast" pushes the family ok-toast instead — one copy
   *  feedback language app-wide, the control keeps no copied state */
  feedback?: CopyFeedback;
  /** toast-only: the localized confirmation ("Copied") */
  toastText?: string;
}

/** Copy-to-clipboard button: swaps the glyph for a check during the
 *  feedback window. Two shapes — the icon button (toolbars, meta rows)
 *  and the labelled pill (share cards, copy-markdown actions). */
export function CopyButton({
  value,
  label,
  copiedLabel,
  variant = "icon",
  icon,
  text,
  feedbackMs = 1600,
  feedback = "swap",
  toastText,
  className,
  ...props
}: CopyButtonProps) {
  const t = useZjT();
  const resolvedLabel = label ?? t("copy.idle");
  const resolvedToast = toastText ?? t("copy.copied");
  const { copied, copy } = useCopy(feedback === "toast" ? 0 : feedbackMs);
  const onCopy = () => {
    void copy(value).then((ok) => {
      if (ok) {
        if (feedback === "toast") {
          toast(resolvedToast, "ok");
        }
      } else {
        // a silent failure reads as a dead button — every copy failure gets
        // the danger toast, whatever the success-feedback shape is
        toast(t("copy.failed"), "danger");
      }
    });
  };

  if (variant === "pill") {
    return (
      <button
        aria-label={resolvedLabel}
        className={cn(OUTLINE_PILL, "h-9 bg-surface px-3 py-0", copied && "border-ok text-ok", className)}
        onClick={onCopy}
        type="button"
      >
        {copied ? (
          <Check aria-hidden="true" className="size-4" />
        ) : (
          (icon ?? <Copy aria-hidden="true" className="size-4" />)
        )}
        {text ?? resolvedLabel}
      </button>
    );
  }
  const activeLabel = copied && copiedLabel ? copiedLabel : resolvedLabel;
  return (
    <IconButton {...props} className={className} label={activeLabel} onClick={onCopy}>
      {copied ? (
        <Check aria-hidden="true" className="size-4 text-ok" />
      ) : (
        <Copy aria-hidden="true" className="size-4" />
      )}
      {copiedLabel ? <span className="sr-only">{activeLabel}</span> : null}
    </IconButton>
  );
}

export interface ClickToCopyProps {
  value: CopyValue;
  label?: string;
  /** "swap" keeps the control silent (the host renders its own feedback
   *  from useCopy); "toast" pushes the family ok-toast */
  feedback?: CopyFeedback;
  /** toast-only: the localized confirmation ("Copied") */
  toastText?: string;
  children: ReactNode;
  className?: string;
}

/** Click-to-copy wrapper: the content itself is the copy trigger — click
 *  (or Enter/Space) copies; the affordance costs no layout (cursor +
 *  title only). */
export function ClickToCopy({ value, label, feedback = "swap", toastText, children, className }: ClickToCopyProps) {
  const t = useZjT();
  const resolvedLabel = label ?? t("copy.idle");
  const resolvedToast = toastText ?? t("copy.copied");
  const { copy } = useCopy();
  const onCopy = () => {
    void copy(value).then((ok) => {
      if (ok) {
        if (feedback === "toast") {
          toast(resolvedToast, "ok");
        }
      } else {
        toast(t("copy.failed"), "danger");
      }
    });
  };
  return (
    <div
      aria-label={resolvedLabel}
      className={cn("cursor-pointer", className)}
      onClick={onCopy}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onCopy();
        }
      }}
      role="button"
      tabIndex={0}
      title={resolvedLabel}
    >
      {children}
    </div>
  );
}
