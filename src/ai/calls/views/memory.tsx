// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { BookmarkPlus, BookUser, type LucideIcon, Repeat, SquarePen, Trash2 } from "lucide-react";
import { Badge } from "../../../atoms/Badge/Badge.tsx";
import type { AiTranslate } from "../../types.ts";
import { BodyRow } from "../bodyParts.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";
import { useToolTranslator } from "./toolT.ts";

type MemoryAction = "search" | "save" | "update" | "forget" | "reinforce" | string;

function memoryActionOf(call: { name?: string }): MemoryAction {
  return call.name ?? "search";
}

const MEMORY_ICONS: Record<string, LucideIcon> = {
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
  switch (memoryActionOf(call)) {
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

function KindBadge({ kind, t }: { kind: string; t: AiTranslate }) {
  if (kind === "procedure") {
    return (
      <Badge size="xs" tone="accent">
        {t("ai.memory.kindProcedure")}
      </Badge>
    );
  }
  if (kind === "lesson") {
    return (
      <Badge size="xs" tone="ok">
        {t("ai.memory.kindLesson")}
      </Badge>
    );
  }
  if (kind === "fact") {
    return (
      <Badge size="xs" tone="neutral">
        {t("ai.memory.kindFact")}
      </Badge>
    );
  }
  return null;
}

interface RecallItem {
  text: string;
  procedure: boolean;
  host?: string;
}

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

function SaveCard({ call, t }: { call: ToolRowProps["call"]; t: AiTranslate }) {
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
        <KindBadge kind={kind} t={t} />
        {host ? (
          <Badge mono size="xs" tone="neutral">
            {host}
          </Badge>
        ) : null}
        {tags.map((tag) => (
          <Badge key={tag} size="xs" tone="neutral">
            {tag}
          </Badge>
        ))}
      </div>
    </BodyRow>
  );
}

function MemoryBody({ call, t: tProp }: { call: ToolRowProps["call"]; t?: AiTranslate }) {
  const t = useToolTranslator(tProp);
  const action = memoryActionOf(call);
  if (action === "save" || action === "reinforce") {
    return <SaveCard call={call} t={t} />;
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
          <div className="flex items-start gap-2 bg-danger-soft px-3 py-2">
            <span aria-hidden="true" className="shrink-0 font-mono text-xs font-semibold leading-5 text-danger">
              -
            </span>
            <p
              className="min-w-0 flex-1 break-words text-control leading-5 text-ink-3 line-through decoration-ink-3"
              dir="auto"
            >
              {oldText}
            </p>
          </div>
        ) : null}
        {nextText ? (
          <div className="flex items-start gap-2 bg-ok-soft px-3 py-2.5">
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
      <BodyRow className="mt-1 border-danger/30 bg-danger-soft">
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
              {item.procedure ? <KindBadge kind="procedure" t={t} /> : null}
              {item.host ? (
                <Badge mono size="xs" tone="neutral">
                  {item.host}
                </Badge>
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
    const Icon = MEMORY_ICONS[memoryActionOf(call)] ?? BookUser;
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
    switch (memoryActionOf(call)) {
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
  Content: ({ call, t }) => <MemoryBody call={call} t={t} />,
  expandable: ({ call }) => {
    const action = memoryActionOf(call);
    if (action === "save" || action === "reinforce" || action === "forget") {
      return Boolean(detailOf(call).trim() || (call.text ?? "").trim());
    }
    if (action === "update") {
      return Boolean(
        (call.text ?? "").trim() ||
          String(call.args?.target ?? "").trim() ||
          String(call.args?.content ?? "").trim() ||
          call.label,
      );
    }
    return (call.text ?? "").split("\n").some((line) => line.trim());
  },
};
