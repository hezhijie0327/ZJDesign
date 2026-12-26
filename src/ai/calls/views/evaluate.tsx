// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Scale } from "lucide-react";
import { AnswerValue } from "../../cards/AnswerValue.tsx";
import { ImagePreviewCard } from "../../ImagePreviewCard.tsx";
import { InlineCiteText } from "../../InlineCiteText.tsx";
import type { AiTranslate } from "../../types.ts";
import { BodyRow } from "../bodyParts.tsx";
import { CallResults } from "../rowBase.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";

function JudgeImages({ urls, t }: { urls: string[]; t: AiTranslate }) {
  return (
    <div className="flex flex-wrap gap-1.5 px-0.5">
      {urls.map((url) => (
        <ImagePreviewCard key={url} alt={url} src={url} thumb zoomLabel={t("ai_gallery_image")} />
      ))}
    </div>
  );
}

/** Pure predicate shared by `Content` and `expandable` so they can NEVER
 *  disagree (`answers` without `questions` previously earned a chevron over
 *  an empty body). */
function hasEvaluateBody(call: ToolRowProps["call"], results: ToolRowProps["results"]): boolean {
  const questions = Array.isArray(call.args?.questions) ? call.args.questions : [];
  const images = Array.isArray(call.args?.images)
    ? (call.args.images as unknown[])
        .map(String)
        .filter((u) => /^https?:\/\//.test(u))
        .slice(0, 4)
    : [];
  return Boolean((call.answers && questions.length > 0) || images.length > 0 || results.length > 0);
}

/** The evaluate (decision-model) view: verdict cards rendering `AnswerValue`
 *  on ivory `BodyRow` stock, judged image `ImagePreviewCard` thumbnails and
 *  the standard result strip of judged sources. */
export const evaluateView: ToolView = {
  Icon: Scale,
  // Like browse's multi row: a short action label with a count,
  // no verdict string on the folded line -- open the fold to read verdicts.
  label: ({ call, t }) => {
    const rawQ = call.args?.questions;
    const count = Array.isArray(rawQ)
      ? rawQ.length
      : rawQ && typeof rawQ === "object"
        ? Object.keys(rawQ).length
        : (call.n ?? 0);
    return count > 0 ? `${t("ai_dec_judge")} ${t("ai_search_results", { n: String(count) })}` : t("ai_dec_judge");
  },
  metric: ({ call, t }) => (call.status === "pending" ? t("ai_decision_running") : null),
  Content: ({ call, results, onCite, t }) => {
    const questions = (Array.isArray(call.args?.questions) ? call.args.questions : []) as Array<{
      name?: unknown;
      instructions?: unknown;
    }>;
    const images = Array.isArray(call.args?.images)
      ? (call.args.images as unknown[])
          .map(String)
          .filter((u) => /^https?:\/\//i.test(u))
          .slice(0, 4)
      : [];
    const answers = call.answers;
    if (!hasEvaluateBody(call, results)) {
      return null;
    }
    return (
      <div className="mt-1 space-y-2">
        {images.length ? <JudgeImages t={t} urls={images} /> : null}
        {answers && questions.length
          ? questions.map((question, index) => {
              const name = String(question.name ?? `q${index}`);
              return (
                <BodyRow key={name}>
                  <div className="flex items-start gap-1.5">
                    <Scale aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent" />
                    <div
                      className="min-w-0 flex-1 break-words text-control font-medium leading-relaxed text-ink"
                      dir="auto"
                    >
                      {onCite ? (
                        <InlineCiteText
                          onCiteN={onCite}
                          text={String(question.instructions ?? name)}
                          textClassName="text-control font-medium leading-relaxed text-ink"
                        />
                      ) : (
                        String(question.instructions ?? name)
                      )}
                    </div>
                  </div>
                  {answers[name] !== undefined ? (
                    <div className="mt-2 border-t border-line/60 pt-2">
                      <AnswerValue answer={answers[name]} />
                    </div>
                  ) : null}
                </BodyRow>
              );
            })
          : null}
        {results.length ? <CallResults results={results} /> : null}
      </div>
    );
  },
  expandable: ({ call, results }) => hasEvaluateBody(call, results),
};
