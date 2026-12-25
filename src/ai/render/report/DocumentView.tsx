// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Brain, ChevronDown, CircleAlert } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Skeleton } from "../../../atoms/Skeleton/index.ts";
import { Spinner } from "../../../atoms/Spinner/index.ts";
import { Collapse } from "../../../elements/Collapse/index.ts";
import { useZjT } from "../../../i18n/index.ts";
import { cn, META_TOGGLE } from "../../../styles/index.ts";
import { citedSourceRows, citeToLinks } from "../../citations.ts";
import type { AiSearchGallery, AiSourceMeta } from "../aiOverview.ts";
import { MarkdownAnswer } from "../MarkdownAnswer.tsx";
import { ThinkScroll } from "../ThinkScroll.tsx";
import { ReportPaper } from "./ReportPaper.tsx";

/**
 * The REPORT document renderer: the run's outline becomes the document
 * inside the shared `ReportPaper` manuscript (`bg-paper`, `--prose-h*-size`
 * heading ratios, closing in-flow postmark). Each section's markdown rides
 * the same `MarkdownAnswer` pipeline as the single-write answer; section
 * reasoning folds through `Collapse` and drops to `<Skeleton>` while a
 * section has neither prose nor thinking yet.
 */

/** The server's legacy gap placeholder: renders as nothing under the
    failed heading mark -- the English machine line is not report prose. */
const GAP_PLACEHOLDER = "*Section generation failed upstream*";

function SectionThink({ active, text }: { active: boolean; text: string }) {
  const t = useZjT();
  const [forced, setForced] = useState<boolean | null>(null);
  useEffect(() => {
    if (active) {
      setForced(null);
    }
  }, [active]);
  if (!text.trim()) {
    return null;
  }
  const open = forced ?? active;
  return (
    <div className="mt-2">
      <button
        aria-expanded={open}
        className={cn(META_TOGGLE, "font-mono text-xs text-ink-3")}
        onClick={() => {
          setForced(!open);
        }}
        type="button"
      >
        <Brain aria-hidden="true" className="size-3 shrink-0" />
        <span className={active ? "zjs-shimmer-text" : undefined}>{t("ai_thinking")}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3.5 transition-transform dur-base", open && "rotate-180")}
        />
      </button>
      <Collapse className={open ? "mt-1" : ""} open={open}>
        <ThinkScroll active={active} text={text} />
      </Collapse>
    </div>
  );
}

export function DocumentView({
  run,
  meta,
  onCite,
  settled,
  stamp,
}: {
  run: {
    runNo: number;
    outline: NonNullable<{
      title: string;
      subtitle?: string;
      sections: Array<{ id: string; title: string; status: "pending" | "writing" | "done" | "failed" }>;
    }>;
    sections?: Record<string, string>;
    /** per-section reasoning buffers (think-marked ``section`` deltas) */
    sectionThink?: Record<string, string>;
    galleries: AiSearchGallery[][];
  };
  meta: AiSourceMeta[];
  onCite: (n: number) => void;
  settled: boolean;
  /** the run's settle client-clock (ms) — the tail postmark's filing date;
      absent/0 renders no stamp */
  stamp?: number | null;
}) {
  const outline = run.outline;
  // THE RUN PAGE SPEAKS GLOBAL: the rail's #n source cards sit right beside
  // the document, so body chips render the run's registry numbers 1:1 via
  // an identity map over the known sources (phantom [n]s stay unlinked).
  // markdownComponents resolves them by explicit n (sourceByNumber).
  const citationMap = useMemo(() => {
    const knownNs = new Set(meta.map((source) => source.n).filter((n): n is number => Number.isInteger(n)));
    const map = new Map<number, number>();
    for (const n of [...knownNs].sort((a, b) => a - b)) {
      map.set(n, n);
    }
    return map;
  }, [meta]);
  const citedMeta = useMemo(() => citedSourceRows(citationMap, meta), [citationMap, meta]);
  const anchorPrefix = `zjs-report-${run.runNo}-`;
  const anchorId = (id: string) => `${anchorPrefix}${id}`;

  return (
    <ReportPaper settled={settled} stampDate={stamp} subtitle={outline.subtitle} title={outline.title}>
      {outline.sections.map((section, sectionIndex) => {
        const raw = run.sections?.[section.id] ?? "";
        const isGap = section.status === "failed" && raw.trim() === GAP_PLACEHOLDER;
        const text = isGap ? "" : raw;
        if (section.status === "pending" && !text) {
          return null;
        }
        const writing = section.status === "writing";
        const think = run.sectionThink?.[section.id] ?? "";
        return (
          <section className="scroll-mt-20 motion-safe:animate-fade-up" id={anchorId(section.id)} key={section.id}>
            <h2
              className="mt-6 flex items-center gap-2 font-serif text-[length:var(--prose-h2-size)] font-semibold tracking-editorial text-ink first:mt-0"
              dir="auto"
            >
              <span aria-hidden="true" className="font-mono text-xs font-normal text-ink-3">
                {String(sectionIndex + 1).padStart(2, "0")}
              </span>
              {section.status === "writing" ? (
                <Spinner className="shrink-0 text-accent" size={3.5} />
              ) : section.status === "failed" ? (
                <CircleAlert aria-hidden="true" className="size-4 shrink-0 text-danger" />
              ) : null}
              <span className="min-w-0">{section.title}</span>
            </h2>
            <SectionThink active={writing && !text.trim()} text={think} />
            {text ? (
              <MarkdownAnswer
                figureLightbox
                galleries={run.galleries}
                markdown={citeToLinks(text, citationMap)}
                meta={citedMeta}
                onCite={onCite}
                settled={settled || section.status === "done" || section.status === "failed"}
              />
            ) : writing && !think.trim() ? (
              <div aria-hidden="true" className="mt-3 space-y-2">
                <Skeleton className="h-3 w-full rounded" />
                <Skeleton className="h-3 w-5/6 rounded" />
                <Skeleton className="h-3 w-2/3 rounded" />
              </div>
            ) : null}
          </section>
        );
      })}
    </ReportPaper>
  );
}
