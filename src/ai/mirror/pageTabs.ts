// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { hostnameOf } from "../../lib/url.ts";

/** Shared page tab label: page title, else host, else ordinal slot — ONE
 *  formatter for `PageTabs` and `BrowserTabsPanel`. */
export function pageTabLabel(tab: { index: number; title?: string; url: string }): string {
  return tab.title || hostnameOf(tab.url) || `#${tab.index + 1}`;
}
