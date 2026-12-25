// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { AppWindow, ArrowUpRight, Camera, Copy, Maximize2, QrCode } from "lucide-react";
import { type ReactNode, useState } from "react";
import { useImgFallback } from "../../../hooks/index.ts";
import { useZjT } from "../../../i18n/index.ts";
import { LightboxViewer } from "../../../media/index.ts";
import { useCopyToast } from "../../copy.ts";
import { BodyRow } from "../bodyParts.tsx";
import { CallContent } from "../rowBase.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";
import { ACTION_ICONS, actionOf, BrowserOutline, LocationLine, pageLabel, TabStripView } from "./browseParts.tsx";
import { MultiSteps } from "./browseSteps.tsx";

function BrowserShot({ call, t, hidePage }: ToolRowProps & { hidePage?: boolean }): ReactNode {
  const [zoom, setZoom] = useState(false);
  // corrupt bytes route into the same volatile verdict as absent ones
  const [failed, markFailed] = useImgFallback(call.img);
  const page = call.page;
  return (
    <div className="mt-1">
      {call.img && !failed ? (
        <div className="rounded-card border border-line bg-surface p-2">
          <button
            aria-label={t("ai_browser_zoom")}
            className="relative block w-full cursor-zoom-in overflow-hidden rounded-field bg-surface-2/40"
            onClick={() => {
              setZoom(true);
            }}
            type="button"
          >
            <img
              alt={page?.title || page?.url || t("ai_browser_act_screenshot")}
              className="mx-auto max-h-64 object-contain"
              onError={markFailed}
              src={call.img}
            />
            <span className="absolute end-2 top-2 grid size-7 place-items-center rounded-lg bg-surface/90 text-ink-2 shadow-card transition-colors dur-fast hover:text-accent">
              <Maximize2 aria-hidden="true" className="size-3.5" />
            </span>
          </button>
        </div>
      ) : (
        <p className="flex items-center gap-1.5 rounded-lg bg-surface-2/50 px-2 py-2 text-xs text-ink-3">
          <Camera aria-hidden="true" className="size-3.5 shrink-0" />
          {t("ai_browser_shot_volatile")}
        </p>
      )}
      {page && !hidePage ? <LocationLine page={page} /> : null}
      {zoom && call.img ? (
        <LightboxViewer
          initialIndex={0}
          items={[{ alt: page?.title || page?.url || t("ai_browser_act_screenshot"), kind: "img", src: call.img }]}
          onClose={() => {
            setZoom(false);
          }}
        />
      ) : null}
    </div>
  );
}

interface DecodedCode {
  format: string;
  payload: string;
}

/** Parse the session `decode` feed ("decoded QR_CODE: <payload>" or
    "decoded:\n- <fmt>: <payload>") into structured code rows. */
function parseDecoded(feed: string): DecodedCode[] {
  const text = feed.trim();
  if (!text.startsWith("decoded")) {
    return [];
  }
  const firstLine = text.split("\n")[0] ?? "";
  const inlineMatch = /^decoded\s+([^:\n]+):\s*([\s\S]*)$/.exec(firstLine);
  if (inlineMatch && !text.includes("\n- ")) {
    const payload = text.slice(text.indexOf(":") + 1).trim();
    return inlineMatch[1] && payload ? [{ format: inlineMatch[1].trim(), payload }] : [];
  }
  const out: DecodedCode[] = [];
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("- ")) continue;
    const colon = trimmed.indexOf(":", 2);
    if (colon < 0) continue;
    const format = trimmed.slice(2, colon).trim();
    const payload = trimmed.slice(colon + 1).trim();
    if (format && payload) out.push({ format, payload });
  }
  return out;
}

function DecodedCard({ item }: { item: DecodedCode }) {
  const t = useZjT();
  const copyToast = useCopyToast();
  const isUrl = /^https?:\/\//.test(item.payload);
  return (
    <BodyRow className="mt-1 flex items-start gap-2.5">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
        <QrCode aria-hidden="true" className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <span className="inline-flex rounded bg-surface-2 px-1.5 py-0.5 font-mono text-xs leading-4 text-ink-2">
          {item.format}
        </span>
        {isUrl ? (
          <a
            className="mt-1 flex min-w-0 items-start gap-1 break-all font-mono text-xs leading-relaxed text-accent hover:underline"
            dir="ltr"
            href={item.payload}
            rel="noreferrer"
            target="_blank"
          >
            <span className="min-w-0 break-all">{item.payload}</span>
            <ArrowUpRight aria-hidden="true" className="mt-0.5 size-3 shrink-0" />
          </a>
        ) : (
          <p className="mt-1 break-all font-mono text-xs leading-relaxed text-ink" dir="auto">
            {item.payload}
          </p>
        )}
      </div>
      <button
        aria-label={t("copy")}
        className="grid size-7 shrink-0 place-items-center rounded-lg text-ink-3 transition-colors dur-fast hover:bg-surface-2 hover:text-ink"
        onClick={() => {
          copyToast(item.payload);
        }}
        title={t("copy")}
        type="button"
      >
        <Copy aria-hidden="true" className="size-3" />
      </button>
    </BodyRow>
  );
}

