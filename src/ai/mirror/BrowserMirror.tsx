import { Check, Globe, Hourglass, Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The interactive browser session's mirror: the rail's live card (the
    model-driven page, streamed frame by frame) plus the Lightbox
    takeover (the user's clicks/wheel/keys forwarded to the session's
    page) and the MOBILE wait bar (below lg the rail stacks under the
    answer -- a fixed bottom pill keeps the operation window reachable
    from anywhere on the page).  A wait_user window AUTO-OPENS the
    takeover once: the run blocks on the user, so hiding the prompt
    behind a rail card would stall the run silently.  The frames ride
    the run's ``browser`` wire events; the bytes never persist. */

import { Badge } from "../../atoms/Badge/index.ts";
import { StatusChip } from "../../atoms/Badge/StatusChip.tsx";
import { IconButton } from "../../atoms/IconButton/index.ts";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useZjT } from "../../i18n/index.ts";
import { RunHeader } from "../../matter/run/RunHeader.tsx";
import { MonitorFrame } from "../../media/MonitorFrame.tsx";
import { CHIP_SOLID_SM, cn, GLASS_STRONG, PRESS } from "../../styles/index.ts";
import { postBrowserInput } from "../browserInput.ts";
import { hostnameOf } from "../url.ts";
import { BrowserLightbox } from "./BrowserLightbox.tsx";
import {
  ActionMark,
  BrowserToolbar,
  FrameImage,
  type MirrorView,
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

/** The rail's transient section: pinned FIRST while a session is live.
    One flat `MonitorFrame` console card (compact density) — status strip
    (live/wait chip + session dropdown when multi-session + mono resolution)
    + ONE page-tab track (only when the session has >1 page) + slim address
    bar on the frame seams, then the fixed-dark media well with the dense
    action mark. */
export function BrowserMirrorSection({
  view,
  sessions,
  className,
  autoOpenOnWait = true,
  showHeader = true,
}: BrowserMirrorSectionProps) {
  const t = useZjT();
  const [tab, setTab] = useState("lead");
  const [full, setFull] = useState(false);
  const [sessionMenuOpen, setSessionMenuOpen] = useState(false);
  const entries = sessionEntries(sessions, view);
  const multi = entries.length > 1;
  const activeId = resolveSessionId(entries, tab);
  const activeView = entries.find(([sid]) => sid === activeId)?.[1] ?? view;
  const { shown, send } = useMirrorFrame(activeView, activeId);
  // the wait window belongs to the lead session (only it blocks on the
  // human) -- the card surfaces the countdown/Done wherever the viewer is
  const waitLeft = sessions?.lead?.waitLeft ?? (activeId === "lead" ? activeView.waitLeft : undefined);
  const waiting = waitLeft !== undefined;
  const { render: waitRender, closing: waitClosing } = useExitPresence(waiting);
  // a wait_user window auto-opens the takeover ONCE per window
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
                  {/* the operation window's DONE affordance at the card level:
                      the takeover holds the primary button, but the takeover is
                      minimizable -- a viewer who closed it must not wait out the
                      countdown to tell the model the page is ready */}
                  <button
                    className={cn(CHIP_SOLID_SM, "shrink-0")}
                    onClick={() => {
                      void postBrowserInput({ session: "lead", type: "done" });
                    }}
                    title={t("ai_browser_done_hint")}
                    type="button"
                  >
                    <Check aria-hidden="true" className="size-3" />
                    {t("ai_browser_done")}
                  </button>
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
            waitClosing && "opacity-60",
          )}
        >
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <Hourglass aria-hidden="true" className="size-3.5 shrink-0" />
            <span className="truncate">{t("ai_browser_wait_bar")}</span>
          </span>
          <button
            className="shrink-0 font-medium text-warning underline decoration-warning/40 underline-offset-2 transition-colors dur-fast hover:decoration-warning"
            onClick={() => {
              setFull(true);
            }}
            type="button"
          >
            {t("ai_browser_takeover")}
          </button>
        </div>
      ) : null}
      <MonitorFrame
        className={cn(showHeader || waitRender ? "mt-2.5" : "", waiting && "border-accent-strong/70")}
        controls={
          <BrowserToolbar
            actions={
              <IconButton
                label={t("ai_browser_full")}
                onClick={() => {
                  setFull(true);
                }}
                shape="square"
                size="sm"
              >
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
              onClose={(index) => {
                void send({ type: "close_tab", index });
              }}
              onPick={(index) => {
                void send({ type: "switch_tab", index });
              }}
              tabs={pageTabs}
            />
          ) : undefined
        }
      >
        <button
          aria-label={t("ai_browser_full")}
          className="group relative block w-full cursor-zoom-in overflow-hidden bg-black"
          onClick={() => {
            setFull(true);
          }}
          type="button"
        >
          <FrameImage
            compact
            className="block w-full"
            imgClassName="block w-full object-contain object-top"
            overlay={<ActionMark dense view={shown} />}
            view={shown}
          />
          <span className="pointer-events-none absolute bottom-2.5 end-2.5 z-30 flex justify-end">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-glass px-2.5 py-1 text-xs font-medium text-ink opacity-0 shadow-glass backdrop-blur-glass transition-opacity dur-fast group-hover:bg-accent-soft group-hover:text-accent group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100">
              <Maximize2 aria-hidden="true" className="size-3.5" />
              {t("ai_browser_takeover")}
            </span>
          </span>
        </button>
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
                bottom: "calc(var(--zjs-composer-h, 4rem) + env(safe-area-inset-bottom, 0px) + 0.75rem)",
              }}
            >
              <div
                className={cn(GLASS_STRONG, "flex w-full max-w-md items-center gap-2 rounded-full py-1.5 ps-4 pe-1.5")}
              >
                <button
                  className="flex min-w-0 flex-1 items-center gap-2.5 text-start"
                  onClick={() => {
                    setFull(true);
                  }}
                  type="button"
                >
                  <span className="min-w-0 flex-1 leading-snug">
                    <span className="block text-control font-medium text-ink">
                      {t("ai_browser_wait", { s: String(waitLeft) })} · {t("ai_browser_wait_bar")}
                    </span>
                    <span className="block truncate text-xs text-ink-3">{view.title || hostnameOf(view.url)}</span>
                  </span>
                  <span className="shrink-0 text-xs font-medium text-accent">{t("ai_browser_open")}</span>
                </button>
                {/* the bar's own DONE chip: finishing the window must not
                    require opening the takeover -- one tap from anywhere */}
                <button
                  aria-label={t("ai_browser_done_hint")}
                  className={cn(
                    "flex shrink-0 items-center gap-1.5 rounded-full bg-accent-strong px-3.5 py-2 text-control font-medium text-accent-contrast hover:bg-accent-strong-hover",
                    PRESS,
                  )}
                  onClick={() => {
                    void postBrowserInput({ session: "lead", type: "done" });
                  }}
                  title={t("ai_browser_done_hint")}
                  type="button"
                >
                  <Check aria-hidden="true" className="size-3.5" />
                  {t("ai_browser_done")}
                </button>
              </div>
            </div>,
            document.body,
          )
        : null}
      {/* Always mounted while the section lives: BrowserLightbox owns its
          exit-presence window so closing plays the exit instead of snapping
          out of the DOM. */}
      <BrowserLightbox
        onClose={() => {
          setFull(false);
        }}
        onTab={setTab}
        open={full}
        sessions={sessions}
        tab={activeId}
        view={view}
      />
    </section>
  );
}
