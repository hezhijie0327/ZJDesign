// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { META } from "../../styles/fragments.ts";
import { CopyValueRow } from "../CopyValueRow.tsx";
import type { DirectAnswerData } from "../types.ts";
import { ANSWER_SIZE_SPECS, answerSizeTier } from "./answerStyles.ts";

/** `sm` two-band statistics answer: muted `func(args)` expression on the top
 *  band, display result on the bottom band (`justify-between` slot). */
export function StatsAnswer({
  data,
  compact,
}: {
  data: Extract<DirectAnswerData, { kind: "stats" }>;
  compact?: boolean;
}) {
  const t = useZjT();
  const spec = ANSWER_SIZE_SPECS[answerSizeTier("stats", compact)];
  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between">
      <p className={cn(META, "truncate")} dir="ltr">
        <span className="font-medium text-accent">{data.func}</span>({data.args})
      </p>
      <CopyValueRow className="items-center" value={data.result} toastText={t("copied")}>
        <p className={cn("break-all font-semibold tabular-nums text-ink", spec.hero)} dir="ltr">
          {data.result}
        </p>
      </CopyValueRow>
    </div>
  );
}
