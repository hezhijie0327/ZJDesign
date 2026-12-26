// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { FollowUp } from "../elements/FollowUp/FollowUp.tsx";
import type { SearchPageData } from "./types.ts";

/** SERP related-search strip — rides the canonical `FollowUp` chip wall so
 *  related searches and answer follow-ups share ONE outline-chip grammar
 *  (no bespoke grey scroll strip or horizontal pager buttons). Click index
 *  maps back to the suggestion's raw query `q` (not its display title). */
export function SuggestionsBox({ data, onSearch }: { data: SearchPageData; onSearch: (q: string) => void }) {
  const items = data.suggestions ?? [];
  return (
    <FollowUp
      onPick={(_question, index) => {
        const item = items[index];
        if (item) onSearch(item.q);
      }}
      questions={items.map((s) => s.title)}
      variant="chips"
    />
  );
}
