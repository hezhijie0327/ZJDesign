// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The interactive browser session's console takeover on `MonitorFrame`
 *  (window / phone portrait dock / picture-fullscreen & compact-landscape
 *  immersive modes). Escape rides the shared overlay stack via
 *  `useDialogFocus` `onEscape` (no competing document listener): open
 *  Popover closes first on stack, MobileSheet / session panels close before
 *  picture-fullscreen exit and takeover dismissal. */

import { ArrowLeft, ArrowRight, ExternalLink, Keyboard as KeyboardIcon, Layers, RotateCcw, X } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Badge } from "../../atoms/Badge/Badge.tsx";
import { BareLink } from "../../atoms/BareLink/BareLink.tsx";
import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { StatusChip } from "../../atoms/StatusChip/StatusChip.tsx";
import { ActionDock } from "../../elements/ActionDock/ActionDock.tsx";
import { useOverlayPanel } from "../../elements/Drawer/overlayPanel.ts";
import { MobileSheet } from "../../elements/MobileSheet/MobileSheet.tsx";
import { MorphIcon } from "../../elements/MorphIcon/MorphIcon.tsx";
import { Popover } from "../../elements/Popover/Popover.tsx";
import { useDialogFocus } from "../../hooks/useDialogFocus.ts";
import { useExitPresence } from "../../hooks/useExitPresence.ts";
import { useIsMobile } from "../../hooks/useIsMobile.ts";
import { useScrollLock } from "../../hooks/useScrollLock.ts";
import { useZjT } from "../../i18n/context.tsx";
import { MORPH_GLYPHS } from "../../lib/morphGlyphs.ts";
import { MonitorFrame } from "../../media/MonitorFrame.tsx";
import { cn } from "../../styles/cn.ts";
import { ICON_BTN, TOOLBAR, TOOLBAR_DIVIDER } from "../../styles/fragments.ts";
import type { BrowserInputAction } from "../browserInput.ts";
import { BrowserKeyboardPanel } from "./BrowserKeyboardPanel.tsx";
import { BrowserTabsPanel } from "./BrowserTabsPanel.tsx";
import { MirrorDoneButton } from "./MirrorDoneButton.tsx";
import type { MirrorSend, MirrorView } from "./mirrorParts.tsx";
import {
  ActionMark,
  BrowserToolbar,
  FramePlaceholder,
  frameSrc,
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

/** Pure guard for DIRECT TYPING remote key forwarding: never forward keys
 *  typed into form fields, links, TipTap/contenteditable surfaces or open
 *  menu/listbox/combobox popups (prevents local AND remote double typing). */
export function isRemoteForwardBlockedTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (target.closest("input, textarea, select, button, a")) return true;
  if (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.getAttribute("contenteditable") === "true")
  ) {
    return true;
  }
  if (target.closest('[contenteditable="true"], [role="combobox"], [role="listbox"], [role="menu"]')) return true;
  return false;
}

export type LightboxEscapeAction = "close-panel" | "exit-fullscreen-native" | "exit-picture-full" | "close-takeover";

/** Pure Escape policy for the takeover stack handler. Unlike the old
 *  `if (immersive)` branch (where `immersive = pictureFull || compactLandscape`
 *  made Escape a no-op on compact landscape), compact-landscape Escape with
 *  no open panel and no picture-fullscreen proceeds to close the takeover. */
export function resolveLightboxEscapeAction(opts: {
  activePanel: string | null;
  nativeFullscreen: boolean;
  pictureFull: boolean;
}): LightboxEscapeAction {
  if (opts.activePanel !== null) return "close-panel";
  if (opts.nativeFullscreen) return "exit-fullscreen-native";
  if (opts.pictureFull) return "exit-picture-full";
  return "close-takeover";
}

