// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { CopyValueRow } from "../CopyValueRow.tsx";
import type { DirectAnswerData } from "../types.ts";
import { ANSWER_CELL } from "./answerStyles.ts";

/** A plain value answer; a color query carries its swatch beside the value. */
export function ValueAnswer({
  data,
  compact,
}: {
  data: Extract<DirectAnswerData, { kind: "value" }>;
  compact?: boolean;
}) {
  const t = useZjT();
  return (
    <div className="flex items-center gap-3">
      {data.swatch === "true" ? (
        <span
          className={cn("shrink-0 border border-line", compact ? "size-8 rounded-lg" : "size-10 rounded-xl")}
          style={{ backgroundColor: data.value }}
        />
      ) : null}
      <div className={cn(ANSWER_CELL, "min-w-0 flex-1")}>
        <CopyValueRow value={data.value} toastText={t("copied")}>
          <p className="break-all font-mono text-sm text-ink" dir="ltr">
            {data.value}
          </p>
        </CopyValueRow>
      </div>
    </div>
  );
}
