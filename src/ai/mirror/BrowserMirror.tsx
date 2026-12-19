import { RunHeader } from "../../components/index.ts";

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

import { Check, Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useZjT } from "../../i18n/index.ts";
import { CHIP_BTN, CHIP_SOLID_SM, cn } from "../../styles/index.ts";
import { postBrowserInput } from "../browserInput.ts";
import { hostnameOf } from "../url.ts";
import { BrowserLightbox } from "./BrowserLightbox.tsx";
import {
  ActionMark,
  BrowserToolbar,
  FrameImage,
  LivePulse,
  type MirrorView,
  PageTabs,
  resolveSessionId,
  SessionTabs,
  sessionEntries,
  useMirrorFrame,
} from "./mirrorParts.tsx";

/** The rail's transient section: pinned FIRST while a session is live.
    A wait_user window auto-opens the takeover ONCE per window (the run
    blocks on the user); minimizing keeps it closed until the next
    window.  Also renders the MOBILE wait bar (fixed bottom pill, below
    lg) so the same window stays reachable from anywhere on the page.
    R3B: with PARALLEL SESSIONS (the lead + delegating subagents) the
    card grows a session switcher; every session and every in-session
    page is directly controllable from the card chrome or the takeover. */
export function BrowserMirrorSection({ view, sessions }: { view: MirrorView; sessions?: Record<string, MirrorView> }) {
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
  // a wait_user window auto-opens the takeover ONCE per window
  const windowOpen = useRef(false);
  useEffect(() => {
    if (waitLeft === undefined) {
      windowOpen.current = false;
      return;
    }
    if (!windowOpen.current) {
      windowOpen.current = true;
      setFull(true);
    }
  }, [waitLeft]);
  const pageTabs = shown.tabs && shown.tabs.length > 1 ? shown.tabs : null;
  return (
    <section aria-label={t("ai_browser_live")} className="mb-5">
      <RunHeader
        icon={LivePulse}
        title={t("ai_browser_live")}
        trailing={
          waiting ? (
            <>
              <span className="shrink-0 font-mono text-xs tabular-nums text-ink-3" title={t("ai_browser_wait_hint")}>
                {t("ai_browser_wait", { s: String(waitLeft) })}
              </span>
              {/* the operation window's DONE affordance at the card level:
                  the takeover holds the primary button, but the takeover is
                  minimizable -- a viewer who closed it must not wait out the
                  countdown to tell the model the page is ready */}
              <button
                className={`${CHIP_SOLID_SM} shrink-0`}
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
          ) : null
        }
      />
      <div
        className={cn(
          "mt-3 overflow-hidden rounded-xl border bg-surface transition-shadow",
          waiting ? "border-accent-strong/50 shadow-card" : "border-line/80",
        )}
      >
        {multi ? (
          <div className="border-b border-line/70 bg-surface-2/40 px-2 py-1.5">
            <SessionTabs activeId={activeId} entries={entries} onPick={setTab} />
          </div>
        ) : null}
        {pageTabs ? (
          <PageTabs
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
        <BrowserToolbar
          actions={
            <button
              aria-label={t("ai_browser_full")}
              className={CHIP_BTN}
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
            overlay={<ActionMark view={shown} />}
            view={shown}
          />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center p-2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-2.5 py-1 text-[11px] font-medium text-ink-2 shadow-card ring-1 ring-line backdrop-blur-sm">
              <Maximize2 aria-hidden="true" className="size-3" />
              {t("ai_browser_takeover")}
            </span>
          </span>
        </button>
      </div>
      {waiting
        ? createPortal(
            <div className="fixed inset-x-4 bottom-4 z-40 flex animate-fade-up justify-center gap-2 lg:hidden">
              <button
                className="flex min-w-0 max-w-md flex-1 items-center gap-2.5 rounded-2xl border border-accent-strong/40 bg-surface px-4 py-3 text-start shadow-card transition-colors hover:border-accent"
                onClick={() => {
                  setFull(true);
                }}
                type="button"
              >
                <LivePulse />
                <span className="min-w-0 flex-1 leading-snug">
                  <span className="block text-control font-medium text-ink">{t("ai_browser_wait_bar")}</span>
                  <span className="block truncate text-xs text-ink-3">{view.title || hostnameOf(view.url)}</span>
                </span>
                <span className="shrink-0 rounded-full bg-accent-strong px-3 py-1.5 text-control font-medium text-accent-contrast">
                  {t("ai_browser_open")}
                </span>
              </button>
              {/* the bar's own DONE chip: finishing the window must not
                  require opening the takeover -- the same signal the rail
                  header carries on desktop, one tap from anywhere */}
              <button
                aria-label={t("ai_browser_done_hint")}
                className="flex shrink-0 items-center gap-1.5 self-center rounded-2xl bg-accent-strong px-3.5 py-3 text-control font-medium text-accent-contrast transition-colors hover:bg-accent-strong-hover"
                onClick={() => {
                  void postBrowserInput({ session: "lead", type: "done" });
                }}
                title={t("ai_browser_done_hint")}
                type="button"
              >
                <Check aria-hidden="true" className="size-4" />
                {t("ai_browser_done")}
              </button>
            </div>,
            document.body,
          )
        : null}
      {full ? (
        // the takeover opens for EVERY live session (the user may drive the
        // lead or any subagent's page directly -- switching tabs inside the
        // takeover is part of the same surface)
        <BrowserLightbox
          onClose={() => {
            setFull(false);
          }}
          onTab={setTab}
          sessions={sessions}
          tab={activeId}
          view={view}
        />
      ) : null}
    </section>
  );
}
