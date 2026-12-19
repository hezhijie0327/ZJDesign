// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The interactive browser session's fullscreen takeover: the live page
    at full size, the user's clicks/wheel/keys forwarded to the session's
    page.  Every session (lead or a subagent's keyed session) and every
    in-session page is directly controllable: the session switcher swaps
    sessions, the page-tab strip switches pages, the address bar navigates,
    and the frame forwards pointer/typing input -- regardless of whether a
    wait_user window is open or which session the model is driving. */

import { ArrowUp, Check, ExternalLink, Keyboard, MousePointerClick, X } from "lucide-react";
import { type RefObject, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useDialogFocus } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { CARD, CHIP_BTN, CHIP_SOLID, cn, STATUS_CHIP } from "../../styles/index.ts";
import type { BrowserInputAction } from "../browserInput.ts";
import {
  ActionMark,
  BrowserToolbar,
  FramePlaceholder,
  frameSrc,
  type MirrorView,
  PageTabs,
  resolveSessionId,
  SessionTabs,
  sessionEntries,
  useMirrorFrame,
  VIEWPORT_H,
  VIEWPORT_W,
} from "./mirrorParts.tsx";

/** Map a click on the DISPLAYED frame to the session's viewport space.
    The space comes from the FRAME's own capture dimensions -- the
    viewport is whatever the session launched with, never a constant. */
function frameCoords(
  event: {
    clientX: number;
    clientY: number;
    currentTarget: { getBoundingClientRect(): DOMRect };
  },
  spaceW?: number,
  spaceH?: number,
): { x: number; y: number } {
  const rect = event.currentTarget.getBoundingClientRect();
  return {
    x: Math.round(((event.clientX - rect.left) / rect.width) * (spaceW || VIEWPORT_W())),
    y: Math.round(((event.clientY - rect.top) / rect.height) * (spaceH || VIEWPORT_H())),
  };
}

/** The takeover's interaction frame: the click/drag surface mapping
    viewport coordinates onto the session's page.  Rendered only for
    frames that carry bytes -- a byte-less frame is the placeholder. */
function InteractiveFrame({
  shown,
  send,
  dialogRef,
  suppressClickRef,
  dragStartRef,
  setDragTrail,
  onImageError,
}: {
  shown: MirrorView;
  send: (action: BrowserInputAction & { session?: string }) => void;
  dialogRef: RefObject<HTMLDivElement | null>;
  suppressClickRef: RefObject<boolean>;
  dragStartRef: RefObject<{ x1: number; y1: number } | null>;
  setDragTrail: (trail: { x1: number; y1: number; x: number; y: number } | null) => void;
  onImageError: () => void;
}) {
  return (
    /* biome-ignore lint/a11y/noStaticElementInteractions: the frame IS the
       interaction surface -- the click forwards as a viewport coordinate;
       keyboard users type via the bar below */
    <img
      alt={shown.title || shown.url}
      className="h-full w-full cursor-crosshair touch-none select-none object-contain"
      draggable={false}
      onClick={(event) => {
        if (suppressClickRef.current) {
          // a drag just landed -- the pointerup's synthetic click
          // must not also fire a tap at the endpoint
          suppressClickRef.current = false;
          return;
        }
        event.stopPropagation();
        const { x, y } = frameCoords(event, shown.w, shown.h);
        send({ type: "click", x, y });
        // clicking a non-focusable element blurs the takeover -- pull
        // focus back so direct typing keeps flowing
        dialogRef.current?.focus();
      }}
      onDragStart={(event) => {
        event.preventDefault();
      }}
      onError={onImageError}
      onPointerDown={(event) => {
        if (event.button !== 0) {
          return;
        }
        const { x, y } = frameCoords(event, shown.w, shown.h);
        dragStartRef.current = { x1: x, y1: y };
        setDragTrail({ x1: x, y1: y, x, y });
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!dragStartRef.current) {
          return;
        }
        const { x, y } = frameCoords(event, shown.w, shown.h);
        setDragTrail({ x1: dragStartRef.current.x1, y1: dragStartRef.current.y1, x, y });
      }}
      onPointerUp={(event) => {
        const start = dragStartRef.current;
        dragStartRef.current = null;
        setDragTrail(null);
        if (!start) {
          return;
        }
        const { x, y } = frameCoords(event, shown.w, shown.h);
        if (Math.abs(x - start.x1) + Math.abs(y - start.y1) < 8) {
          return; // a tap -- the click handler owns it
        }
        suppressClickRef.current = true;
        send({ type: "drag", x1: start.x1, y1: start.y1, x2: x, y2: y });
      }}
      role="presentation"
      src={frameSrc(shown.img)}
    />
  );
}

