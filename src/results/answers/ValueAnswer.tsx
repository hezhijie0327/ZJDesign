// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useZjT } from "../../i18n/context.tsx";
import { CopyValueRow } from "../CopyValueRow.tsx";
import type { DirectAnswerData } from "../types.ts";

/** `sm` value answer: a color swatch anchors the left edge with the hex value
 *  and copy control at the right edge; plain values ride one full-width row. */
export function ValueAnswer({ data }: { data: Extract<DirectAnswerData, { kind: "value" }>; compact?: boolean }) {
  const t = useZjT();
  if (data.swatch === "true") {
    return (
      <div className="my-auto flex w-full items-center justify-between gap-3">
        <span className="size-10 shrink-0 rounded-field border border-line" style={{ backgroundColor: data.value }} />
        <CopyValueRow className="items-center" value={data.value} toastText={t("copied")}>
          <p className="break-all font-mono text-base font-medium text-ink" dir="ltr">
            {data.value}
          </p>
        </CopyValueRow>
      </div>
    );
  }
  return (
    <CopyValueRow className="my-auto items-center" value={data.value} toastText={t("copied")}>
      <p className="break-all font-mono text-base font-medium text-ink" dir="ltr">
        {data.value}
      </p>
    </CopyValueRow>
  );
}
