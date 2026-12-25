// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The interactive browser session's console takeover, built on the family
    `MonitorFrame` grammar (ZJKVM console anatomy):
    - window mode (desktop/tablet): status strip (live/wait chip + mono
      resolution + countdown / Done / external / picture-fullscreen / close)
      -> shared tab track -> address control bar -> exact-aspect black media
      well, centred on the warm paper `--bg` desk inside the modal.
    - phone portrait window: flush edge-to-edge MonitorFrame, no tab/control
      bands — black cinema well (`flex-1`) between status strip and bottom
      `ActionDock`; tabs/sessions/address and keyboard live in `MobileSheet`s.
    - picture fullscreen & short landscape phones: `MonitorFrame
      fullscreen immersive` (pure black well + letterboxed picture, all bars
      hidden) with ONE floating `TOOLBAR` optical-glass pill in the overlay
      slot that auto-hides on 2.5s non-touch idle while no panel is open.
    Panels portal INTO the dialog node (`container`) so their z-60/z-90 tiers
    and Tab scope stay inside this z-100 modal; native fullscreen is requested
    on `document.documentElement` so portaled panels stay reachable. */

import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Keyboard as KeyboardIcon,
  Layers,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
} from "lucide-react";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Badge } from "../../atoms/Badge/index.ts";
import { StatusChip } from "../../atoms/Badge/StatusChip.tsx";
import { Button } from "../../atoms/Button/index.ts";
import { IconButton } from "../../atoms/IconButton/index.ts";
import { ActionDock } from "../../elements/ActionDock/index.ts";
import { Popover } from "../../elements/Popover/index.ts";
import { useDialogFocus } from "../../hooks/index.ts";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useIsMobile } from "../../hooks/useIsMobile.ts";
import { useScrollLock } from "../../hooks/useScrollLock.ts";
import { useZjT } from "../../i18n/index.ts";
import { MonitorFrame } from "../../media/MonitorFrame.tsx";
import { MobileSheet } from "../../mobile/MobileSheet.tsx";
import { cn, ICON_BTN, TOOLBAR, TOOLBAR_DIVIDER } from "../../styles/index.ts";
import type { BrowserInputAction } from "../browserInput.ts";
import { BrowserKeyboardPanel } from "./BrowserKeyboardPanel.tsx";
import { BrowserTabsPanel } from "./BrowserTabsPanel.tsx";
import {
  ActionMark,
  BrowserToolbar,
  FramePlaceholder,
  frameSrc,
  type MirrorSend,
  type MirrorView,
  PageTabs,
  resolveSessionId,
  sessionEntries,
  useMirrorFrame,
  VIEWPORT_H,
  VIEWPORT_W,
} from "./mirrorParts.tsx";
import { SessionMenu } from "./SessionMenu.tsx";
import { useLandscapeCompact } from "./useLandscapeCompact.ts";

type MirrorPanel = "tabs" | "keyboard" | "sessions";
type SheetPanel = "tabs" | "keyboard";

