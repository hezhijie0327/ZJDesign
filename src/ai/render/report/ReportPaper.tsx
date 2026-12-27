// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { ReactNode } from "react";
import { useMotionAllowed } from "../../../hooks/motion.ts";
import { useZjT } from "../../../i18n/context.tsx";
import { Postmark } from "../../../matter/Postmark/Postmark.tsx";
import { cn } from "../../../styles/cn.ts";
import { EYEBROW, PAPER_CARD } from "../../../styles/fragments.ts";

export interface ReportPaperProps {
  title: string;
  subtitle?: string;
  /** Optional meta line below the subtitle (mono floor text-xs). */
  metaLine?: ReactNode;
  /** Optional localized report-kind eyebrow above the H1. */
  eyebrow?: string;
  settled?: boolean;
  stampLabel?: string;
  /** Filing date `YYYY-MM-DD` string OR a client-clock timestamp in ms
      (formatted to an absolute local YYYY-MM-DD). */
  stampDate?: string | number | null;
  children: ReactNode;
  /** Optional action area rendered in flow beside the closing postmark. */
  footer?: ReactNode;
  className?: string;
}

function filingDateOf(stampDate: string | number | null | undefined): string | null {
  if (stampDate === undefined || stampDate === null || stampDate === "") {
    return null;
  }
  if (typeof stampDate === "string") {
    return stampDate.trim() || null;
  }
  const d = new Date(stampDate);
  if (Number.isNaN(d.getTime())) {
    return null;
  }
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/**
 * Unified report manuscript shell (straight 0° `PAPER_CARD` matte cotton paper:
 * `bg-paper` + static `paper-optics` + `shadow-card`, no hover lift or sheen on
 * dense reading prose; `paper-optics` and `--shadow-card` clear to plain white
 * paper in both `@media print` and the `#zjs-print-view-root` screen preview):
 * cover header (`--prose-h1-size` serif H1), the ONE `.zjs-prose` reading
 * root for the body, and the closing in-flow informational `Postmark`
 * (`decorative={false}`, `size-28` with `text-micro` stamp type) on settle.
 * Shared by sectioned reports (`DocumentView`), single-write reports, and
 * the knowledge inspector so report covers never drift.
 */
export function ReportPaper({
  title,
  subtitle,
  metaLine,
  eyebrow,
  settled = false,
  stampLabel,
  stampDate,
  children,
  footer,
  className,
}: ReportPaperProps) {
  const t = useZjT();
  const motionAllowed = useMotionAllowed();
  const date = filingDateOf(stampDate);
  const showStamp = settled && date !== null;
  return (
    <article className={cn(PAPER_CARD, "zjs-answer-body zjs-prose p-5 text-ink sm:p-8", className)}>
      <header className="mb-6 border-b border-line pb-5">
        {eyebrow ? <p className={EYEBROW}>{eyebrow}</p> : null}
        <h1
          className={cn(
            "font-serif text-[length:var(--prose-h1-size)] font-bold tracking-editorial text-ink",
            eyebrow && "mt-2",
          )}
          dir="auto"
        >
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-2 text-sm leading-relaxed text-ink-2" dir="auto">
            {subtitle}
          </p>
        ) : null}
        {metaLine ? <div className="mt-3 font-mono text-xs text-ink-3">{metaLine}</div> : null}
      </header>
      {children}
      {footer || showStamp ? (
        <footer className="mt-10 flex flex-wrap items-end justify-between gap-4">
          {footer ? <div className="min-w-0">{footer}</div> : <span className="flex-1" />}
          {showStamp && date ? (
            <Postmark
              animate={motionAllowed}
              className="size-28"
              date={date}
              decorative={false}
              label={stampLabel ?? t("ai_report_stamp_label")}
              tone="accent"
            />
          ) : null}
        </footer>
      ) : null}
    </article>
  );
}
