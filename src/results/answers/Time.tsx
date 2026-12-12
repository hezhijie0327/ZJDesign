// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ClickToCopy } from "../../components/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { MONO_CHIP_TOUCH } from "../../styles/index.ts";
import type { LegacyAnswerData } from "../types.ts";

/** The time-zone answer: zone over the clock, the abbreviation chip pinned
    to the end of the row. */
export function TimeAnswer({ data }: { data: Extract<LegacyAnswerData, { kind: "time" }> }) {
  const t = useZjT();
  return (
    <div className="flex items-center justify-between gap-3">
      <ClickToCopy className="min-w-0" feedback="toast" toastText={t("copied")} value={data.time}>
        <div>
          {data.zone ? (
            <p className="truncate font-mono text-xs text-ink-3" dir="ltr">
              {data.zone}
            </p>
          ) : null}
          <p className="mt-1 text-xl font-medium text-ink" dir="auto">
            {data.time}
          </p>
        </div>
      </ClickToCopy>
      {data.abbr ? <span className={`${MONO_CHIP_TOUCH} shrink-0`}>{data.abbr}</span> : null}
    </div>
  );
}
