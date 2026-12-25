// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { MONO_CHIP_TOUCH } from "../../styles/fragments.ts";
import { CopyValueRow } from "../CopyValueRow.tsx";
import type { DirectAnswerData } from "../types.ts";
import { ANSWER_CELL } from "./answerStyles.ts";

/** The hash answer: the algorithm chip over the digest in fingerprint
    blocks (eight characters a group, copyable as the whole string). */
export function HashAnswer({
  data,
  compact,
}: {
  data: Extract<DirectAnswerData, { kind: "hash" }>;
  compact?: boolean;
}) {
  const t = useZjT();
  const blocks = data.digest.replace(/(.{8})/g, "$1 ").trim();
  return (
    <div className={cn(ANSWER_CELL, compact ? "px-3 py-2" : "px-4 py-3")}>
      <span className={MONO_CHIP_TOUCH} dir="ltr">
        {data.algo}
      </span>
      <CopyValueRow className="mt-2" value={data.digest} toastText={t("copied")}>
        <p className={cn("break-all font-mono leading-relaxed text-ink-2", compact ? "text-xs" : "text-sm")} dir="ltr">
          {blocks}
        </p>
      </CopyValueRow>
    </div>
  );
}
