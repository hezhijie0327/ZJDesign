// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { BookOpenText, CalendarDays, Clock, SearchCheck } from "lucide-react";
import { Badge } from "../../../atoms/Badge/Badge.tsx";
import { CopyButton } from "../../../elements/CopyButton/CopyButton.tsx";
import { weekdayKey } from "../../../lib/weekdays.ts";
import { cn } from "../../../styles/cn.ts";
import { SURFACE_CELL } from "../../../styles/fragments.ts";
import type { AiCalendarLunar, AiCalendarPayload, AiTranslate } from "../../types.ts";
import { DirectoryGrid } from "../bodyParts.tsx";
import type { ToolRowProps, ToolView } from "../types.ts";

function weekdayLabel(iso: string, t: AiTranslate): string {
  const key = weekdayKey(iso);
  return (key ? t(key) : "") || "";
}

function relationChip(payload: AiCalendarPayload, t: AiTranslate): string {
  switch (payload.relation) {
    case "today":
      return t("ai_calendar_rel_today");
    case "future":
      return t("ai_calendar_rel_future");
    case "past":
      return t("ai_calendar_rel_past");
    default:
      return "";
  }
}

type CalendarMode = "now" | "date" | "find" | "terms";

function calendarMode(call: ToolRowProps["call"]): CalendarMode {
  const settled = call.calendar?.mode;
  if (settled === "now" || settled === "date" || settled === "find" || settled === "terms") {
    return settled;
  }
  const args = (call.args ?? {}) as Record<string, unknown>;
  if (args.list_terms) {
    return "terms";
  }
  if (typeof args.find_suited === "string" && args.find_suited.trim()) {
    return "find";
  }
  if (args.date !== undefined || args.offset_days !== undefined) {
    return "date";
  }
  return "now";
}

function AlmanacRow({
  label,
  terms,
  tone,
  labelClassName,
}: {
  label: string;
  terms: string[];
  tone: "ok" | "danger" | "muted";
  labelClassName?: string;
}) {
  if (!terms.length) {
    return null;
  }
  return (
    <div className="flex min-w-0 flex-wrap items-start gap-x-2 gap-y-1 text-xs">
      <span className={cn("mt-px w-16 shrink-0", labelClassName ?? "text-ink-3")}>{label}</span>
      <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
        {terms.map((term) => (
          <Badge key={term} size="xs" tone={tone === "ok" ? "ok" : tone === "danger" ? "danger" : "neutral"}>
            {term}
          </Badge>
        ))}
      </span>
    </div>
  );
}

function AlmanacBlock({ lunar, t }: { lunar: AiCalendarLunar; t: ToolRowProps["t"] }) {
  const a = lunar.almanac;
  const suitedTerms = a.suited;
  const officerBits = [a.officer, a.duty_god, a.ecliptic].filter(Boolean);
  const facts = [a.mansions, a.nayin, a.east_star].filter(Boolean);
  const pengzuTerms = a.pengzu
    .split(/[,，]/)
    .map((clause) => clause.trim())
    .filter(Boolean);
  if (
    !suitedTerms.length &&
    !a.avoided.length &&
    !officerBits.length &&
    !facts.length &&
    !a.gods.length &&
    !a.avoid_gods.length &&
    !a.directions.length &&
    !pengzuTerms.length
  ) {
    return null;
  }
  return (
    <div className="mt-2.5 space-y-1.5 border-t border-line pt-2.5">
      <AlmanacRow label={t("ai_calendar_yi")} labelClassName="font-medium text-ok" terms={suitedTerms} tone="ok" />
      <AlmanacRow label={t("ai_calendar_ji")} terms={a.avoided} tone="danger" />
      {officerBits.length ? (
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span className="w-16 shrink-0 text-ink-3">{t("ai_calendar_officer")}</span>
          <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1" dir="auto">
            {officerBits.map((bit) => (
              <Badge key={bit} mono size="xs" tone="neutral">
                {bit}
              </Badge>
            ))}
            {facts.map((fact) => (
              <Badge key={fact} mono size="xs" tone="neutral">
                {fact}
              </Badge>
            ))}
          </span>
        </div>
      ) : null}
      <AlmanacRow label={t("ai_calendar_gods")} terms={a.gods} tone="muted" />
      <AlmanacRow label={t("ai_calendar_avoid_gods")} terms={a.avoid_gods} tone="muted" />
      <AlmanacRow label={t("ai_calendar_directions")} terms={a.directions} tone="muted" />
      <AlmanacRow label={t("ai_calendar_pengzu")} terms={pengzuTerms} tone="muted" />
    </div>
  );
}

