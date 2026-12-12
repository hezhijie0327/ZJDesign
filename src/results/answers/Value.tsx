// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ClickToCopy } from "../../components/index.ts";
import { useZjT } from "../../i18n/index.ts";
import type { LegacyAnswerData } from "../types.ts";

/** A plain value answer; a color query carries its swatch beside the value. */
export function ValueAnswer({ data }: { data: Extract<LegacyAnswerData, { kind: "value" }> }) {
  const t = useZjT();
  return (
    <div className="flex items-center gap-3">
      {data.swatch === "true" ? (
        <span className="size-10 shrink-0 rounded-xl border border-line" style={{ backgroundColor: data.value }} />
      ) : null}
      <ClickToCopy className="min-w-0 flex-1" feedback="toast" toastText={t("copied")} value={data.value}>
        <p className="break-all font-mono text-sm text-ink" dir="ltr">
          {data.value}
        </p>
      </ClickToCopy>
    </div>
  );
}
