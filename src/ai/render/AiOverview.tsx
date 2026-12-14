// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// KaTeX typography for the math pipeline (lazy-loaded plugins, css is small
// enough to ride the results stylesheet; the woff2 fonts load on demand)
import "katex/dist/katex.min.css";

import { TipTapEditor } from "@hezhijie0327/zjdesign/editor";
import { Tape } from "@hezhijie0327/zjdesign/paper";
import { ArrowUp, Brain, ChevronDown, Copy, FileText, LoaderCircle, RefreshCw, Search, Sparkles } from "lucide-react";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { Collapse } from "../../components/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { holdBackTail } from "../../markdown/index.ts";
import { CallRow, type CallRowStatus, PingDot, RunHeader } from "../../matter/index.ts";
import { CARD_FLAT, CHIP_ACCENT, CHIP_BTN, cn, META_TOGGLE } from "../../styles/index.ts";
import { TOOL_VIEWS } from "../calls/registry.ts";
import type { ToolView } from "../calls/types.ts";
import { citeToLinks } from "../citations.ts";
import { useCopyToast } from "../copy.ts";
import { buildAnswerMarkdown } from "../export.ts";
import type { AiHost } from "../host.ts";
import { threadUrl } from "../host.ts";
import { AiRunFooter } from "./AiRunFooter.tsx";
import { type AiSourceMeta, extractRunMeta, splitAnswerStream } from "./aiOverview.ts";
import { MarkdownAnswer } from "./MarkdownAnswer.tsx";
import { ThinkScroll } from "./ThinkScroll.tsx";
import type { OverviewPhase, OverviewState } from "./useOverview.ts";

/**
 * The whole-page AI Overview.  The server puts an {@link AiCapability}
 * into the page-data globals only when the feature is configured;
 * ResultsPage hosts the state (`useOverview`) and renders the entry in the
 * results meta row (`OverviewTrigger`) plus the answer card at the top of
 * the answers area (`OverviewCard`).  The stream is plain text: the model's
 * reasoning arrives wrapped in <think>...</think> (rendered as a block that
 * is expanded live while the reasoning streams and folds once the answer
 * starts, height-capped and tail-following inside), the answer is markdown
 * (GFM) rendered through react-markdown with [n] citations rewritten into
 * `#ref-n` links that the `a` override turns into favicon-domain chips
 * which click-jump to the matching result row.  The LLM call happens on
 * click only; before the first streamed byte errors answer as clean HTTP
 * statuses (403 / 422 / 502) — the 502 body carries the upstream reason,
 * which the card renders under its failed label.
 */

/** Meta-row entry (the 12px toggle tier of "found N results · took X s").
 *  The chevron is a DISCLOSURE affordance and only renders when there is
 *  content behind it (hasContent — the streamed text non-empty): a
 *  not-yet-generated or failed overview reads as a plain action button
 *  ("generate"), not as an expandable section. */
export function OverviewTrigger({
  phase,
  open,
  hasContent,
  onToggle,
}: {
  phase: OverviewPhase;
  /** the card's visibility — the trigger is its disclosure */
  open: boolean;
  /** the overview's streamed text is non-empty (the disclosure's payload) */
  hasContent: boolean;
  onToggle: () => void;
}) {
  const t = useZjT();
  return (
    <button
      aria-controls={hasContent ? "ai-answer-card" : undefined}
      aria-expanded={hasContent ? open : undefined}
      className={`${META_TOGGLE} text-xs`}
      onClick={onToggle}
      type="button"
    >
      <Sparkles className="size-3 shrink-0" />
      {phase === "streaming"
        ? t("ai_overview_running")
        : phase === "error"
          ? t("ai_overview_failed")
          : t("ai_overview")}
      {hasContent ? <ChevronDown className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} /> : null}
    </button>
  );
}

