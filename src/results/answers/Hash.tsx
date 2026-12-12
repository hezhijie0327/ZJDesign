// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ClickToCopy } from "../../components/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { MONO_CHIP_TOUCH } from "../../styles/index.ts";
import type { LegacyAnswerData } from "../types.ts";

/** The hash answer: the algorithm as a chip over its copyable digest. */
export function HashAnswer({ data }: { data: Extract<LegacyAnswerData, { kind: "hash" }> }) {
  const t = useZjT();
  return (
    <div>
      <span className={MONO_CHIP_TOUCH} dir="ltr">
        {data.algo}
      </span>
      <ClickToCopy className="mt-2" feedback="toast" toastText={t("copied")} value={data.digest}>
        <p className="break-all font-mono text-sm text-ink-2" dir="ltr">
          {data.digest}
        </p>
      </ClickToCopy>
    </div>
  );
}