function LunarLine({ lunar, t }: { lunar: AiCalendarLunar; t: ToolRowProps["t"] }) {
  const workday =
    lunar.workday === null || lunar.workday.status === null
      ? null
      : lunar.workday.status === "off"
        ? t("ai_calendar_workday_off")
        : lunar.workday.status === "makeup"
          ? t("ai_calendar_workday_makeup")
          : t("ai_calendar_workday_work");
  return (
    <div className="mt-1 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs" dir="auto">
      <span className="min-w-0 truncate text-ink-2">
        {t("ai_calendar_lunar_date", { year: lunar.year, zodiac: lunar.zodiac, month: lunar.month, day: lunar.day })}
      </span>
      {workday ? (
        <Badge mono size="xs" tone="neutral">
          {workday}
        </Badge>
      ) : null}
      {lunar.term ? (
        <Badge mono size="xs" tone="neutral">
          {lunar.term}
        </Badge>
      ) : null}
      {lunar.festivals.map((festival) => (
        <Badge key={festival} size="xs" tone="accent">
          {festival}
        </Badge>
      ))}
    </div>
  );
}

function NowBody({ payload, t }: { payload: AiCalendarPayload; t: ToolRowProps["t"] }) {
  const weekday = weekdayLabel(payload.today, t) || payload.weekday;
  return (
    <div className={cn("mt-1 rounded-card border border-line bg-surface px-3 py-2.5")}>
      <p className="text-xs font-medium text-ink-2">{t("ai_calendar_card_now")}</p>
      <div className="mt-0.5 flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="font-mono text-xl font-semibold tabular-nums text-ink">{payload.time}</span>
        <span className="text-control text-ink-2" dir="auto">
          {weekday} · {payload.today}
        </span>
      </div>
      {payload.lunar ? <LunarLine lunar={payload.lunar} t={t} /> : null}
      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
        {payload.timezone ? (
          <Badge mono size="xs" tone="neutral">
            {payload.timezone}
            {payload.utc_offset ? ` ${payload.utc_offset.slice(3)}` : ""}
          </Badge>
        ) : (
          <Badge mono size="xs" tone="neutral">
            {t("ai_calendar_server_local")}
          </Badge>
        )}
        {payload.utc ? (
          <span className="inline-flex items-center gap-1">
            <Badge mono size="xs" tone="neutral">
              {t("ai_calendar_utc")} {payload.utc.replace("T", " ")}
            </Badge>
            <CopyButton feedback="toast" label={t("copy")} size="xs" value={payload.utc} />
          </span>
        ) : null}
        {typeof payload.unix === "number" ? (
          <span className="inline-flex items-center gap-1">
            <Badge mono size="xs" tone="neutral">
              {t("ai_calendar_unix")} {payload.unix}
            </Badge>
            <CopyButton feedback="toast" label={t("copy")} size="xs" value={String(payload.unix)} />
          </span>
        ) : null}
      </div>
      {payload.lunar ? <AlmanacBlock lunar={payload.lunar} t={t} /> : null}
    </div>
  );
}

function DateBody({ payload, t }: { payload: AiCalendarPayload; t: ToolRowProps["t"] }) {
  const target = payload.target ?? payload.today;
  const weekday = weekdayLabel(target, t) || payload.target_weekday || payload.weekday;
  const days = payload.days_from_today ?? 0;
  const relation = relationChip(payload, t);
  return (
    <div className="mt-1 rounded-card border border-line bg-surface px-3 py-2.5">
      <p className="text-xs font-medium text-ink-2">{t("ai_calendar_card_date")}</p>
      <div className="mt-0.5 flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="font-mono text-xl font-semibold tabular-nums text-ink">{target}</span>
        <span className="text-control text-ink-2" dir="auto">
          {weekday}
        </span>
        {relation ? (
          <Badge
            size="xs"
            tone={payload.relation === "today" ? "accent" : payload.relation === "future" ? "ok" : "neutral"}
          >
            {relation}
          </Badge>
        ) : null}
      </div>
      {payload.lunar ? <LunarLine lunar={payload.lunar} t={t} /> : null}
      <div className="mt-1.5 flex flex-wrap items-center gap-1">
        <Badge mono size="xs" tone="neutral">{`${days >= 0 ? "+" : ""}${days}d`}</Badge>
        {typeof payload.iso_week === "number" ? (
          <Badge mono size="xs" tone="neutral">{`W${payload.iso_week}`}</Badge>
        ) : null}
        <Badge mono size="xs" tone="neutral">
          {t("ai_calendar_today_label", { date: payload.today })}
        </Badge>
        {payload.timezone ? (
          <Badge mono size="xs" tone="neutral">
            {payload.timezone}
          </Badge>
        ) : null}
      </div>
      {payload.lunar ? <AlmanacBlock lunar={payload.lunar} t={t} /> : null}
    </div>
  );
}

