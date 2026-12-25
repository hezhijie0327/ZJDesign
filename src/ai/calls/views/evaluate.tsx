// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ImageOff, Scale } from "lucide-react";
import { useImgFallback } from "../../../hooks/index.ts";
import { AnswerValue } from "../../rail/DecisionsCard.tsx";
import { BodyRow } from "../bodyParts.tsx";
import { CallResults } from "../rowBase.tsx";
import type { ToolView } from "../types.ts";

function JudgeImage({ src }: { src: string }) {
  const [failed, markFailed] = useImgFallback(src);
  if (failed) {
    return (
      <span className="grid size-14 place-items-center rounded-field border border-line bg-surface-2 text-ink-3">
        <ImageOff aria-hidden="true" className="size-4" />
      </span>
    );
  }
  return (
    <img
      alt=""
      className="size-14 rounded-field border border-line object-cover"
      loading="lazy"
      onError={markFailed}
      src={src}
    />
  );
}

/** The evaluate (decision-model) view: one verdict card per named question
    on ivory stock, rendering the SAME structured probability bars the
    rail's decision card draws (one judgment, one rendering), plus any
    judged image thumbnails and -- when the judgment was pointed at
    gathered sources by number -- the standard result strip of what it
    judged (the same cards every tool row draws for its sources). */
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
    // the metric carries the VERDICT VALUE only -- the wire's protocol
    // prefix ("choice: X (p=0.72)") is machine vocabulary; the expansion
    // below renders the full answer map
    const first = call.answers ? Object.values(call.answers)[0] : undefined;
    if (first && typeof first === "object") {
      const v = first as { choice?: unknown };
      if (typeof v.choice === "string" && v.choice) {
        return v.choice;
      }
    }
    return call.result ?? null;
  },
  Content: ({ call, results }) => {
    const questions = (Array.isArray(call.args?.questions) ? call.args.questions : []) as Array<{
      name?: unknown;
      instructions?: unknown;
    }>;
    const images = Array.isArray(call.args?.images)
      ? (call.args.images as unknown[])
          .map(String)
          .filter((u) => /^https?:\/\//.test(u))
          .slice(0, 4)
      : [];
    const answers = call.answers;
    if ((!answers || !questions.length) && !images.length && !results.length) {
      return null;
    }
    return (
      <div className="mt-1 space-y-2">
        {images.length ? (
          <div className="flex flex-wrap gap-1.5 px-0.5">
            {images.map((url) => (
              <JudgeImage key={url} src={url} />
            ))}
          </div>
        ) : null}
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
  expandable: ({ call, results }) =>
    Boolean(call.answers || call.text || (Array.isArray(call.args?.images) && call.args.images.length)) ||
    results.length > 0,
};
