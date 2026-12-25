// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Bot } from "lucide-react";
import type { AiTranslate } from "../../types.ts";
import { BodyRow } from "../bodyParts.tsx";
import { ReadMarkdown } from "../rowBase.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";
import { useToolTranslator } from "./toolT.ts";

/** The delegate_research view: the four-field brief above and the child's
 *  full digest (`call.result`) below. */
function DelegateBody({ call, t: tProp }: { call: ToolRowProps["call"]; t?: AiTranslate }) {
  const t = useToolTranslator(tProp);
  const objective = String(call.args?.objective ?? "").trim();
  const fields: Array<{ label: string; value: string }> = [
    { label: t("ai.sub.outputFormat"), value: String(call.args?.output_format ?? "").trim() },
    { label: t("ai.sub.toolGuidance"), value: String(call.args?.tool_guidance ?? "").trim() },
    { label: t("ai.sub.boundaries"), value: String(call.args?.boundaries ?? "").trim() },
  ].filter((entry) => entry.value);
  const digest = (call.result ?? call.text ?? "").trim();
  if (!objective && !fields.length && !digest) {
    return null;
  }
  return (
    <div className="mt-1 space-y-2">
      {objective || fields.length ? (
        <BodyRow>
          <p className="text-xs font-medium text-ink-3">{t("ai_sub_brief")}</p>
          {objective ? (
            <p className="mt-1 break-words text-control font-medium leading-relaxed text-ink" dir="auto">
              {objective}
            </p>
          ) : null}
          {fields.length ? (
            <dl className="mt-2 space-y-1 border-t border-line/60 pt-2 text-xs leading-relaxed">
              {fields.map((field) => (
                <div className="flex min-w-0 items-baseline gap-2" key={field.label}>
                  <dt className="w-20 shrink-0 text-ink-3">{field.label}</dt>
                  <dd className="min-w-0 flex-1 break-words text-ink-2" dir="auto">
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </BodyRow>
      ) : null}
      {digest ? (
        <div>
          <p className="mb-1 px-0.5 text-xs font-medium text-ink-3">{t("ai.sub.digest")}</p>
          <ReadMarkdown className="max-h-96 overflow-y-auto overscroll-contain whitespace-normal" text={digest} />
        </div>
      ) : null}
    </div>
  );
}

export const delegateResearchView: ToolView = {
  Icon: Bot,
  label: ({ call }) => call.label || call.q,
  metric: ({ call, t }) =>
    call.status === "pending"
      ? t("ai_sub_running")
      : call.status === "ok" && call.chars
        ? t("ai_page_chars", { n: String(call.chars) })
        : null,
  Content: ({ call, t }) => <DelegateBody call={call} t={t} />,
  expandable: ({ call }) =>
    Boolean(
      String(call.args?.objective ?? "").trim() ||
        (call.result ?? call.text ?? "").trim() ||
        String(call.args?.output_format ?? "").trim() ||
        String(call.args?.tool_guidance ?? "").trim() ||
        String(call.args?.boundaries ?? "").trim(),
    ),
};
