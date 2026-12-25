// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ClickToCopy } from "../../elements/CopyButton/CopyButton.tsx";
import { useZjT } from "../../i18n/index.ts";
import { cn, MONO_CHIP_TOUCH } from "../../styles/index.ts";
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
      <ClickToCopy className="mt-2 block" feedback="toast" toastText={t("copied")} value={data.digest}>
        <p className={`break-all font-mono leading-relaxed text-ink-2 ${compact ? "text-xs" : "text-sm"}`} dir="ltr">
          {blocks}
        </p>
      </ClickToCopy>
    </div>
  );
}
