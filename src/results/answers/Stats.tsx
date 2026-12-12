// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ClickToCopy } from "../../components/index.ts";
import { useZjT } from "../../i18n/index.ts";
import type { DirectAnswerData } from "../types.ts";

/** The statistics answer (random / statistics plugins): the call as a muted
    expression over the display-sized result. */
export function StatsAnswer({ data }: { data: Extract<DirectAnswerData, { kind: "stats" }> }) {
  const t = useZjT();
  return (
    <div className="rounded-xl bg-surface-2/60 px-4 py-2">
      <p className="truncate font-mono text-xs text-ink-3" dir="ltr">
        <span className="font-medium text-accent">{data.func}</span>({data.args})
      </p>
      <ClickToCopy feedback="toast" toastText={t("copied")} value={data.result}>
        <p className="break-all text-4xl font-semibold tabular-nums text-ink" dir="ltr">
          {data.result}
        </p>
      </ClickToCopy>
    </div>
  );
}
