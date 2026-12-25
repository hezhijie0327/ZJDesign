// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { Translator } from "../../i18n/context.tsx";
import type { ZjStringKey } from "../../i18n/en.ts";

/** Short stable agent code for a session id: lead sessions are named by the
 *  caller; subagent ids `sub-<hex>-S1` (or test keys like `sub1`) resolve to
 *  `S1`. Never uses the page <title>, which belongs to a PAGE not a session. */
export function sessionShortCode(id: string): string {
  const match = /(?:^|-)(S\d+)$/i.exec(id);
  if (match?.[1]) return match[1].toUpperCase();
  const afterSub = id.replace(/^sub-?/i, "");
  if (/^\d+$/.test(afterSub)) return `S${afterSub}`;
  return id.length <= 12 ? id : id.slice(0, 12);
}

export function sessionDisplayName(id: string, t: Translator<ZjStringKey>): string {
  return id === "lead" ? t("ai_browser_session_lead") : t("ai_browser_session_agent", { name: sessionShortCode(id) });
}
