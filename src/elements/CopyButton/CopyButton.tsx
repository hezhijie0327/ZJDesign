import type { ReactNode } from "react";
import type { ButtonProps } from "../../atoms/Button/Button.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import type { IconButtonProps } from "../../atoms/IconButton/IconButton.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import type { CopyValue } from "../../hooks/useCopy.ts";
import { useCopy } from "../../hooks/useCopy.ts";
import { useZjT } from "../../i18n/context.tsx";
import { MORPH_GLYPHS } from "../../lib/morphGlyphs.ts";
import { cn } from "../../styles/cn.ts";
import { OUTLINE_PILL } from "../../styles/fragments.ts";
import { MorphIcon } from "../MorphIcon/MorphIcon.tsx";
import { toast } from "../Toast/toast.ts";

export type CopyFeedback = "swap" | "toast";

interface CopySharedProps {
  /** Text — or an async/computed getter (a markdown fetch, an export) */
  value: CopyValue;
  /** Accessibility label; defaults to the localized "Copy" label */
  label?: string;
  /** Label used during the copied feedback window (swaps aria-label and
   *  visible/sr-only label alongside the check icon) */
  copiedLabel?: string;
  /** Success feedback duration in ms (default 1600) */
  feedbackMs?: number;
  /** "swap" (default) flips the glyph for a check; "toast" pushes the ok toast */
  feedback?: CopyFeedback;
  /** toast-only: the localized confirmation ("Copied") */
  toastText?: string;
}

/** Discriminated by shape: icon inherits full IconButtonProps, pill inherits
 *  full ButtonProps — no hand-copied prop subsets and no dropped props. */
export type CopyButtonProps = CopySharedProps &
  (
    | (Omit<IconButtonProps, "label" | "children" | "onClick" | "value" | "variant"> & {
        variant?: "icon";
        icon?: never;
        text?: never;
      })
    | (Omit<ButtonProps, "label" | "children" | "onClick" | "value" | "variant"> & {
        variant: "pill";
        /** Pill-only: content before the label (defaults to Copy icon) */
        icon?: ReactNode;
        /** Pill-only: visible text; defaults to the label */
        text?: string;
      })
  );

/** Copy-to-clipboard button — the ONE copy control (composes IconButton or
 *  Button atoms + useCopy + family toast feedback). */
export function CopyButton(props: CopyButtonProps) {
  const { value, label, copiedLabel, feedbackMs = 1600, feedback = "swap", toastText, className } = props;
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
        toast(t("copy.failed"), "danger");
      }
    });
  };

  if (props.variant === "pill") {
    const {
      variant: _variant,
      value: _value,
      label: _label,
      copiedLabel: _copiedLabel,
      feedbackMs: _feedbackMs,
      feedback: _feedback,
      toastText: _toastText,
      icon,
      text,
      className: _className,
      ...buttonProps
    } = props;
    const activeText = copied && copiedLabel ? copiedLabel : (text ?? resolvedLabel);
    return (
      <Button
        aria-label={copied && copiedLabel ? copiedLabel : resolvedLabel}
        variant="bare"
        className={cn(OUTLINE_PILL, "h-9 bg-surface px-3 py-0", copied && "border-ok text-ok", className)}
        onClick={onCopy}
        {...buttonProps}
      >
        {icon && !copied ? (
          icon
        ) : (
          <MorphIcon
            className={cn("size-4", copied && "text-ok")}
            icon={copied ? MORPH_GLYPHS.check : MORPH_GLYPHS.copy}
          />
        )}
        {activeText}
      </Button>
    );
  }

  const {
    variant: _variant,
    value: _value,
    label: _label,
    copiedLabel: _copiedLabel,
    feedbackMs: _feedbackMs,
    feedback: _feedback,
    toastText: _toastText,
    ...iconProps
  } = props;
  const activeLabel = copied && copiedLabel ? copiedLabel : resolvedLabel;
  return (
    <IconButton {...iconProps} className={className} label={activeLabel} onClick={onCopy}>
      <MorphIcon
        className={cn("size-4", copied ? "lucide-check text-ok" : "lucide-copy")}
        icon={copied ? MORPH_GLYPHS.check : MORPH_GLYPHS.copy}
      />
      {copiedLabel ? <span className="sr-only">{activeLabel}</span> : null}
    </IconButton>
  );
}
