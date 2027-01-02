// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import {
  ArrowUpDown,
  BookOpenText,
  Camera,
  Check,
  ChevronsUpDown,
  CircleDot,
  ExternalLink,
  FileDown,
  Globe,
  History,
  Hourglass,
  Keyboard,
  Layers,
  Link2,
  ListChecks,
  ListTree,
  LogOut,
  type LucideIcon,
  MousePointerClick,
  MoveHorizontal,
  Paperclip,
  Pointer,
  QrCode,
  SlidersHorizontal,
  Smartphone,
  SquareCheck,
  TextCursorInput,
  ToggleRight,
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
  const cardClass = cn(
    SURFACE_CELL,
    "mt-1 flex min-w-0 items-center gap-2 px-3 py-2 transition-colors dur-fast ease-standard",
  );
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

const ROLE_ICONS: Record<string, LucideIcon> = {
  button: MousePointerClick,
  checkbox: SquareCheck,
  combobox: ChevronsUpDown,
  link: Link2,
  radio: CircleDot,
  searchbox: TextCursorInput,
  slider: SlidersHorizontal,
  switch: ToggleRight,
  textbox: TextCursorInput,
};

/** Session interactive-element outline (untrusted page text rendered as
 *  plain runs): structured roster — accent ref chip, icon + mono role column,
 *  medium-ink name, parsed iframe group bands, and a page context line.
 *  `pe-10` clearance preserved via `cn` so outline text never scrolls under
 *  the always-visible corner `CopyButton`. */
export function BrowserOutline({ snapshot, t }: { snapshot: string; t: ToolRowProps["t"] }) {
  const lines = snapshot.split("\n");
  const rows = lines.filter((line) => /^(?:f\d+)?e\d+\t/.test(line));
  if (!rows.length) {
    return <p className="mt-1 px-1 text-xs text-ink-3">{t("ai_browser_outline_empty")}</p>;
  }
  return (
    <div className="group relative">
      <div
        className={cn(
          READ_PANE,
          "mt-1 max-h-64 space-y-0.5 overflow-y-auto overscroll-contain p-1.5 pe-10 leading-normal",
        )}
      >
        {lines.map((line, i) => {
          const trimmed = line.trim();
          if (!trimmed) return null;
          if (trimmed.startsWith("-- frame ")) {
            const m = /^-- frame (\S+)(?:\s+\((.*)\))?$/.exec(trimmed);
            const frameId = m?.[1] ?? trimmed;
            const frameUrl = m?.[2] ?? "";
            return (
              <div
                className="mt-2 flex min-w-0 items-center gap-2 border-t border-line/70 px-1.5 pt-2 pb-0.5 first:mt-0 first:border-t-0 first:pt-0.5"
                key={`frame-${i}`}
              >
                <Layers aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
                <span className="shrink-0 font-mono text-xs font-medium text-ink-2">{frameId}</span>
                {frameUrl ? (
                  <span className="min-w-0 flex-1 truncate font-mono text-micro text-ink-3" dir="auto" title={frameUrl}>
                    {frameUrl}
                  </span>
                ) : null}
              </div>
            );
          }
          const parts = line.split("\t");
          if (parts.length < 3 || !/^(?:f\d+)?e\d+$/.test(parts[0] ?? "")) {
            return (
              <div className="mb-1 flex min-w-0 items-center gap-1.5 px-1.5 text-xs text-ink-3" key={`ctx-${i}`}>
                <Globe aria-hidden="true" className="size-3.5 shrink-0" />
                <span className="min-w-0 flex-1 truncate" dir="auto" title={trimmed.replace(/^Page:\s*/, "")}>
                  {trimmed.replace(/^Page:\s*/, "")}
                </span>
              </div>
            );
          }
          const ref = parts[0] ?? "";
          const role = parts[1] ?? "";
          const name = parts.slice(2).join(" ");
          const RoleIcon = ROLE_ICONS[role] ?? ListTree;
          return (
            <div
              className={cn(
                "flex min-w-0 items-center gap-2 rounded-md px-1.5 py-1 transition-colors dur-fast ease-standard hover:bg-surface/80",
                /^f\d+e/.test(ref) && "ms-3 border-s border-line/50 ps-2.5",
              )}
              key={`${ref}-${i}`}
            >
              <Badge className="min-w-11 shrink-0 justify-center" mono size="xs" tone="accent">
                {ref}
              </Badge>
              <span className="flex w-22 shrink-0 items-center gap-1.5 text-ink-3" title={role}>
                <RoleIcon aria-hidden="true" className="size-3.5 shrink-0" />
                <span className="truncate font-mono text-xs">{role}</span>
              </span>
              <span className="min-w-0 flex-1 truncate text-xs font-medium text-ink" dir="auto" title={name}>
                {name}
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
