// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Plug, Wrench } from "lucide-react";
import { Badge } from "../../../atoms/Badge/Badge.tsx";
import { CapList } from "../../../elements/CapList/CapList.tsx";
import { CopyButton } from "../../../elements/CopyButton/CopyButton.tsx";
import type { AiToolMatch, AiTranslate } from "../../types.ts";
import { CallContent } from "../rowBase.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";
import { useToolTranslator } from "./toolT.ts";

function paramsOf(tool: AiToolMatch): string[] {
  return Array.isArray(tool.params) ? tool.params.map(String).filter(Boolean) : [];
}

function ToolMatchCard({ tool, t: tProp }: { tool: AiToolMatch; t?: AiTranslate }) {
  const t = useToolTranslator(tProp);
  const params = paramsOf(tool);
  const required = Array.isArray(tool.required) ? tool.required.map(String) : [];
  const hasRequired = params.some((p) => required.includes(p));
  return (
    <div className="min-w-0 rounded-field border border-line bg-surface p-3">
      <div className="flex min-w-0 items-center gap-2">
        <Wrench aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
        <span className="min-w-0 flex-1 truncate font-mono text-xs font-semibold text-ink" title={tool.name}>
          {tool.name}
        </span>
        <Badge className="shrink-0" size="xs" tone={tool.server ? "accent" : "neutral"}>
          {tool.server || t("ai_toolmatch_builtin")}
        </Badge>
      </div>
      {tool.description ? (
        <p className="mt-1.5 text-xs leading-relaxed text-ink-2" dir="auto">
          {tool.description}
        </p>
      ) : null}
      {params.length > 0 ? (
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-ink-3">{t("ai.toolmatch.paramsLabel")}</span>
          {params.map((param) => {
            const isReq = required.includes(param);
            return (
              <Badge key={param} mono size="xs" tone={isReq ? "accent" : "neutral"}>
                {param}
                {isReq ? <span className="ms-0.5 font-semibold">*</span> : null}
              </Badge>
            );
          })}
          {hasRequired ? <span className="text-xs text-ink-3">{t("ai.toolmatch.requiredShort")}</span> : null}
        </div>
      ) : null}
      {tool.instructions ? (
        <p
          className="mt-2 whitespace-pre-wrap rounded-field bg-surface-2 p-2 text-xs leading-relaxed text-ink-3"
          dir="auto"
        >
          {tool.instructions}
        </p>
      ) : null}
    </div>
  );
}

function asPlainObject(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function valueText(value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function McpResultBody({ call, t }: { call: ToolRowProps["call"]; t: AiTranslate }) {
  const full = (call.raw ?? call.text ?? "").trim();
  if (!full) {
    return null;
  }
  let obj: Record<string, unknown> | null = null;
  if (full.startsWith("{") && full.length <= 20_000) {
    try {
      obj = asPlainObject(JSON.parse(full));
    } catch {
      obj = null;
    }
  }
  if (obj && Object.keys(obj).length > 0 && Object.keys(obj).length <= 30) {
    const entries = Object.entries(obj);
    return (
      <div className="mt-1 overflow-hidden rounded-field border border-line bg-surface">
        <div className="flex items-center justify-between gap-2 border-b border-line bg-surface-2 px-3 py-1.5">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-xs text-ink-3">
            <Plug aria-hidden="true" className="size-3 shrink-0" />
            <span className="truncate font-mono">{call.name || t("ai_mcp_tool")}</span>
          </span>
          <CopyButton feedback="toast" label={t("copy")} size="xs" value={full} />
        </div>
        <dl className="divide-y divide-line/50 px-3">
          {entries.map(([key, value]) => (
            <div className="grid grid-cols-[minmax(5rem,32%)_minmax(0,1fr)] gap-3 py-1.5" key={key}>
              <dt className="min-w-0 break-all font-mono text-xs leading-5 text-ink-3" dir="auto">
                {key}
              </dt>
              <dd className="min-w-0 break-words text-control leading-5 text-ink" dir="auto">
                {valueText(value)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
  return <CallContent call={{ ...call, text: full }} />;
}

export const mcpView: ToolView = {
  Icon: Plug,
  label: ({ call, t }) =>
    call.name === "search_tools"
      ? `${t("ai_mcp_search_row")}${call.q ? `: ${call.q}` : ""}`
      : (call.name?.replace(/^mcp_/, "").replace(/_/g, " ") ?? t("ai_mcp_tool")),
  metric: ({ call, t }) =>
    call.status === "pending"
      ? t("ai_mcp_running")
      : call.status === "ok"
        ? call.tools
          ? t("ai_toolmatch_done", { n: String(call.tools.length) })
          : t("ai_mcp_done")
        : null,
  Content: ({ call, t }) => {
    if (call.tools?.length) {
      return (
        <div className="mt-1">
          <CapList
            cap={3}
            headClassName="flex flex-col gap-2"
            items={call.tools}
            renderItem={(tool) => <ToolMatchCard key={tool.name} t={t} tool={tool} />}
            tailClassName="mt-2 flex flex-col gap-2"
          />
        </div>
      );
    }
    if (call.name === "search_tools") {
      return null;
    }
    return <McpResultBody call={call} t={t} />;
  },
  expandable: ({ call }) => Boolean(call.tools?.length || (call.name !== "search_tools" && (call.raw ?? call.text))),
};
