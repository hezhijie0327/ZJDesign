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
import { RunHeader } from "../../components/index.ts";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useZjT } from "../../i18n/index.ts";
import { CARD_FLAT, CHIP_SOLID_SM, cn, GLASS_STRONG, PRESS } from "../../styles/index.ts";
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
  SessionTabs,
  sessionEntries,
  useMirrorFrame,
} from "./mirrorParts.tsx";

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
    One quiet surface card -- a single shared tab track (session switcher +
    page tabs on the same ground), one flat toolbar with square ghost
    buttons and a hairline seam, then the uncluttered frame with a dense
    action mark and a high-contrast takeover chip on hover/focus.
    `wait_user` surfaces a right-aligned countdown + Done button. */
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
  const hasTabs = multi || pageTabs !== null;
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
      <div className={cn(CARD_FLAT, "overflow-hidden", showHeader && "mt-2.5", waiting && "border-accent-strong/70")}>
        {waitRender ? (
          <div
            className={cn(
              "flex items-center justify-between gap-2 border-b border-warning/25 bg-warning-soft px-3 py-2 text-xs text-warning",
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
        {hasTabs ? (
          <div className="border-b border-line/70 bg-surface-2/50">
            {multi ? (
              <SessionTabs activeId={activeId} className="px-2 pt-1.5" entries={entries} onPick={setTab} />
            ) : null}
            {pageTabs ? (
              <PageTabs
                className="bg-transparent pb-1.5"
                compact
                onClose={(index) => {
                  void send({ type: "close_tab", index });
                }}
                onPick={(index) => {
                  void send({ type: "switch_tab", index });
                }}
                tabs={pageTabs}
              />
            ) : null}
          </div>
        ) : null}
        <BrowserToolbar
          actions={
            <button
              aria-label={t("ai_browser_full")}
              className="grid size-7 shrink-0 place-items-center rounded-md text-ink-3 transition-colors dur-fast hover:bg-surface-2 hover:text-ink"
              onClick={() => {
                setFull(true);
              }}
              title={t("ai_browser_full")}
              type="button"
            >
              <Maximize2 aria-hidden="true" className="size-3.5" />
            </button>
          }
          compact
          send={(action) => send(action)}
          view={shown}
        />
        <button
          aria-label={t("ai_browser_full")}
          className="group relative block w-full cursor-zoom-in overflow-hidden bg-surface-2/30"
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
          <span className="pointer-events-none absolute bottom-2.5 end-2.5 z-20 flex justify-end">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-surface/90 px-2.5 py-1 text-xs font-medium text-ink-2 shadow-card backdrop-blur-sm transition-colors dur-fast group-hover:bg-accent-soft group-hover:text-accent">
              <Maximize2 aria-hidden="true" className="size-3.5" />
              {t("ai_browser_takeover")}
            </span>
          </span>
        </button>
      </div>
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
          exit-presence window so closing plays the 150ms exit instead of
          snapping out of the DOM. */}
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