export function BrowserLightbox({
  onClose,
  sessions,
  tab,
  onTab,
  view,
}: {
  onClose: () => void;
  sessions?: Record<string, MirrorView>;
  tab: string;
  onTab: (id: string) => void;
  view: MirrorView;
}) {
  const t = useZjT();
  const dialogRef = useDialogFocus<HTMLDivElement>();
  const [draft, setDraft] = useState("");
  const wheelLock = useRef(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const entries = sessionEntries(sessions, view);
  const multi = entries.length > 1;
  const activeId = resolveSessionId(entries, tab);
  const activeView = entries.find(([sid]) => sid === activeId)?.[1] ?? view;
  const { shown, send } = useMirrorFrame(activeView, activeId);
  // the wait window belongs to the lead session (only it blocks on the human)
  const waitLeft = sessions?.lead?.waitLeft ?? (activeId === "lead" ? activeView.waitLeft : undefined);
  const waiting = waitLeft !== undefined;
  // the drag gesture: pointerdown stores the viewport-space start, move
  // updates the trail, up lands the slide (>=8px move; a smaller gesture
  // stays a tap).  The endpoint click is suppressed -- the pointerup's
  // synthetic click must not also fire a tap.
  const dragStartRef = useRef<{ x1: number; y1: number } | null>(null);
  const [dragTrail, setDragTrail] = useState<{ x1: number; y1: number; x: number; y: number } | null>(null);
  const suppressClickRef = useRef(false);
  // the frame's byte state, the result-thumbnail way (cardParts.Favicon):
  // seeded from byte-emptiness, flipped by the img's own onError (corrupt
  // bytes die the same door), RESET per frame
  const [frameFailed, setFrameFailed] = useState(!shown.img);
  useEffect(() => {
    setFrameFailed(!shown.img);
  }, [shown.img]);

  // React's synthetic onWheel is passive -- the takeover must STOP the
  // page behind the fixed overlay from scrolling, so the wheel listener
  // attaches natively (non-passive) once.  Every session's page scrolls
  // directly (the user drives any live session).
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const now = Date.now();
      if (now - wheelLock.current < 250) {
        return;
      }
      wheelLock.current = now;
      // the gesture's own axis rides: a pure horizontal wheel (shift+wheel,
      // sideways trackpad swipe, carousels) maps to deltaX -- mapping it
      // to a vertical -600 scrolled the page the wrong way
      if (event.deltaY === 0) {
        if (event.deltaX !== 0) {
          void sendRef.current({ type: "wheel", deltaX: event.deltaX > 0 ? 600 : -600, deltaY: 0 });
        }
        return;
      }
      void sendRef.current({
        type: "wheel",
        deltaX: 0,
        deltaY: event.deltaY > 0 ? 600 : -600,
      });
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, []);

  const sendRef = useRef(send);
  sendRef.current = send;
  const forward = (action: Parameters<typeof send>[0]) => {
    void send(action);
  };

  // DIRECT TYPING: with the takeover focused, every key lands on the
  // session's page (latin keys as keypresses; the text bar below stays
  // for IME/Chinese composition, which cannot forward key-by-key).
  // Interactive targets are EXEMPT -- their keys stay client-side, or a
  // keyboard user could never activate the address bar / close / done
  // buttons (and Tab must keep traversing the dialog's own controls).
  const onDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("input, textarea, select, button, a")) {
      return; // the takeover's own controls compose/activate locally
    }
    if (event.metaKey || event.ctrlKey || event.altKey) {
      return; // client-side shortcuts stay client-side
    }
    if (event.key.length === 1) {
      event.preventDefault();
      forward({ type: "type", text: event.key });
    } else if (
      ["Enter", "Backspace", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Escape"].includes(event.key)
    ) {
      event.preventDefault();
      forward({ type: "key", key: event.key });
    }
  };

  const finishAndClose = () => {
    void send({ session: "lead", type: "done" });
    onClose();
  };
  const pageTabs = shown.tabs && shown.tabs.length > 1 ? shown.tabs : null;
  const frameW = shown.w || VIEWPORT_W();
  const frameH = shown.h || VIEWPORT_H();
  const ratio = frameW / frameH;
  return createPortal(
    // the scrim is physical black (fragments.ts MODAL_SCRIM rule): an
    // ink-alpha veil reads as a white fog over the dark-tier pages
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-scrim/60 p-2 backdrop-blur-[2px] sm:p-6">
      <div aria-hidden="true" className="absolute inset-0 animate-fade-in" onClick={onClose} />
      <div
        aria-label={t("ai_browser_live")}
        aria-modal
        className={cn(
          "relative z-10 flex max-h-[calc(100dvh-1.5rem)] w-full animate-fade-up flex-col overflow-hidden outline-none sm:max-h-[calc(100dvh-3rem)]",
          "max-w-[min(74rem,calc(100vw-1.5rem))]",
          CARD,
          "shadow-pop",
        )}
        onKeyDown={onDialogKeyDown}
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
      >
        {multi ? (
          <div className="flex shrink-0 items-center border-b border-line/70 bg-surface-2/50 px-3 py-1.5">
            <SessionTabs activeId={activeId} entries={entries} onPick={onTab} />
          </div>
        ) : null}
        {pageTabs ? (
          <PageTabs
            onClose={(index) => {
              forward({ type: "close_tab", index });
            }}
            onPick={(index) => {
              forward({ type: "switch_tab", index });
            }}
            tabs={pageTabs}
          />
        ) : null}
        <BrowserToolbar
          actions={
            <>
              {waiting ? (
                <span
                  className={cn(STATUS_CHIP, "hidden tabular-nums sm:inline-flex")}
                  title={t("ai_browser_wait_hint")}
                >
                  {t("ai_browser_wait", { s: String(waitLeft) })}
                </span>
              ) : null}
              <a
                aria-label={t("open_source")}
                className={cn(CHIP_BTN, "hidden shrink-0 sm:grid")}
                href={shown.url}
                rel="noreferrer"
                target="_blank"
                title={shown.url}
              >
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
              <button
                aria-label={t("ai_browser_close")}
                className={CHIP_BTN}
                onClick={onClose}
                title={t("ai_browser_close")}
                type="button"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </>
          }
          editable
          send={send}
          view={shown}
        />
        {/* biome-ignore lint/a11y/noStaticElementInteractions lint/a11y/useKeyWithClickEvents: the takeover stage -- clicks on the frame forward as viewport coordinates; clicks on the backdrop only restore focus */}
        <div
          className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-surface-2/35 p-3 sm:p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              dialogRef.current?.focus();
            }
          }}
          ref={stageRef}
        >
          <div
            className="relative overflow-hidden rounded-xl border border-line bg-surface shadow-card"
            style={{
              aspectRatio: `${frameW} / ${frameH}`,
              width: `min(100%, calc((100dvh - 14rem) * ${ratio}))`,
            }}
          >
            {frameFailed || !shown.img ? (
              <FramePlaceholder className="h-full w-full" view={shown} />
            ) : (
              <>
                <InteractiveFrame
                  dialogRef={dialogRef}
                  dragStartRef={dragStartRef}
                  onImageError={() => {
                    setFrameFailed(true);
                  }}
                  send={(action) => {
                    forward(action as Parameters<typeof forward>[0]);
                  }}
                  setDragTrail={setDragTrail}
                  shown={shown}
                  suppressClickRef={suppressClickRef}
                />
                <ActionMark view={shown} />
              </>
            )}
            {dragTrail ? (
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                preserveAspectRatio="none"
                viewBox={`0 0 ${frameW} ${frameH}`}
              >
                <line
                  className="text-accent"
                  stroke="currentColor"
                  strokeDasharray="10 8"
                  strokeWidth={4}
                  x1={dragTrail.x1}
                  x2={dragTrail.x}
                  y1={dragTrail.y1}
                  y2={dragTrail.y}
                />
                <circle className="fill-accent" cx={dragTrail.x1} cy={dragTrail.y1} r={7} />
                <circle className="fill-accent" cx={dragTrail.x} cy={dragTrail.y} r={7} />
              </svg>
            ) : null}
          </div>
        </div>
        {/* the keyboard bar: type IME/Chinese text here and send it to the
            session (direct typing already reaches the page while the frame
            is focused); the Esc keycap forwards Escape; Done hands the
            page back to the model (wait window only) */}
        <div className="flex shrink-0 items-center gap-2 border-t border-line/80 bg-surface px-3 py-2.5">
          <form
            className="flex min-w-0 flex-1 items-center gap-1.5 rounded-xl border border-line bg-surface-2/40 py-1 pe-1 ps-3 transition-colors focus-within:border-accent/60 focus-within:bg-surface focus-within:ring-2 focus-within:ring-accent/15"
            onSubmit={(event) => {
              event.preventDefault();
              if (draft.trim()) {
                forward({ type: "type", text: draft });
                setDraft("");
              }
            }}
          >
            <Keyboard aria-hidden="true" className="size-4 shrink-0 text-ink-3" />
            <input
              aria-label={t("ai_browser_type_hint")}
              className="h-8 min-w-0 flex-1 bg-transparent px-1 text-[13px] text-ink outline-none placeholder:text-ink-3"
              onChange={(event) => setDraft(event.target.value)}
              placeholder={t("ai_browser_type_hint")}
              value={draft}
            />
            <button
              aria-label={t("ai_browser_kb_esc")}
              className="hidden h-7 shrink-0 items-center rounded-lg border border-line bg-surface px-2 font-mono text-[11px] leading-none text-ink-3 transition-colors hover:border-accent hover:text-accent sm:inline-flex"
              onClick={() => {
                forward({ type: "key", key: "Escape" });
              }}
              title={t("ai_browser_kb_esc")}
              type="button"
            >
              Esc
            </button>
            <button
              aria-label={t("ai_browser_send")}
              className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent-strong text-accent-contrast transition-colors hover:bg-accent-strong-hover active:scale-[0.97] disabled:pointer-events-none disabled:bg-surface-2 disabled:text-ink-3"
              disabled={!draft.trim()}
              title={t("ai_browser_send")}
              type="submit"
            >
              <ArrowUp aria-hidden="true" className="size-4" />
            </button>
          </form>
          {waiting ? (
            <button
              className={cn(CHIP_SOLID, "h-10 shrink-0 px-4")}
              onClick={finishAndClose}
              title={t("ai_browser_done_hint")}
              type="button"
            >
              <Check aria-hidden="true" className="size-3.5" />
              {t("ai_browser_done")}
            </button>
          ) : (
            <span className="hidden shrink-0 items-center gap-1.5 ps-1 text-[11px] text-ink-3 md:inline-flex">
              <MousePointerClick aria-hidden="true" className="size-3.5" />
              {t("ai_browser_control_hint")}
            </span>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
