// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Scale } from "lucide-react";
import { AnswerValue } from "../../cards/AnswerValue.tsx";
import { ImagePreviewCard } from "../../ImagePreviewCard.tsx";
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
  label: ({ call, t }) => call.q || t("ai_decision_row"),
  metric: ({ call, t }) => {
    if (call.status === "pending") {
      return t("ai_decision_running");
    }
    if (call.status !== "ok") {
      return null;
    }
    const first = call.answers ? Object.values(call.answers)[0] : undefined;
    if (first && typeof first === "object") {
      const v = first as { choice?: unknown };
      if (typeof v.choice === "string" && v.choice) {
        return v.choice;
      }
    }
    return call.result ?? null;
  },
  Content: ({ call, results, t }) => {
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
                    <p
                      className="min-w-0 flex-1 break-words text-control font-medium leading-relaxed text-ink"
                      dir="auto"
                    >
                      {String(question.instructions ?? name)}
                    </p>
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
