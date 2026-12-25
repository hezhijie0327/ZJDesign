// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { MessageCircleQuestion } from "lucide-react";
import { useZjT } from "../../../i18n/index.ts";
import { BodyRow } from "../bodyParts.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";

function AskBody({ call }: { call: ToolRowProps["call"] }) {
  const t = useZjT();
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
        <div className="flex items-start gap-2 rounded-field border border-line/80 bg-surface px-3 py-2 text-control leading-relaxed text-ink-2">
          <MessageCircleQuestion aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent" />
          <p className="min-w-0 flex-1 break-words" dir="auto">
            {intro}
          </p>
        </div>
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
              <span className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-xs font-medium leading-4 text-accent">
                Q{index + 1}
              </span>
              {typeLabel ? (
                <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs leading-4 text-ink-3">{typeLabel}</span>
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
                  <span
                    className="inline-flex min-h-7 items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1 text-xs text-ink-2"
                    key={option}
                  >
                    <span className="font-mono font-semibold text-accent">{String.fromCharCode(65 + oi)}</span>
                    <span dir="auto">{option}</span>
                  </span>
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
    single/multi badge and A/B/C letter-tagged option pills; the intro
    sits above as a quoted prompt line. */
export const askUserView: ToolView = {
  Icon: MessageCircleQuestion,
  label: ({ call, t }) => call.q || t("ai_ask_row"),
  metric: ({ call, t }) => (call.status === "pending" ? t("ai_ask_awaiting") : null),
  Content: ({ call }) => <AskBody call={call} />,
  expandable: ({ call }) =>
    Boolean(String(call.args?.intro ?? "").trim()) ||
    (Array.isArray(call.args?.questions) && call.args.questions.length > 0),
};
