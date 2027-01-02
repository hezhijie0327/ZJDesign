// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Archive, BookMarked, BookOpen, Bot as BotGlyph } from "lucide-react";
import { useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { Skeleton } from "../../atoms/Skeleton/Skeleton.tsx";
import { CapList } from "../../elements/CapList/CapList.tsx";
import { Citation } from "../../elements/Citation/Citation.tsx";
import { asAiTranslate, useZjT } from "../../i18n/context.tsx";
import { escapeHtml } from "../../lib/escapeHtml.ts";
import { prettyPartsOf } from "../../lib/url.ts";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import type { AnswerSurfaceData } from "../../results/answers/AnswerSurface.tsx";
import { DirectAnswerCard } from "../../results/answers/DirectAnswerCard.tsx";
import { DefaultCard } from "../../results/cards/DefaultCard.tsx";
import type { GlobalData, ResultItem } from "../../results/types.ts";
import { cn } from "../../styles/cn.ts";
import { CHIP_OUTLINE_SM, CHIP_OUTLINE_SM_ACTIVE, CHIP_OUTLINE_SM_IDLE } from "../../styles/fragments.ts";
import type { AiSearchSource } from "../types.ts";

/**
 * The AI Search sources section (Vane's MessageSources): source cards over the
 * SHARED `DefaultCard` (the canonical text result card — same favicon/address,
 * title, 2-line `Snippet` with `reserveSpace={false}`, score/engines `EnginesLine`,
 * media toggle and thumbnail anatomy as SERP and knowledge source cards). Cards
 * wrap in `rounded-card` carrying `data-ai-n` / `data-ai-cited` for host citation
 * locate/scroll and the host's `[data-ai-cited]` outline hook. The list reads
 * NUMBER order ([1] -> [N]) and caps at four cards (cap-and-expand).
 */

/** Default link/doi config for source cards (links open in a new tab like the classic source rail). */
const SOURCE_CARD_GLOBALS = {
  results_on_new_tab: true,
  doi_resolver: "https://doi.org",
} as GlobalData;

/** Adapt an `AiSearchSource` wire row onto the canonical `ResultItem` contract `DefaultCard` consumes. */
function sourceToResultItem(source: AiSearchSource): ResultItem {
  const parts = source.url ? prettyPartsOf(source.url) : [];
  const address = parts.length > 0 ? [parts.join(" › ")] : source.netloc ? [source.netloc] : [];
  return {
    template: (source.template || "default").replace(/\.html$/, ""),
    url: source.url,
    title_html: escapeHtml(source.title),
    title_text: source.title,
    content_html: escapeHtml(source.content ?? ""),
    content_text: source.content ?? "",
    engines: source.engines ?? [],
    category: source.category ?? "general",
    priority: "",
    score: source.score,
    netloc: source.netloc,
    favicon: source.favicon,
    pretty_url: address,
    published_date: source.published_date,
    author: source.author,
    views: source.views,
    length_display: source.length_display,
    length_seconds: source.length_seconds,
    metadata: source.metadata,
    thumbnail: source.img,
    iframe_src: source.iframe_src,
    audio_src: source.audio_src,
  };
}

function SourceCard({
  cited,
  source,
  answer,
}: {
  cited: boolean;
  source: AiSearchSource;
  /** the lane entry's resolved structured payload (the call's
      direct_answers[slot]) -- the card draws the ORIGINAL answer card
      (same component, same style, every value: a weather card keeps its
      forecast days, a quote its chart), never a reduced variant */
  answer?: AnswerSurfaceData;
}) {
  const t = useZjT();
  // DIRECT ANSWER lane: the structured panel itself IS the card (no page url,
  // no duplicate raw-sentence title above the widget) inside the shared
  // DirectAnswerCard frame — the same card the search_web fold draws.
  if (source.kind === "answer") {
    const panel: AnswerSurfaceData = answer ?? { text: source.content || source.title };
    // The wrapper owns `rounded-card` because the host's `[data-ai-cited]`
    // dashed outline is drawn on THIS box — without a radius the outline
    // would be square around the rounded DirectAnswerCard.
    return (
      <div className="group relative rounded-card" data-ai-cited={cited || undefined} data-ai-n={source.n}>
        <DirectAnswerCard
          answer={{ ...panel, engine: panel.engine ?? source.engines?.[0] }}
          compact
          trailing={<span className="font-mono text-xs tabular-nums text-ink-3">#{source.n}</span>}
        />
      </div>
    );
  }
  const urlTrailing = (
    <>
      {source.crawled ? (
        <span
          aria-label={t("ai_source_crawled")}
          className="inline-flex size-4 items-center justify-center rounded-full bg-accent-soft text-accent"
          role="img"
          title={t("ai_source_crawled")}
        >
          <BookOpen aria-hidden="true" className="size-2.5" />
        </span>
      ) : source.history ? (
        <span
          aria-label={t("ai_source_history")}
          className="inline-flex size-4 items-center justify-center rounded-full bg-surface text-ink-3 ring-1 ring-line"
          role="img"
          title={t("ai_source_history")}
        >
          <BookMarked aria-hidden="true" className="size-2.5" />
        </span>
      ) : source.pastRefs ? (
        <span
          className="inline-flex items-center gap-0.5 font-mono tabular-nums text-ink-3"
          title={t("knowledge_source_refs", { n: String(source.pastRefs) })}
        >
          <Archive aria-hidden="true" className="size-3" />
          {source.pastRefs}×
        </span>
      ) : null}
      {source.browser ? (
        <span aria-label={t("ai_search_sources")} className="inline-flex size-4 items-center text-accent" role="img">
          <BotGlyph aria-hidden="true" className="size-3" />
        </span>
      ) : null}
      <Citation className="shrink-0" n={source.n} />
    </>
  );
  return (
    <div className="group relative rounded-card" data-ai-cited={cited || undefined} data-ai-n={source.n}>
      <DefaultCard globals={SOURCE_CARD_GLOBALS} result={sourceToResultItem(source)} urlTrailing={urlTrailing} />
    </div>
  );
}

const RAIL_CAP = 4;
/** The rail list's default footprint: sources [1] - [4]. */

type SourceFilter = "cited" | "crawled" | "all";

export function AiSearchSources({
  cited,
  sources,
  expanded,
  locateN = null,
  answers,
  onFilter,
  onToggleExpanded,
}: {
  sources: AiSearchSource[];
  /** the [n] numbers the ANSWER cites -- those cards wear the dashed
      frame (the AI Overview's own cited-source marking) */
  cited: Set<number>;
  /** the answer lanes' structured payloads keyed by source [n] (the
      host joins each lane entry back to its call's direct_answers[slot]);
      absent = the text-line fallback (old records) */
  answers?: ReadonlyMap<number, AnswerSurfaceData>;
  /** CONTROLLED cap state (the parent expands it on a citation click and
      may clear it when the user folds the list again) */
  expanded: boolean;
  /** the pending citation-locate target: a card the active filter would
      HIDE forces the full list -- the filter must never eat a citation
      (the cap's rule), so the scroll always finds its card */
  locateN?: number | null;
  /** a filter chip was picked: the reader's own choice drops the forced
      list (the host clears the locate target) */
  onFilter?: () => void;
  onToggleExpanded: (next: boolean) => void;
}) {
  const t = asAiTranslate(useZjT());
  const [filter, setFilter] = useState<SourceFilter>("cited");
  if (sources.length === 0) {
    return null;
  }
  const citedCount = sources.reduce((sum, s) => sum + (cited.has(s.n) ? 1 : 0), 0);
  const crawledCount = sources.reduce((sum, s) => sum + (s.crawled ? 1 : 0), 0);
  // the selected filter yielding ZERO sources falls back to the full list
  // (a direct answer cites nothing -- an empty default would read as a bug)
  const filtered = sources.filter((s) =>
    filter === "cited" ? cited.has(s.n) : filter === "crawled" ? s.crawled : true,
  );
  const hidesTarget = locateN !== null && !filtered.some((s) => s.n === locateN);
  const effective: SourceFilter = filter !== "all" && (filtered.length === 0 || hidesTarget) ? "all" : filter;
  const list = effective === "all" ? sources : filtered;
  const chips: Array<{ id: SourceFilter; label: string; count: number }> = [
    { id: "cited", label: t("ai_sources_filter_cited"), count: citedCount },
    { id: "crawled", label: t("ai_sources_filter_crawled"), count: crawledCount },
    { id: "all", label: t("ai_sources_filter_all"), count: sources.length },
  ];
  return (
    <section aria-label={t("ai_search_sources")} className="@container mb-5 w-full min-w-0">
      <RunHeader count={list.length} icon={BookOpen} title={t("ai_search_sources")} />
      <div className="mt-2 flex items-center gap-1.5 px-1">
        {chips.map((chip) => (
          <Button
            aria-pressed={effective === chip.id}
            className={cn(CHIP_OUTLINE_SM, effective === chip.id ? CHIP_OUTLINE_SM_ACTIVE : CHIP_OUTLINE_SM_IDLE)}
            key={chip.id}
            onClick={() => {
              onFilter?.();
              setFilter(chip.id);
            }}
            variant="bare"
          >
            {chip.label} <span className="font-mono tabular-nums">{chip.count}</span>
          </Button>
        ))}
      </div>
      <CapList
        cap={RAIL_CAP}
        expanded={expanded}
        headClassName="mt-2.5 flex flex-col gap-3 px-1"
        items={list}
        onToggle={onToggleExpanded}
        renderItem={(source: AiSearchSource) => (
          <SourceCard answer={answers?.get(source.n)} cited={cited.has(source.n)} key={source.n} source={source} />
        )}
        tailClassName="mt-3 flex flex-col gap-3 px-1"
      />
    </section>
  );
}

/** Streaming placeholder: four source-card ghosts on the compact `DefaultCard`
    tracks (`@container mb-5` section, `RunHeader` + count slot, 24px filter-chip
    row, `mt-2.5 gap-3 px-1` CapList rhythm, natural-height `p-3` `CARD_FLAT` card
    shells with URL / title / `3.25em` 2-line snippet + fixed 24px `Snippet chipToggle`
    slot / 20px engines pill bars — matching real card heights without `min-h` floors). */
export function AiSearchSourcesSkeleton() {
  const t = asAiTranslate(useZjT());
  return (
    <section aria-busy="true" aria-label={t("ai_search_sources")} className="@container mb-5 w-full min-w-0">
      <RunHeader icon={BookOpen} title={t("ai_search_sources")} trailing={<Skeleton className="h-4 w-3 rounded" />} />
      <div className="mt-2 flex items-center gap-1.5 px-1">
        <Skeleton className="h-6 w-14 rounded-full" />
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-12 rounded-full" />
      </div>
      <div className="mt-2.5 flex flex-col gap-3 px-1">
        {[0, 1, 2, 3].map((i) => (
          <div className="flex flex-col rounded-card border border-line bg-surface p-3" key={i}>
            <div className="flex h-4 items-center justify-between gap-2">
              <Skeleton className="h-4 w-40 max-w-full rounded" />
              <Skeleton className="size-4 shrink-0 rounded" />
            </div>
            <Skeleton className="mt-1 h-6 w-3/4 rounded" />
            <Skeleton className="mt-1.5 h-[3.25em] w-full rounded text-sm" />
            <div className="mt-0.5 flex h-6 items-center">
              <Skeleton className="h-5 w-14 rounded-full" />
            </div>
            <div className="mt-1.5 flex h-5 items-center gap-2">
              <Skeleton className="h-5 w-12 rounded-full" />
              <Skeleton className="h-5 w-20 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
