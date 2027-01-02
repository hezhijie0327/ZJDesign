// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The browser mirror's shared anatomy (the rail card AND the Lightbox
 *  takeover): wire-frame view type, viewport helpers, address/toolbar chrome,
 *  action mark overlay and the page tab strip. */

import { ArrowLeft, ArrowRight, Globe, MousePointer2, RotateCcw, VideoOff, X } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { SearchBox } from "../../elements/SearchBox/SearchBox.tsx";
import { useMotionAllowed } from "../../hooks/motion.ts";
import { useZjT } from "../../i18n/context.tsx";
import { hostnameOf } from "../../lib/url.ts";
import { cn } from "../../styles/cn.ts";
import { SCROLLBAR_NONE } from "../../styles/fragments.ts";
import type { BrowserInputAction, BrowserInputFrame } from "../browserInput.ts";
import { postBrowserInput, sessionViewport } from "../browserInput.ts";
import type { AiSearchRun } from "../types.ts";
import { httpNavigationUrl } from "../urlSafety.ts";
import { pageTabLabel } from "./pageTabs.ts";

export type MirrorView = NonNullable<AiSearchRun["browser"]>;
export type MirrorSend = (action: BrowserInputAction & { session?: string }) => Promise<boolean>;

// Launch viewport dims ride the capability; live coordinates map through
// each frame's own capture dimensions (never a local constant).
const viewportDims = () => sessionViewport();
export const VIEWPORT_W = () => viewportDims().w;
export const VIEWPORT_H = () => viewportDims().h;

/** The address bar's compact form: host + path. */
export function addressOf(url: string): string {
  try {
    const parsed = new URL(url);
    return `${parsed.host}${parsed.pathname === "/" ? "" : parsed.pathname}`;
  } catch {
    return url;
  }
}

/** The frame image src: raw base64 JPEG gets a data URL prefix; full data
 *  URLs pass through untouched. */
export function frameSrc(img: string): string {
  if (!img) {
    return "";
  }
  return img.startsWith("data:") ? img : `data:image/jpeg;base64,${img}`;
}

/** Live sessions offered by a run (falls back to the lead view). */
export function sessionEntries(
  sessions: Record<string, MirrorView> | undefined,
  view: MirrorView,
): Array<[string, MirrorView]> {
  const entries = Object.entries(sessions ?? {}).filter(([, item]) => Boolean(item && (item.img || item.url)));
  if (entries.length === 0) {
    return [["lead", view]];
  }
  return entries;
}

/** Selected session id: requested tab when it exists, else lead/first. */
export function resolveSessionId(entries: Array<[string, MirrorView]>, tab: string): string {
  if (entries.some(([sid]) => sid === tab)) {
    return tab;
  }
  return entries.find(([sid]) => sid === "lead")?.[0] ?? entries[0]?.[0] ?? "lead";
}

function mergeInputFrame(base: MirrorView, frame: BrowserInputFrame): MirrorView {
  return {
    url: frame.url || base.url,
    title: frame.title || base.title,
    img: frame.img || base.img,
    w: frame.w || base.w,
    h: frame.h || base.h,
    ...(base.waitLeft !== undefined ? { waitLeft: base.waitLeft } : {}),
    ...(frame.tabs ? { tabs: frame.tabs } : base.tabs ? { tabs: base.tabs } : {}),
    ...(frame.px !== undefined && frame.py !== undefined
      ? {
          px: frame.px,
          py: frame.py,
          ...(frame.pk !== undefined ? { pk: frame.pk } : {}),
          ...(frame.box ? { box: frame.box } : {}),
          ...(frame.name !== undefined ? { name: frame.name } : {}),
          ...(frame.x2 !== undefined && frame.y2 !== undefined ? { x2: frame.x2, y2: frame.y2 } : {}),
        }
      : {}),
  };
}

/** One session's interactive frame state: last wire frame + local post-action
 *  override; `send` attaches session id, merges returned frame and resolves
 *  `true` on success / `false` on failure. */