function TermsBody({ payload, t }: { payload: AiCalendarPayload; t: ToolRowProps["t"] }) {
  const terms = payload.terms ?? [];
  return (
    <div className="mt-1">
      <p className="text-xs font-medium text-ink-2" dir="auto">
        {t("ai_calendar_terms_title", { n: String(terms.length) })}
      </p>
      <DirectoryGrid entries={terms.map((term) => ({ key: term, label: term }))} />
    </div>
  );
}

function FindBody({ payload, t }: { payload: AiCalendarPayload; t: ToolRowProps["t"] }) {
  const findings = payload.findings ?? [];
  if (!payload.activity || !findings.length) {
    return (
      <p className={cn(SURFACE_CELL, "mt-1 flex items-center gap-1.5 px-3 py-2.5 text-xs text-ink-3")}>
        <SearchCheck aria-hidden="true" className="size-3.5 shrink-0" />
        {t("ai_calendar_find_empty", { activity: payload.activity ?? "", n: String(payload.scanned_days ?? 0) })}
      </p>
    );
  }
  return (
    <div className="mt-1 rounded-card border border-line bg-surface px-3 py-2.5">
      <p className="text-xs font-medium text-ink-2" dir="auto">
        {t("ai_calendar_find_title", { activity: payload.activity, n: String(payload.scanned_days ?? 0) })}
      </p>
      <div className="mt-1 divide-y divide-line">
        {findings.map((finding) => {
          const weekday = weekdayLabel(finding.date, t) || finding.weekday;
          const extraSuited = finding.suited.filter((term) => term !== payload.activity);
          return (
            <div className="flex min-w-0 items-center gap-3 py-1.5 first:pt-1 last:pb-0" key={finding.date}>
              <span className="flex shrink-0 flex-col leading-tight">
                <span className="font-mono text-control font-medium tabular-nums text-ink">{finding.date}</span>
                <span className="mt-0.5 text-chip text-ink-3">{weekday}</span>
              </span>
              <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
                {extraSuited.map((term) => (
                  <Badge key={term} size="xs" tone="ok">
                    {term}
                  </Badge>
                ))}
                {finding.festivals.map((festival) => (
                  <Badge key={festival} size="xs" tone="accent">
                    {festival}
                  </Badge>
                ))}
                {finding.term ? (
                  <Badge mono size="xs" tone="neutral">
                    {finding.term}
                  </Badge>
                ) : null}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export const calendarView: ToolView = {
  Icon: Clock,
  iconFor: ({ call }) => {
    const mode = calendarMode(call);
    const Icon =
      mode === "find" ? SearchCheck : mode === "terms" ? BookOpenText : mode === "date" ? CalendarDays : Clock;
    return <Icon aria-hidden="true" className="size-3 shrink-0" />;
  },
  label: ({ call, t }) => {
    const mode = calendarMode(call);
    if (mode === "terms") {
      return t("ai_calendar_terms_row");
    }
    if (mode === "find") {
      const activity =
        call.calendar?.activity ||
        String(((call.args ?? {}) as Record<string, unknown>).find_suited ?? "").trim() ||
        call.q;
      return t("ai_calendar_row_find", { activity: activity || "…" });
    }
    if (mode === "date") {
      const target = call.q || call.calendar?.target || "";
      return target ? t("ai_calendar_row_date", { target }) : t("ai_calendar_row_date_bare");
    }
    return t("ai_calendar_row_now");
  },
  metric: ({ call, t }) => {
    if (call.status === "pending") {
      return t(
        calendarMode(call) === "find"
          ? "ai_calendar_running_find"
          : calendarMode(call) === "terms"
            ? "ai_calendar_running_terms"
            : calendarMode(call) === "date"
              ? "ai_calendar_running_date"
              : "ai_calendar_running",
      );
    }
    if (call.status !== "ok" || !call.calendar) {
      return null;
    }
    if (call.calendar.mode === "find") {
      const hits = call.calendar.findings?.length ?? 0;
      return t("ai_calendar_find_metric", { n: String(hits) });
    }
    if (call.calendar.mode === "terms") {
      return t("ai_calendar_terms_metric", { n: String(call.calendar.terms?.length ?? 0) });
    }
    return call.calendar.mode === "now" ? (call.calendar.time ?? null) : (call.calendar.target ?? null);
  },
  Content: ({ call, t }) => {
    if (!call.calendar) {
      return null;
    }
    if (call.calendar.mode === "find") {
      return <FindBody payload={call.calendar} t={t} />;
    }
    if (call.calendar.mode === "terms") {
      return <TermsBody payload={call.calendar} t={t} />;
    }
    return call.calendar.mode === "date" ? (
      <DateBody payload={call.calendar} t={t} />
    ) : (
      <NowBody payload={call.calendar} t={t} />
    );
  },
  expandable: ({ call }) => Boolean(call.calendar),
};
