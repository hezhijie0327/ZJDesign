// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { MessageCircleQuestion } from "lucide-react";
import { Badge } from "../../../atoms/Badge/Badge.tsx";
import type { AiTranslate } from "../../types.ts";
import { BodyRow } from "../bodyParts.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";
import { useToolTranslator } from "./toolT.ts";

function AskBody({ call, t: tProp }: { call: ToolRowProps["call"]; t?: AiTranslate }) {
  const t = useToolTranslator(tProp);
  const intro = String(call.args?.intro ?? "").trim();
  const questions = (Array.isArray(call.args?.questions) ? call.args.questions : []) as Array<{
    q?: unknown;
    type?: unknown;
    options?: unknown;
  }>;
  if (!intro && !questions.length) {
    return null;
  }
  return (
    <div className="mt-1 space-y-2">
      {intro ? (
        <BodyRow className="flex items-start gap-2 py-2 text-control leading-relaxed text-ink-2">
          <MessageCircleQuestion aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent" />
          <p className="min-w-0 flex-1 break-words" dir="auto">
            {intro}
          </p>
        </BodyRow>
      ) : null}
      {questions.map((question, index) => {
        const options = (Array.isArray(question.options) ? question.options : []).map(String).filter(Boolean);
        const rawType = String(question.type ?? "");
        const typeLabel =
          rawType === "multi" || rawType === "multiple"
            ? t("ai.ask.multi")
            : rawType === "single"
              ? t("ai.ask.single")
              : "";
        return (
          <BodyRow key={index}>
            <div className="flex items-center justify-between gap-2">
              <Badge mono size="xs" tone="accent">
                Q{index + 1}
              </Badge>
              {typeLabel ? (
                <Badge size="xs" tone="neutral">
                  {typeLabel}
                </Badge>
              ) : null}
            </div>
            {String(question.q ?? "").trim() ? (
              <p className="mt-1.5 break-words text-control font-medium leading-relaxed text-ink" dir="auto">
                {String(question.q ?? "")}
              </p>
            ) : null}
            {options.length ? (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {options.map((option, oi) => (
                  <Badge key={option} size="xs" tone="neutral">
                    <span className="font-mono font-semibold text-accent">{String.fromCharCode(65 + oi)}</span>
                    <span dir="auto">{option}</span>
                  </Badge>
                ))}
              </div>
            ) : null}
          </BodyRow>
        );
      })}
    </div>
  );
}

/** The ask_user view: numbered question cards (Q1, Q2...) with their
 *  single/multi badge and A/B/C letter-tagged option pills; the intro
 *  sits above as a prompt row. */
export const askUserView: ToolView = {
  Icon: MessageCircleQuestion,
  label: ({ call, t }) => call.q || t("ai_ask_row"),
  metric: ({ call, t }) => (call.status === "pending" ? t("ai_ask_awaiting") : null),
  Content: ({ call, t }) => <AskBody call={call} t={t} />,
  expandable: ({ call }) =>
    Boolean(String(call.args?.intro ?? "").trim()) ||
    (Array.isArray(call.args?.questions) && call.args.questions.length > 0),
};
