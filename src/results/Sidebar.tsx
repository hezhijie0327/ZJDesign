// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Results right rail: knowledge (infoboxes) and diagnostics-only extras.
 * In POST mode it also offers the shareable search URL, since the query
 * never reaches the address bar there.
 */

import { ChevronDown } from "lucide-react";
import { type ReactNode, useId, useState } from "react";

import { Button } from "../atoms/Button/Button.tsx";
import { Collapse } from "../elements/Collapse/Collapse.tsx";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { CARD_FLAT } from "../styles/fragments.ts";
import { CopyValueRow } from "./CopyValueRow.tsx";
import { Infobox } from "./Infobox.tsx";
import type { SearchPageData } from "./types.ts";

function Box({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <section className={cn(CARD_FLAT, "overflow-hidden")}>
      <Button
        aria-controls={panelId}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left font-serif text-sm font-semibold tracking-editorial text-ink transition-colors dur-fast ease-standard hover:text-accent select-none"
        onClick={() => setOpen((v) => !v)}
        variant="bare"
      >
        {title}
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3.5 shrink-0 transition-transform dur-base ease-standard", open && "rotate-180")}
        />
      </Button>
      <Collapse id={panelId} open={open}>
        <div className="px-4 pb-3">{children}</div>
      </Collapse>
    </section>
  );
}

export function Sidebar({
  shareUrl,
  data,
  onSearch,
}: {
  data: SearchPageData;
  /** the shareable search URL (the host builds it from searchParams) */
  shareUrl?: string;
  onSearch: (q: string) => void;
}) {
  const t = useZjT();
  const globals = data.globals;
  const hasInfobox = data.infoboxes.length > 0;
  const searchUrl = shareUrl ?? "";

  return (
    <aside className="flex flex-col gap-3">
      {hasInfobox ? (
        <section aria-label={t("info")} className="flex flex-col gap-5">
          {data.infoboxes.map((infobox, index) => (
            <Infobox
              globals={globals}
              infobox={infobox}
              key={infobox.title}
              onSearch={onSearch}
              sourceKey={`infobox:${index}`}
            />
          ))}
        </section>
      ) : null}

      {globals.method === "POST" ? (
        <Box title={t("search_url")}>
          <CopyValueRow value={searchUrl} toastText={t("copied")}>
            <pre
              className="min-w-0 overflow-x-auto rounded-field bg-surface-2 p-3 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap text-ink-2"
              dir="ltr"
            >
              {searchUrl}
            </pre>
          </CopyValueRow>
        </Box>
      ) : null}
    </aside>
  );
}
