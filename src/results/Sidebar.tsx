// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/**
 * Results right rail: knowledge (infoboxes) and diagnostics-only extras.
 * In POST mode it also offers the shareable search URL, since the query
 * never reaches the address bar there.
 */

import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { ClickToCopy } from "../components/index.ts";
import { useZjT } from "../i18n/index.ts";
import { CARD_FLAT, cn } from "../styles/index.ts";
import { Infobox } from "./Infobox.tsx";
import type { SearchPageData } from "./types.ts";

function Box({
  title,
  children,
}: {
  /** the shareable search URL (the host builds it from searchParams) */
  shareUrl?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className={cn(CARD_FLAT, "overflow-hidden")}>
      {/* same ChevronDown disclosure language as every other collapsible in
          the app — the browser-default triangle is suppressed */}
      <details className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-2.5 font-serif text-sm font-semibold tracking-editorial text-ink transition-colors dur-fast hover:text-accent select-none [&::-webkit-details-marker]:hidden">
          {title}
          <ChevronDown aria-hidden="true" className="size-3.5 shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <div className="px-4 pb-3">{children}</div>
      </details>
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
  // POST mode keeps the query out of the address bar, so the sidebar offers
  // the shareable URL reconstructed from the current search (upstream parity)
  // the share URL is the host's build (searchParams stays app-side)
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
          <ClickToCopy feedback="toast" toastText={t("copied")} value={searchUrl}>
            <pre
              className="min-w-0 overflow-x-auto rounded-field bg-surface-2 p-3 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap text-ink-2"
              dir="ltr"
            >
              {searchUrl}
            </pre>
          </ClickToCopy>
        </Box>
      ) : null}
    </aside>
  );
}
