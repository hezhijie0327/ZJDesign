// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Brain, ChevronDown, CircleAlert, LoaderCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Collapse } from "../../../components/index.ts";
import { useZjT } from "../../../i18n/index.ts";
import { holdBackTail } from "../../../markdown/index.ts";
import { META_TOGGLE } from "../../../styles/index.ts";
import { citedSourceRows, citeToLinks } from "../../citations.ts";
import type { AiSearchGallery, AiSourceMeta } from "../aiOverview.ts";
import { MarkdownAnswer } from "../MarkdownAnswer.tsx";
import { ThinkScroll } from "../ThinkScroll.tsx";

/**
 * The REPORT document renderer: the run's outline becomes the document
 * (title + subtitle + one rendered section per outline entry), streamed
 * section-by-section -- each section's markdown rides the same
 * `MarkdownAnswer` pipeline as the single-write answer (GFM tables,
 * mermaid, KaTeX, citation chips), so a report is the answer contract,
 * typographically elevated.  The rails carry the outline navigation
 * (AnswerToc); the document itself stays prose.  A section still writing
 * carries the live spinner at its heading; a FAILED section (its stream
 * died -- the server's gap placeholder shipped) carries the warning
 * mark beside its heading.  A settled document carries the family
 * postmark at its tail (DESIGN.md §7 `.paper-postmark`, the LockScreen
 * stamp's real-meta cousin): the filing date + label, mono,
 * deterministic 12° tilt, in flow.
 */

/** The server's gap placeholder (the retired per-section synthesis owned
    the string): a legacy record's failed section whose buffer holds
    exactly this renders as nothing -- the heading's warning mark carries
    the failure, the English machine line is not report prose. */
const GAP_PLACEHOLDER = "*Section generation failed upstream*";

/** One section's retained REASONING (the writer's relayed working turn):
    expanded and tail-following until the section's PROSE arrives -- the
    pane is never silent through the model's long first-byte wait, and
    the body streams folded (the think is DONE once content flows; the
    reader asked about the report, not the monologue).  The buffer stays
    on the run, so a replay, the knowledge inspector or a print re-opens
    the very same reasoning. */
