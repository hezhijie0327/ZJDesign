// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { META } from "../../styles/fragments.ts";
import { CopyValueRow } from "../CopyValueRow.tsx";
import type { DirectAnswerData } from "../types.ts";
import { ANSWER_CELL } from "./answerStyles.ts";

/** The statistics answer (random / statistics plugins): the call as a muted
    expression over the display-sized result. */
export function StatsAnswer({
  data,
  compact,
}: {
  data: Extract<DirectAnswerData, { kind: "stats" }>;
  compact?: boolean;
}) {
  const t = useZjT();
  return (
    <div className={cn(ANSWER_CELL, compact ? "px-3 py-2" : "px-4 py-2")}>
      <p className={cn(META, "truncate")} dir="ltr">
        <span className="font-medium text-accent">{data.func}</span>({data.args})
      </p>
      <CopyValueRow value={data.result} toastText={t("copied")}>
        <p className={cn("break-all font-semibold tabular-nums text-ink", compact ? "text-2xl" : "text-4xl")} dir="ltr">
          {data.result}
        </p>
      </CopyValueRow>
    </div>
  );
}
