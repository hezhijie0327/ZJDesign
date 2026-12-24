// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The interactive browser session's fullscreen takeover: the live page
    at full size, the user's clicks/wheel/keys forwarded to the session's
    page.  Every session (lead or a subagent's keyed session) and every
    in-session page is directly controllable: the session switcher swaps
    sessions, the page-tab strip switches pages, the address bar navigates,
    and the frame forwards pointer/typing input -- regardless of whether a
    wait_user window is open or which session the model is driving.
    Smooth close via useExitPresence default window, reference-counted
    body scroll lock. Chrome is ONE flat browser frame (surface + hairlines,
    not stacked floating pills); the stage fits the exact frame aspect by
    measured box so `frameCoords` stays pixel-exact without letterboxing. */

import { ArrowUp, Check, ExternalLink, Keyboard, MousePointerClick, X } from "lucide-react";
import { type RefObject, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Badge } from "../../atoms/Badge/index.ts";
import { Button } from "../../atoms/Button/index.ts";
import { useDialogFocus } from "../../hooks/index.ts";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useScrollLock } from "../../hooks/useScrollLock.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, MODAL_PANEL } from "../../styles/index.ts";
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

const CHROME_ICON_BTN =
  "grid size-7 shrink-0 place-items-center rounded-md text-ink-3 transition-colors dur-fast hover:bg-surface-2 hover:text-ink";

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
  const w = spaceW || VIEWPORT_W() || 1280;
  const h = spaceH || VIEWPORT_H() || 800;
  return {
    x: Math.round(((event.clientX - rect.left) / (rect.width || 1)) * w),
    y: Math.round(((event.clientY - rect.top) / (rect.height || 1)) * h),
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
          suppressClickRef.current = false;
          return;
        }
        event.stopPropagation();
        const { x, y } = frameCoords(event, shown.w, shown.h);
        send({ type: "click", x, y });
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

export interface BrowserLightboxProps {
  onClose: () => void;
  sessions?: Record<string, MirrorView>;
  tab: string;
  onTab: (id: string) => void;
  view: MirrorView;
  /** Controlled visibility (default true for legacy callers that mount on
      open). Closing stays mounted for useExitPresence's default window. */
  open?: boolean;
  className?: string;
}

