// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ExternalLink, Globe, X } from "lucide-react";
import { IconButton } from "../../atoms/IconButton/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, META } from "../../styles/index.ts";
import { hostnameOf } from "../url.ts";
import { BrowserToolbar, type MirrorSend, type MirrorView } from "./mirrorParts.tsx";
import { SessionList } from "./SessionMenu.tsx";

export interface BrowserTabsPanelProps {
  view: MirrorView;
  entries: Array<[string, MirrorView]>;
  activeSessionId: string;
  send: MirrorSend;
  onPickSession: (id: string) => void;
  onClosePanel: () => void;
}

/** Pages / sessions / address panel shared by the phone `MobileSheet` and the
 *  immersive `Popover`: big touch rows with always-visible close buttons (a
 *  hover-only tab close X never shows on a touch screen). */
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
          className="flex min-h-10 items-center gap-2 rounded-field px-3 text-control text-ink-2 transition-colors dur-fast hover:bg-surface-2 hover:text-ink"
          href={view.url}
          rel="noreferrer"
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
              <div
                className={cn(
                  "flex min-h-11 items-center rounded-field transition-colors dur-fast",
                  tab.active ? "bg-accent-soft text-accent" : "bg-surface text-ink-2 hover:bg-surface-2 hover:text-ink",
                )}
                key={tab.index}
              >
                <button
                  aria-pressed={tab.active}
                  className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 px-3 text-start text-control"
                  onClick={() => {
                    void send({ type: "switch_tab", index: tab.index });
                    onClosePanel();
                  }}
                  type="button"
                >
                  <Globe
                    aria-hidden="true"
                    className={cn("size-4 shrink-0", tab.active ? "text-accent" : "text-ink-3")}
                  />
                  <span className="min-w-0 flex-1 truncate font-medium">
                    {tab.title || hostnameOf(tab.url) || `#${tab.index + 1}`}
                  </span>
                </button>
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
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