/** Header-sized copy chip: the shared useCopyToast path in an icon chip. */
function CopyChip({ value }: { value: string }) {
  const t = useZjT();
  const copyToast = useCopyToast();
  return (
    <button
      aria-label={t("copy")}
      className={cn(CHIP_BTN, "shrink-0 bg-surface-2")}
      onClick={() => {
        copyToast(value);
      }}
      title={t("copy")}
      type="button"
    >
      <Copy className="size-3.5" />
    </button>
  );
}

/** The Quick Answer card at the top of the answers area — the answer
    system, condensed: the SAME MarkdownAnswer document (citation chips,
    KaTeX, mermaid), run footer and think block as the AI search run, on
    the family card ground (`border-line bg-surface`) under the shared
    RunHeader — accent stays punctuation (icon, bullets, citation chips),
    not fill.  The reasoning renders as a block expanded live while the
    model thinks and folded once the answer starts (Google behaviour); a
    settled overview renders IN FULL — the meta-row trigger above is the
    card's only fold, no in-card reveal.  The header's refresh chip
    re-runs the question. */
export function OverviewCard({
  host,
  state,
  sourceMeta = [],
  onCite,
  q,
  renderFollowup,
}: {
  state: OverviewState;
  /** favicon + domain + title per result, in citation order (position = [n]) */
  sourceMeta?: AiSourceMeta[];
  onCite?: (index: number) => void;
  /** the page query -- enables the deep-report upgrade action */
  q?: string;
  /** the host seam for the composer's thread hop and the deep-report
   *  upgrade: absent = the actions degrade to plain navigations */
  host?: Pick<AiHost, "navigate" | "search">;
  /** The host-rendered follow-up composer (the AI takeover's full one:
   *  toolbar editor + research depth + attachments).  Receives the ONE
   *  submit callback that performs the sessionStorage hand-off ({q,
   *  thread, mode?, attachments?}) and the thread hop; the host thread
   *  page consumes the hand-off as its first follow-up.  Absent = the
   *  built-in simple box (a bare editor + a submit disc). */
  renderFollowup?: (submit: (q: string, mode?: string, attachments?: unknown[]) => void) => ReactNode;
}) {
  const t = useZjT();
  const [thinkForced, setThinkForced] = useState<boolean | null>(null);
  // the follow-up composer's draft
  const [followup, setFollowup] = useState("");
  // the compact process list's manual override
  const [processForced, setProcessForced] = useState<boolean | null>(null);
  // a regenerate / new query starts a fresh run: drop the manual fold so
  // the new run's reasoning follows the auto behaviour again
  useEffect(() => {
    if (state.phase === "streaming") {
      setThinkForced(null);
    }
  }, [state.phase]);
  // the raw-text stream's trailing meta sentinel (finish + usage + model)
  // is stripped before anything renders and surfaces as the run footer
  const { meta, text: bareText } = extractRunMeta(state.text);
  const { think, answer, thinking } = splitAnswerStream(bareText);
  const hasThink = think.trim().length > 0;
  const hasAnswer = answer.trim().length > 0;
  const streaming = state.phase === "streaming";
  // the reasoning block is expanded live while the model thinks and folds
  // once the answer starts arriving so the result takes over (manual
  // override wins)
  const thinkOpen = thinkForced ?? (thinking && !hasAnswer);
  const processOpen = processForced ?? (streaming && !hasAnswer);
  // a finished stream with neither answer nor reasoning content is a
  // failure; a user stop keeps the partial content without an error label
  const failed = state.phase === "error" || (state.phase === "done" && !hasAnswer && !hasThink);

  const markdown = useMemo(() => citeToLinks(holdBackTail(answer, !streaming)), [answer, streaming]);

  // the follow-up's ONE submit: the question rides the AI search with THIS
  // answer as the conversation's opening history -- a sessionStorage
  // hand-off survives the navigation (the staged attachments' exact
  // channel) and the takeover thread's first follow-up consumes it.  The
  // hand-off also carries the composer's mode/attachments picks (the
  // host's full composer); a quota failure drops them -- the question
  // itself must never die with the payload.
  const submitFollowup = (question: string, mode?: string, attachments?: unknown[]) => {
    const trimmed = question.trim();
    if (!trimmed) {
      return;
    }
    try {
      window.sessionStorage.setItem(
        "zjs-overview-thread",
        JSON.stringify({ q: trimmed, thread: state.threadId, mode, attachments }),
      );
    } catch {
      window.sessionStorage.setItem(
        "zjs-overview-thread",
        JSON.stringify({ q: trimmed, thread: state.threadId, mode }),
      );
    }
    host?.navigate(threadUrl(state.threadId));
  };

  return (
    // the family pinned-card language (DESIGN.md §7, ZJBlog's ProjectCard):
    // one tape corner over the card's top edge -- the tape is a SIBLING of
    // the card (§7 physics) and print-hidden (the printed answer keeps its
    // box, loses the tape).  The card itself sits STRAIGHT: content cards
    // leave the micro-tilt to the notice papers (a tilted reading surface
    // reads as a rendering glitch, the owner's call 2026-12).
    // The scroll target id lives on the wrapper (same geometry)
    <div className="relative" id="ai-answer-card">
      <Tape className="zjs-print-hide w-20 bg-accent-soft/60" seed={q ?? "ai-overview"} />
      <div className={cn(CARD_FLAT, "animate-fade-up p-4")}>
        {/* the family run header (the run rail cards' grammar): the answer
            system's own title row -- the bespoke accent disc is gone, the
            card speaks the same furniture as every run-rail section */}
        <RunHeader
          className="zjs-print-hide"
          icon={Sparkles}
          title={t("ai_overview")}
          trailing={
            !streaming ? (
              <div className="ms-auto flex shrink-0 items-center gap-1.5">
                <button
                  aria-label={t("regenerate")}
                  className={cn(CHIP_BTN, "shrink-0 bg-surface-2")}
                  onClick={() => {
                    state.regenerate();
                  }}
                  title={t("regenerate")}
                  type="button"
                >
                  <RefreshCw className="size-3.5" />
                </button>
                {state.phase === "done" && hasAnswer ? (
                  <CopyChip
                    value={buildAnswerMarkdown(
                      q || t("ai_overview"),
                      answer.trim(),
                      sourceMeta
                        .filter((source) => Number.isInteger(source.n))
                        .map((source) => ({ n: source.n as number, title: source.t, url: source.u })),
                      { sources: t("knowledge_inspector_sources") },
                    )}
                  />
                ) : null}
                {state.phase === "done" && hasAnswer && q ? (
                  <button
                    aria-label={t("ai_deep_report")}
                    className={cn(CHIP_BTN, "shrink-0 bg-surface-2")}
                    onClick={() => {
                      void host?.search({ q, ai: true, mode: "report" });
                    }}
                    title={t("ai_deep_report")}
                    type="button"
                  >
                    <FileText className="size-3.5" />
                  </button>
                ) : null}
                {/* downloads (MD/PDF) live in the knowledge base's inspector
                  ONLY -- the answer surfaces stay read-and-ask */}
              </div>
            ) : null
          }
        />
        {state.steps.length > 0 ? (
          <div className="zjs-print-hide mt-2">
            <button
              aria-expanded={processOpen}
              className={`${META_TOGGLE} text-xs`}
              onClick={() => {
                setProcessForced(!processOpen);
              }}
              type="button"
            >
              <Search className="size-3 shrink-0" />
              {t("ai_overview_process")}
              {/* the settled/total counter on the mono chip; the live ping
                  rides beside it while the research is still running */}
              <span className="font-mono text-micro tabular-nums text-ink-3">
                {state.steps.filter((step) => step.status === "done").length}/{state.steps.length}
              </span>
              {streaming && !hasAnswer ? <PingDot live={true} /> : null}
              <ChevronDown className={`size-3.5 transition-transform ${processOpen ? "rotate-180" : ""}`} />
            </button>
            <Collapse className={processOpen ? "mt-1" : ""} open={processOpen}>
              {/* the research record on the run's own ground (the AI search
                  research box: rounded-xl bg-surface-2/40 p-1.5) -- every row
                  rides the shared CallRow skeleton (status mark + tool glyph
                  + label), the SAME row language the takeover's research
                  timeline draws; the bespoke spine is gone */}
              <div className="rounded-xl bg-surface-2/40 p-1.5">
                {state.steps.map((step) => {
                  // the settled-but-never-settled step: a stream that died
                  // leaves pending rows -- the interrupted minus, never a
                  // frozen spinner
                  const status: CallRowStatus =
                    step.status === "done"
                      ? "ok"
                      : step.status === "error"
                        ? "error"
                        : step.status === "missed" || !streaming
                          ? "interrupted"
                          : "pending";
                  // same icon = same concept: the tool views' own glyphs
                  const view = (TOOL_VIEWS as Partial<Record<string, ToolView>>)[step.tool];
                  const Glyph = view?.Icon ?? Search;
                  return (
                    <CallRow
                      icon={<Glyph aria-hidden="true" className="size-3 shrink-0" />}
                      key={step.id}
                      label={step.label}
                      status={status}
                    />
                  );
                })}
              </div>
            </Collapse>
          </div>
        ) : null}
        {hasThink ? (
          <div className="zjs-print-hide mt-2">
            <button
              aria-expanded={thinkOpen}
              className={`${META_TOGGLE} text-xs`}
              onClick={() => {
                setThinkForced(!thinkOpen);
              }}
              type="button"
            >
              <Brain className="size-3 shrink-0" />
              {t("ai_thinking")}
              <ChevronDown className={`size-3.5 transition-transform ${thinkOpen ? "rotate-180" : ""}`} />
            </button>
            <Collapse className={thinkOpen ? "mt-1" : ""} open={thinkOpen}>
              <ThinkScroll active={streaming && !hasAnswer} text={think} />
            </Collapse>
          </div>
        ) : null}
        {/* mt-2 unconditionally: without it a no-thinking answer sits flush
          under the header row (the thinking header carries the same margin,
          so both paths share the rhythm) */}
        {hasAnswer ? (
          // the long-form reading RECIPE on the results page's regular
          // body tier: the same shared MD document on the overview's
          // proportional root (.zjs-prose-overview — the 17px band scaled
          // by 14/17, so the tier ratio holds at every width) -- the
          // em-based recipe (headings/tables/code) scales the whole thing
          // proportionally, and the overview sits IN the snippet
          // column instead of towering over it.  THE CARD GROWS WITH THE
          // STREAM (owner's call): the answer's own height at every
          // moment, no preview cap, no settle snap -- Google's overview
          // behaviour.  (The old max-h preview box pushed the results
          // down on every delta OR capped the card -- both halves of that
          // trade were rejected.)  The meta-row trigger above remains the
          // card's only fold.
          <div className="zjs-answer-body zjs-prose-overview mt-2 text-ink">
            <MarkdownAnswer
              figureLightbox
              markdown={markdown}
              meta={sourceMeta}
              onCite={onCite}
              settled={state.phase === "done"}
            />
            {state.phase === "done" ? (
              <>
                {/* the run's meta line rides under the answer */}
                {!failed && meta ? (
                  <div className="mt-2">
                    <AiRunFooter finish={meta.finish ?? null} model={meta.model ?? null} usage={meta.usage ?? null} />
                  </div>
                ) : null}
                {/* the follow-up sits under the settled answer (the
                    reader's "read, then ask" flow); submitFollowup hands
                    off to the thread page.  renderFollowup swaps the
                    built-in simple box for the host's full composer. */}
                {state.phase === "done" && q ? (
                  renderFollowup ? (
                    <div className="zjs-print-hide mt-3">{renderFollowup(submitFollowup)}</div>
                  ) : (
                    <form
                      className="zjs-print-hide mt-3"
                      onSubmit={(event) => {
                        event.preventDefault();
                        submitFollowup(followup);
                        setFollowup("");
                      }}
                    >
                      {/* the follow-up speaks the hero ask-card's shape (the
                          AI takeover's praised composer): the FORM is the box
                          (rounded-2xl, focus warms the border), the editor
                          loses its own chrome inside it, and the bottom row
                          hosts the circular submit right -- the toolbar and
                          the live-rendered draft ride the editor unchanged.
                          Enter sends (IME composition owns Enter),
                          Shift+Enter a newline. */}
                      <div
                        className={cn(
                          CARD_FLAT,
                          "zjs-print-hide mt-2 p-3 transition-colors focus-within:border-accent",
                        )}
                      >
                        <TipTapEditor
                          className="rounded-none border-0 focus-within:border-transparent"
                          editableProps={{
                            onKeyDown: (event) => {
                              if (event.nativeEvent.isComposing || event.key !== "Enter" || event.shiftKey) {
                                return;
                              }
                              event.preventDefault();
                              const question = followup.trim();
                              if (!question) {
                                return;
                              }
                              submitFollowup(question);
                              setFollowup("");
                            },
                          }}
                          label={t("ai_followup_placeholder")}
                          maxHeight="12rem"
                          onChange={setFollowup}
                          placeholder={t("ai_followup_placeholder")}
                          toolbar={false}
                          value={followup}
                        />
                        <div className="flex items-center justify-end">
                          <button
                            aria-label={t("ai_followup_action")}
                            className="grid size-8 place-items-center rounded-full bg-accent-strong text-accent-contrast transition-colors hover:bg-accent-strong-hover disabled:pointer-events-none disabled:opacity-40"
                            disabled={!followup.trim()}
                            title={t("ai_followup_action")}
                            type="submit"
                          >
                            <ArrowUp aria-hidden="true" className="size-4" />
                          </button>
                        </div>
                      </div>
                    </form>
                  )
                ) : null}
              </>
            ) : null}
          </div>
        ) : streaming && !hasThink ? (
          // the writer's silence cover: the run section's own write-turn
          // line (spinner + text) -- the same grammar, not a bespoke wait
          <p className="mt-2 flex items-center gap-1.5 text-xs text-ink-3">
            <LoaderCircle aria-hidden="true" className="size-3 shrink-0 animate-spin" />
            {t("ai_overview_running")}
          </p>
        ) : null}
        {failed ? (
          // the family failure notice (DESIGN.md §7, the run section's own
          // failed box): a torn note pinned by one tape corner, the retry
          // riding it -- the same materials, condensed to the card
          <div className="relative mt-2 -rotate-[0.35deg]">
            <Tape className="zjs-print-hide w-16 bg-accent-soft/60" corner="start" seed={q ?? "ai-overview-failed"} />
            <div className="paper-note px-4 py-3 text-xs text-danger">
              <p className="font-medium">{t("ai_overview_failed")}</p>
              {state.error ? (
                // the transport's own reason (HTTP status + upstream message),
                // truncated server-side — a broken endpoint must be readable
                <p className="mt-1 break-words text-danger/80" dir="auto">
                  {state.error}
                </p>
              ) : null}
              {/* a transient failure (gateway hiccup, rate limit) is worth one
                click to re-run -- the retry re-asks the SAME question */}
              <button
                className={`mt-2 ${CHIP_ACCENT}`}
                onClick={() => {
                  state.regenerate();
                }}
                type="button"
              >
                <RefreshCw aria-hidden="true" className="size-3.5" />
                {t("regenerate")}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
