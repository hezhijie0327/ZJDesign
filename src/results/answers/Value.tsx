// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ClickToCopy } from "../../components/index.ts";
import { useZjT } from "../../i18n/index.ts";
import type { DirectAnswerData } from "../types.ts";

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
          className={`shrink-0 border border-line ${compact ? "size-8 rounded-lg" : "size-10 rounded-xl"}`}
          style={{ backgroundColor: data.value }}
        />
      ) : null}
      <ClickToCopy className="min-w-0 flex-1" feedback="toast" toastText={t("copied")} value={data.value}>
        <div className={`bg-surface-2/60 ${compact ? "rounded-lg px-3 py-2" : "rounded-xl px-3 py-2"}`}>
          <p className="break-all font-mono text-sm text-ink" dir="ltr">
            {data.value}
          </p>
        </div>
      </ClickToCopy>
    </div>
  );
}