function SectionThink({ active, text }: { active: boolean; text: string }) {
  const t = useZjT();
  // null = follow the auto behaviour (open while writing, folded after);
  // an explicit toggle always wins, a fresh writing turn re-arms it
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
    <div className="mt-1.5">
      <button
        aria-expanded={open}
        className={`${META_TOGGLE} text-xs`}
        onClick={() => {
          setForced(!open);
        }}
        type="button"
      >
        <Brain aria-hidden="true" className="size-3 shrink-0" />
        {t("ai_thinking")}
        <ChevronDown className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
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
  const t = useZjT();
  const outline = run.outline;
  // THE RUN PAGE SPEAKS GLOBAL: the rail's #n source cards sit right
  // beside the document, so body chips render the run's registry numbers
  // 1:1 -- an IDENTITY map over the known sources (phantom [n]s stay
  // unlinked verbatim; streaming can never renumber chips mid-read).  The
  // document-local [1..N] first-citation renumbering stays with the
  // SELF-CONTAINED surfaces (knowledge inspector, markdown exports):
  // there the reader has no rail to match against.
  const citationMap = useMemo(() => {
    const knownNs = new Set(meta.map((source) => source.n).filter((n): n is number => Number.isInteger(n)));
    // possibly EMPTY == the old undefined: verbatim global chips, no rows
    const map = new Map<number, number>();
    for (const n of [...knownNs].sort((a, b) => a - b)) {
      map.set(n, n);
    }
    return map;
  }, [meta]);
  const citedMeta = useMemo(() => citedSourceRows(citationMap, meta), [citationMap, meta]);
  // the chips carry global numbers now -- a click hands the rail its
  // registry number directly
  const onCiteLocal = (local: number) => {
    onCite(local);
  };
  // the anchor prefix is a STABLE string per run (the effect below reads it
  // directly -- a fresh anchorId closure would re-run the observer every render)
  const anchorPrefix = `zjs-report-${run.runNo}-`;
  const anchorId = (id: string) => `${anchorPrefix}${id}`;
  // the postmark's filing date: an ABSOLUTE local YYYY-MM-DD (a stamp is
  // bureaucratic, never relative) — deterministic per settle clock
  const stampDate = (() => {
    if (!stamp) {
      return null;
    }
    const d = new Date(stamp);
    if (Number.isNaN(d.getTime())) {
      return null;
    }
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  })();
  return (
    // the long-form reading scale (DESIGN.md §4, the fluid .prose root --
    // the CJK serif long-form voice, headings/tables ride em so they
    // follow the root; the base ramps 16px @320 → 17px desktop cap)
    <div className="zjs-answer-body zjs-prose text-ink">
      {/* the document header: title + subtitle (the report cover's text
          half -- the classification chip and meta window are the outline's
          own data, not invented chrome).  The title takes the blog's
          page-H1 prescription (§4). */}
      <header className="mb-4 border-b border-line pb-4">
        <h1 className="font-serif text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl" dir="auto">
          {outline.title}
        </h1>
        {outline.subtitle ? (
          <p className="mt-1 text-control text-ink-3" dir="auto">
            {outline.subtitle}
          </p>
        ) : null}
      </header>
      {outline.sections.map((section) => {
        const raw = run.sections?.[section.id] ?? "";
        // the failed section's gap placeholder is the server's machine
        // line, not report prose -- the localized failure note takes its
        // place (partial streamed text stands as written)
        const isGap = section.status === "failed" && raw.trim() === GAP_PLACEHOLDER;
        const text = isGap ? "" : raw;
        // a PENDING section renders NOTHING in the document body -- its
        // existence is the TOC's hollow dot; a bare heading column would
        // read as empty chapters while the report streams.  A FAILED one
        // renders its heading + the failure note -- the rewrite chip's
        // home.
        if (section.status === "pending" && !text) {
          return null;
        }
        const writing = section.status === "writing";
        const think = run.sectionThink?.[section.id] ?? "";
        return (
          <section className="scroll-mt-20" id={anchorId(section.id)} key={section.id}>
            <h2
              className="mt-6 flex items-center gap-2 text-[1.5em] font-semibold tracking-tight text-ink first:mt-0"
              dir="auto"
            >
              {section.status === "writing" ? (
                <LoaderCircle aria-hidden="true" className="size-3.5 shrink-0 animate-spin text-accent" />
              ) : section.status === "failed" ? (
                <CircleAlert aria-hidden="true" className="size-3.5 shrink-0 text-warning" />
              ) : null}
              {section.title}
            </h2>
            {/* the section's retained reasoning: live while it writes,
                folded after -- the body below is the report prose */}
            <SectionThink active={writing && !text.trim()} text={think} />
            {text ? (
              <MarkdownAnswer
                figureLightbox
                galleries={run.galleries}
                markdown={citeToLinks(holdBackTail(text, settled), citationMap)}
                meta={citedMeta}
                onCite={onCiteLocal}
                settled={settled}
              />
            ) : writing ? (
              // the bars fill the wait only while there is NO reasoning to
              // show -- once the think line streams, it IS the liveness
              think.trim() ? null : (
                <div aria-hidden="true" className="mt-2 space-y-2">
                  <div className="h-3 w-full animate-pulse rounded bg-surface-2/70" />
                  <div className="h-3 w-4/5 animate-pulse rounded bg-surface-2/70" />
                  <div className="h-3 w-3/5 animate-pulse rounded bg-surface-2/70" />
                </div>
              )
            ) : null}
          </section>
        );
      })}
      {/* the filing postmark (DESIGN.md §7 .paper-postmark): the report is
          a delivered document — date + label, real meta (not aria-hidden),
          in flow so it never overlaps text at any width and prints with
          the paper (export/print contract) */}
      {settled && stampDate ? (
        <p className="paper-postmark mt-10 ms-auto size-24 rotate-12 text-ink-3">
          {/* negative end margin cancels the tracking's trailing gap, so the
              stamp text optically centers in the ring (same as the blog's
              SEALED postmark) */}
          <span className="-me-[0.14em] font-mono text-micro leading-none tracking-[0.14em] tabular-nums">
            {stampDate}
          </span>
          <span className="-me-[0.22em] font-mono text-[8px] leading-none tracking-[0.22em] uppercase">
            {t("ai_report_stamp_label")}
          </span>
        </p>
      ) : null}
    </div>
  );
}