function frameCoords(
  event: { clientX: number; clientY: number; currentTarget: { getBoundingClientRect(): DOMRect } },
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

interface InteractiveDragStart {
  x1: number;
  y1: number;
  /** Pointer-down viewport client coords — tap vs drag travel is measured in
   *  screen CSS px (never scaled remote viewport px, which inflated 8px to
   *  ~28px on phones). */
  clientX: number;
  clientY: number;
}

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
  dragStartRef: { current: InteractiveDragStart | null };
  setDragTrail: (trail: { x1: number; y1: number; x: number; y: number } | null) => void;
  onImageError: () => void;
}) {
  return (
    <img
      alt=""
      aria-hidden="true"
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
        dragStartRef.current = { x1: x, y1: y, clientX: event.clientX, clientY: event.clientY };
        setDragTrail({ x1: x, y1: y, x, y });
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // synthetic events / engines without pointer capture still track state
        }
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
        const travel = Math.hypot(event.clientX - start.clientX, event.clientY - start.clientY);
        if (travel < 8) {
          return; // tap in client CSS px — click handler owns it
        }
        const { x, y } = frameCoords(event, shown.w, shown.h);
        suppressClickRef.current = true;
        send({ type: "drag", x1: start.x1, y1: start.y1, x2: x, y2: y });
      }}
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
  /** Controlled visibility (default true for legacy mount-on-open callers) */
  open?: boolean;
  className?: string;
}

