// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Reply } from "lucide-react";
import { useZjT } from "../../../i18n/index.ts";
import { BodyRow } from "../bodyParts.tsx";
import { ReadMarkdown } from "../rowBase.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";

/** The message_subtask view: the FULL follow-up message addressed to the
    subagent (the row label clamps it at 80 chars) with its S-key chip,
    followed by the fresh digest (`call.result`) when the resumed pass
    settles.  The resumed child's live timeline still re-opens the
    sibling kind:"sub" row. */
function SubtaskMessageBody({ call }: { call: ToolRowProps["call"] }) {
  const t = useZjT();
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
            <span className="inline-flex items-center rounded bg-accent-soft px-1.5 py-0.5 font-mono text-xs font-medium leading-4 text-accent">
              {key}
            </span>
          ) : null}
          {message ? (
            <p className={`break-words text-control leading-relaxed text-ink ${key ? "mt-1.5" : ""}`} dir="auto">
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
  Content: ({ call }) => <SubtaskMessageBody call={call} />,
  expandable: ({ call }) => Boolean(String(call.args?.message ?? "").trim() || (call.result ?? call.text ?? "").trim()),
};
