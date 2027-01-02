// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The interactive browser session's mirror: the rail's live card plus the
 *  Lightbox takeover and the mobile wait pill. Done affordances ride one
 *  `MirrorDoneButton` over `useMirrorFrame().send` (never raw
 *  `postBrowserInput` bypass). */

import { Globe, Hourglass, Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Badge } from "../../atoms/Badge/Badge.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { StatusChip } from "../../atoms/StatusChip/StatusChip.tsx";
import { useOverlayPanel } from "../../elements/Drawer/overlayPanel.ts";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useZjT } from "../../i18n/context.tsx";
import { hostnameOf } from "../../lib/url.ts";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import { MonitorFrame } from "../../media/MonitorFrame.tsx";
import { cn } from "../../styles/cn.ts";
import { GLASS, GLASS_STRONG } from "../../styles/fragments.ts";
import { BrowserLightbox } from "./BrowserLightbox.tsx";
import { MirrorDoneButton } from "./MirrorDoneButton.tsx";
import type { MirrorView } from "./mirrorParts.tsx";
import {
  ActionMark,
  BrowserToolbar,
  FrameImage,
  PageTabs,
  resolveSessionId,
  sessionEntries,
  useMirrorFrame,
  VIEWPORT_H,
  VIEWPORT_W,
} from "./mirrorParts.tsx";
import { SessionMenu } from "./SessionMenu.tsx";

export interface BrowserMirrorSectionProps {
  view: MirrorView;
  sessions?: Record<string, MirrorView>;
  className?: string;
  /** Auto-open the takeover once per `wait_user` window (default true) */
  autoOpenOnWait?: boolean;
  /** Render the section's header row (default true) */
  showHeader?: boolean;
}

/** Rail mirror card on flat `MonitorFrame` (compact density): status strip
 *  (StatusChip + SessionMenu when multi-session), single `PageTabs` track
 *  (only with >1 page), `BrowserToolbar` controls and fixed-dark well with
 *  dense `ActionMark`. Mobile wait pill portals into Drawer overlay context. */