export function useMirrorFrame(baseView: MirrorView, session: string) {
  const [override, setOverride] = useState<MirrorView | null>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: the base view / session identity IS the change signal
  useEffect(() => {
    setOverride(null);
  }, [baseView, session]);
  const send = useCallback(
    async (action: BrowserInputAction & { session?: string }): Promise<boolean> => {
      const frame = await postBrowserInput({ ...action, session: action.session ?? session });
      if (frame) {
        setOverride(mergeInputFrame(baseView, frame));
        return true;
      }
      return false;
    },
    [baseView, session],
  );
  return { shown: override ?? baseView, send };
}

export interface ActionMarkProps {
  view: MirrorView;
  /** Compact preview mode for the narrow rail card */
  dense?: boolean;
}

export function ActionMark({ view, dense = false }: ActionMarkProps) {
  const t = useZjT();
  const motionAllowed = useMotionAllowed();
  const overlayRef = useRef<HTMLDivElement>(null);
  const [boxSize, setBoxSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const hasPoint = view.px !== undefined && view.py !== undefined;
  useEffect(() => {
    const el = overlayRef.current;
    if (!el) {
      return;
    }
    const measure = () => {
      setBoxSize({ w: el.clientWidth, h: el.clientHeight });
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const box = Array.isArray(view.box) && view.box.length === 4 ? view.box : null;
  const dragLine = view.x2 !== undefined && view.y2 !== undefined && hasPoint;
  const verb =
    view.pk === "click"
      ? t("ai_browser_act_click")
      : view.pk === "type"
        ? t("ai_browser_act_type")
        : view.pk === "hover"
          ? t("ai_browser_act_hover")
          : view.pk === "select"
            ? t("ai_browser_act_select")
            : view.pk === "shot"
              ? t("ai_browser_act_screenshot")
              : view.pk === "drag"
                ? t("ai_browser_act_drag")
                : "";
  const markLabel = (() => {
    if (view.pk === "drag") {
      return hasPoint && view.x2 !== undefined && view.y2 !== undefined
        ? `${verb} ${view.px},${view.py} → ${view.x2},${view.y2}`
        : verb;
    }
    if (!verb) {
      return "";
    }
    if (view.name) {
      return view.pk === "type" ? `${verb} "${view.name}"` : `${verb} ${view.name}`;
    }
    return hasPoint ? `${verb} ${view.px},${view.py}` : verb;
  })();
  if (!hasPoint && !box && !markLabel) {
    return null;
  }
  const w = view.w || VIEWPORT_W();
  const h = view.h || VIEWPORT_H();
  const pct = (v: number, span: number) => `${Math.min(Math.max(v / span, 0), 1) * 100}%`;
  const cursorX = hasPoint ? Math.min(Math.max((view.px ?? 0) / w, 0), 1) * (boxSize.w || w) : 0;
  const cursorY = hasPoint ? Math.min(Math.max((view.py ?? 0) / h, 0), 1) * (boxSize.h || h) : 0;
  const labelX = box ? (box[0] ?? 0) : (view.px ?? 0);
  const flipLeft = labelX / (w || 1) > 0.55;
  return (
    <div className="pointer-events-none absolute inset-0 z-20" ref={overlayRef}>
      {box ? (
        <div
          className={cn(
            "absolute rounded-sm border-accent-strong",
            dense ? "border bg-transparent" : "border-2 bg-transparent",
          )}
          style={{
            left: pct(box[0] ?? 0, w),
            top: pct(box[1] ?? 0, h),
            width: pct(box[2] ?? 0, w),
            height: pct(box[3] ?? 0, h),
          }}
        />
      ) : null}
      {dragLine ? (
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          viewBox={`0 0 ${w} ${h}`}
        >
          <line
            className="text-accent-strong"
            stroke="currentColor"
            strokeDasharray="10 8"
            strokeWidth={dense ? 3 : 4}
            x1={view.px}
            x2={view.x2}
            y1={view.py}
            y2={view.y2}
          />
          <circle className="fill-accent-strong" cx={view.px} cy={view.py} r={dense ? 5 : 7} />
          <circle className="fill-accent-strong" cx={view.x2} cy={view.y2} r={dense ? 5 : 7} />
        </svg>
      ) : null}
      {hasPoint ? (
        <span
          className="pointer-events-none absolute left-0 top-0 z-30 block"
          data-mirror-cursor=""
          style={{
            transform: `translate3d(${cursorX}px, ${cursorY}px, 0)`,
            transition: motionAllowed ? "transform var(--dur-base) var(--ease-enter)" : "none",
          }}
        >
          <span
            className={cn(
              "grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-accent-strong bg-transparent",
              dense ? "size-4 border" : "size-6 border-2",
            )}
          >
            <MousePointer2
              aria-hidden="true"
              className={cn("fill-accent-strong text-ink", dense ? "size-2.5" : "size-3")}
            />
          </span>
          {view.pk === "click" ? (
            <span
              aria-hidden="true"
              className={cn(
                "zjs-ripple absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-accent-strong",
                dense ? "size-4 border" : "size-6 border-2",
              )}
              key={`${view.px}-${view.py}`}
            />
          ) : null}
        </span>
      ) : null}
      {markLabel ? (
        <span
          className={cn(
            "absolute z-30 max-w-[72%] truncate rounded bg-accent-strong font-medium text-accent-contrast",
            dense ? "px-1.5 py-0.5 text-chip leading-4" : "px-1.5 py-0.5 text-xs",
            flipLeft && "-translate-x-full",
          )}
          dir="auto"
          style={{
            left: pct(labelX, w),
            top: pct(box ? Math.max((box[1] ?? 0) - 22, 2) : (view.py ?? 0) + (dense ? 12 : 14), h),
          }}
        >
          {markLabel}
        </span>
      ) : null}
    </div>
  );
}

export function FramePlaceholder({
  view,
  className = "",
  compact = false,
}: {
  view: MirrorView;
  className?: string;
  compact?: boolean;
}) {
  const t = useZjT();
  const host = hostnameOf(view.url);
  return (
    <div
      aria-label={t("ai_browser_frame_live")}
      className={cn("relative grid place-items-center overflow-hidden bg-surface-2/40", className)}
      role="img"
      style={{
        aspectRatio: `${view.w || VIEWPORT_W()} / ${view.h || VIEWPORT_H()}`,
        backgroundImage: "radial-gradient(circle, var(--line) 1px, transparent 1px)",
        backgroundSize: "14px 14px",
      }}
    >
      <div
        className={cn(
          "relative flex max-w-[84%] flex-col items-center text-center",
          compact ? "gap-1.5 px-3" : "gap-2.5 px-6",
        )}
      >
        <span
          className={cn(
            "grid place-items-center rounded-full bg-surface text-ink-3 ring-1 ring-line",
            compact ? "size-8" : "size-11",
          )}
        >
          <VideoOff aria-hidden="true" className={compact ? "size-4" : "size-5"} />
        </span>
        {view.title || host ? (
          <span className={cn("min-w-0 max-w-full font-medium text-ink-2", compact ? "text-xs" : "text-sm")}>
            <span className="block truncate">{view.title || host}</span>
          </span>
        ) : null}
        <span className={cn("text-ink-3", compact ? "text-xs leading-snug" : "text-xs")}>
          {t("ai_browser_frame_live")}
        </span>
      </div>
    </div>
  );
}

export function FrameImage({
  view,
  className = "",
  imgClassName = "",
  overlay,
  compact = false,
}: {
  view: MirrorView;
  className?: string;
  imgClassName?: string;
  overlay?: ReactNode;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(!view.img);
  useEffect(() => {
    setFailed(!view.img);
  }, [view.img]);
  if (failed || !view.img) {
    return <FramePlaceholder className={className} compact={compact} view={view} />;
  }
  return (
    <div className={cn("relative", className)}>
      <img
        alt={view.title || view.url}
        className={imgClassName}
        decoding="async"
        draggable={false}
        onError={() => setFailed(true)}
        src={frameSrc(view.img)}
        style={{ aspectRatio: `${view.w || VIEWPORT_W()} / ${view.h || VIEWPORT_H()}` }}
      />
      {overlay}
    </div>
  );
}

export interface PageTabsProps {
  tabs: NonNullable<MirrorView["tabs"]>;
  compact?: boolean;
  onPick: (index: number) => void;
  onClose: (index: number) => void;
  className?: string;
}

/** In-session browser page tabs on a `role="tablist"` track: `Button` tabs
 *  with `role="tab"` + `aria-selected` + roving Arrow-key focus and a sibling
 *  `IconButton` close (non-active close is pointer-events-none while hidden
 *  so it never traps clicks, and always reachable on touch / focus-within). */
export function PageTabs({ tabs, compact = false, onPick, onClose, className }: PageTabsProps) {
  const t = useZjT();
  const onTabListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "Home" && event.key !== "End") {
      return;
    }
    const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    if (!buttons.length) return;
    const activeEl = event.target instanceof HTMLElement ? event.target.closest('[role="tab"]') : null;
    const idx = buttons.indexOf(activeEl as HTMLButtonElement);
    if (idx < 0) return;
    let next = idx;
    if (event.key === "ArrowRight") next = (idx + 1) % buttons.length;
    else if (event.key === "ArrowLeft") next = (idx - 1 + buttons.length) % buttons.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = buttons.length - 1;
    event.preventDefault();
    buttons[next]?.focus();
  };
  return (
    <div
      aria-label={t("ai_browser_pages")}
      className={cn("flex items-center gap-1 overflow-x-auto px-2 pt-1.5", SCROLLBAR_NONE, className)}
      onKeyDown={onTabListKeyDown}
      role="tablist"
    >
      {tabs.map((tab) => (
        <div
          className={cn(
            "group/tab flex h-7 min-w-0 shrink-0 items-center rounded-md text-control transition-colors dur-fast ease-standard",
            compact ? "max-w-40" : "max-w-56",
            tab.active
              ? "bg-surface font-medium text-ink ring-1 ring-line/80"
              : "text-ink-3 hover:bg-surface/60 hover:text-ink-2",
          )}
          key={tab.index}
        >
          <Button
            aria-selected={tab.active}
            className={cn("flex h-full min-w-0 items-center gap-1.5 ps-2 text-start", compact ? "pe-1.5" : "pe-2")}
            onClick={() => onPick(tab.index)}
            role="tab"
            tabIndex={tab.active ? 0 : -1}
            title={tab.title || tab.url}
            variant="bare"
          >
            <Globe
              aria-hidden="true"
              className={cn(
                "size-3 shrink-0 transition-colors dur-fast ease-standard",
                tab.active ? "text-accent" : "text-ink-3",
              )}
            />
            <span className="truncate">{pageTabLabel(tab)}</span>
          </Button>
          <span
            className={cn(
              "me-1 flex shrink-0 items-center rounded-md transition-opacity dur-fast ease-standard",
              tab.active
                ? "opacity-100"
                : "pointer-events-none opacity-0 group-hover/tab:pointer-events-auto group-hover/tab:opacity-100 group-focus-within/tab:pointer-events-auto group-focus-within/tab:opacity-100 [@media(pointer:coarse)]:pointer-events-auto [@media(pointer:coarse)]:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100",
            )}
          >
            <IconButton
              className="rounded-md hover:bg-danger-soft hover:text-danger"
              label={t("ai_browser_tab_close")}
              onClick={() => onClose(tab.index)}
              size="xs"
              variant="bare"
            >
              <X aria-hidden="true" className="size-3" />
            </IconButton>
          </span>
        </div>
      ))}
    </div>
  );
}

export interface BrowserToolbarProps {
  view: MirrorView;
  send: MirrorSend;
  compact?: boolean;
  editable?: boolean;
  /** Render without the outer seam border / bar padding / background. */
  bare?: boolean;
  actions?: ReactNode;
  className?: string;
}

/** Browser toolbar on `IconButton` navigation + `SearchBox variant="field"`
 *  TipTap address input (plain `getText()` so URLs are never markdown-escaped,
 *  `INPUT` optical field shell on capsule radius via cn overrides, no `<form>`
 *  wrapper — `SearchBox` `onSubmit` handles Enter with IME guard).
 *  Draft survives until navigation resolves OK; failures keep the typed URL
 *  and set `invalid`; sequence counter discards stale async completions and
 *  blur clears both draft and error. */
export function BrowserToolbar({
  view,
  send,
  compact = false,
  editable = false,
  bare = false,
  actions,
  className,
}: BrowserToolbarProps) {
  const t = useZjT();
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const navSeq = useRef(0);
  useEffect(() => {
    void view.url; // external page change resets any stale address edit
    navSeq.current += 1;
    setDraft(null);
    setError(false);
  }, [view.url]);

  const iconSize = compact ? "size-3" : "size-3.5";
  const btnSize = compact ? "xs" : "sm";

  const navigate = async (value: string) => {
    const raw = value.trim();
    if (!raw) {
      setDraft(null);
      setError(false);
      return;
    }
    const url = httpNavigationUrl(raw);
    if (!url) {
      // Reject javascript:/data:/invalid URLs — keep draft so user can fix it
      setError(true);
      return;
    }
    const seq = ++navSeq.current;
    setError(false);
    let ok = false;
    try {
      ok = await send({ type: "navigate", url });
    } catch {
      ok = false;
    }
    if (seq !== navSeq.current) return;
    if (ok) {
      setDraft(null);
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <div
      className={cn(
        bare
          ? "flex min-w-0 flex-1 items-center gap-1"
          : cn(
              "flex shrink-0 items-center border-b border-line bg-surface",
              compact ? "gap-1 px-2 py-1.5" : "gap-1 px-3 py-2",
            ),
        className,
      )}
    >
      <IconButton
        label={t("ai_browser_back")}
        onClick={() => void send({ type: "back" })}
        shape="square"
        size={btnSize}
      >
        <ArrowLeft aria-hidden="true" className={iconSize} />
      </IconButton>
      <IconButton
        label={t("ai_browser_forward")}
        onClick={() => void send({ type: "forward" })}
        shape="square"
        size={btnSize}
      >
        <ArrowRight aria-hidden="true" className={iconSize} />
      </IconButton>
      <IconButton
        label={t("ai_browser_reload")}
        onClick={() => void send({ type: "reload" })}
        shape="square"
        size={btnSize}
      >
        <RotateCcw aria-hidden="true" className={iconSize} />
      </IconButton>
      {editable ? (
        <div className={cn("min-w-0 flex-1", !bare && "ps-1")}>
          <SearchBox
            className={cn(
              "min-w-0 [&>div]:rounded-full [&>div]:bg-surface [&_.zjs-editor]:text-sm [&_.zjs-editor]:leading-5",
              compact
                ? "[&>div]:h-7 [&>div]:min-h-7 [&>div]:px-2.5 [&>div]:py-0"
                : "[&>div]:h-8 [&>div]:min-h-8 [&>div]:px-3 [&>div]:py-0",
            )}
            editableProps={{
              title: view.url,
              inputMode: "url",
              onBlur: () => {
                navSeq.current += 1;
                setDraft(null);
                setError(false);
              },
            }}
            format="text"
            invalid={error}
            label={t("ai_browser_address")}
            onChange={(next) => {
              setDraft(next);
              if (error) setError(false);
            }}
            onSubmit={(next) => {
              void navigate(next);
            }}
            prefix={<Globe aria-hidden="true" className="size-3.5 text-ink-3" />}
            singleLine
            value={draft ?? view.url}
            variant="field"
          />
        </div>
      ) : (
        <div
          className={cn(
            "flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-surface",
            compact ? "h-7 px-2.5" : "h-8 px-3",
            !bare && "ms-1",
          )}
        >
          <Globe aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
          <span className="min-w-0 flex-1 truncate text-xs text-ink-2" title={view.url}>
            {addressOf(view.url)}
          </span>
        </div>
      )}
      {actions ? <div className="flex shrink-0 items-center gap-0.5">{actions}</div> : null}
    </div>
  );
}
