// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Reply } from "lucide-react";
import { Badge } from "../../../atoms/Badge/Badge.tsx";
import type { AiTranslate } from "../../types.ts";
import { BodyRow } from "../bodyParts.tsx";
import { ReadMarkdown } from "../rowBase.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";
import { useToolTranslator } from "./toolT.ts";

function SubtaskMessageBody({ call, t: tProp }: { call: ToolRowProps["call"]; t?: AiTranslate }) {
  const t = useToolTranslator(tProp);
  const key = String(call.args?.id ?? "").trim();
  const message = String(call.args?.message ?? "").trim();
  const digest = (call.result ?? call.text ?? "").trim();
  if (!key && !message && !digest) {
    return null;
  }
  return (
    <div className="mt-1 space-y-2">
      {message || key ? (
        <BodyRow>
          {key ? (
            <Badge mono size="xs" tone="accent">
              {key}
            </Badge>
          ) : null}
          {message ? (
            <p
              className={
                key
                  ? "mt-1.5 break-words text-control leading-relaxed text-ink"
                  : "break-words text-control leading-relaxed text-ink"
              }
              dir="auto"
            >
              {message}
            </p>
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

export const messageSubtaskView: ToolView = {
  Icon: Reply,
  label: ({ call }) => call.label || call.q,
  metric: ({ call, t }) => (call.status === "ok" && call.chars ? t("ai_page_chars", { n: String(call.chars) }) : null),
  Content: ({ call, t }) => <SubtaskMessageBody call={call} t={t} />,
  expandable: ({ call }) =>
    Boolean(
      String(call.args?.id ?? "").trim() ||
        String(call.args?.message ?? "").trim() ||
        (call.result ?? call.text ?? "").trim(),
    ),
};
