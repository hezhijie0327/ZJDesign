// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import {
  ArrowUpDown,
  BookOpenText,
  Camera,
  Check,
  ChevronsUpDown,
  ExternalLink,
  FileDown,
  Globe,
  History,
  Hourglass,
  Keyboard,
  Layers,
  ListChecks,
  ListTree,
  LogOut,
  type LucideIcon,
  MousePointerClick,
  MoveHorizontal,
  Paperclip,
  Pointer,
  QrCode,
  Smartphone,
} from "lucide-react";
import { Badge } from "../../../atoms/Badge/Badge.tsx";
import { CopyButton } from "../../../elements/CopyButton/CopyButton.tsx";
import { cn } from "../../../styles/cn.ts";
import { META, READ_PANE, SURFACE_CELL } from "../../../styles/fragments.ts";
import type { ToolRowProps } from "../types.ts";

export function pageLabel(url: string | undefined): string {
  if (!url) {
    return "?";
  }
  try {
    const parsed = new URL(url);
    const raw = parsed.pathname === "/" ? "" : parsed.pathname + parsed.search;
    let path = raw;
    try {
      path = decodeURIComponent(raw);
    } catch {
      // keep the raw form
    }
    return parsed.hostname + path;
  } catch {
    return url;
  }
}

export const ACTION_ICONS: Record<string, LucideIcon> = {
  open: Globe,
  snapshot: ListTree,
  click: MousePointerClick,
  type: Keyboard,
  press: Keyboard,
  scroll: ArrowUpDown,
  screenshot: Camera,
  decode: QrCode,
  hover: Pointer,
  select: ChevronsUpDown,
  drag: MoveHorizontal,
  viewport: Smartphone,
  read: BookOpenText,
  fetch: FileDown,
  history: History,
  tab: Layers,
  multi: ListChecks,
  upload: Paperclip,
  wait_user: Hourglass,
  close: LogOut,
};

export function actionOf(call: ToolRowProps["call"]): string {
  return String((call.args as Record<string, unknown> | undefined)?.action ?? "");
}

/** The location line: page title + host/path on a `SURFACE_CELL` address bar. */
export function LocationLine({ page }: { page: { url: string; title: string } }) {
  const outbound = /^https?:\/\//i.test(page.url);
  const body = (
    <>
      <Globe aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
      <span className="min-w-0 flex-1 truncate text-control font-medium text-ink" dir="auto">
        {page.title || pageLabel(page.url)}
      </span>
      <span className={cn(META, "hidden max-w-[45%] truncate sm:block")} dir="ltr">
        {pageLabel(page.url)}
      </span>
      {outbound ? <ExternalLink aria-hidden="true" className="size-3 shrink-0 text-ink-3" /> : null}
    </>
  );
  const cardClass = cn(SURFACE_CELL, "mt-1 flex min-w-0 items-center gap-2 px-3 py-2 transition-colors dur-base");
  if (!outbound) {
    return <div className={cardClass}>{body}</div>;
  }
  return (
    <a
      className={cn(cardClass, "hover:border-accent-strong/40")}
      href={page.url}
      rel="noopener noreferrer"
      target="_blank"
      title={page.url}
    >
      {body}
    </a>
  );
}

/** Session interactive-element outline (untrusted page text rendered as
 *  plain runs). `pe-10` clearance preserved via `cn` so outline text never
 *  scrolls under the always-visible corner `CopyButton`. */
export function BrowserOutline({ snapshot, t }: { snapshot: string; t: ToolRowProps["t"] }) {
  const lines = snapshot.split("\n");
  const rows = lines.filter((line) => /^(?:f\d+)?e\d+\t/.test(line));
  if (!rows.length) {
    return <p className="mt-1 px-1 text-xs text-ink-3">{t("ai_browser_outline_empty")}</p>;
  }
  return (
    <div className="group relative">
      <div className={cn(READ_PANE, "mt-1 max-h-56 space-y-0.5 overflow-y-auto overscroll-contain p-1.5 pe-10")}>
        {lines.map((line, i) => {
          if (line.startsWith("-- frame ")) {
            return (
              <p className={cn(META, "px-1 pt-1")} dir="auto" key={`f${i}`}>
                {line.trim()}
              </p>
            );
          }
          const parts = line.split("\t");
          if (parts.length < 3 || !/^(?:f\d+)?e\d+$/.test(parts[0] ?? "")) {
            return null;
          }
          const ref = parts[0] ?? "";
          const role = parts[1] ?? "";
          return (
            <div className="flex min-w-0 items-center gap-2 text-xs" key={`${ref}-${i}`}>
              <Badge mono size="xs" tone="accent">
                {ref}
              </Badge>
              <span className="w-20 shrink-0 truncate font-mono text-xs text-ink-3">{role}</span>
              <span className="min-w-0 flex-1 truncate text-control text-ink-2" dir="auto">
                {parts.slice(2).join(" ")}
              </span>
            </div>
          );
        })}
      </div>
      <CopyButton
        className="absolute end-2 top-2 bg-surface/90 shadow-card"
        feedback="toast"
        label={t("copy")}
        shape="square"
        size="sm"
        value={snapshot}
      />
    </div>
  );
}

/** The tab action's passive tab strip readout on `Badge` chips. */
export function TabStripView({ tabs, t }: { tabs: NonNullable<ToolRowProps["call"]["tabs"]>; t: ToolRowProps["t"] }) {
  return (
    <div className="mt-1 flex flex-wrap gap-1">
      {tabs.map((tab) => (
        <Badge
          className="max-w-56"
          key={tab.index}
          size="xs"
          tone={tab.active ? "accent" : "neutral"}
          variant={tab.active ? "soft" : "outline"}
        >
          <span className="shrink-0 font-mono leading-none">[{tab.index}]</span>
          <span className="truncate" title={tab.url}>
            {tab.title || tab.url}
          </span>
          {tab.active ? <Check aria-hidden="true" className="size-3 shrink-0" /> : null}
        </Badge>
      ))}
      <span className="sr-only">{t("ai_browser_act_tab")}</span>
    </div>
  );
}