/** Map a click on the DISPLAYED frame box to the session's viewport space.
    The box itself is sized to the frame's exact aspect ratio, so rect maps
    1:1 with zero letterbox; the space comes from the FRAME's own capture
    dimensions, never a constant. */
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
    viewport coordinates onto the session's page. Rendered only for frames
    that carry bytes; touches outside the fitted picture hit the black well
    instead and never jump the remote cursor. */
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
  send: (action: BrowserInputAction) => void;
  dialogRef: { current: HTMLDivElement | null };
  suppressClickRef: { current: boolean };
  dragStartRef: { current: { x1: number; y1: number } | null };
  setDragTrail: (trail: { x1: number; y1: number; x: number; y: number } | null) => void;
  onImageError: () => void;
}) {
  return (
    /* biome-ignore lint/a11y/noStaticElementInteractions: the frame IS the
       interaction surface -- the click forwards as a viewport coordinate;
       keyboard users type via the keyboard panel or focused dialog */
    <img
      alt={shown.title || shown.url}
      className="block size-full cursor-crosshair touch-none select-none object-contain"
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
      onContextMenu={(event) => {
        // long-press on touch must not open the save-image context menu
        event.preventDefault();
      }}
      onDragStart={(event) => {
        event.preventDefault();
      }}
      onError={onImageError}
      onPointerCancel={() => {
        dragStartRef.current = null;
        setDragTrail(null);
      }}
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
  const dialogFocusRef = useDialogFocus<HTMLDivElement>(render && !closing);
  useScrollLock(render && !closing);
  const [dialogNode, setDialogNode] = useState<HTMLDivElement | null>(null);
  const attachDialog = useCallback(
    (node: HTMLDivElement | null) => {
      dialogFocusRef.current = node;
      setDialogNode(node);
    },
    [dialogFocusRef],
  );

  const isMobile = useIsMobile();
  const compactLandscape = useLandscapeCompact();
  const [pictureFull, setPictureFull] = useState(false);
  const immersive = pictureFull || compactLandscape;
  const ownsNativeFsRef = useRef(false);

  const leaveNativeFullscreen = useCallback(() => {
    if (ownsNativeFsRef.current && document.fullscreenElement && typeof document.exitFullscreen === "function") {
      void document.exitFullscreen().catch(() => {});
    }
    ownsNativeFsRef.current = false;
  }, []);

  // Sync browser-native Esc / fullscreen exit back into window mode without
  // closing the takeover itself.
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        ownsNativeFsRef.current = false;
        setPictureFull(false);
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => () => leaveNativeFullscreen(), [leaveNativeFullscreen]);

  const [activePanel, setActivePanel] = useState<MirrorPanel | null>(null);
  useEffect(() => {
    if (!open) {
      setActivePanel(null);
      setPictureFull(false);
      leaveNativeFullscreen();
    }
  }, [open, leaveNativeFullscreen]);

  const lastSheetRef = useRef<SheetPanel>("tabs");
  if (activePanel === "tabs" || activePanel === "keyboard") {
    lastSheetRef.current = activePanel;
  }
  const sheetPanel: SheetPanel =
    activePanel === "tabs" || activePanel === "keyboard" ? activePanel : lastSheetRef.current;
  const activePanelRef = useRef<MirrorPanel | null>(activePanel);
  activePanelRef.current = activePanel;

  const closePanel = useCallback(() => setActivePanel(null), []);
  const onSessionMenuOpenChange = useCallback((next: boolean) => setActivePanel(next ? "sessions" : null), []);
  const togglePanel = useCallback((panel: MirrorPanel) => {
    setActivePanel((prev) => (prev === panel ? null : panel));
  }, []);

  const enterPictureFull = useCallback(() => {
    setActivePanel(null);
    setPictureFull(true);
    // Fullscreen the document root (never the dialog subtree) so portaled
    // Popovers / MobileSheets / Toaster stay inside the fullscreen element.
    if (!document.fullscreenElement && typeof document.documentElement.requestFullscreen === "function") {
      ownsNativeFsRef.current = true;
      void document.documentElement.requestFullscreen().catch(() => {
        // Native fullscreen rejected (iOS Safari / permissions policy): keep
        // the visual immersive overlay — it is already fixed inset-0 z-100.
        ownsNativeFsRef.current = false;
      });
    }
  }, []);

  const exitPictureFull = useCallback(() => {
    setPictureFull(false);
    leaveNativeFullscreen();
  }, [leaveNativeFullscreen]);

  const requestClose = useCallback(() => {
    if (closing) return;
    setActivePanel(null);
    setPictureFull(false);
    leaveNativeFullscreen();
    onClose();
  }, [closing, leaveNativeFullscreen, onClose]);

  const keyboardAnchorRef = useRef<HTMLButtonElement>(null);
  const immTabsAnchorRef = useRef<HTMLButtonElement>(null);
  const immKeyboardAnchorRef = useRef<HTMLButtonElement>(null);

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
  useEffect(() => {
    sendRef.current = send;
  }, [send]);

  // Measure the black media well so the inner picture box keeps the EXACT
  // frame aspect — both in the fitted window well and on the phone/immersive
  // black cinema well (letterbox bands belong to the black well, never map).
  const [wellNode, setWellNode] = useState<HTMLDivElement | null>(null);
  const [wellSize, setWellSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  useEffect(() => {
    if (!render || !wellNode) {
      return;
    }
    const measure = () => {
      setWellSize({ w: wellNode.clientWidth, h: wellNode.clientHeight });
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const ro = new ResizeObserver(measure);
    ro.observe(wellNode);
    return () => ro.disconnect();
  }, [render, wellNode]);

  // Wheel forwarding attaches to the media well (never the monitor bars or
  // open panels); non-passive so the locked page behind never moves.
  const wheelLock = useRef(0);
  useEffect(() => {
    if (!render || !wellNode) {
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
    wellNode.addEventListener("wheel", onWheel, { passive: false });
    return () => wellNode.removeEventListener("wheel", onWheel);
  }, [render, wellNode]);

  // Immersive floating TOOLBAR auto-hide (ZJKVM contract): mouse/pen move or
  // any pointerdown/keydown wakes; 2.5s idle hides only on non-touch (or
  // compact-landscape touch) while no panel is open. Passive listeners never
  // preventDefault keys meant for the remote page.
  const [chromeAwake, setChromeAwake] = useState(true);
  const idleTimerRef = useRef<number | null>(null);
  const wakeChrome = useCallback(() => {
    setChromeAwake(true);
    if (idleTimerRef.current !== null) window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(() => {
      if (activePanelRef.current === null) setChromeAwake(false);
    }, 2500);
  }, []);

  useEffect(() => {
    if (!render || !immersive) {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
      setChromeAwake(true);
      return;
    }
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") wakeChrome();
    };
    wakeChrome();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", wakeChrome, { passive: true });
    window.addEventListener("keydown", wakeChrome);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", wakeChrome);
      window.removeEventListener("keydown", wakeChrome);
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
    };
  }, [render, immersive, wakeChrome]);

  const chromeHidden = immersive && (!isMobile || compactLandscape) && !chromeAwake && activePanel === null;

  // Escape layering: an open Popover / MobileSheet owns Escape and closes
  // itself alone; native fullscreen's Esc exits fullscreen alone (handled by
  // the browser + fullscreenchange); visual-only immersive drops back to
  // window mode; window mode Escape closes the takeover.
  useEffect(() => {
    if (!render || closing) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }
      if (activePanelRef.current !== null || document.fullscreenElement) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (immersive) {
        setPictureFull(false);
        return;
      }
      onClose();
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [render, closing, immersive, onClose]);

  // Keep keyboard focus on the dialog when chrome buttons mount/unmount
  // across mode switches (their activeElement would otherwise drop to body
  // and stop reaching the dialog's key forwarding handler).
  // biome-ignore lint/correctness/useExhaustiveDependencies: refocus the dialog when a mode switch unmounts the focused chrome button
  useEffect(() => {
    if (!render || closing) return;
    const dialog = dialogFocusRef.current;
    if (dialog && !dialog.contains(document.activeElement)) {
      dialog.focus();
    }
  }, [immersive, render, closing, dialogFocusRef]);

  const forward: MirrorSend = useCallback(
    async (action) => {
      return send(action);
    },
    [send],
  );
  const sendFrameInput = (action: BrowserInputAction) => {
    void send(action);
  };

  const finishAndClose = () => {
    void send({ session: "lead", type: "done" });
    requestClose();
  };

  const handleDockSelect = (key: string) => {
    if (key === "tabs" || key === "keyboard") {
      togglePanel(key);
      return;
    }
    if (key === "back" || key === "forward" || key === "reload") {
      void send({ type: key });
    }
  };

  // DIRECT TYPING: with the takeover focused, keys land on the session's
  // page; interactive targets and nested dialogs (MobileSheet) compose locally.
  const onDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (closing || event.nativeEvent.isComposing) {
      return;
    }
    const target = event.target as HTMLElement;
    if (target.closest("input, textarea, select, button, a")) {
      return;
    }
    const ownerDialog = target.closest('[role="dialog"]');
    if (ownerDialog && ownerDialog !== event.currentTarget) {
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

  if (!render) {
    return null;
  }

  const pageTabs = shown.tabs && shown.tabs.length > 1 ? shown.tabs : null;
  const frameW = shown.w || VIEWPORT_W() || 1280;
  const frameH = shown.h || VIEWPORT_H() || 800;
  const availW = wellSize.w || 960;
  const availH = wellSize.h || 600;
  const scale = Math.min(availW / frameW, availH / frameH);
  const fittedW = Math.max(1, Math.floor(frameW * scale));
  const fittedH = Math.max(1, Math.floor(frameH * scale));
  const phoneWindow = isMobile && !immersive;

  const panelTitles: Record<SheetPanel, string> = {
    tabs: t("ai_browser_tab_list"),
    keyboard: t("ai_browser_keyboard"),
  };

  const statusChip = (
    <StatusChip
      size="compact"
      text={waiting ? t("ai_browser_act_wait") : t("ai_browser_live_status")}
      tone={waiting ? "pending" : "ok"}
    />
  );

  const doneButton = waiting ? (
    <Button
      className="h-9 shrink-0 px-3"
      onClick={finishAndClose}
      size="sm"
      title={t("ai_browser_done_hint")}
      variant="primary"
    >
      <Check aria-hidden="true" className="size-3.5" />
      {t("ai_browser_done")}
    </Button>
  ) : null;

  const pictureFullButton = (
    <IconButton
      label={pictureFull ? t("ai_browser_picture_full_exit") : t("ai_browser_picture_full")}
      onClick={pictureFull ? exitPictureFull : enterPictureFull}
      shape="square"
    >
      {pictureFull ? (
        <Minimize2 aria-hidden="true" className="size-4" />
      ) : (
        <Maximize2 aria-hidden="true" className="size-4" />
      )}
    </IconButton>
  );

  const tabsPanel = (
    <BrowserTabsPanel
      activeSessionId={activeId}
      entries={entries}
      onClosePanel={closePanel}
      onPickSession={onTab}
      send={send}
      view={shown}
    />
  );
  const keyboardPanel = <BrowserKeyboardPanel send={send} />;

  // Immersive floating TOOLBAR pill — the ONLY chrome over pixels, and it
  // yields entirely on idle.
  const immersiveChrome: ReactNode = immersive ? (
    <div className="flex justify-center px-3 pt-3">
      <div
        aria-label={t("ai_browser_live")}
        aria-orientation="horizontal"
        className={cn(
          TOOLBAR,
          "pointer-events-auto max-w-full select-none transition-opacity dur-base",
          chromeHidden && "pointer-events-none opacity-0",
        )}
        inert={chromeHidden || undefined}
        role="toolbar"
      >
        <span className="hidden shrink-0 items-center md:inline-flex">{statusChip}</span>
        <IconButton label={t("ai_browser_back")} onClick={() => void send({ type: "back" })} className="shrink-0">
          <ArrowLeft aria-hidden="true" className="size-4" />
        </IconButton>
        <IconButton
          label={t("ai_browser_forward")}
          onClick={() => void send({ type: "forward" })}
          className="hidden shrink-0 sm:grid"
        >
          <ArrowRight aria-hidden="true" className="size-4" />
        </IconButton>
        <IconButton
          label={t("ai_browser_reload")}
          onClick={() => void send({ type: "reload" })}
          className="hidden shrink-0 sm:grid"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
        </IconButton>
        <span aria-hidden="true" className={TOOLBAR_DIVIDER} />
        <IconButton
          ref={immTabsAnchorRef}
          label={panelTitles.tabs}
          active={activePanel === "tabs"}
          expanded={activePanel === "tabs"}
          onClick={() => togglePanel("tabs")}
          className="shrink-0"
        >
          <Layers aria-hidden="true" className="size-4" />
        </IconButton>
        <IconButton
          ref={immKeyboardAnchorRef}
          label={panelTitles.keyboard}
          active={activePanel === "keyboard"}
          expanded={activePanel === "keyboard"}
          onClick={() => togglePanel("keyboard")}
          className="shrink-0"
        >
          <KeyboardIcon aria-hidden="true" className="size-4" />
        </IconButton>
        {shown.url ? (
          <a
            aria-label={t("open_source")}
            className={cn(ICON_BTN, "hidden shrink-0 lg:inline-flex")}
            href={shown.url}
            rel="noreferrer"
            target="_blank"
            title={shown.url}
          >
            <ExternalLink aria-hidden="true" className="size-4" />
          </a>
        ) : null}
        {doneButton ? <span className="mx-0.5 inline-flex shrink-0">{doneButton}</span> : null}
        <IconButton
          label={pictureFull ? t("ai_browser_picture_full_exit") : t("ai_browser_picture_full")}
          onClick={pictureFull ? exitPictureFull : enterPictureFull}
          className="shrink-0"
        >
          {pictureFull ? (
            <Minimize2 aria-hidden="true" className="size-4" />
          ) : (
            <Maximize2 aria-hidden="true" className="size-4" />
          )}
        </IconButton>
        <IconButton label={t("ai_browser_close")} data-dialog-close="" onClick={requestClose} className="shrink-0">
          <X aria-hidden="true" className="size-4" />
        </IconButton>
      </div>
    </div>
  ) : null;

  return createPortal(
    // biome-ignore lint/a11y/noStaticElementInteractions: modal scrim dismissal (same contract as package Modal)
    <div
      className={cn(
        "fixed inset-0 z-100 flex items-center justify-center bg-scrim overscroll-none",
        phoneWindow || immersive ? "p-0" : "p-2 sm:p-4",
        closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
      )}
      inert={closing}
      role="presentation"
      onMouseDown={(event) => {
        if (closing || event.target !== event.currentTarget) return;
        // One click outside an open panel dismisses THAT panel first, never
        // both the panel and the takeover at once.
        if (activePanelRef.current !== null) {
          setActivePanel(null);
          return;
        }
        requestClose();
      }}
    >
      <div
        aria-label={t("ai_browser_live")}
        aria-modal="true"
        className={cn(
          "relative z-20 flex flex-col overflow-hidden bg-bg text-ink shadow-pop outline-none",
          phoneWindow || immersive
            ? "h-dvh w-screen max-w-none rounded-none"
            : "h-[calc(100dvh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-[96rem] rounded-card sm:h-[calc(100dvh-3rem)] sm:w-[calc(100vw-3rem)]",
          // Opacity-only motion: a transform animation on the dialog would
          // become the containing block for `container`-portaled fixed panels.
          closing ? "pointer-events-none animate-fade-out" : "animate-fade-in",
          className,
        )}
        inert={closing}
        onKeyDown={onDialogKeyDown}
        ref={attachDialog}
        role="dialog"
        tabIndex={-1}
      >
        <div className={cn("flex min-h-0 flex-1 flex-col", phoneWindow || immersive ? "p-0" : "p-2 sm:p-3")}>
          <MonitorFrame
            aspectRatio={!phoneWindow && !immersive ? frameW / frameH : undefined}
            className={phoneWindow ? "rounded-none border-0 shadow-none" : undefined}
            controlActions={
              isMobile ? undefined : (
                <Button
                  ref={keyboardAnchorRef}
                  aria-expanded={activePanel === "keyboard"}
                  className={cn(
                    "h-9 shrink-0 rounded-field px-2.5 text-control",
                    activePanel === "keyboard" && "bg-accent-soft text-accent hover:bg-accent-soft hover:text-accent",
                  )}
                  onClick={() => togglePanel("keyboard")}
                  size="sm"
                  variant="ghost"
                >
                  <KeyboardIcon aria-hidden="true" className="size-4 shrink-0" />
                  <span className="hidden xl:inline">{t("ai_browser_keyboard")}</span>
                </Button>
              )
            }
            controls={isMobile ? undefined : <BrowserToolbar bare editable send={send} view={shown} />}
            dock={
              isMobile ? (
                <ActionDock
                  activeKey={activePanel}
                  label={t("ai_browser_live")}
                  onSelect={handleDockSelect}
                  items={[
                    { key: "back", label: t("ai_browser_act_back"), icon: <ArrowLeft /> },
                    { key: "forward", label: t("ai_browser_act_forward"), icon: <ArrowRight /> },
                    { key: "reload", label: t("ai_browser_act_reload"), icon: <RotateCcw /> },
                    {
                      key: "tabs",
                      label: t("ai_browser_dock_tabs"),
                      icon: <Layers />,
                      expanded: activePanel === "tabs",
                    },
                    {
                      key: "keyboard",
                      label: t("ai_browser_dock_keys"),
                      icon: <KeyboardIcon />,
                      expanded: activePanel === "keyboard",
                    },
                  ]}
                />
              ) : undefined
            }
            fullscreen={immersive}
            immersive={immersive}
            mediaClassName="overscroll-none select-none"
            overlay={immersiveChrome}
            status={
              <>
                {statusChip}
                {!isMobile && multi ? (
                  <SessionMenu
                    activeId={activeId}
                    container={dialogNode}
                    entries={entries}
                    onOpenChange={onSessionMenuOpenChange}
                    onPick={onTab}
                    open={activePanel === "sessions"}
                  />
                ) : null}
                <span className="hidden font-mono text-xs tabular-nums text-ink-3 min-[380px]:inline">
                  {frameW}×{frameH}
                </span>
              </>
            }
            statusActions={
              <>
                {waiting ? (
                  <Badge className="hidden tabular-nums min-[380px]:inline-flex" tone="warning" variant="soft">
                    {t("ai_browser_wait", { s: String(waitLeft) })}
                  </Badge>
                ) : null}
                {doneButton}
                {shown.url ? (
                  <a
                    aria-label={t("open_source")}
                    className={cn(ICON_BTN, "hidden shrink-0 rounded-field sm:inline-flex")}
                    href={shown.url}
                    rel="noreferrer"
                    target="_blank"
                    title={shown.url}
                  >
                    <ExternalLink aria-hidden="true" className="size-4" />
                  </a>
                ) : null}
                {pictureFullButton}
                <IconButton label={t("ai_browser_close")} data-dialog-close="" onClick={requestClose} shape="square">
                  <X aria-hidden="true" className="size-4" />
                </IconButton>
              </>
            }
            tabs={
              !isMobile && pageTabs ? (
                <PageTabs
                  className="px-2 py-1"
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
            <div
              ref={setWellNode}
              className="absolute inset-0 flex touch-none items-center justify-center overflow-hidden"
            >
              <div
                className="relative bg-black"
                data-mirror-frame-box=""
                style={{ width: `${fittedW}px`, height: `${fittedH}px` }}
              >
                {frameFailed || !shown.img ? (
                  <FramePlaceholder className="size-full" view={shown} />
                ) : (
                  <>
                    <InteractiveFrame
                      dialogRef={dialogFocusRef}
                      dragStartRef={dragStartRef}
                      onImageError={() => {
                        setFrameFailed(true);
                      }}
                      send={sendFrameInput}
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
                    className="pointer-events-none absolute inset-0 z-30 size-full"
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
          </MonitorFrame>
        </div>

        {/* Desktop window keyboard panel (status/control seams never float) */}
        {!isMobile && !immersive ? (
          <Popover
            align="end"
            anchorRef={keyboardAnchorRef}
            className="w-96 max-w-[calc(100vw-1.5rem)]"
            container={dialogNode}
            onClose={closePanel}
            open={activePanel === "keyboard"}
            side="bottom"
            title={panelTitles.keyboard}
            variant="strong"
          >
            {keyboardPanel}
          </Popover>
        ) : null}

        {/* Immersive floating pill panels (desktop/keyboard-pointer branch) */}
        {immersive && !isMobile ? (
          <>
            <Popover
              align="center"
              anchorRef={immTabsAnchorRef}
              className="w-88 max-w-[calc(100vw-1.5rem)]"
              container={dialogNode}
              onClose={closePanel}
              open={activePanel === "tabs"}
              side="bottom"
              title={panelTitles.tabs}
              variant="strong"
            >
              {tabsPanel}
            </Popover>
            <Popover
              align="center"
              anchorRef={immKeyboardAnchorRef}
              className="w-96 max-w-[calc(100vw-1.5rem)]"
              container={dialogNode}
              onClose={closePanel}
              open={activePanel === "keyboard"}
              side="bottom"
              title={panelTitles.keyboard}
              variant="strong"
            >
              {keyboardPanel}
            </Popover>
          </>
        ) : null}

        {/* Phone bottom sheets (both window dock and immersive pill triggers) */}
        {isMobile ? (
          <MobileSheet
            closeLabel={t("misc.close")}
            container={dialogNode}
            label={panelTitles[sheetPanel]}
            onClose={closePanel}
            open={activePanel === "tabs" || activePanel === "keyboard"}
            title={panelTitles[sheetPanel]}
          >
            {sheetPanel === "tabs" ? tabsPanel : keyboardPanel}
          </MobileSheet>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
