// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ExternalLink, Globe, X } from "lucide-react";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { hostnameOf } from "../../lib/url.ts";
import { cn } from "../../styles/cn.ts";
import { META } from "../../styles/fragments.ts";
import type { MirrorSend, MirrorView } from "./mirrorParts.tsx";
import { BrowserToolbar } from "./mirrorParts.tsx";
import { pageTabLabel } from "./pageTabs.ts";
import { SelectableRow } from "./SelectableRow.tsx";
import { SessionList } from "./SessionMenu.tsx";

export interface BrowserTabsPanelProps {
  view: MirrorView;
  entries: Array<[string, MirrorView]>;
  activeSessionId: string;
  send: MirrorSend;
  onPickSession: (id: string) => void;
  onClosePanel: () => void;
}

/** Pages / sessions / address panel shared by the phone `MobileSheet` and
 *  immersive `Popover`: touch `SelectableRow` rows with sibling `IconButton`
 *  close buttons (never nested inside select button, always visible). */
export function BrowserTabsPanel({
  view,
  entries,
  activeSessionId,
  send,
  onPickSession,
  onClosePanel,
}: BrowserTabsPanelProps) {
  const t = useZjT();
  const tabs = view.tabs ?? [];
  return (
    <div className="space-y-4 p-3">
      <BrowserToolbar
        bare
        className="rounded-field border border-line bg-surface px-1.5 py-1"
        editable
        send={send}
        view={view}
      />
      {view.url ? (
        <a
          className="flex min-h-10 items-center gap-2 rounded-field px-3 text-control text-ink-2 transition-colors dur-fast ease-standard hover:bg-surface-2 hover:text-ink"
          href={view.url}
          rel="noopener noreferrer"
          target="_blank"
        >
          <ExternalLink aria-hidden="true" className="size-4 shrink-0 text-ink-3" />
          <span>{t("open_source")}</span>
          <span className="min-w-0 flex-1 truncate text-end font-mono text-xs text-ink-3">{hostnameOf(view.url)}</span>
        </a>
      ) : null}

      {entries.length > 1 ? (
        <section>
          <p className="mb-1.5 px-1 text-xs font-medium text-ink-3">{t("ai_browser_sessions")}</p>
          <SessionList
            activeId={activeSessionId}
            entries={entries}
            onPick={(id) => {
              onPickSession(id);
              onClosePanel();
            }}
          />
        </section>
      ) : null}

      {tabs.length > 0 ? (
        <section>
          <div className="mb-1.5 flex items-center justify-between px-1">
            <p className="text-xs font-medium text-ink-3">{t("ai_browser_pages")}</p>
            <span className={cn(META, "tabular-nums")}>{tabs.length}</span>
          </div>
          <div className="space-y-1">
            {tabs.map((tab) => (
              <SelectableRow
                active={tab.active}
                ariaPressed={tab.active}
                key={tab.index}
                onClick={() => {
                  void send({ type: "switch_tab", index: tab.index });
                  onClosePanel();
                }}
                trailing={
                  <IconButton
                    className="me-1.5 shrink-0"
                    label={t("ai_browser_tab_close")}
                    onClick={() => {
                      void send({ type: "close_tab", index: tab.index });
                    }}
                    size="sm"
                  >
                    <X aria-hidden="true" className="size-3.5" />
                  </IconButton>
                }
              >
                <Globe
                  aria-hidden="true"
                  className={cn(
                    "size-4 shrink-0 transition-colors dur-fast ease-standard",
                    tab.active ? "text-accent" : "text-ink-3",
                  )}
                />
                <span className="min-w-0 flex-1 truncate font-medium">{pageTabLabel(tab)}</span>
              </SelectableRow>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
