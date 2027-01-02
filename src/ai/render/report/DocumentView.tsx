// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Brain, ChevronDown, CircleAlert } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "../../../atoms/Button/Button.tsx";
import { Skeleton } from "../../../atoms/Skeleton/Skeleton.tsx";
import { Spinner } from "../../../atoms/Spinner/Spinner.tsx";
import { Collapse } from "../../../elements/Collapse/Collapse.tsx";
import { useMotionAllowed } from "../../../hooks/motion.ts";
import { useShimmerRef } from "../../../hooks/useStreamEffects.ts";
import { useZjT } from "../../../i18n/context.tsx";
import { ThinkPane } from "../../../matter/run/ThinkPane.tsx";
import { cn } from "../../../styles/cn.ts";
import { META_TOGGLE, SHIMMER_TEXT } from "../../../styles/fragments.ts";
import { citeToLinks } from "../../citations.ts";
import type { AiSearchGallery, AiSourceMeta } from "../aiOverview.ts";
import { MarkdownAnswer } from "../MarkdownAnswer.tsx";
import { markdownComponents } from "../markdownComponents.tsx";
import { ReportPaper } from "./ReportPaper.tsx";

const GAP_PLACEHOLDER = "*Section generation failed upstream*";

/** Section reasoning fold on `ThinkPane` (never the ThinkScroll alias): live
 *  shimmer + caret only while `active` (the run is live and this section is
 *  still thinking); settled label switches to `chat.thought` and shimmer
 *  stops even if the wire left `section.status` at `"writing"`. */
function SectionThink({
  active,
  text,
  meta,
  onCite,
}: {
  active: boolean;
  text: string;
  meta: AiSourceMeta[];
  onCite: (n: number) => void;
}) {
  const t = useZjT();
  const motionAllowed = useMotionAllowed();
  const [forced, setForced] = useState<boolean | null>(null);
  const components = useMemo(() => markdownComponents(meta, onCite, true, false), [meta, onCite]);
  useEffect(() => {
    if (active) {
      setForced(null);
    }
  }, [active]);
  const shimmerRef = useShimmerRef(active && motionAllowed);
  if (!text.trim()) {
    return null;
  }
  const open = forced ?? active;
  return (
    <div className="mt-2">
      <Button
        aria-expanded={open}
        className={cn(META_TOGGLE, "text-ink-3 hover:text-ink")}
        onClick={() => setForced(!open)}
        variant="bare"
      >
        <Brain aria-hidden="true" className="size-3 shrink-0" />
        <span ref={shimmerRef} className={cn("shrink-0", active && motionAllowed && SHIMMER_TEXT)}>
          {active ? t("ai_thinking") : t("chat.thought")}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3.5 shrink-0 transition-transform dur-base ease-standard", open && "rotate-180")}
        />
      </Button>
      <Collapse className={open ? "mt-1" : ""} open={open}>
        <ThinkPane
          active={active}
          markdown
          markdownComponents={components}
          text={text}
          transformMarkdown={citeToLinks}
        />
      </Collapse>
    </div>
  );
}

export interface DocumentViewProps {
  run: {
    runNo: number;
    outline: NonNullable<{
      title: string;
      subtitle?: string;
      sections: Array<{ id: string; title: string; status: "pending" | "writing" | "done" | "failed" }>;
    }>;
    sections?: Record<string, string>;
    sectionThink?: Record<string, string>;
    galleries: AiSearchGallery[][];
  };
  meta: AiSourceMeta[];
  onCite: (n: number) => void;
  settled: boolean;
  stamp?: number | null;
}

export function DocumentView({ run, meta, onCite, settled, stamp }: DocumentViewProps) {
  const outline = run.outline;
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
        const liveWriting = writing && !settled;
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
              {liveWriting ? (
                <Spinner className="shrink-0 text-accent" size={3.5} />
              ) : section.status === "failed" ? (
                <CircleAlert aria-hidden="true" className="size-4 shrink-0 text-danger" />
              ) : null}
              <span className="min-w-0">{section.title}</span>
            </h2>
            <SectionThink active={liveWriting && !text.trim()} meta={meta} onCite={onCite} text={think} />
            {text ? (
              <MarkdownAnswer
                figureLightbox
                galleries={run.galleries}
                markdown={citeToLinks(text)}
                meta={meta}
                onCite={onCite}
                settled={settled || section.status === "done" || section.status === "failed"}
              />
            ) : liveWriting && !think.trim() ? (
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
