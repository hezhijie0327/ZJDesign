// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { PingDot } from "../../components/index.ts";

/** The browser mirror's shared anatomy (the rail card AND the Lightbox
    takeover): the wire-frame view type, the viewport-space helpers, the
    address/toolbar chrome, the action mark overlay, the live pulse, the
    session switcher and the in-session page tab strip.  One home so the
    card and the takeover cannot drift. */

import { ArrowLeft, ArrowRight, Bot, MousePointer2, RotateCcw, VideoOff, X } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useState } from "react";
import { useZjT } from "../../i18n/index.ts";
import { CHIP_BTN, cn, SCROLLBAR_NONE } from "../../styles/index.ts";
import { type BrowserInputAction, type BrowserInputFrame, postBrowserInput, sessionViewport } from "../browserInput.ts";
import type { AiSearchRun } from "../types.ts";
import { hostnameOf } from "../url.ts";

export type MirrorView = NonNullable<AiSearchRun["browser"]>;

// The session viewport's LAUNCH dimensions (engine WINDOW) ride the ai
// capability at boot (browserInput.sessionViewport) -- the fallback for
// frames that carry no w/h; live coordinates always map through the
// frame's own capture dimensions.  NO local constant: a drifted one is
// exactly the 1.5x-click bug this replaced.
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

/** The frame image src: the server ships raw base64 JPEG; debug fixtures
    may already carry a full data URL (SVG or JPEG) -- accept both instead
    of double-prefixing. */
export function frameSrc(img: string): string {
  if (!img) {
    return "";
  }
  return img.startsWith("data:") ? img : `data:image/jpeg;base64,${img}`;
}

/** The live sessions offered by a run: all keyed sessions with a URL,
    falling back to the lead's own view when the fold has none. */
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

/** The selected session id: the requested tab when it still exists,
    else the lead (or the first live session). */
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

/** One session's interactive frame state: the last wire frame (or the
    selected session's cached one) plus the local post-action overlay the
    user's own input returns -- cleared the moment a new wire frame
    arrives (the stream is the truth).  `send` attaches the session id
    and resolves whether the action landed. */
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

/** The ACTION MARK: the session's last model action drawn ON the frame --
    the touched element's box, the drag's gesture line, and an intent
    label, plus the cursor + one-shot click ripple at the landing point
    (px/py viewport space, rendered as percentages of the displayed
    frame).  The SERVER ships the vocabulary (the action kind + the
    element's own name from its snapshot directory); the CLIENT speaks
    the sentence -- the same i18n'd action keys the timeline rows use,
    so the label names the element, never the machine ref.  A synthetic
    overlay -- viewport screenshots never contain one -- so the viewer
    sees WHAT the model did, not just where its cursor rests.  Everything
    is optional; old frames render bare. */
export function ActionMark({ view }: { view: MirrorView }) {
  const t = useZjT();
  const hasPoint = view.px !== undefined && view.py !== undefined;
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
  return (
    <div className="pointer-events-none absolute inset-0 z-10 animate-fade-in">
      {box ? (
        <div
          className="absolute rounded-sm border-2 border-accent-strong bg-accent-soft/50"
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
            className="text-accent"
            stroke="currentColor"
            strokeDasharray="10 8"
            strokeWidth={4}
            x1={view.px}
            x2={view.x2}
            y1={view.py}
            y2={view.y2}
          />
          <circle className="fill-accent" cx={view.px} cy={view.py} r={7} />
          <circle className="fill-accent" cx={view.x2} cy={view.y2} r={7} />
        </svg>
      ) : null}
      {hasPoint ? (
        <span
          className="absolute z-10"
          style={{
            left: pct(view.px ?? 0, w),
            top: pct(view.py ?? 0, h),
            transition: "left 250ms ease, top 250ms ease",
          }}
        >
          <MousePointer2 aria-hidden="true" className="size-4 -translate-x-0.5 -translate-y-0.5 fill-ink text-ink" />
          {view.pk === "click" ? (
            <span
              aria-hidden="true"
              className="zjs-ripple absolute left-0 top-0 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent"
              key={`${view.px}-${view.py}`}
            />
          ) : null}
        </span>
      ) : null}
      {markLabel ? (
        <span
          className="absolute z-10 max-w-[60%] truncate rounded-md bg-accent-strong px-1.5 py-0.5 text-xs text-accent-contrast shadow-card"
          dir="auto"
          style={{
            left: pct(box ? (box[0] ?? 0) : (view.px ?? 0), w),
            top: pct(box ? Math.max((box[1] ?? 0) - 22, 2) : (view.py ?? 0) + 14, h),
          }}
        >
          {markLabel}
        </span>
      ) : null}
    </div>
  );
}

