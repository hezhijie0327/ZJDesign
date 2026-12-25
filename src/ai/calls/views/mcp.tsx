// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Copy, Plug, Wrench } from "lucide-react";
import { CapList } from "../../../elements/CapList/CapList.tsx";
import { useZjT } from "../../../i18n/index.ts";
import { useCopyToast } from "../../copy.ts";
import type { AiToolMatch } from "../../types.ts";
import { CallContent } from "../rowBase.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";

/** The MCP view covers two distinct row kinds (both arrive as `tool:"mcp"`):
 *  - `search_tools` discovery: matched-tool cards with a server/source
 *    badge, description, mono parameter chips (`*` on required) and the
 *    server's doctrine note;
 *  - an actual `mcp_*` tool invocation: the tool's REAL response (read from
 *    `call.raw ?? call.text` so the reader never sees only the 600-char
 *    wire preview) — JSON objects as a clean key-value definition card,
 *    other payloads in the full reading pane. */

function paramsOf(tool: AiToolMatch): string[] {
  return Array.isArray(tool.params) ? tool.params.map(String).filter(Boolean) : [];
}

function ToolMatchCard({ tool }: { tool: AiToolMatch }) {
  const t = useZjT();
  const params = paramsOf(tool);
  const required = Array.isArray(tool.required) ? tool.required.map(String) : [];
  const hasRequired = params.some((p) => required.includes(p));
  return (
    <div className="min-w-0 rounded-field border border-line/80 bg-surface p-3">
      <div className="flex min-w-0 items-center gap-2">
        <Wrench aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
        <span className="min-w-0 flex-1 truncate font-mono text-xs font-semibold text-ink" title={tool.name}>
          {tool.name}
        </span>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-xs leading-4 ${
            tool.server ? "bg-accent-soft text-accent" : "bg-surface-2 text-ink-3"
          }`}
        >
          {tool.server || t("ai_toolmatch_builtin")}
        </span>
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
              <span
                className={`inline-flex items-center rounded px-1.5 py-0.5 font-mono text-xs leading-4 ${
                  isReq ? "bg-accent-soft text-accent" : "bg-surface-2 text-ink-2"
                }`}
                key={param}
              >
                {param}
                {isReq ? <span className="ms-0.5 font-semibold">*</span> : null}
              </span>
            );
          })}
          {hasRequired ? <span className="text-xs text-ink-3">{t("ai.toolmatch.requiredShort")}</span> : null}
        </div>
      ) : null}
      {tool.instructions ? (
        <p
          className="mt-2 whitespace-pre-wrap rounded-field bg-surface-2/50 p-2 text-xs leading-relaxed text-ink-3"
          dir="auto"
        >
          {tool.instructions}
        </p>
      ) : null}
    </div>
  );
}

function ToolMatches({ tools }: { tools: AiToolMatch[] }) {
  return (
    <div className="mt-1">
      <CapList
        cap={3}
        headClassName="flex flex-col gap-2"
        items={tools}
        renderItem={(tool) => <ToolMatchCard key={tool.name} tool={tool} />}
        tailClassName="mt-2 flex flex-col gap-2"
      />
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

function McpResultBody({ call }: { call: ToolRowProps["call"] }) {
  const t = useZjT();
  const copyToast = useCopyToast();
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
        <div className="flex items-center justify-between gap-2 border-b border-line/70 bg-surface-2/40 px-3 py-1.5">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-xs text-ink-3">
            <Plug aria-hidden="true" className="size-3 shrink-0" />
            <span className="truncate font-mono">{call.name || t("ai_mcp_tool")}</span>
          </span>
          <button
            aria-label={t("copy")}
            className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-ink-3 transition-colors dur-fast hover:bg-surface-2 hover:text-ink"
            onClick={() => {
              copyToast(full);
            }}
            title={t("copy")}
            type="button"
          >
            <Copy aria-hidden="true" className="size-3" />
          </button>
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
  // non-JSON (or deeply nested) payload: the reading pane over the FULL
  // response text (`call.raw`), not the 600-char wire preview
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
  Content: ({ call }) => {
    if (call.tools?.length) {
      return <ToolMatches tools={call.tools} />;
    }
    if (call.name === "search_tools") {
      return null;
    }
    return <McpResultBody call={call} />;
  },
  expandable: ({ call }) => Boolean(call.tools?.length || (call.name !== "search_tools" && (call.raw ?? call.text))),
};
