import { ArrowUp, Brain, ChevronDown, RefreshCw, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { Spinner } from "../../atoms/Spinner/Spinner.tsx";
import { Collapse } from "../../elements/Collapse/Collapse.tsx";
import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { SearchBox } from "../../elements/SearchBox/SearchBox.tsx";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { useShimmerRef, useStreamRollRef } from "../../hooks/useStreamEffects.ts";
import { asAiTranslate, useZjT } from "../../i18n/context.tsx";
import { buildAnswerMarkdown } from "../../lib/resultExport.ts";
import { getLatestReasoningLine } from "../../lib/thinkLine.ts";
import { hostnameOf } from "../../lib/url.ts";
import type { CallRowStatus } from "../../matter/run/CallRow.tsx";
import { PingDot } from "../../matter/run/PingDot.tsx";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import { RunProcess } from "../../matter/run/RunProcess.tsx";
import { ThinkPane } from "../../matter/run/ThinkPane.tsx";
import { PrintButton } from "../../print/PrintButton.tsx";
import { cn } from "../../styles/cn.ts";
import { ALERT_DANGER, META_TOGGLE, PAPER_CARD, SHIMMER_TEXT, STREAM_ROLL } from "../../styles/fragments.ts";
import { TOOL_VIEWS } from "../calls/registry.ts";
import { ToolCallRow } from "../calls/ToolCallRow.tsx";
import { citeToLinks } from "../citations.ts";
import type { AiHost } from "../host.ts";
import type { AiSearchCall } from "../types.ts";
import { AiRunFooter } from "./AiRunFooter.tsx";
import type { AiSourceMeta } from "./aiOverview.ts";
import { extractRunMeta, splitAnswerStream } from "./aiOverview.ts";
import { MarkdownAnswer } from "./MarkdownAnswer.tsx";
import { markdownComponents } from "./markdownComponents.tsx";
import type { OverviewState } from "./overviewTypes.ts";

export interface OverviewCardProps {
  state: OverviewState;
  sourceMeta?: AiSourceMeta[];
  onCite?: (index: number) => void;
  q?: string;
  /** The paper's brand wordmark + filename prefix for the print action
   *  ("ZJSearch") — the host's instance name, like every printDocument call */
  brand?: string;
  host?: Pick<AiHost, "followupThread">;
  renderFollowup?: (submit: (q: string, mode?: string, attachments?: unknown[]) => void) => ReactNode;
}

/** The Quick Answer card on straight `PAPER_CARD` stock: canonical
 *  `RunProcess` + `ToolCallRow` tool steps (honoring `TOOL_VIEWS` icon/label/
 *  metric/body), shared thinking fold on `ThinkPane` (latest-line preview only
 *  while `thinkLive` and manually folded — settled `chat.thought` shows label
 *  only, matching `ThinkBlock`; shimmer gated on live + motion), `MarkdownAnswer` stream and TipTap `SearchBox variant="field"`
 *  plain-text follow-up input (IME-guarded Enter submit, `useId` id). */
export function OverviewCard({ host, state, sourceMeta = [], onCite, q, brand, renderFollowup }: OverviewCardProps) {
  const t = useZjT();
  const aiT = useMemo(() => asAiTranslate(t), [t]);
  const motionAllowed = useMotionAllowed();
  const followupId = useId();
  const [thinkForced, setThinkForced] = useState<boolean | null>(null);
  const [followup, setFollowup] = useState("");
  const [processForced, setProcessForced] = useState<boolean | null>(null);
  useEffect(() => {
    if (state.phase === "streaming") {
      setThinkForced(null);
    }
  }, [state.phase]);

  const { meta, text: bareText } = extractRunMeta(state.text);
  const { think, answer, thinking } = splitAnswerStream(bareText);
  const hasThink = think.trim().length > 0;
  const hasAnswer = answer.trim().length > 0;
  const streaming = state.phase === "streaming";
  const thinkLive = streaming && thinking && !hasAnswer;
  const thinkOpen = thinkForced ?? thinkLive;
  const thinkPreview = thinkLive && !thinkOpen ? getLatestReasoningLine(think) : "";
  const thinkShimmerRef = useShimmerRef(thinkLive && motionAllowed);
  const previewRollRef = useStreamRollRef(motionAllowed);
  const processOpen = processForced ?? (streaming && !hasAnswer);
  const failed = state.phase === "error" || (state.phase === "done" && !hasAnswer && !hasThink);

  const markdown = useMemo(() => citeToLinks(answer), [answer]);
  const thinkComponents = useMemo(
    () => markdownComponents(sourceMeta, onCite, state.phase !== "streaming", false),
    [sourceMeta, onCite, state.phase],
  );
  // the print action's sources tail: the CITED set in the body's own [n]
  // numbers -- the paper's chips and its tail rows agree 1:1
  const printSources = useMemo(
    () =>
      sourceMeta
        .filter((source): source is AiSourceMeta & { n: number; t: string; u: string } => Number.isInteger(source.n))
        .map((source) => ({ n: source.n, netloc: source.domain || hostnameOf(source.u), title: source.t })),
    [sourceMeta],
  );
  const answerBodyRef = useRef<HTMLDivElement | null>(null);

  const submitFollowup = (question: string, mode?: string, attachments?: unknown[]) => {
    const trimmed = question.trim();
    if (!trimmed) {
      return;
    }
    host?.followupThread(state.threadId, { q: trimmed, mode, attachments });
  };

  const submitDraft = () => {
    const question = followup.trim();
    if (!question) return;
    submitFollowup(question);
    setFollowup("");
  };

  const stepDone = state.steps.filter((step) => step.status === "done").length;

  return (
    <div className="relative" id="ai-answer-card">
      <div className={cn(PAPER_CARD, "p-4")}>
        <RunHeader
          className="zjs-print-hide"
          headingLevel={2}
          icon={Sparkles}
          title={t("ai_overview")}
          trailing={
            !streaming ? (
              <div className="ms-auto flex shrink-0 items-center gap-1.5">
                <IconButton label={t("regenerate")} onClick={() => state.regenerate()} size="sm">
                  <RefreshCw aria-hidden="true" className="size-3.5" />
                </IconButton>
                {state.phase === "done" && hasAnswer ? (
                  <>
                    <CopyButton
                      className="shrink-0"
                      feedback="toast"
                      size="sm"
                      value={buildAnswerMarkdown(
                        q || t("ai_overview"),
                        answer.trim(),
                        sourceMeta
                          .filter((source): source is AiSourceMeta & { n: number } => Number.isInteger(source.n))
                          .map((source) => ({ n: source.n, title: source.t, url: source.u })),
                        { sources: t("knowledge_inspector_sources") },
                      )}
                    />
                    {/* the overview IS a mini research report: the same
                        copy+print pair the knowledge inspector's stored
                        records carry -- the paper opens on the answer body
                        (chrome, process and think folds never print) with
                        the query as its injected heading */}
                    <PrintButton
                      brand={brand}
                      className="shrink-0"
                      getSource={() => answerBodyRef.current}
                      heading={q ? q.slice(0, 120) : null}
                      size="sm"
                      sources={printSources}
                      sourcesLabel={t("knowledge_inspector_sources")}
                      title={q || t("ai_overview")}
                    />
                  </>
                ) : null}
              </div>
            ) : null
          }
        />

        {state.steps.length > 0 ? (
          <RunProcess
            bodyClassName="bg-transparent p-0"
            callCountLabel={`${stepDone}/${state.steps.length}`}
            className="zjs-print-hide mt-2 [&>div:first-child>button]:text-xs [&>div:first-child>button]:font-medium [&>div:first-child>button]:text-ink-2"
            label={t("ai_overview_process")}
            onOpenChange={(next) => setProcessForced(next)}
            open={processOpen}
            meta={streaming && !hasAnswer ? <PingDot live /> : undefined}
            streaming={streaming}
          >
            <div className="space-y-0.5">
              {state.steps.map((step) => {
                // A stream that died leaves pending rows -> interrupted minus,
                // never a frozen spinner on a settled overview.
                const status: CallRowStatus =
                  step.status === "done"
                    ? "ok"
                    : step.status === "error"
                      ? "error"
                      : step.status === "missed" || !streaming
                        ? "interrupted"
                        : "pending";
                const knownTool = (TOOL_VIEWS as Partial<Record<string, unknown>>)[step.tool] !== undefined;
                const call: AiSearchCall = {
                  id: step.id,
                  tool: (knownTool ? step.tool : "search_web") as AiSearchCall["tool"],
                  q: step.label,
                  label: step.label,
                  category: "",
                  status,
                };
                return <ToolCallRow call={call} key={step.id} results={[]} t={aiT} />;
              })}
            </div>
          </RunProcess>
        ) : null}

        {hasThink ? (
          <div className="zjs-print-hide mt-2">
            <Button
              aria-expanded={thinkOpen}
              className={cn(META_TOGGLE, "w-full min-w-0 text-left text-ink-3 hover:text-ink")}
              onClick={() => setThinkForced(!thinkOpen)}
              variant="bare"
            >
              <Brain aria-hidden="true" className="size-3 shrink-0" />
              <span ref={thinkShimmerRef} className={cn("shrink-0", thinkLive && motionAllowed && SHIMMER_TEXT)}>
                {thinkLive ? t("ai_thinking") : t("chat.thought")}
              </span>
              {!thinkOpen && thinkPreview ? (
                <span className="ml-1 flex h-4 min-w-0 flex-1 items-center overflow-hidden border-l border-line pl-2 text-xs text-ink-3">
                  <span
                    ref={previewRollRef}
                    className={motionAllowed ? cn(STREAM_ROLL, "min-w-0 flex-1 truncate") : "min-w-0 flex-1 truncate"}
                    dir="auto"
                    key={thinkPreview}
                  >
                    {thinkPreview}
                  </span>
                </span>
              ) : null}
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-3.5 shrink-0 transition-transform dur-base ease-standard",
                  thinkOpen && "rotate-180",
                )}
              />
            </Button>
            <Collapse className={thinkOpen ? "mt-1" : ""} open={thinkOpen}>
              <ThinkPane
                active={thinkLive}
                markdown
                markdownComponents={thinkComponents}
                text={think}
                transformMarkdown={citeToLinks}
              />
            </Collapse>
          </div>
        ) : null}

        {hasAnswer ? (
          <div className="zjs-answer-body zjs-prose-overview mt-2 text-ink" ref={answerBodyRef}>
            <MarkdownAnswer
              figureLightbox
              markdown={markdown}
              meta={sourceMeta}
              onCite={onCite}
              settled={state.phase !== "streaming"}
            />
            {state.phase === "done" ? (
              <>
                {!failed && meta ? (
                  <div className="mt-2">
                    <AiRunFooter
                      finish={meta.finish ?? null}
                      model={meta.model ?? null}
                      tokensPerSecond={meta.tokensPerSecond ?? null}
                      usage={meta.usage ?? null}
                    />
                  </div>
                ) : null}
                {q ? (
                  renderFollowup ? (
                    <div className="zjs-print-hide mt-3 [&_.rounded-2xl]:rounded-field [&_.rounded-3xl]:rounded-field [&_.rounded-sheet]:rounded-field">
                      {renderFollowup(submitFollowup)}
                    </div>
                  ) : (
                    <form
                      className="zjs-print-hide mt-3"
                      onSubmit={(event) => {
                        event.preventDefault();
                        submitDraft();
                      }}
                    >
                      <label className="sr-only" htmlFor={followupId}>
                        {t("ai_followup_placeholder")}
                      </label>
                      <SearchBox
                        format="text"
                        id={followupId}
                        label={t("ai_followup_placeholder")}
                        onChange={setFollowup}
                        onKeyDownCapture={(event) => {
                          const composing = event.nativeEvent.isComposing || event.keyCode === 229;
                          if (event.key === "Enter" && !event.shiftKey && !composing) {
                            event.preventDefault();
                            submitDraft();
                          }
                        }}
                        placeholder={t("ai_followup_placeholder")}
                        singleLine={false}
                        value={followup}
                        variant="field"
                      />
                      <div className="mt-2 flex items-center justify-end">
                        <Button
                          aria-label={t("ai_followup_action")}
                          className="size-10 justify-center px-0"
                          disabled={!followup.trim()}
                          title={t("ai_followup_action")}
                          type="submit"
                          variant="primary"
                        >
                          <ArrowUp aria-hidden="true" className="size-4" />
                        </Button>
                      </div>
                    </form>
                  )
                ) : null}
              </>
            ) : null}
          </div>
        ) : streaming && !hasThink ? (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-ink-3">
            <Spinner size={3} />
            {t("ai_overview_running")}
          </p>
        ) : null}
        {failed ? (
          <div className={cn(ALERT_DANGER, "zjs-print-hide mt-3")} role="alert">
            <p className="font-medium text-danger">{t("ai_overview_failed")}</p>
            {state.error ? (
              <p className="mt-1 break-words text-danger" dir="auto">
                {state.error}
              </p>
            ) : null}
            <Button className="mt-3 h-8 px-3 text-control" onClick={() => state.regenerate()} variant="outline">
              <RefreshCw aria-hidden="true" className="size-3.5" />
              {t("regenerate")}
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