export function BrowserLightbox({ onClose, sessions, tab, onTab, view, open = true, className }: BrowserLightboxProps) {
  const t = useZjT();
  const overlayPanel = useOverlayPanel();
  const { render, closing } = useExitPresence(open);
  const isMobile = useIsMobile();
  const compactLandscape = useLandscapeCompact();
  const [pictureFull, setPictureFull] = useState(false);
  const immersive = pictureFull || compactLandscape;
  const ownsNativeFsRef = useRef(false);
  const [activePanel, setActivePanel] = useState<MirrorPanel | null>(null);
  const activePanelRef = useRef<MirrorPanel | null>(activePanel);
  activePanelRef.current = activePanel;

  const leaveNativeFullscreen = useCallback(() => {
    if (ownsNativeFsRef.current && document.fullscreenElement && typeof document.exitFullscreen === "function") {
      void document.exitFullscreen().catch(() => {});
    }
    ownsNativeFsRef.current = false;
  }, []);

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

  const closePanel = useCallback(() => setActivePanel(null), []);
  const onSessionMenuOpenChange = useCallback((next: boolean) => setActivePanel(next ? "sessions" : null), []);
  const togglePanel = useCallback((panel: MirrorPanel) => {
    setActivePanel((prev) => (prev === panel ? null : panel));
  }, []);

  const enterPictureFull = useCallback(() => {
    setActivePanel(null);
    setPictureFull(true);
    if (!document.fullscreenElement && typeof document.documentElement.requestFullscreen === "function") {
      ownsNativeFsRef.current = true;
      void document.documentElement.requestFullscreen().catch(() => {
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

  // Escape owned by the shared overlay stack through useDialogFocus — ONLY
  // the topmost Escape-owning layer runs; Popovers above close first alone.
  const handleEscape = useCallback(() => {
    const action = resolveLightboxEscapeAction({
      activePanel: activePanelRef.current,
      nativeFullscreen: Boolean(document.fullscreenElement),
      pictureFull,
    });
    if (action === "close-panel") {
      setActivePanel(null);
    } else if (action === "exit-picture-full") {
      exitPictureFull();
    } else if (action === "close-takeover") {
      requestClose();
    }
    // exit-fullscreen-native: the browser's native Esc exits fullscreen and
    // `fullscreenchange` syncs state without closing the takeover.
  }, [exitPictureFull, pictureFull, requestClose]);

  const dialogFocusRef = useDialogFocus<HTMLDivElement>(render && !closing, { onEscape: handleEscape });
  useScrollLock(render && !closing);
  const [dialogNode, setDialogNode] = useState<HTMLDivElement | null>(null);
  const attachDialog = useCallback(
    (node: HTMLDivElement | null) => {
      dialogFocusRef.current = node;
      setDialogNode(node);
    },
    [dialogFocusRef],
  );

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
  const dragStartRef = useRef<InteractiveDragStart | null>(null);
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

  // Keep keyboard focus on the dialog across chrome mode switches
  useEffect(() => {
    void immersive; // mode switch unmounts focused chrome buttons -> refocus dialog
    if (!render || closing) return;
    const dialog = dialogFocusRef.current;
    if (dialog && !dialog.contains(document.activeElement)) {
      dialog.focus();
    }
  }, [immersive, render, closing, dialogFocusRef]);

  const forward: MirrorSend = useCallback(async (action) => send(action), [send]);
  const sendFrameInput = (action: BrowserInputAction) => {
    void send(action);
  };

  const onDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (closing || event.nativeEvent.isComposing || event.keyCode === 229) {
      return;
    }
    const target = event.target;
    if (isRemoteForwardBlockedTarget(target)) {
      return;
    }
    const ownerDialog = target instanceof Element ? target.closest('[role="dialog"]') : null;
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

  const renderDoneButton = (extraClass = "") =>
    waiting ? (
      <MirrorDoneButton
        closeAfter={true}
        hint={t("ai_browser_done_hint")}
        label={t("ai_browser_done")}
        onCloseAfter={requestClose}
        send={send}
        session="lead"
        variant="primary"
        className={extraClass || undefined}
      />
    ) : null;

  const renderPictureFullButton = (cls = "shrink-0") => (
    <IconButton
      className={cls}
      label={pictureFull ? t("ai_browser_picture_full_exit") : t("ai_browser_picture_full")}
      onClick={pictureFull ? exitPictureFull : enterPictureFull}
      shape="square"
    >
      <MorphIcon
        className={pictureFull ? "size-4 lucide-minimize-2" : "size-4 lucide-maximize-2"}
        icon={pictureFull ? MORPH_GLYPHS.minimize2 : MORPH_GLYPHS.maximize2}
      />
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

  const doneButton = renderDoneButton();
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
        <IconButton
          className="shrink-0"
          label={t("ai_browser_back")}
          onClick={() => void send({ type: "back" })}
          shape="square"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
        </IconButton>
        <IconButton
          className="hidden shrink-0 sm:grid"
          label={t("ai_browser_forward")}
          onClick={() => void send({ type: "forward" })}
          shape="square"
        >
          <ArrowRight aria-hidden="true" className="size-4" />
        </IconButton>
        <IconButton
          className="hidden shrink-0 sm:grid"
          label={t("ai_browser_reload")}
          onClick={() => void send({ type: "reload" })}
          shape="square"
        >
          <RotateCcw aria-hidden="true" className="size-4" />
        </IconButton>
        <span aria-hidden="true" className={TOOLBAR_DIVIDER} />
        <IconButton
          ref={immTabsAnchorRef}
          className="shrink-0"
          expanded={activePanel === "tabs"}
          label={panelTitles.tabs}
          onClick={() => togglePanel("tabs")}
        >
          <Layers aria-hidden="true" className="size-4" />
        </IconButton>
        <IconButton
          ref={immKeyboardAnchorRef}
          className="shrink-0"
          expanded={activePanel === "keyboard"}
          label={panelTitles.keyboard}
          onClick={() => togglePanel("keyboard")}
        >
          <KeyboardIcon aria-hidden="true" className="size-4" />
        </IconButton>
        {shown.url ? (
          <BareLink
            aria-label={t("open_source")}
            className={cn(ICON_BTN, "hidden shrink-0 rounded-field lg:grid")}
            href={shown.url}
            rel="noopener noreferrer"
            target="_blank"
            title={shown.url}
          >
            <ExternalLink aria-hidden="true" className="size-4" />
          </BareLink>
        ) : null}
        {doneButton ? <span className="mx-0.5 inline-flex shrink-0">{doneButton}</span> : null}
        {renderPictureFullButton()}
        <IconButton
          className="shrink-0"
          data-dialog-close=""
          label={t("ai_browser_close")}
          onClick={requestClose}
          shape="square"
        >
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
        // One outside click dismisses an open panel first, never both layers.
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
                  onSelect={(key) => {
                    if (key === "tabs" || key === "keyboard") {
                      togglePanel(key);
                      return;
                    }
                    if (key === "back" || key === "forward" || key === "reload") {
                      void send({ type: key });
                    }
                  }}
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
            density={isMobile ? "default" : "compact"}
            overlay={immersiveChrome}
            status={
              isMobile ? (
                <>
                  {statusChip}
                  <span className="hidden font-mono text-xs tabular-nums text-ink-3 min-[380px]:inline">
                    {frameW}×{frameH}
                  </span>
                </>
              ) : undefined
            }
            statusActions={
              isMobile ? (
                <>
                  {waiting ? (
                    <Badge className="hidden tabular-nums min-[380px]:inline-flex" tone="warning" variant="soft">
                      {t("ai_browser_wait", { s: String(waitLeft) })}
                    </Badge>
                  ) : null}
                  {doneButton}
                  {shown.url ? (
                    <BareLink
                      aria-label={t("open_source")}
                      className={cn(ICON_BTN, "hidden shrink-0 rounded-field sm:grid")}
                      href={shown.url}
                      rel="noopener noreferrer"
                      target="_blank"
                      title={shown.url}
                    >
                      <ExternalLink aria-hidden="true" className="size-4" />
                    </BareLink>
                  ) : null}
                  {renderPictureFullButton()}
                  <IconButton data-dialog-close="" label={t("ai_browser_close")} onClick={requestClose} shape="square">
                    <X aria-hidden="true" className="size-4" />
                  </IconButton>
                </>
              ) : undefined
            }
            tabs={
              !isMobile ? (
                <div className="flex min-w-0 items-center gap-2 py-1 pe-2 ps-2">
                  <span className="hidden shrink-0 min-[420px]:inline-flex">{statusChip}</span>
                  {pageTabs ? (
                    <PageTabs
                      className="min-w-0 flex-1 px-0 py-0"
                      onClose={(index) => void send({ type: "close_tab", index })}
                      onPick={(index) => void send({ type: "switch_tab", index })}
                      tabs={pageTabs}
                    />
                  ) : (
                    <div className="min-w-0 flex-1" />
                  )}
                  <div className="flex shrink-0 items-center gap-1.5">
                    {multi ? (
                      <SessionMenu
                        activeId={activeId}
                        container={dialogNode}
                        entries={entries}
                        onOpenChange={onSessionMenuOpenChange}
                        onPick={onTab}
                        open={activePanel === "sessions"}
                      />
                    ) : null}
                    <span className="hidden font-mono text-xs tabular-nums text-ink-3 xl:inline">
                      {frameW}×{frameH}
                    </span>
                    {waiting ? (
                      <Badge className="hidden tabular-nums min-[380px]:inline-flex" tone="warning" variant="soft">
                        {t("ai_browser_wait", { s: String(waitLeft) })}
                      </Badge>
                    ) : null}
                    {doneButton}
                    {shown.url ? (
                      <BareLink
                        aria-label={t("open_source")}
                        className={cn(ICON_BTN, "hidden shrink-0 rounded-field sm:grid")}
                        href={shown.url}
                        rel="noopener noreferrer"
                        target="_blank"
                        title={shown.url}
                      >
                        <ExternalLink aria-hidden="true" className="size-4" />
                      </BareLink>
                    ) : null}
                    {renderPictureFullButton()}
                    <IconButton
                      data-dialog-close=""
                      label={t("ai_browser_close")}
                      onClick={requestClose}
                      shape="square"
                    >
                      <X aria-hidden="true" className="size-4" />
                    </IconButton>
                  </div>
                </div>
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
                      onImageError={() => setFrameFailed(true)}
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
    overlayPanel ?? document.body,
  );
}