/** The byte-less frame's honest placeholder: replayed browser events keep
    their meta but never the volatile jpeg bytes (the run host strips them
    on every replay line) -- the rail card and the takeover render this
    instead of a broken image.  A quiet dot-grid ground + an icon disc +
    the page identity keeps the frame's aspect box from reading as an
    empty hole. */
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
      className={`relative grid place-items-center overflow-hidden bg-surface-2/40 ${className}`}
      role="img"
      style={{
        aspectRatio: `${view.w || VIEWPORT_W()} / ${view.h || VIEWPORT_H()}`,
        backgroundImage: "radial-gradient(circle, var(--line) 1px, transparent 1px)",
        backgroundSize: "14px 14px",
      }}
    >
      <div
        className={`relative flex max-w-[84%] flex-col items-center text-center ${
          compact ? "gap-1.5 px-3" : "gap-2.5 px-6"
        }`}
      >
        <span
          className={`grid place-items-center rounded-2xl border border-line bg-surface text-ink-3 shadow-card ${
            compact ? "size-9" : "size-12"
          }`}
        >
          <VideoOff aria-hidden="true" className={compact ? "size-4" : "size-5"} />
        </span>
        {view.title || host ? (
          <span className={`min-w-0 max-w-full font-medium text-ink-2 ${compact ? "text-xs" : "text-sm"}`}>
            <span className="block truncate">{view.title || host}</span>
          </span>
        ) : null}
        <span className={`text-ink-3 ${compact ? "text-[11px] leading-snug" : "text-xs"}`}>
          {t("ai_browser_frame_live")}
        </span>
      </div>
    </div>
  );
}

/** The frame renderer, the result-thumbnail way (cardParts.Favicon):
    a failed state -- seeded from byte-emptiness, flipped by the img's
    own onError (corrupt frames die the same door), RESET per frame --
    swaps the image for the live-only placeholder.  The optional
    `overlay` (the ActionMark) rides only the real-image branch so a
    placeholder never wears a stray cursor. */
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
    <div className={`relative ${className}`}>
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

export function LivePulse() {
  // the family ping dot (was a size-2 local variant -- the third copy)
  return <PingDot live />;
}

/** The session switcher (lead vs the delegating subagents' keyed
    sessions): pills, not browser tabs -- a session switch swaps the whole
    page context (the in-session pages are the PageTabs strip below). */
export function SessionTabs({
  activeId,
  entries,
  onPick,
}: {
  activeId: string;
  entries: [string, MirrorView][];
  onPick: (id: string) => void;
}) {
  return (
    <div className={`flex items-center gap-1 overflow-x-auto ${SCROLLBAR_NONE}`}>
      {entries.map(([sid, item]) => {
        const active = sid === activeId || entries.length === 1;
        const isLead = sid === "lead";
        const host = hostnameOf(item.url);
        return (
          <button
            aria-label={item.title || sid}
            aria-pressed={active}
            className={cn(
              "inline-flex min-w-0 max-w-40 shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors",
              active
                ? "border-accent-strong/60 bg-accent-soft font-medium text-accent"
                : "border-line bg-surface text-ink-3 hover:border-ink-3/40 hover:text-ink-2",
            )}
            key={sid}
            onClick={() => {
              onPick(sid);
            }}
            title={item.title || item.url || sid}
            type="button"
          >
            {isLead ? (
              <Bot aria-hidden="true" className="size-3.5 shrink-0" />
            ) : (
              <span
                aria-hidden="true"
                className="grid size-3.5 shrink-0 place-items-center rounded-[4px] border border-line bg-surface text-[9px] font-bold leading-none text-ink-2"
              >
                {(host.charAt(0) || "?").toUpperCase()}
              </span>
            )}
            <span className="truncate">{item.title || host || sid}</span>
          </button>
        );
      })}
    </div>
  );
}

/** The session's IN-SESSION page tabs: the pages the model opened
    (index/url/title/active).  Clicking one ACTIVATES that page (the user
    drives it directly, like the model's own tab switch); the close glyph
    drops it from the strip. */
