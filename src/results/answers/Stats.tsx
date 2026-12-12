// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ClickToCopy } from "../../components/index.ts";
import { useZjT } from "../../i18n/index.ts";
import type { DirectAnswerData } from "../types.ts";

/** The statistics answer (random / statistics plugins): the call as a muted
    expression over the display-sized result. */
export function StatsAnswer({ data }: { data: Extract<DirectAnswerData, { kind: "stats" }> }) {
  const t = useZjT();
  return (
    <div>
      <p className="truncate text-xs text-ink-3" dir="ltr">
        <span className="font-mono font-medium text-accent">{data.func}</span>({data.args})
      </p>
      <ClickToCopy className="mt-1" feedback="toast" toastText={t("copied")} value={data.result}>
        <p className="break-all text-4xl font-semibold text-ink" dir="ltr">
          {data.result}
        </p>
      </ClickToCopy>
    </div>
  );
}
