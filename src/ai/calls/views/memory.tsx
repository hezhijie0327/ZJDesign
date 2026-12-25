// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { BookmarkPlus, BookUser, type LucideIcon, Repeat, SquarePen, Trash2 } from "lucide-react";
import { useZjT } from "../../../i18n/index.ts";
import type { AiTranslate } from "../../types.ts";
import { BodyRow } from "../bodyParts.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";

/** The memory view -- one distinctive body per v2 action: search (parsed
    recall cards with procedure/site badges), save & reinforce (content
    card with kind / host / tag chips), update (red-to-green wording diff),
    forget (what left on a danger-tinted card). */

type MemoryAction = "search" | "save" | "update" | "forget" | "reinforce" | string;

function actionOf(call: { name?: string }): MemoryAction {
  return call.name ?? "search";
}

const ACTION_ICONS: Record<string, LucideIcon> = {
  save: BookmarkPlus,
  update: SquarePen,
  forget: Trash2,
  reinforce: Repeat,
  search: BookUser,
};

function detailOf(call: ToolRowProps["call"]): string {
  return call.label || String(call.args?.content ?? "") || String(call.args?.query ?? "") || call.q;
}

function labelKey(call: ToolRowProps["call"], t: AiTranslate) {
  const detail = detailOf(call).trim();
  switch (actionOf(call)) {
    case "save":
      return `${t("ai_memory_save")}${detail ? `: ${detail}` : ""}`;
    case "update":
      return `${t("ai_memory_update")}${detail ? `: ${detail}` : ""}`;
    case "forget":
      return `${t("ai_memory_forget")}${detail ? `: ${detail}` : ""}`;
    case "reinforce":
      return `${t("ai_memory_reinforce")}${detail ? `: ${detail}` : ""}`;
    default:
      return `${t("ai_memory_search")}${call.label || call.q ? `: ${call.label || call.q}` : ""}`;
  }
}

function KindBadge({ kind }: { kind: string }) {
  const t = useZjT();
  if (kind === "procedure") {
    return (
      <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium leading-4 text-accent">
        {t("ai.memory.kindProcedure")}
      </span>
    );
  }
  if (kind === "lesson") {
    return (
      <span className="rounded-full bg-ok-soft px-2 py-0.5 text-xs font-medium leading-4 text-ok">
        {t("ai.memory.kindLesson")}
      </span>
    );
  }
  if (kind === "fact") {
    return (
      <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs font-medium leading-4 text-ink-2">
        {t("ai.memory.kindFact")}
      </span>
    );
  }
  return null;
}

interface RecallItem {
  text: string;
  procedure: boolean;
  host?: string;
}

/** Parse one `_memory_line` ("- [procedure] [site host] content") — also
    tolerates plain lines without the `- ` prefix. */
function parseRecallLine(raw: string): RecallItem | null {
  let line = raw.trim();
  if (!line || (line.startsWith("(") && line.endsWith(")"))) {
    return null;
  }
  line = line.replace(/^-\s*/, "");
  let procedure = false;
  let host: string | undefined;
  for (;;) {
    const match = /^\[(procedure|site\s+[^\]]+)\]\s*/i.exec(line);
    if (!match) {
      break;
    }
    const tag = (match[1] ?? "").toLowerCase();
    if (tag === "procedure") {
      procedure = true;
    } else {
      host = tag.replace(/^site\s+/, "").trim();
    }
    line = line.slice(match[0].length);
  }
  return line ? { text: line, procedure, host } : null;
}

