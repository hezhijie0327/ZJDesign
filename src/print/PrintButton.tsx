import { Printer } from "lucide-react";
import { useEffect, useRef } from "react";

import { IconButton, type IconButtonSize } from "../atoms/IconButton/IconButton.tsx";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import type { PrintSource } from "./print.ts";
import { printDocument } from "./print.ts";

const DEFAULT_DROP_SELECTORS = [".print-hide", ".zjs-print-hide", "aside"];

export interface PrintButtonProps {
  /** Printed heading / PDF filename base */
  title: string;
  /** Brand wordmark text & filename prefix (e.g. "ZJBlog") */
  brand?: string;
  /** Accessible button label and tooltip (defaults to package i18n catalog) */
  label?: string;
  /** Preview bar close button label (defaults to package i18n catalog) */
  closeLabel?: string;
  /** Preview bar hint text (defaults to package i18n catalog) */
  hint?: string;
  /** CSS selector locating the print source; defaults to `[data-print-deck]`
   *  for deck paper and `[data-print-source]` for a4 */
  sourceSelector?: string;
  /** Custom element resolver overriding `sourceSelector` */
  getSource?: () => HTMLElement | null;
  /** Selectors stripped from the cloned print preview (defaults to `[".print-hide", ".zjs-print-hide", "aside"]`) */
  dropSelectors?: string[];
  /** Inject the brand wordmark line above the content (default true) */
  wordmark?: boolean;
  /** "a4" for flowing content; "deck" for fixed 16:9 slide sheets */
  paper?: "a3" | "a4" | "a5" | "deck";
  /** Optional trailing source reference links */
  sources?: PrintSource[];
  sourcesLabel?: string;
  heading?: string | null;
  fileTag?: string;
  /** Icon-button size (hosts' action clusters mount this beside their own
   *  `size="sm"` icon buttons — the overview card's regenerate/copy row) */
  size?: IconButtonSize;
  className?: string;
}

/** Round ghost icon button (`IconButton` / `ICON_BTN`) matching `CopyButton`,
 *  wiring the family `printDocument` pipeline with automatic teardown on
 *  unmount so SPA navigation never carries print state across routes. */
export function PrintButton({
  title,
  brand,
  label,
  closeLabel,
  hint,
  sourceSelector,
  getSource,
  dropSelectors = DEFAULT_DROP_SELECTORS,
  wordmark = true,
  paper = "a4",
  sources = [],
  sourcesLabel,
  heading,
  fileTag,
  size,
  className,
}: PrintButtonProps) {
  const t = useZjT();
  const text = label ?? t("print.button");
  const teardownRef = useRef<(() => void) | null>(null);
  useEffect(() => () => teardownRef.current?.(), []);

  return (
    <IconButton
      className={cn("print-hide", className)}
      label={text}
      size={size}
      onClick={() => {
        const selector = sourceSelector ?? (paper === "deck" ? "[data-print-deck]" : "[data-print-source]");
        const source = getSource ? getSource() : document.querySelector<HTMLElement>(selector);
        if (!source) {
          return;
        }
        teardownRef.current?.();
        teardownRef.current = printDocument({
          brand,
          closeLabel: closeLabel ?? t("print.close"),
          dropSelectors,
          fileTag,
          heading,
          hint: hint ?? t("print.hint"),
          paper,
          source,
          sources,
          sourcesLabel,
          title,
          wordmark,
        });
      }}
    >
      <Printer aria-hidden="true" className="size-4" />
    </IconButton>
  );
}