export function BrowserLightbox({ onClose, sessions, tab, onTab, view, open = true, className }: BrowserLightboxProps) {
  const t = useZjT();
  const { render, closing } = useExitPresence(open);
  const dialogRef = useDialogFocus<HTMLDivElement>(render && !closing);
  useScrollLock(render && !closing);
  const [draft, setDraft] = useState("");
  const wheelLock = useRef(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const stageInnerRef = useRef<HTMLDivElement | null>(null);
  const [stageSize, setStageSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const entries = sessionEntries(sessions, view);
  const multi = entries.length > 1;
  const activeId = resolveSessionId(entries, tab);
  const activeView = entries.find(([sid]) => sid === activeId)?.[1] ?? view;
  const { shown, send } = useMirrorFrame(activeView, activeId);
  const waitLeft = sessions?.lead?.waitLeft ?? (activeId === "lead" ? activeView.waitLeft : undefined);
  const waiting = waitLeft !== undefined;
  const dragStartRef = useRef<{ x1: number; y1: number } | null>(null);
  const [dragTrail, setDragTrail] = useState<{ x1: number; y1: number; x: number; y: number } | null>(null);
  const suppressClickRef = useRef(false);
  const [frameFailed, setFrameFailed] = useState(!shown.img);
  useEffect(() => {
    setFrameFailed(!shown.img);
  }, [shown.img]);

  const sendRef = useRef(send);
  sendRef.current = send;

  // Measure the inner stage box so the frame box fits with its EXACT aspect
  // ratio (zero letterbox -> frameCoords maps through rect.width/height 1:1).
  useEffect(() => {
    if (!render) {
      return;
    }
    const el = stageInnerRef.current;
    if (!el) {
      return;
    }
    const measure = () => {
      setStageSize({ w: el.clientWidth, h: el.clientHeight });
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [render]);

  // Wheel forwarding attaches whenever the stage actually mounts (`render`
  // can flip false -> true on an already-mounted component). The native
  // non-passive listener prevents the page behind the overlay from moving.
  useEffect(() => {
    if (!render) {
      return;
    }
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
  }, [render]);

  // Escape closes the takeover (the keyboard bar's explicit Esc chip still
  // forwards Escape to the remote page when that is what the user means).
  useEffect(() => {
    if (!render || closing) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [render, closing, onClose]);

  const forward = (action: Parameters<typeof send>[0]) => {
    void send(action);
  };

  // DIRECT TYPING: with the takeover focused, every key lands on the
  // session's page; interactive targets are EXEMPT so the takeover's own
  // controls compose/activate locally.
  const onDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (closing) {
      return;
    }
    const target = event.target as HTMLElement;
    if (target.closest("input, textarea, select, button, a")) {
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey) {
      return;
    }
    if (event.key.length === 1) {
      event.preventDefault();
      forward({ type: "type", text: event.key });
    } else if (["Enter", "Backspace", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
      event.preventDefault();
      forward({ type: "key", key: event.key });
    }
  };

  const finishAndClose = () => {
    void send({ session: "lead", type: "done" });
    onClose();
  };

  if (!render) {
    return null;
  }

  const pageTabs = shown.tabs && shown.tabs.length > 1 ? shown.tabs : null;
  const frameW = shown.w || VIEWPORT_W() || 1280;
  const frameH = shown.h || VIEWPORT_H() || 800;
  const availW = stageSize.w || 960;
  const availH = stageSize.h || 600;
  const scale = Math.min(availW / frameW, availH / frameH);
  const fittedW = Math.max(1, Math.floor(frameW * scale));
  const fittedH = Math.max(1, Math.floor(frameH * scale));
  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-100 flex items-center justify-center bg-scrim p-2 backdrop-blur-scrim sm:p-6",
        closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
      )}
      inert={closing}
      role="presentation"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        onClick={() => {
          if (!closing) {
            onClose();
          }
        }}
      />
      <div
        aria-label={t("ai_browser_live")}
        aria-modal="true"
        className={cn(
          MODAL_PANEL,
          "relative z-20 flex h-[calc(100dvh-1.5rem)] w-full max-w-[min(84rem,calc(100vw-1.5rem))] flex-col overflow-hidden outline-none sm:h-[calc(100dvh-3rem)]",
          closing ? "pointer-events-none animate-paper-out" : "animate-paper-in",
          className,
        )}
        inert={closing}
        onKeyDown={onDialogKeyDown}
        ref={dialogRef}
        role="dialog"
        tabIndex={-1}
      >
        {/* ONE flat browser frame: tabs on the shared track -> active tab
            meets the surface toolbar -> hairline -> the page */}
        <div className="shrink-0 bg-surface">
          {multi || pageTabs ? (
            <div className="bg-surface-2/40">
              {multi ? (
                <SessionTabs activeId={activeId} entries={entries} onPick={onTab} className="px-2 pt-1.5" />
              ) : null}
              {pageTabs ? (
                <PageTabs
                  className="bg-transparent px-2 pb-1.5"
                  onClose={(index) => {
                    forward({ type: "close_tab", index });
                  }}
                  onPick={(index) => {
                    forward({ type: "switch_tab", index });
                  }}
                  tabs={pageTabs}
                />
              ) : null}
            </div>
          ) : null}
          <BrowserToolbar
            actions={
              <>
                {waiting ? (
                  <Badge className="hidden tabular-nums sm:inline-flex" tone="warning" variant="soft">
                    {t("ai_browser_wait", { s: String(waitLeft) })}
                  </Badge>
                ) : null}
                <a
                  aria-label={t("open_source")}
                  className={cn(CHROME_ICON_BTN, "hidden sm:grid")}
                  href={shown.url}
                  rel="noreferrer"
                  target="_blank"
                  title={shown.url}
                >
                  <ExternalLink aria-hidden="true" className="size-3.5" />
                </a>
                <button
                  aria-label={t("ai_browser_close")}
                  className={CHROME_ICON_BTN}
                  data-dialog-close=""
                  onClick={() => {
                    if (!closing) {
                      onClose();
                    }
                  }}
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
        </div>
        {/* stage: one quiet ground, one hairline frame at exact aspect */}
        {/* biome-ignore lint/a11y/noStaticElementInteractions lint/a11y/useKeyWithClickEvents: the takeover stage -- clicks on the frame forward as viewport coordinates; clicks on the backdrop only restore focus */}
        <div
          className="relative flex min-h-0 flex-1 flex-col bg-surface-2/50 p-2 sm:p-3"
          onClick={(event) => {
            if (event.target === event.currentTarget || event.target === stageInnerRef.current) {
              dialogRef.current?.focus();
            }
          }}
          ref={stageRef}
        >
          <div className="flex h-full w-full min-h-0 items-center justify-center" ref={stageInnerRef}>
            <div
              className="relative overflow-hidden rounded-md bg-paper ring-1 ring-line"
              style={{ width: `${fittedW}px`, height: `${fittedH}px` }}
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
                  className="pointer-events-none absolute inset-0 z-30 h-full w-full"
                  preserveAspectRatio="none"
                  viewBox={`0 0 ${frameW} ${frameH}`}
                >
                  <line
                    className="text-accent-strong"
                    stroke="currentColor"
                    strokeDasharray="10 8"
                    strokeWidth={4}
                    x1={dragTrail.x1}
                    x2={dragTrail.x}
                    y1={dragTrail.y1}
                    y2={dragTrail.y}
                  />
                  <circle className="fill-accent-strong" cx={dragTrail.x1} cy={dragTrail.y1} r={7} />
                  <circle className="fill-accent-strong" cx={dragTrail.x} cy={dragTrail.y} r={7} />
                </svg>
              ) : null}
            </div>
          </div>
        </div>
        {/* bottom control bar: flat input field + external Esc keycap chip */}
        <div className="flex shrink-0 items-center gap-2 border-t border-line bg-surface px-3 py-2.5 sm:px-4">
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            <form
              className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-field border border-line bg-bg px-2.5 transition-colors dur-fast focus-within:border-accent/50 focus-within:bg-paper"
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
                className="h-8 min-w-0 flex-1 bg-transparent text-xs text-ink outline-none placeholder:text-ink-3"
                onChange={(event) => setDraft(event.target.value)}
                placeholder={t("ai_browser_type_hint")}
                value={draft}
              />
              <Button
                aria-label={t("ai_browser_send")}
                className="size-6 justify-center rounded-md px-0"
                disabled={!draft.trim()}
                title={t("ai_browser_send")}
                type="submit"
                variant="primary"
              >
                <ArrowUp aria-hidden="true" className="size-3.5" />
              </Button>
            </form>
            <button
              aria-label={t("ai_browser_kb_esc")}
              className="hidden h-8 shrink-0 items-center rounded-md px-2 font-mono text-xs text-ink-3 transition-colors dur-fast hover:bg-surface-2 hover:text-ink sm:inline-flex"
              onClick={() => {
                forward({ type: "key", key: "Escape" });
              }}
              title={t("ai_browser_kb_esc")}
              type="button"
            >
              Esc
            </button>
          </div>
          {waiting ? (
            <Button
              className="h-9 shrink-0 px-3.5"
              onClick={finishAndClose}
              title={t("ai_browser_done_hint")}
              variant="primary"
            >
              <Check aria-hidden="true" className="size-3.5" />
              {t("ai_browser_done")}
            </Button>
          ) : (
            <span className="hidden shrink-0 items-center gap-1.5 ps-1 text-xs text-ink-3 md:inline-flex">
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