export function BrowserMirrorSection({
  view,
  sessions,
  className,
  autoOpenOnWait = true,
  showHeader = true,
}: BrowserMirrorSectionProps) {
  const t = useZjT();
  const overlayPanel = useOverlayPanel();
  const [tab, setTab] = useState("lead");
  const [full, setFull] = useState(false);
  const [sessionMenuOpen, setSessionMenuOpen] = useState(false);
  const entries = sessionEntries(sessions, view);
  const multi = entries.length > 1;
  const activeId = resolveSessionId(entries, tab);
  const activeView = entries.find(([sid]) => sid === activeId)?.[1] ?? view;
  const { shown, send } = useMirrorFrame(activeView, activeId);
  const waitLeft = sessions?.lead?.waitLeft ?? (activeId === "lead" ? activeView.waitLeft : undefined);
  const waiting = waitLeft !== undefined;
  const { render: waitRender, closing: waitClosing } = useExitPresence(waiting);
  const windowOpen = useRef(false);
  useEffect(() => {
    if (!autoOpenOnWait || waitLeft === undefined) {
      windowOpen.current = false;
      return;
    }
    if (!windowOpen.current) {
      windowOpen.current = true;
      setFull(true);
    }
  }, [autoOpenOnWait, waitLeft]);
  const pageTabs = shown.tabs && shown.tabs.length > 1 ? shown.tabs : null;
  return (
    <section aria-label={t("ai_browser_live")} className={cn("mb-5", className)}>
      {showHeader ? (
        <RunHeader
          icon={Globe}
          title={t("ai_browser_live")}
          trailing={
            <span className="ms-auto flex items-center gap-1.5">
              {waiting ? (
                <>
                  <Badge className="tabular-nums" tone="warning" variant="soft">
                    {t("ai_browser_wait", { s: String(waitLeft) })}
                  </Badge>
                  {/* Card-level Done (`closeAfter=false`): the takeover may be
                      minimized; window closes on server frame clearing wait. */}
                  <MirrorDoneButton
                    closeAfter={false}
                    hint={t("ai_browser_done_hint")}
                    label={t("ai_browser_done")}
                    send={send}
                    session="lead"
                    variant="chip"
                  />
                </>
              ) : null}
            </span>
          }
        />
      ) : null}
      {waitRender ? (
        <div
          className={cn(
            "flex items-center justify-between gap-2 rounded-card border border-warning/25 bg-warning-soft px-3 py-2 text-xs text-warning",
            showHeader && "mt-2.5",
            waitClosing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
          )}
        >
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <Hourglass aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="truncate">{t("ai_browser_wait_bar")}</span>
          </span>
          <Button
            className="shrink-0 font-medium text-warning underline decoration-warning/40 underline-offset-2 hover:decoration-warning"
            onClick={() => setFull(true)}
            variant="bare"
          >
            {t("ai_browser_takeover")}
          </Button>
        </div>
      ) : null}
      <MonitorFrame
        className={cn(showHeader || waitRender ? "mt-2.5" : "", waiting && "border-accent-strong/70")}
        controls={
          <BrowserToolbar
            actions={
              <IconButton label={t("ai_browser_full")} onClick={() => setFull(true)} shape="square" size="sm">
                <Maximize2 aria-hidden="true" className="size-3.5" />
              </IconButton>
            }
            bare
            compact
            send={send}
            view={shown}
          />
        }
        density="compact"
        mediaClassName="flex-none select-none"
        status={
          <>
            <StatusChip
              size="compact"
              text={waiting ? t("ai_browser_act_wait") : t("ai_browser_live_status")}
              tone={waiting ? "pending" : "ok"}
            />
            {multi ? (
              <SessionMenu
                activeId={activeId}
                container={overlayPanel}
                entries={entries}
                onOpenChange={setSessionMenuOpen}
                onPick={setTab}
                open={sessionMenuOpen}
              />
            ) : null}
          </>
        }
        statusActions={
          <span className="font-mono text-xs tabular-nums text-ink-3">
            {shown.w || VIEWPORT_W()}×{shown.h || VIEWPORT_H()}
          </span>
        }
        tabs={
          pageTabs ? (
            <PageTabs
              className="bg-transparent px-2 py-1"
              compact
              onClose={(index) => void send({ type: "close_tab", index })}
              onPick={(index) => void send({ type: "switch_tab", index })}
              tabs={pageTabs}
            />
          ) : undefined
        }
      >
        <Button
          aria-label={t("ai_browser_full")}
          className="group relative block w-full cursor-zoom-in overflow-hidden bg-black p-0"
          onClick={() => setFull(true)}
          variant="bare"
        >
          <FrameImage
            className="block w-full"
            compact
            imgClassName="block w-full object-contain object-top"
            overlay={<ActionMark dense view={shown} />}
            view={shown}
          />
          <span className="pointer-events-none absolute bottom-2.5 end-2.5 z-30 flex justify-end">
            <span
              className={cn(
                GLASS,
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-ink opacity-0 transition-[opacity,background-color,border-color,color] dur-fast ease-standard group-hover:bg-accent-soft group-hover:text-accent group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100",
              )}
            >
              <Maximize2 aria-hidden="true" className="size-3.5" />
              {t("ai_browser_takeover")}
            </span>
          </span>
        </Button>
      </MonitorFrame>
      {waitRender
        ? createPortal(
            <div
              className={cn(
                "fixed inset-x-4 z-40 flex justify-center lg:hidden",
                waitClosing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
              )}
              inert={waitClosing}
              style={{
                // Host sets --zjs-composer-h when a bottom composer is mounted;
                // 4rem default fallback keeps the pill above mobile chrome.
                bottom: "calc(var(--zjs-composer-h, 4rem) + env(safe-area-inset-bottom, 0px) + 0.75rem)",
              }}
            >
              <div
                className={cn(GLASS_STRONG, "flex w-full max-w-md items-center gap-2 rounded-full py-1.5 ps-4 pe-1.5")}
              >
                <Button
                  className="flex min-w-0 flex-1 items-center gap-2.5 text-start"
                  onClick={() => setFull(true)}
                  variant="bare"
                >
                  <span className="min-w-0 flex-1 leading-snug">
                    <span className="block text-control font-medium text-ink">
                      {t("ai_browser_wait", { s: String(waitLeft) })} · {t("ai_browser_wait_bar")}
                    </span>
                    <span className="block truncate text-xs text-ink-3">{view.title || hostnameOf(view.url)}</span>
                  </span>
                  <span className="shrink-0 text-xs font-medium text-accent">{t("ai_browser_open")}</span>
                </Button>
                {/* Mobile bar Done (`closeAfter=false`): one tap without opening
                    takeover; countdown ends when server frame arrives. */}
                <MirrorDoneButton
                  ariaLabel={t("ai_browser_done_hint")}
                  closeAfter={false}
                  hint={t("ai_browser_done_hint")}
                  label={t("ai_browser_done")}
                  send={send}
                  session="lead"
                  variant="pill"
                />
              </div>
            </div>,
            overlayPanel ?? document.body,
          )
        : null}
      <BrowserLightbox
        onClose={() => setFull(false)}
        onTab={setTab}
        open={full}
        sessions={sessions}
        tab={activeId}
        view={view}
      />
    </section>
  );
}
