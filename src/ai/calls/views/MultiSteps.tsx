// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import {
  AppWindow,
  BookOpenText,
  Check,
  ChevronDown,
  CircleAlert,
  CornerDownRight,
  ExternalLink,
  Globe,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "../../../atoms/Badge/Badge.tsx";
import { Button } from "../../../atoms/Button/Button.tsx";
import { Collapse } from "../../../elements/Collapse/Collapse.tsx";
import { CopyButton } from "../../../elements/CopyButton/CopyButton.tsx";
import { cn } from "../../../styles/cn.ts";
import { META, PRESS } from "../../../styles/fragments.ts";
import { BodyRow } from "../bodyParts.tsx";
import { ReadMarkdown } from "../rowBase.tsx";
import type { ToolRowProps } from "../types.ts";
import { ACTION_ICONS, pageLabel } from "./browseParts.tsx";

/** One step summary's DOCUMENT groups: a multi-index read's per-tab
 *  sections, or the single-document shape (url + text) every other step
 *  speaks. Empty unless the step carries readable documents. */
function stepDocs(d: NonNullable<ToolRowProps["call"]["steps"]>[number]): Array<{
  url: string;
  title: string;
  chars?: number;
  text: string;
}> {
  return d.sections?.length
    ? d.sections
    : d.text
      ? [{ url: d.url ?? "", title: d.title ?? "", chars: d.chars, text: d.text }]
      : [];
}

function StepLanding({ d }: { d: NonNullable<ToolRowProps["call"]["steps"]>[number] }) {
  if (!d.url) {
    return null;
  }
  return (
    <BodyRow className="mt-0.5">
      <StepLinkRow g={{ title: d.title, url: d.url }} />
    </BodyRow>
  );
}

function StepLinkRow({ g }: { g: { title?: string; url: string } }) {
  return (
    <a
      className="flex min-w-0 items-center gap-1.5 text-xs text-ink-2 transition-colors dur-fast ease-standard hover:text-ink"
      dir="auto"
      href={g.url}
      rel="noopener noreferrer"
      target="_blank"
      title={g.url}
    >
      <Globe aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
      <span className="min-w-0 flex-1 truncate font-medium">{g.title || pageLabel(g.url)}</span>
      {g.title ? <span className={cn(META, "hidden max-w-[45%] truncate sm:block")}>{pageLabel(g.url)}</span> : null}
      <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
    </a>
  );
}

function StepReadRow({
  g,
  t,
  autoOpen = false,
}: {
  g: { url: string; title: string; chars?: number; text: string };
  t: ToolRowProps["t"];
  autoOpen?: boolean;
}) {
  const [open, setOpen] = useState(autoOpen);
  return (
    <div>
      <div className="flex min-h-6 w-full items-center gap-1.5 text-xs text-ink-3">
        <BookOpenText aria-hidden="true" className="size-3 shrink-0" />
        <Button
          aria-expanded={open}
          className="flex min-w-0 flex-1 items-center gap-1.5 text-control transition-colors dur-fast ease-standard hover:text-ink"
          onClick={() => setOpen(!open)}
          variant="bare"
        >
          <span className="truncate" dir="auto" title={g.url || g.title}>
            {g.url ? pageLabel(g.url) : g.title || "?"}
          </span>
          <span className="ms-auto flex shrink-0 items-center gap-1 ps-2 font-mono text-xs tabular-nums">
            {t("ai_page_chars", { n: String(g.chars ?? g.text.length) })}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={cn("size-3 shrink-0 transition-transform dur-base ease-standard", open && "rotate-180")}
          />
        </Button>
      </div>
      <Collapse className={open ? "mt-1" : ""} open={open}>
        <div className="group relative">
          <ReadMarkdown className="relative max-h-96 overflow-y-auto overscroll-contain" text={g.text} />
          <div className="absolute end-2 top-2 flex items-center gap-1">
            <CopyButton
              className="bg-surface/90 shadow-card"
              feedback="toast"
              label={t("copy")}
              shape="square"
              size="sm"
              value={g.text}
            />
            {g.url ? (
              <a
                aria-label={t("open_source")}
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-field bg-surface/90 text-ink-3 shadow-card hover:text-accent",
                  PRESS,
                )}
                href={g.url}
                rel="noopener noreferrer"
                target="_blank"
                title={t("open_source")}
              >
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      </Collapse>
    </div>
  );
}

function stepVerb(action: string, step: Record<string, unknown>, t: ToolRowProps["t"]): string {
  switch (action) {
    case "open":
      return t("ai_browser_act_open");
    case "snapshot":
      return t("ai_browser_act_snapshot");
    case "click":
      return t("ai_browser_act_click");
    case "type":
      return t("ai_browser_act_type");
    case "press":
      return t("ai_browser_act_press");
    case "scroll":
      return t("ai_browser_act_scroll");
    case "screenshot":
      return t("ai_browser_act_screenshot");
    case "decode":
      return t("ai_browser_act_decode");
    case "hover":
      return t("ai_browser_act_hover");
    case "select":
      return t("ai_browser_act_select");
    case "drag":
      return t("ai_browser_act_drag");
    case "viewport":
      return t("ai_browser_act_viewport");
    case "read":
      return t("ai_browser_act_read");
    case "upload":
      return t("ai_browser_act_upload");
    case "history":
      return t(
        String(step.op ?? "") === "reload"
          ? "ai_browser_act_reload"
          : String(step.op ?? "") === "forward"
            ? "ai_browser_act_forward"
            : "ai_browser_act_back",
      );
    case "tab":
      return t(
        String(step.op ?? "new") === "switch"
          ? "ai_browser_tab_switch"
          : String(step.op ?? "new") === "close"
            ? "ai_browser_tab_close"
            : "ai_browser_tab_new",
      );
    case "wait_user":
      return t("ai_browser_act_wait");
    case "close":
      return t("ai_browser_act_close");
    default:
      return action || "?";
  }
}

