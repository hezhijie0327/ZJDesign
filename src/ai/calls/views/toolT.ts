// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useMemo } from "react";
import { asAiTranslate, useZjT } from "../../../i18n/context.tsx";
import type { AiTranslate } from "../../types.ts";

/** One translator seam for tool bodies: hosts pass `ToolRowProps["t"]` down
 *  from `ToolView.Content`, and standalone body renders fall back to the
 *  package catalog via the sanctioned `asAiTranslate` bridge (zero casts). */
export function useToolTranslator(t?: AiTranslate): AiTranslate {
  const zt = useZjT();
  const fallback = useMemo(() => asAiTranslate(zt), [zt]);
  return t ?? fallback;
}
