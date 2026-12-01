import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

import { IconButton, type IconButtonProps } from "../IconButton/index.ts";

export interface CopyButtonProps extends Omit<IconButtonProps, "label" | "children" | "onClick"> {
  /** Text (or any clipboard payload) copied on click */
  value: string;
  /** Accessibility label; defaults to "Copy" */
  label?: string;
  /** Success feedback duration in ms (default 2000) */
  feedbackMs?: number;
}

/** Copy-to-clipboard icon button: swaps the icon for a check for a short
 *  feedback window after a successful write. */
export function CopyButton({ value, label = "Copy", feedbackMs = 2000, ...props }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), feedbackMs);
    return () => window.clearTimeout(timer);
  }, [copied, feedbackMs]);

  return (
    <IconButton
      {...props}
      label={label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
        } catch {
          // clipboard unavailable (insecure context / denied permission)
        }
      }}
    >
      {copied ? <Check aria-hidden="true" className="text-ok" /> : <Copy aria-hidden="true" />}
    </IconButton>
  );
}