export function MultiSteps({ call, t }: { call: ToolRowProps["call"]; t: ToolRowProps["t"] }) {
  const readable = (line: string) =>
    line.replace(/https?:\/\/[^\s)]+/g, (url) => {
      try {
        return decodeURI(url);
      } catch {
        return url;
      }
    });
  const raw = (call.args as Record<string, unknown> | undefined)?.steps;
  const steps = Array.isArray(raw) ? (raw as Array<Record<string, unknown>>) : [];
  const lines = call.feed?.split("\n").filter((line) => /^\d+\. /.test(line)) ?? [];
  const structuredRenderable = steps.some((_, i) => {
    const d = call.steps?.[i];
    return (
      d !== undefined && d.status !== "error" && (Boolean(d.url) || Boolean(d.text) || Boolean(d.sections?.length))
    );
  });
  const documentCount = (call.steps ?? [])
    .filter((s) => s.status !== "error")
    .reduce((sum, s) => sum + (s.sections?.length ?? (s.text ? 1 : 0)), 0);
  const autoOpenPane = documentCount === 1;
  if (!steps.length || (!lines.length && !structuredRenderable && call.status === "ok")) {
    return null;
  }
  return (
    <ol className="mt-1 space-y-1.5">
      {steps.map((step, i) => {
        const action = String(step.action ?? "");
        const Icon = ACTION_ICONS[action] ?? AppWindow;
        const d = call.steps?.[i];
        const structured = d !== undefined && d.status !== "error";
        const line = readable(lines[i] ?? "");
        const cut = line.indexOf(". ");
        let tail = cut > 0 ? line.slice(cut + 2) : line;
        if (!tail) {
          tail = String(step.url ?? "").slice(0, 120);
        }
        tail = tail.replace(/^[a-z_]+: /, "");
        const failed = d?.status === "error" || tail.includes("error:");
        const verb = stepVerb(action, step, t);
        const nowAt = tail.indexOf(". now: ");
        const dest = nowAt > 0 ? tail.slice(nowAt + 7).replace(/\s*\([^)]*\)\s*$/, "") : "";
        const rest = nowAt > 0 ? tail.slice(0, nowAt) : tail;
        const docs = structured ? stepDocs(d) : [];
        const failures = structured ? (d?.errors ?? []) : [];
        return (
          <li className="flex min-w-0 items-start gap-1.5 ps-1 text-xs" key={i}>
            <span className="relative mt-px block size-3 shrink-0 leading-4">
              <CircleAlert
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 size-3 text-danger transition-[opacity,scale] dur-base ease-standard",
                  failed ? "scale-100 opacity-100" : "scale-50 opacity-0",
                )}
              />
              <CircleAlert
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 size-3 text-warning transition-[opacity,scale] dur-base ease-standard",
                  !failed && failures.length > 0 ? "scale-100 opacity-100" : "scale-50 opacity-0",
                )}
              />
              <Check
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 size-3 text-ok transition-[opacity,scale] dur-base ease-standard",
                  !failed && failures.length === 0 && structured ? "scale-100 opacity-100" : "scale-50 opacity-0",
                )}
              />
            </span>
            <Badge
              className="mt-px min-w-4 shrink-0 px-0.5 leading-4"
              mono
              size="xs"
              tone={failed ? "danger" : "accent"}
            >
              {i + 1}
            </Badge>
            <div className="min-w-0 flex-1">
              {docs.length ? (
                <div className="space-y-0.5">
                  {docs.map((g, gi) => (
                    <StepReadRow autoOpen={autoOpenPane} g={g} key={gi} t={t} />
                  ))}
                  {failures.map((failure) => (
                    <div
                      className="flex min-h-6 min-w-0 items-center gap-1.5 text-xs text-danger"
                      key={`failed-${failure.index}`}
                    >
                      <CircleAlert aria-hidden="true" className="size-3 shrink-0" />
                      <span className="truncate" dir="auto" title={failure.error}>
                        {failure.url ? pageLabel(failure.url) : `[${failure.index}]`} · {failure.error}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <div className="flex min-w-0 items-center gap-1.5">
                    <Icon aria-hidden="true" className="size-3 shrink-0 text-ink-3" />
                    <span className={cn("min-w-0 flex-1 truncate font-medium", failed ? "text-danger" : "text-ink-2")}>
                      {verb}
                    </span>
                  </div>
                  {!failed && structured && action === "decode" && d?.label ? (
                    <div className={cn(META, "mt-0.5 truncate ps-[18px]")} dir="auto" title={d.label}>
                      {d.label}
                    </div>
                  ) : null}
                  {failed ? (
                    <div className="mt-0.5 truncate ps-[18px] text-danger" dir="auto">
                      {tail}
                    </div>
                  ) : structured ? (
                    <StepLanding d={d} />
                  ) : dest ? (
                    <div className="mt-0.5 flex min-w-0 items-center gap-1 ps-[18px] text-ink-3">
                      <CornerDownRight aria-hidden="true" className="size-3 shrink-0" />
                      <span className="min-w-0 flex-1 truncate" dir="auto">
                        {dest}
                      </span>
                    </div>
                  ) : (
                    <div className="mt-0.5 truncate ps-[18px] text-ink-3" dir="auto">
                      {rest}
                    </div>
                  )}
                </>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
