import {
  formatClock,
  formatDate,
  formatDateISO,
  formatDuration,
  formatFilesize,
  formatLength,
  formatMs,
  formatScore,
  formatTokens,
  round1,
  Segmented,
  setDateFormatLocale,
} from "@hezhijie0327/zjdesign";
import { nameCollator, sortByName } from "@hezhijie0327/zjdesign/i18n";
import { CHIP, cn, EYEBROW, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { useEffect, useMemo, useState } from "react";
import { SAMPLE_NAMES_EN, SAMPLE_NAMES_ZH } from "../lib/i18n/samples.ts";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

const useDemoT = () => useT().t as unknown as (key: string) => string;

const FIXED_ISO = "2026-12-25T09:41:23+08:00";
const OLD_ISO = "2024-12-21T08:00:00.000Z";
const VERSION_TOKENS = ["v10", "v2", "V1", "v1.5"];

interface FormatRow {
  id: string;
  call: string;
  input: string;
  left: string;
  right: string;
}

export function LocaleFormatDemo() {
  const t = useDemoT();
  const { lang } = useT();
  const activeLocale = lang === "zh" ? "zh-CN" : "en";
  const oppositeLocale = lang === "zh" ? "en" : "zh-CN";
  const [collationLocale, setCollationLocale] = useState<"en" | "zh-CN">(lang === "zh" ? "zh-CN" : "en");

  useEffect(() => {
    setDateFormatLocale(activeLocale);
    return () => {
      setDateFormatLocale("en");
    };
  }, [activeLocale]);

  const recentIso = new Date(Date.now() - 5 * 60_000).toISOString();

  // dateLocale is a module-level formatter cache — set each locale, read its
  // formatted trio, then restore the active UI locale synchronously.
  const { leftDates, rightDates } = useMemo(() => {
    setDateFormatLocale(activeLocale);
    const left = {
      fixed: formatDate(FIXED_ISO),
      relative: formatDate(recentIso),
      absolute: formatDate(OLD_ISO),
    };
    setDateFormatLocale(oppositeLocale);
    const right = {
      fixed: formatDate(FIXED_ISO),
      relative: formatDate(recentIso),
      absolute: formatDate(OLD_ISO),
    };
    setDateFormatLocale(activeLocale);
    return { leftDates: left, rightDates: right };
  }, [activeLocale, oppositeLocale, recentIso]);

  const clockValue = formatClock(3723);
  const durationValue = formatDuration(3_723_000);
  const msValue = formatMs(3723);
  const msSmallValue = formatMs(950);
  const filesizeValue = formatFilesize(1536);
  const filesizeLargeValue = formatFilesize(5242880);
  const lengthValue = formatLength(undefined, 3723);
  const scoreValue = formatScore(3.46);
  const tokensValue = formatTokens(12_300);
  const tokensLargeValue = formatTokens(1_250_000);
  const roundedValue = String(round1(Math.PI));
  const isoValue = formatDateISO("2026-12-25");

  const rows: FormatRow[] = [
    { id: "date-fixed", call: "formatDate(iso)", input: FIXED_ISO, left: leftDates.fixed, right: rightDates.fixed },
    {
      id: "date-relative",
      call: "formatDate(iso)",
      input: t("demo.i18n.inputRelativeLabel"),
      left: leftDates.relative,
      right: rightDates.relative,
    },
    { id: "date-old", call: "formatDate(iso)", input: OLD_ISO, left: leftDates.absolute, right: rightDates.absolute },
    { id: "date-iso", call: "formatDateISO(s)", input: "2026-12-25", left: isoValue, right: isoValue },
    { id: "clock", call: "formatClock(s)", input: "3723", left: clockValue, right: clockValue },
    {
      id: "length",
      call: "formatLength(d, s)",
      input: "(undefined, 3723)",
      left: lengthValue ?? "null",
      right: lengthValue ?? "null",
    },
    {
      id: "duration",
      call: "formatDuration(ms)",
      input: "3723000",
      left: durationValue,
      right: durationValue,
    },
    { id: "ms", call: "formatMs(ms)", input: "3723", left: msValue, right: msValue },
    { id: "ms-small", call: "formatMs(ms)", input: "950", left: msSmallValue, right: msSmallValue },
    {
      id: "size",
      call: "formatFilesize(n)",
      input: "1536",
      left: filesizeValue ?? "null",
      right: filesizeValue ?? "null",
    },
    {
      id: "size-large",
      call: "formatFilesize(n)",
      input: "5242880",
      left: filesizeLargeValue ?? "null",
      right: filesizeLargeValue ?? "null",
    },
    { id: "score", call: "formatScore(n)", input: "3.46", left: scoreValue, right: scoreValue },
    { id: "tokens", call: "formatTokens(n)", input: "12300", left: tokensValue, right: tokensValue },
    { id: "tokens-large", call: "formatTokens(n)", input: "1250000", left: tokensLargeValue, right: tokensLargeValue },
    { id: "round1", call: "round1(n)", input: "Math.PI", left: roundedValue, right: roundedValue },
  ];

  const names = collationLocale === "zh-CN" ? SAMPLE_NAMES_ZH : SAMPLE_NAMES_EN;
  const sortedNames = sortByName(names, (name) => name, collationLocale);
  const sortedTokens = [...VERSION_TOKENS].sort(nameCollator("en"));

  return (
    <div className="space-y-6">
      <DemoCard>
        <DemoRow label={t("demo.i18n.formatTableLabel")}>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className={cn(MONO_CHIP, "border-line/80 text-ink-2")}>lang = &quot;{lang}&quot;</span>
            <span className="text-xs text-ink-3">{t("demo.i18n.switchLangHint")}</span>
          </div>
          <div className="overflow-x-auto rounded-card border border-line bg-surface">
            <div className="min-w-[40rem]">
              <div className="grid grid-cols-[1.25fr_1fr_1fr] gap-3 border-b border-line bg-surface-2/60 px-4 py-2.5">
                <span className={EYEBROW}>{t("demo.i18n.colFunction")}</span>
                <span className="flex items-center gap-1.5 text-xs font-medium text-ink">
                  {t("demo.i18n.colActive")}
                  <span className={cn(MONO_CHIP, "px-2 py-0.5")}>{activeLocale}</span>
                </span>
                <span className="flex items-center gap-1.5 text-xs font-medium text-ink">
                  {t("demo.i18n.colOpposite")}
                  <span className={cn(MONO_CHIP, "px-2 py-0.5")}>{oppositeLocale}</span>
                </span>
              </div>
              <div className="divide-y divide-line/70">
                {rows.map((row) => (
                  <div className="grid grid-cols-[1.25fr_1fr_1fr] items-baseline gap-3 px-4 py-2.5" key={row.id}>
                    <div className="min-w-0">
                      <p className="m-0 font-mono text-xs font-medium text-ink">{row.call}</p>
                      <p className="m-0 truncate font-mono text-xs text-ink-3" title={row.input}>
                        {row.input}
                      </p>
                    </div>
                    <p className="m-0 font-mono text-xs text-ink">{row.left}</p>
                    <p className="m-0 font-mono text-xs text-ink">{row.right}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-3">{t("demo.i18n.formatNote")}</p>
        </DemoRow>
      </DemoCard>

      <DemoCard>
        <div className="space-y-6">
          <DemoRow label={t("demo.i18n.collateSectionLabel")}>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="text-xs text-ink-3">{t("demo.i18n.collateLocaleLabel")}</span>
              <Segmented
                label={t("demo.i18n.collateLocaleLabel")}
                onChange={(next) => setCollationLocale(next as "en" | "zh-CN")}
                options={[
                  { value: "zh-CN", label: "zh-CN" },
                  { value: "en", label: "en" },
                ]}
                value={collationLocale}
              />
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-card border border-line bg-surface p-4">
                <p className={cn(EYEBROW, "m-0 mb-3")}>{t("demo.i18n.originalOrder")}</p>
                <div className="flex flex-wrap gap-2">
                  {names.map((name, position) => (
                    <span className={CHIP} key={name}>
                      <span className="me-1.5 font-mono text-xs text-ink-3">{position + 1}</span>
                      {name}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-card border border-line bg-surface p-4">
                <p className={cn(EYEBROW, "m-0 mb-3")}>{t("demo.i18n.sortedOrder")}</p>
                <div className="flex flex-wrap gap-2">
                  {sortedNames.map((name, position) => (
                    <span className={CHIP} key={name}>
                      <span className="me-1.5 font-mono text-xs text-accent">{position + 1}</span>
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </DemoRow>

          <DemoRow label={t("demo.i18n.collatorLabel")}>
            <div className="flex flex-wrap gap-2">
              {sortedTokens.map((token, position) => (
                <span className={cn(CHIP, "font-mono")} key={token}>
                  <span className="me-1.5 text-xs text-ink-3">{position + 1}</span>
                  {token}
                </span>
              ))}
            </div>
          </DemoRow>
        </div>
      </DemoCard>
    </div>
  );
}