function SaveCard({ call }: { call: ToolRowProps["call"] }) {
  const content = detailOf(call).trim() || (call.text ?? "").trim();
  if (!content) {
    return null;
  }
  const kind = String(call.args?.kind ?? (call.args?.host ? "procedure" : "fact"));
  const host = String(call.args?.host ?? "").trim();
  const tags = Array.isArray(call.args?.tags)
    ? (call.args.tags as unknown[])
        .map((tag) => String(tag ?? "").trim())
        .filter(Boolean)
        .slice(0, 4)
    : [];
  return (
    <BodyRow className="mt-1">
      <p className="break-words text-control leading-relaxed text-ink" dir="auto">
        {content}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <KindBadge kind={kind} />
        {host ? (
          <span className="rounded-full bg-surface-2 px-2 py-0.5 font-mono text-xs leading-4 text-ink-2">{host}</span>
        ) : null}
        {tags.map((tag) => (
          <span className="rounded-full bg-surface-2 px-2 py-0.5 text-xs leading-4 text-ink-2" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </BodyRow>
  );
}

function MemoryBody({ call }: { call: ToolRowProps["call"] }) {
  const action = actionOf(call);
  if (action === "save") {
    return <SaveCard call={call} />;
  }
  if (action === "reinforce") {
    return <SaveCard call={call} />;
  }
  if (action === "update") {
    const oldText = (call.text ?? "").trim() || String(call.args?.target ?? "").trim();
    const nextText = String(call.args?.content ?? "").trim() || (call.label ?? "").trim();
    if (!oldText && !nextText) {
      return null;
    }
    return (
      <div className="mt-1 overflow-hidden rounded-field border border-line bg-surface">
        {oldText ? (
          <div className="flex items-start gap-2 bg-danger-soft/60 px-3 py-2">
            <span aria-hidden="true" className="shrink-0 font-mono text-xs font-semibold leading-5 text-danger">
              -
            </span>
            <p
              className="min-w-0 flex-1 break-words text-control leading-5 text-ink-3 line-through decoration-ink-3/40"
              dir="auto"
            >
              {oldText}
            </p>
          </div>
        ) : null}
        {nextText ? (
          <div className="flex items-start gap-2 bg-ok-soft/60 px-3 py-2.5">
            <span aria-hidden="true" className="shrink-0 font-mono text-xs font-semibold leading-5 text-ok">
              +
            </span>
            <p className="min-w-0 flex-1 break-words text-control leading-5 text-ink" dir="auto">
              {nextText}
            </p>
          </div>
        ) : null}
      </div>
    );
  }
  if (action === "forget") {
    const removed = detailOf(call).trim() || (call.text ?? "").trim();
    if (!removed) {
      return null;
    }
    return (
      <BodyRow className="mt-1 border-danger/30 bg-danger-soft/50">
        <div className="flex items-start gap-2">
          <Trash2 aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-danger" />
          <p className="min-w-0 flex-1 break-words text-control leading-relaxed text-ink-2" dir="auto">
            {removed}
          </p>
        </div>
      </BodyRow>
    );
  }
  const rawLines = (call.text ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const items = rawLines.map(parseRecallLine).filter((item): item is RecallItem => item !== null);
  if (!items.length) {
    const fallback = (call.text ?? "").trim();
    return fallback ? (
      <BodyRow className="mt-1">
        <p className="whitespace-pre-wrap break-words text-xs leading-relaxed text-ink-3" dir="auto">
          {fallback}
        </p>
      </BodyRow>
    ) : null;
  }
  return (
    <div className="mt-1 space-y-1.5">
      {items.map((item, index) => (
        <BodyRow key={index}>
          <p className="break-words text-control leading-relaxed text-ink-2" dir="auto">
            {item.text}
          </p>
          {item.procedure || item.host ? (
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {item.procedure ? <KindBadge kind="procedure" /> : null}
              {item.host ? (
                <span className="rounded-full bg-surface-2 px-2 py-0.5 font-mono text-xs leading-4 text-ink-2">
                  {item.host}
                </span>
              ) : null}
            </div>
          ) : null}
        </BodyRow>
      ))}
    </div>
  );
}

export const memoryView: ToolView = {
  Icon: BookUser,
  iconFor: ({ call }) => {
    const Icon = ACTION_ICONS[actionOf(call)] ?? BookUser;
    return <Icon aria-hidden="true" className="size-3 shrink-0" />;
  },
  label: ({ call, t }) => labelKey(call, t),
  metric: ({ call, t }) => {
    if (call.status === "pending") {
      return t("ai_memory_running");
    }
    if (call.status !== "ok") {
      return null;
    }
    switch (actionOf(call)) {
      case "save":
        return t("ai_memory_saved");
      case "update":
        return t("ai_memory_updated");
      case "forget":
        return t("ai_memory_forgot");
      case "reinforce":
        return t("ai_memory_reinforced");
      default:
        return (call.n ?? 0) > 0 ? t("ai_memory_hits", { n: String(call.n ?? 0) }) : null;
    }
  },
  Content: ({ call }) => <MemoryBody call={call} />,
  expandable: ({ call }) => {
    const action = actionOf(call);
    if (action === "save" || action === "reinforce") {
      return Boolean(detailOf(call).trim() || (call.text ?? "").trim());
    }
    if (action === "update") {
      return Boolean((call.text ?? "").trim() || String(call.args?.target ?? "").trim() || call.label);
    }
    if (action === "forget") {
      return Boolean(detailOf(call).trim() || (call.text ?? "").trim());
    }
    return (call.text ?? "").split("\n").some((line) => line.trim());
  },
};
