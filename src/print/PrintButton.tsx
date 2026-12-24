import { Printer } from "lucide-react";
import { useEffect, useRef } from "react";

import { Button } from "../atoms/Button/index.ts";
import { useZjT } from "../i18n/index.ts";
import { cn } from "../styles/index.ts";
import { type PrintSource, printDocument } from "./print.ts";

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
  paper?: "a4" | "deck";
  /** Optional trailing source reference links */
  sources?: PrintSource[];
  sourcesLabel?: string;
  heading?: string | null;
  fileTag?: string;
  className?: string;
}

/** Outline stamp button (`Button variant="outline"`, `PRESS` physics) wiring
 *  the family `printDocument` pipeline with automatic teardown on unmount so
 *  SPA navigation never carries print state across routes. */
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
  className,
}: PrintButtonProps) {
  const t = useZjT();
  const text = label ?? t("print.button");
  const teardownRef = useRef<(() => void) | null>(null);
  useEffect(() => () => teardownRef.current?.(), []);

  return (
    <Button
      aria-label={text}
      className={cn("print-hide h-9 w-9 px-0", className)}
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
      title={text}
      variant="outline"
    >
      <Printer aria-hidden="true" className="size-4" />
    </Button>
  );
}