function DecodeBody({ call, t }: ToolRowProps) {
  const codes = parseDecoded(call.feed ?? "");
  return (
    <>
      {call.page ? <LocationLine page={call.page} /> : null}
      {codes.length ? (
        <div>
          {codes.map((item, i) => (
            <DecodedCard item={item} key={`${item.format}-${i}`} />
          ))}
        </div>
      ) : call.feed ? (
        <CallContent call={{ ...call, text: call.feed }} />
      ) : (
        <p className="mt-1 text-xs text-ink-3">{t("ai_browser_decode_done")}</p>
      )}
    </>
  );
}

export const browseView: ToolView = {
  Icon: AppWindow,
  iconFor: ({ call }) => {
    const Icon = ACTION_ICONS[actionOf(call)] ?? AppWindow;
    return <Icon aria-hidden="true" className="size-3 shrink-0" />;
  },
  label: ({ call, t }) => {
    const action = actionOf(call);
    const args = call.args as Record<string, unknown> | undefined;
    switch (action) {
      case "open":
        // the landed page first (a redirect's truth), then the REQUESTED
        // url the model named -- a pending or failed open row carries it
        // in args and used to render "?" until the settle arrived
        return pageLabel(call.url || call.page?.url || String(args?.url ?? ""));
      case "snapshot":
        return t("ai_browser_act_snapshot");
      case "click": {
        const ref = String(args?.ref ?? "").trim();
        if (ref) {
          return `${t("ai_browser_act_click")} ${ref}`;
        }
        const cx = args?.x;
        const cy = args?.y;
        return cx !== undefined || cy !== undefined
          ? `${t("ai_browser_act_click")} ${cx ?? "?"},${cy ?? "?"}`
          : t("ai_browser_act_click");
      }
      case "type": {
        const text = String(args?.text ?? "").trim();
        return text
          ? `${t("ai_browser_act_type")} "${text.slice(0, 24)}${text.length > 24 ? "…" : ""}"`
          : t("ai_browser_act_type");
      }
      case "press":
        return `${t("ai_browser_act_press")} ${String(args?.key ?? "").trim()}`.trim();
      case "scroll": {
        const target = String(args?.text ?? "").trim();
        return target
          ? `${t("ai_browser_act_scroll")} "${target.slice(0, 24)}${target.length > 24 ? "…" : ""}"`
          : `${t("ai_browser_act_scroll")} ${String(args?.direction ?? "") === "up" ? "↑" : "↓"}`;
      }
      case "history":
        return t(
          String(args?.op ?? "") === "forward"
            ? "ai_browser_act_forward"
            : String(args?.op ?? "") === "reload"
              ? "ai_browser_act_reload"
              : "ai_browser_act_back",
        );
      case "tab": {
        const op = String(args?.op ?? "list");
        const idx = args?.index;
        const verb =
          op === "new"
            ? t("ai_browser_tab_new")
            : op === "switch"
              ? t("ai_browser_tab_switch")
              : op === "close"
                ? t("ai_browser_tab_close")
                : t("ai_browser_tab_list");
        return idx !== undefined && (op === "switch" || op === "close") ? `${verb} [${idx}]` : verb;
      }
      case "multi":
        return t("ai_browser_act_multi");
      case "upload": {
        const name = String(args?.download ?? "").trim();
        return name ? `${t("ai_browser_act_upload")} ${name}` : t("ai_browser_act_upload");
      }
      case "screenshot": {
        const ref = String(args?.ref ?? "").trim();
        return ref ? `${t("ai_browser_act_screenshot")} ${ref}` : t("ai_browser_act_screenshot");
      }
      case "decode": {
        const ref = String(args?.ref ?? "").trim();
        return ref ? `${t("ai_browser_act_decode")} ${ref}` : t("ai_browser_act_decode");
      }
      case "hover": {
        const ref = String(args?.ref ?? "").trim();
        return ref ? `${t("ai_browser_act_hover")} ${ref}` : t("ai_browser_act_hover");
      }
      case "select": {
        const ref = String(args?.ref ?? "").trim();
        return ref ? `${t("ai_browser_act_select")} ${ref}` : t("ai_browser_act_select");
      }
      case "drag": {
        const x2 = args?.x2;
        const y2 = args?.y2;
        return x2 !== undefined || y2 !== undefined
          ? `${t("ai_browser_act_drag")} → ${x2 ?? "?"},${y2 ?? "?"}`
          : t("ai_browser_act_drag");
      }
      case "viewport": {
        const w = args?.width;
        const h = args?.height;
        return w !== undefined && h !== undefined
          ? `${t("ai_browser_act_viewport")} ${String(w)}×${String(h)}`
          : t("ai_browser_act_viewport");
      }
      case "fetch":
        return t("ai_browser_act_fetch");
      case "read": {
        const target = call.url || call.page?.url;
        if (target) {
          return pageLabel(target);
        }
        // a pending session read has no url yet -- the generic running
        // text beats a literal "read ?"; a SETTLED row without one (an
        // interrupted read that never settled) shows the neutral verb
        return call.status === "pending" ? t("ai_browser_row_running") : t("ai_browser_act_read");
      }
      case "wait_user":
        return t("ai_browser_act_wait");
      case "close":
        return t("ai_browser_act_close");
      default:
        return call.label || action || "browse";
    }
  },
  metric: ({ call, t }) => {
    if (call.status === "pending") {
      return actionOf(call) === "wait_user" ? t("ai_browser_row_pending") : t("ai_browser_row_running");
    }
    if (call.status !== "ok") {
      return null;
    }
    switch (actionOf(call)) {
      case "open":
      case "snapshot":
        if (!call.n) {
          return null;
        }
        return t(call.n === 1 ? "ai_browser_element_one" : "ai_browser_elements", { n: String(call.n) });
      case "multi":
      case "click":
      case "type":
      case "press":
      case "history":
      case "tab":
      case "viewport":
        if (!call.n) {
          return null;
        }
        return t(call.n === 1 ? "ai_browser_element_one" : "ai_browser_elements", { n: String(call.n) });
      case "read":
      case "fetch":
        // the fetched document's pane rides the same settlement fields --
        // the chars metric reads identically on both rows
        if (call.chars) {
          return t("ai_page_chars", { n: String(call.chars) });
        }
        return null;
      case "screenshot":
        return t("ai_browser_shot_done");
      case "decode":
        return t("ai_browser_decode_done");
      case "wait_user":
        return t("ai_browser_row_waited");
      default:
        return null;
    }
  },
  Content: ({ call, t }): ReactNode => {
    const action = actionOf(call);
    if (action === "screenshot") {
      return <BrowserShot call={call} results={[]} t={t} />;
    }
    if (action === "decode") {
      return <DecodeBody call={call} results={[]} t={t} />;
    }
    if (action === "open" || action === "snapshot") {
      return (
        <>
          {call.page ? <LocationLine page={call.page} /> : null}
          {call.snapshot ? <BrowserOutline snapshot={call.snapshot} t={t} /> : null}
        </>
      );
    }
    if (action === "tab") {
      return (
        <>
          {call.tabs?.length ? <TabStripView t={t} tabs={call.tabs} /> : null}
          {call.page ? <LocationLine page={call.page} /> : null}
        </>
      );
    }
    if (action === "multi") {
      // the landing card duplicates the LAST step's own card when the
      // batch ended on that page (an open/read step renders it) -- show
      // it only when no structured step already carries the url
      const landing = call.page?.url;
      const covered = (call.steps ?? []).some((st) => st.status !== "error" && st.url === landing);
      return (
        <>
          <MultiSteps call={call} t={t} />
          {/* a batch can END on a screenshot (its settlement's img): the
            same shot card the standalone row renders, minus the location
            line (the step cards above already name the page) -- gated on
            the wire shot mark so a volatile mirror frame never renders */}
          {call.shot && call.img ? <BrowserShot call={call} hidePage results={[]} t={t} /> : null}
          {call.page && !covered ? <LocationLine page={call.page} /> : null}
          {call.snapshot ? <BrowserOutline snapshot={call.snapshot} t={t} /> : null}
        </>
      );
    }
    if (
      action === "click" ||
      action === "type" ||
      action === "press" ||
      action === "scroll" ||
      action === "hover" ||
      action === "select" ||
      action === "drag" ||
      action === "history" ||
      action === "viewport"
    ) {
      return (
        <>
          {call.page ? <LocationLine page={call.page} /> : null}
          {call.snapshot ? <BrowserOutline snapshot={call.snapshot} t={t} /> : null}
        </>
      );
    }
    // read / wait_user carry the reading pane through the DEFAULT body
    // (call.text -> CallContent); returning null falls through to it
    return null;
  },
  expandable: ({ call, results }) => {
    // a PENDING multi is expandable too: the planned steps are the one
    // thing worth reading before the batch finishes (46s of silence
    // otherwise)
    if (
      actionOf(call) === "multi" &&
      Array.isArray((call.args as Record<string, unknown> | undefined)?.steps) &&
      ((call.args as Record<string, unknown>).steps as unknown[]).length > 0
    ) {
      return true;
    }
    return (
      Boolean(call.img || call.snapshot || call.page || call.text || call.tabs) ||
      (actionOf(call) === "decode" && Boolean(call.feed)) ||
      results.length > 0
    );
  },
};