export function PageTabs({
  tabs,
  compact = false,
  onPick,
  onClose,
}: {
  tabs: NonNullable<MirrorView["tabs"]>;
  compact?: boolean;
  onPick: (index: number) => void;
  onClose: (index: number) => void;
}) {
  const t = useZjT();
  return (
    <div className={`flex items-end gap-1 overflow-x-auto bg-surface-2/50 px-2 pt-1.5 ${SCROLLBAR_NONE}`}>
      {tabs.map((tab) => (
        <div
          className={cn(
            "group/tab flex min-w-0 shrink-0 items-center rounded-t-lg border border-b-0 text-xs transition-colors",
            compact ? "max-w-36" : "max-w-52",
            tab.active
              ? "border-line bg-surface text-ink"
              : "border-transparent text-ink-3 hover:bg-surface/60 hover:text-ink-2",
          )}
          key={tab.index}
        >
          <button
            aria-pressed={tab.active}
            className={cn("flex min-w-0 items-center gap-1.5 py-1.5 ps-2.5 text-start", compact ? "pe-1.5" : "pe-2")}
            onClick={() => {
              onPick(tab.index);
            }}
            title={tab.title || tab.url}
            type="button"
          >
            <span className="truncate">{tab.title || hostnameOf(tab.url) || `#${tab.index}`}</span>
          </button>
          <button
            aria-label={t("ai_browser_tab_close")}
            className="me-1 grid size-5 shrink-0 place-items-center rounded-md text-ink-3 transition-colors hover:bg-danger/10 hover:text-danger"
            onClick={() => {
              onClose(tab.index);
            }}
            title={t("ai_browser_tab_close")}
            type="button"
          >
            <X aria-hidden="true" className="size-3" />
          </button>
        </div>
      ))}
    </div>
  );
}

/** The browser chrome's toolbar (shared by the card and the takeover):
    history + reload, the address pill (an editable URL bar in the
    takeover, a read-only pill in the card), and any trailing actions.
    Navigation is a real user action on the session's active page, so the
    address bar can jump anywhere the public-URL gate allows. */
export function BrowserToolbar({
  view,
  send,
  compact = false,
  editable = false,
  actions,
}: {
  view: MirrorView;
  send: (action: BrowserInputAction & { session?: string }) => Promise<boolean>;
  compact?: boolean;
  editable?: boolean;
  actions?: ReactNode;
}) {
  const t = useZjT();
  const [draft, setDraft] = useState<string | null>(null);
  const [error, setError] = useState(false);
  // a new page (model or user navigation) resets any stale address edit
  // biome-ignore lint/correctness/useExhaustiveDependencies: view.url IS the change signal
  useEffect(() => {
    setDraft(null);
    setError(false);
  }, [view.url]);
  const iconSize = compact ? "size-3.5" : "size-4";
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const raw = (draft ?? "").trim();
    if (!raw) {
      setDraft(null);
      return;
    }
    const url = /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`;
    setDraft(null);
    const ok = await send({ type: "navigate", url });
    setError(!ok);
  };
  return (
    <div className={cn("flex shrink-0 items-center gap-1 bg-surface", compact ? "px-1.5 py-1.5" : "gap-1.5 px-2 py-2")}>
      <button
        aria-label={t("ai_browser_back")}
        className={CHIP_BTN}
        onClick={() => {
          void send({ type: "back" });
        }}
        title={t("ai_browser_back")}
        type="button"
      >
        <ArrowLeft aria-hidden="true" className={iconSize} />
      </button>
      <button
        aria-label={t("ai_browser_forward")}
        className={CHIP_BTN}
        onClick={() => {
          void send({ type: "forward" });
        }}
        title={t("ai_browser_forward")}
        type="button"
      >
        <ArrowRight aria-hidden="true" className={iconSize} />
      </button>
      <button
        aria-label={t("ai_browser_reload")}
        className={CHIP_BTN}
        onClick={() => {
          void send({ type: "reload" });
        }}
        title={t("ai_browser_reload")}
        type="button"
      >
        <RotateCcw aria-hidden="true" className={iconSize} />
      </button>
      <form className="min-w-0 flex-1" onSubmit={submit}>
        <div
          className={cn(
            "flex min-w-0 items-center gap-2 rounded-full border px-3 transition-colors",
            compact ? "h-7" : "h-9",
            error
              ? "border-danger/60 bg-danger/5"
              : "border-line bg-surface-2/60 focus-within:border-accent/50 focus-within:bg-surface focus-within:ring-2 focus-within:ring-accent/20",
          )}
        >
          <LivePulse />
          {editable ? (
            <input
              aria-label={t("ai_browser_address")}
              aria-invalid={error}
              className={cn(
                "min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-ink-3",
                compact ? "text-xs" : "text-[13px]",
              )}
              onChange={(event) => {
                setError(false);
                setDraft(event.target.value);
              }}
              onFocus={(event) => {
                if (draft === null) {
                  const input = event.currentTarget;
                  setDraft(view.url);
                  window.setTimeout(() => input.select(), 0);
                }
              }}
              onBlur={() => {
                setDraft(null);
              }}
              spellCheck={false}
              title={view.url}
              value={draft ?? addressOf(view.url)}
            />
          ) : (
            <span className="min-w-0 flex-1 truncate text-xs text-ink-2" title={view.url}>
              {addressOf(view.url)}
            </span>
          )}
        </div>
      </form>
      {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
    </div>
  );
}
