// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ArrowUpRight, BookOpen, Sparkles } from "lucide-react";
import { type ReactNode, useRef } from "react";
import { FaviconMark } from "../../atoms/Favicon/index.ts";
import { FloatPanel } from "../../components/index.ts";
import { useFloatPanel, useImgFallback } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { isOnionHost } from "../../lib/onion.ts";
import { useHostFavicon } from "../favicons.ts";
import { hostnameOf } from "../url.ts";
import type { AiSourceMeta } from "./aiOverview.ts";

/** The hover panel's favicon cell: the source's wire favicon first, then
    the classic channel (lib/favicons' host route) for the hosts the wire
    left blank -- page reads, browser mints and recalled pages all carry
    favicon:"" on their sources events.  No icon anywhere: the caller's
    fallback keeps the row rhythm. */
function PanelFavicon({
  favicon,
  url,
  className,
  fallback,
}: {
  favicon?: string;
  url: string;
  className: string;
  fallback: ReactNode;
}) {
  const fetched = useHostFavicon(favicon ? null : hostnameOf(url));
  const src = favicon || fetched || "";
  const [failed, markFailed, ref] = useImgFallback(src, { graceMs: 8000 });
  if (failed) {
    return isOnionHost(hostnameOf(url)) ? <FaviconMark address={url} className={className} /> : fallback;
  }
  return <img alt="" className={className} onError={markFailed} ref={ref} src={src} />;
}

/** The lane rows' lead cell: an instant answer / entity infobox has no
    site icon -- the lane's own glyph stands where the favicon would, on
    the same accent-soft disc the run's rail uses. */
function LaneLead({ kind }: { kind: "infobox" | "answer" }) {
  const Glyph = kind === "infobox" ? BookOpen : Sparkles;
  return (
    <span
      aria-hidden="true"
      className="grid size-4 shrink-0 place-items-center rounded-full bg-accent-soft text-accent"
    >
      <Glyph className="size-2.5" />
    </span>
  );
}

/** The panel's site label: a URL-less lane falls back to its own name. */
function sourceLabel(source: AiSourceMeta, lane: string): string {
  return source.domain || lane;
}

/** Compact [n] citation chip: hovering opens a floating preview panel with
    the source favicon, site and title (portalled to <body> so the clamp
    wrapper's overflow-hidden cannot clip it); clicking jumps to the
    matching result row.  Moving between chip and panel keeps it open. */
export function CitationChip({
  n,
  source,
  onCite,
}: {
  n: number;
  source: AiSourceMeta;
  onCite?: (index: number) => void;
}) {
  const t = useZjT();
  const chipRef = useRef<HTMLButtonElement | null>(null);
  const float = useFloatPanel();
  const lane =
    source.kind === "infobox" ? t("ai_source_infobox") : source.kind === "answer" ? t("ai_source_direct_answer") : "";
  return (
    <>
      <button
        aria-label={`${t("open_source")} ${n}`}
        className="mx-0.5 inline-flex items-center rounded align-middle text-xs text-accent transition-colors hover:text-accent-hover hover:underline underline-offset-2"
        onBlur={float.closeSoon}
        onClick={() => {
          onCite?.(n);
          float.close();
        }}
        onFocus={() => float.openPanel(chipRef.current, 320, 150)}
        onMouseEnter={() => float.openPanel(chipRef.current, 320, 150)}
        onMouseLeave={float.closeSoon}
        ref={chipRef}
        type="button"
      >
        [{n}]
      </button>
      <FloatPanel
        className="cursor-pointer p-3"
        closeSoon={float.closeSoon}
        keep={float.keepPanel}
        onClick={() => {
          onCite?.(n);
          float.close();
        }}
        panel={float.panel}
        role="button"
        tabIndex={0}
      >
        <div>
          <div className="flex items-center gap-1.5 text-xs text-ink-3">
            {source.kind ? (
              <LaneLead kind={source.kind} />
            ) : (
              <PanelFavicon
                className="size-4 rounded-full object-contain"
                fallback={null}
                favicon={source.favicon}
                url={source.u}
              />
            )}
            <span className="truncate">{sourceLabel(source, lane)}</span>
            {source.u ? (
              <a
                aria-label={t("open_source")}
                className="ms-auto inline-flex items-center rounded p-0.5 transition-colors hover:bg-surface-2 hover:text-accent"
                href={source.u}
                onClick={(event) => {
                  event.stopPropagation();
                }}
                rel="noreferrer"
                target="_blank"
                title={source.u}
              >
                <ArrowUpRight className="size-3.5" />
              </a>
            ) : null}
          </div>
          <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-ink">{source.t}</p>
        </div>
      </FloatPanel>
    </>
  );
}

