// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Fragment, isValidElement, type ReactNode, useState } from "react";
import type { CallRowLabels } from "../../matter/run/CallRow.tsx";
import { CallRow } from "../../matter/run/CallRow.tsx";
import type { AiSearchCall, AiSearchSource, AiTranslate } from "../types.ts";
import { CallDebugPanes, hasCallDebugContent } from "./debugPanes.tsx";
import { TOOL_VIEWS } from "./registry.ts";
import { CallContent, CallResults, ResultCellView } from "./rowBase.tsx";
import type { ToolRowProps, ToolView } from "./types.ts";
import { searchWebView } from "./views/searchWeb.tsx";
import { useToolTranslator } from "./views/toolT.ts";

/** Whether a React node tree renders visible content (unwraps fragments and
 *  arrays so `<></>` from a conditional body never earns a dead chevron). */
export function hasRenderableToolBody(node: ReactNode): boolean {
  if (node === null || node === undefined || typeof node === "boolean") return false;
  if (typeof node === "string") return node.trim().length > 0;
  if (typeof node === "number") return true;
  if (Array.isArray(node)) return node.some(hasRenderableToolBody);
  if (isValidElement(node)) {
    if (node.type === Fragment) {
      return hasRenderableToolBody((node.props as { children?: ReactNode }).children);
    }
    return true;
  }
  return false;
}

/** The kernel default body when a view omits `Content` or returns null:
 *  text-bearing calls render the reading pane (`CallContent`); calls with
 *  source hits / infoboxes render the result strip (`CallResults`). */
function defaultToolBody({ call, results }: ToolRowProps): ReactNode | null {
  if (call.text?.trim()) {
    return <CallContent call={call} />;
  }
  const infoboxes = call.infoboxes ?? [];
  const more = call.more_results ?? [];
  if (results.length > 0 || more.length > 0 || infoboxes.length > 0) {
    return (
      <CallResults
        head={infoboxes.map((box, i) => (
          <ResultCellView
            favicon={box.favicon}
            host={box.netloc ?? ""}
            key={`infobox-${i}`}
            summary={box.title ? box.content : undefined}
            title={box.title || box.content}
            url={box.url}
          />
        ))}
        more={more}
        results={results}
      />
    );
  }
  return null;
}

export interface ToolCallRowProps {
  call: AiSearchCall;
  /** the run's [n] registry slice for this call */
  results?: AiSearchSource[];
  /** Host translator seam (defaults to package catalog via `asAiTranslate`). */
  t?: AiTranslate;
  /** View override (defaults to `TOOL_VIEWS[call.tool]`, search fallback). */
  view?: ToolView;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  debugOpen?: boolean;
  onToggleDebug?: (open: boolean) => void;
  labels?: CallRowLabels;
  className?: string;
  /** Optional citation-locate handler passed through to the row view. */
  onCite?: (n: number) => void;
}

/** The shared `ToolView` kernel on `matter/run` `CallRow`: resolves `iconFor`
 *  (falling back to `Icon`), `label` and `metric`, computes the body ONCE
 *  (`view.Content` with fall-through to `defaultToolBody` on null), derives
 *  `expandable` from the rendered body AND the view predicate so a row never
 *  shows an empty chevron or hides a rendered body, and mounts debug panes via
 *  `CallDebugPanes` beside (never inside) the fold. */
export function ToolCallRow({
  call,
  results = [],
  t,
  view: viewProp,
  open,
  defaultOpen = false,
  onOpenChange,
  debugOpen,
  onToggleDebug,
  labels,
  className,
  onCite,
}: ToolCallRowProps) {
  const tt = useToolTranslator(t);
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const [innerDebugOpen, setInnerDebugOpen] = useState(false);
  const registry = TOOL_VIEWS as Partial<Record<string, ToolView>>;
  const view = viewProp ?? registry[call.tool] ?? searchWebView;
  const rowProps: ToolRowProps = { call, results, t: tt, ...(onCite ? { onCite } : {}) };

  const label = view.label(rowProps);
  const metric = view.metric(rowProps) ?? undefined;
  const customIcon = view.iconFor?.(rowProps);
  const FallbackIcon = view.Icon;
  const icon = customIcon ?? <FallbackIcon aria-hidden="true" className="size-3 shrink-0" />;

  const customBody = view.Content ? view.Content(rowProps) : null;
  const body = customBody ?? defaultToolBody(rowProps);
  const bodyRenderable = hasRenderableToolBody(body);
  const expandable = bodyRenderable && (view.expandable ? Boolean(view.expandable(rowProps)) : true);
  const alwaysContent = view.alwaysContent ? view.alwaysContent(rowProps) : null;

  const isOpen = open ?? innerOpen;
  const handleToggle = () => {
    const next = !isOpen;
    if (open === undefined) setInnerOpen(next);
    onOpenChange?.(next);
  };

  const debugContent = hasCallDebugContent(call) ? <CallDebugPanes call={call} /> : null;
  const isDebugOpen = debugOpen ?? innerDebugOpen;
  const handleToggleDebug = onToggleDebug
    ? () => onToggleDebug(!isDebugOpen)
    : () => setInnerDebugOpen((prev) => !prev);

  return (
    <>
      <CallRow
        className={className}
        debugContent={debugContent}
        debugOpen={isDebugOpen}
        debuggable={debugContent !== null}
        icon={icon}
        label={label}
        labels={labels}
        metric={metric}
        ms={call.ms}
        onToggle={expandable ? handleToggle : undefined}
        onToggleDebug={debugContent !== null ? handleToggleDebug : undefined}
        open={isOpen}
        status={call.status}
      >
        {expandable ? body : undefined}
      </CallRow>
      {alwaysContent}
    </>
  );
}
