// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { MONO_CHIP } from "../../styles/fragments.ts";
import { CopyValueRow } from "../CopyValueRow.tsx";
import type { DirectAnswerData } from "../types.ts";

/** `sm` two-band hash answer: algorithm chip on top, fingerprint blocks on
 *  the bottom band (up to 3 lines; full digest copies whole). */
export function HashAnswer({ data }: { data: Extract<DirectAnswerData, { kind: "hash" }>; compact?: boolean }) {
  const t = useZjT();
  const blocks = data.digest.replace(/(.{8})/g, "$1 ").trim();
  return (
    <div className="flex min-h-0 flex-1 flex-col justify-between">
      <span className={cn(MONO_CHIP, "self-start")} dir="ltr">
        {data.algo}
      </span>
      <CopyValueRow value={data.digest} toastText={t("copied")}>
        <p className="line-clamp-3 break-all font-mono text-xs leading-relaxed text-ink-2" dir="ltr">
          {blocks}
        </p>
      </CopyValueRow>
    </div>
  );
}
