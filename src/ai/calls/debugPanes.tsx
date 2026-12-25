// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useZjT } from "../../i18n/context.tsx";
import { DebugPane } from "../../matter/run/DebugPane.tsx";
import type { AiSearchCall } from "../types.ts";

export interface DebugArgsProps {
  rawArgs: string;
}

/** The model's raw tool-call arguments pane (code-shaped, ltr, standard cap). */
export function DebugArgs({ rawArgs }: DebugArgsProps) {
  const t = useZjT();
  return <DebugPane content={rawArgs} label={t("ai.debug.args")} />;
}

export interface DebugFeedProps {
  feed: string;
  error?: boolean;
}

/** The executor's receipt summary feed (prose-shaped, `dir="auto"`, standard
 *  cap). A long summary feed is NEVER mislabeled as the raw ground-truth
 *  channel — `call.raw` owns the raw pane and the taller `max-h-96` cap. */
export function DebugFeed({ feed, error = false }: DebugFeedProps) {
  const t = useZjT();
  return (
    <DebugPane
      content={feed}
      dir="auto"
      error={error}
      label={error ? t("ai.debug.error") : t("ai.debug.feed")}
      maxH="max-h-40"
    />
  );
}

export interface CallDebugPanesProps {
  call: AiSearchCall;
}

/** Whether a call carries anything to show in its BUG debug panes. */
export function hasCallDebugContent(call: AiSearchCall): boolean {
  const hasArgs = Boolean(call.args && Object.keys(call.args).length > 0);
  const raw = call.raw ?? "";
  const feed = call.feed ?? "";
  return hasArgs || raw.length > 0 || (feed.trim().length > 0 && feed !== raw);
}

/** The ONE debug pane builder for AI tool rows: raw arguments (labeled args),
 *  the uncapped `call.raw` response (labeled raw, `max-h-96`, never confused
 *  with a summary feed) and the `call.feed` summary (labeled feed when it adds
 *  content beyond `raw`). Shared by `ToolCallRow`. */
export function CallDebugPanes({ call }: CallDebugPanesProps) {
  const t = useZjT();
  const args = call.args && Object.keys(call.args).length > 0 ? JSON.stringify(call.args, null, 2) : null;
  const raw = call.raw ?? "";
  const hasRaw = raw.length > 0;
  const feed = call.feed ?? "";
  const hasDistinctFeed = feed.trim().length > 0 && feed !== raw;
  return (
    <>
      {args ? <DebugArgs rawArgs={args} /> : null}
      {hasRaw ? (
        <DebugPane content={raw} dir="auto" error={call.status === "error"} label={t("ai.debug.raw")} maxH="max-h-96" />
      ) : null}
      {hasDistinctFeed ? <DebugFeed error={call.status === "error"} feed={feed} /> : null}
    </>
  );
}