/** The GROUP pill ([1,2]): one button where the adjacent single chips used
    to cluster -- hovering/focusing opens a panel listing every member
    source (favicon + domain + title row), and each row jumps to the rail's
    matching #n card.  Members without a source behind them (phantoms) do
    not get a row; a group with NO resolvable member renders as the static
    fallback span (the `a` branch handles that before mounting this). */
export function CitationGroupChip({
  nums,
  sources,
  onCite,
}: {
  nums: number[];
  sources: Array<AiSourceMeta | undefined>;
  onCite?: (index: number) => void;
}) {
  const t = useZjT();
  const chipRef = useRef<HTMLButtonElement | null>(null);
  const float = useFloatPanel();
  const rows = nums.map((n, i) => ({ n, source: sources[i] })).filter((row) => row.source);
  return (
    <>
      <button
        aria-expanded={float.panel !== null}
        aria-label={`${t("open_source")} ${nums.join(",")}`}
        className="mx-0.5 inline-flex items-center rounded align-middle text-xs text-accent transition-colors hover:text-accent-hover hover:underline underline-offset-2"
        onBlur={float.closeSoon}
        onClick={() => {
          // keyboard/touch activation opens the panel; a row click jumps
          const first = rows[0];
          if (first && float.panel) {
            onCite?.(first.n);
            float.close();
          } else {
            float.openPanel(chipRef.current, 320, Math.min(48 + rows.length * 44, 220));
          }
        }}
        onFocus={() => float.openPanel(chipRef.current, 320, Math.min(48 + rows.length * 44, 220))}
        onMouseEnter={() => float.openPanel(chipRef.current, 320, Math.min(48 + rows.length * 44, 220))}
        onMouseLeave={float.closeSoon}
        ref={chipRef}
        type="button"
      >
        [{nums.join(",")}]
      </button>
      <FloatPanel
        ariaLabel={t("open_source")}
        className="p-2"
        closeSoon={float.closeSoon}
        keep={float.keepPanel}
        onEscape={float.close}
        panel={float.panel}
        role="group"
        tabIndex={-1}
      >
        <div className="space-y-1">
          {rows.map(({ n, source }) => (
            <button
              className="flex w-full items-start gap-2 rounded-xl p-1.5 text-start transition-colors hover:bg-surface-2"
              key={n}
              onClick={() => {
                onCite?.(n);
                float.close();
              }}
              type="button"
            >
              {source?.kind ? (
                <LaneLead kind={source.kind} />
              ) : (
                <PanelFavicon
                  className="mt-0.5 size-4 shrink-0 rounded-full object-contain"
                  fallback={<span aria-hidden="true" className="mt-0.5 size-4 shrink-0 rounded-full bg-surface-2" />}
                  favicon={source?.favicon}
                  url={source?.u ?? ""}
                />
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs text-ink-3">
                  {source
                    ? sourceLabel(
                        source,
                        source.kind === "infobox"
                          ? t("ai_source_infobox")
                          : source.kind === "answer"
                            ? t("ai_source_direct_answer")
                            : "",
                      )
                    : ""}
                  <span className="ms-1 text-ink-2">#{n}</span>
                </span>
                <span className="mt-0.5 line-clamp-2 block text-[13px] leading-snug text-ink">{source?.t}</span>
              </span>
              {source?.u ? <ArrowUpRight aria-hidden="true" className="mt-1 size-3.5 shrink-0 text-ink-3" /> : null}
            </button>
          ))}
        </div>
      </FloatPanel>
    </>
  );
}
