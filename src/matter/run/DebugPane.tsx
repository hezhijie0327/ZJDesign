import { Copy } from "lucide-react";
import type { ReactNode } from "react";
import { toast } from "../../elements/Toast/index.ts";
import { copyText } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, HOVER_CHIP, READ_PANE } from "../../styles/index.ts";

/** One machine-voice pane (the model's raw tool-call arguments, the
 *  executor's receipt feed): a muted label over the boxed READ_PANE ground
 *  with a hover copy chip. Mono, scroll-capped, `dir="ltr"` (args are
 *  code-shaped); feed text passes `dir="auto"` (it is prose, often CJK). */
export function DebugPane({
  label,
  content,
  dir = "ltr",
  maxH = "max-h-40",
  error = false,
  className,
  children,
}: {
  /** The muted label above the pane ("Arguments" / "Raw feed") */
  label: string;
  /** The pane's text */
  content: string;
  /** "ltr" (default) for code-shaped args, "auto" for prose feeds */
  dir?: "ltr" | "auto";
  /** The scroll cap (the raw feed's full output gets the taller cap) */
  maxH?: string;
  /** Error feeds wear the danger text */
  error?: boolean;
  className?: string;
  /** Optional extra content under the text (a timing line) */
  children?: ReactNode;
}) {
  const t = useZjT();
  const copyToast = () => {
    void copyText(content).then(() => {
      toast(t("copy.copied"), "ok");
    });
  };
  return (
    <div className={cn("mt-1", className)}>
      <div className="px-1 pb-1 text-xs font-medium text-ink-3">{label}</div>
      <div className="group relative">
        <div className={cn(READ_PANE, maxH, "overflow-y-auto overscroll-contain", error && "text-danger/90")} dir={dir}>
          {content}
        </div>
        <button
          aria-label={t("copy.idle")}
          className={HOVER_CHIP}
          onClick={copyToast}
          title={t("copy.idle")}
          type="button"
        >
          <Copy aria-hidden="true" className="size-3.5" />
        </button>
      </div>
      {children}
    </div>
  );
}
