// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { SiTorbrowser } from "@icons-pack/react-simple-icons";
import { Clock, Hash, ShieldAlert, Sigma, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { hostnameOf, newTabLinkProps } from "../../ai/url.ts";
import { ClickToCopy } from "../../components/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { MONO_CHIP_TOUCH } from "../../styles/index.ts";
import { useResultsSettings } from "../settingsContext.tsx";
import type { AnswerData } from "../types.ts";
import { UnitConverterAnswer } from "./UnitConverter.tsx";

/** One Direct-Answer card, the tor-check anatomy the rest of the plain
    answers follow: an icon + headline row, then an optional muted label and
    a copyable value chip (a long value — a digest — takes plain mono text
    instead; a chip would never fit). Stocks, the calculator, weather,
    translations and unit conversion keep their own interfaces. */
function AnswerRow({
  icon,
  title,
  titleClassName = "flex min-w-0 items-center gap-2 text-sm font-medium text-ink",
  label,
  value,
  valueClassName,
  trailing,
}: {
  icon: ReactNode;
  title: string;
  titleClassName?: string;
  label?: string;
  value?: string;
  /** plain-text value treatment (long digests); unset renders a mono chip */
  valueClassName?: string;
  trailing?: ReactNode;
}) {
  const t = useZjT();
  return (
    <div>
      <p className={titleClassName}>
        <span className="shrink-0">{icon}</span>
        <span className="min-w-0 truncate" dir="auto">
          {title}
        </span>
      </p>
      {value ? (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-ink-3">
          {label ? <span className="shrink-0">{label}:</span> : null}
          <ClickToCopy feedback="toast" toastText={t("copied")} value={value}>
            {valueClassName ? (
              <span className={`break-all ${valueClassName}`} dir="ltr">
                {value}
              </span>
            ) : (
              <span className={MONO_CHIP_TOUCH} dir="ltr">
                {value}
              </span>
            )}
          </ClickToCopy>
          {trailing}
        </div>
      ) : null}
    </div>
  );
}

/** Special-query answers (random, statistics, hash, self-info, time zone,
    unit conversion, tor check) carry a structured *data* payload emitted by
    their plugins; the layouts below render strictly from those fields — no
    parsing of the localized *answer* text — and unknown payloads fall back
    to plain text. */
export function LegacyAnswer({ answer }: { answer: Extract<AnswerData, { template: "answer/legacy.html" }> }) {
  const settings = useResultsSettings();
  const t = useZjT();
  const text = answer.answer;
  const data = answer.data;
  const hostname = answer.url ? hostnameOf(answer.url) : "";
  if (data?.kind === "unit_conversion") {
    return <UnitConverterAnswer data={data} />;
  }
  if (data?.kind === "tor_check") {
    if (data.status === "error") {
      return (
        <p className="flex items-center gap-2 text-sm text-danger">
          <ShieldAlert className="size-4 shrink-0" />
          {t("tor_check_failed")}
        </p>
      );
    }
    const usingTor = data.status === "using_tor";
    return (
      <div>
        <AnswerRow
          icon={<SiTorbrowser className="size-4" />}
          title={usingTor ? t("tor_using") : t("tor_not_using")}
          titleClassName={`flex min-w-0 items-center gap-2 text-sm font-medium ${usingTor ? "text-ok" : "text-ink"}`}
          value={data.ip}
        />
        {data.nodes ? (
          <p className="mt-1 text-xs text-ink-3">
            {t("tor_exit_nodes")}: {data.nodes}
          </p>
        ) : null}
      </div>
    );
  }
  if (data?.kind === "hash") {
    return (
      <AnswerRow
        icon={<Hash className="size-4" />}
        title={data.algo}
        value={data.digest}
        valueClassName="font-mono text-sm text-ink"
      />
    );
  }
  if (data?.kind === "stats") {
    return (
      <AnswerRow
        icon={<Sigma className="size-4" />}
        title={`${data.func}(${data.args})`}
        titleClassName="flex min-w-0 items-center gap-2 font-mono text-xs text-ink-3"
        value={data.result}
      />
    );
  }
  if (data?.kind === "time") {
    return (
      <AnswerRow
        icon={<Clock className="size-4" />}
        title={data.zone || data.time}
        titleClassName="flex min-w-0 items-center gap-2 font-mono text-xs text-ink-3"
        trailing={data.abbr ? <span className={`${MONO_CHIP_TOUCH} shrink-0`}>{data.abbr}</span> : null}
        value={data.time}
      />
    );
  }
  if (data?.kind === "self") {
    // an IP fits a chip; a user-agent is a paragraph and takes the plain
    // mono treatment (the same rule the digest follows)
    return (
      <AnswerRow
        icon={<UserRound className="size-4" />}
        title={data.label}
        value={data.value}
        valueClassName={data.value.length > 40 ? "font-mono text-sm text-ink" : undefined}
      />
    );
  }
  if (data?.kind === "value") {
    return (
      <div className="flex items-center gap-3">
        {data.swatch === "true" ? (
          <span className="size-10 shrink-0 rounded-xl border border-line" style={{ backgroundColor: data.value }} />
        ) : null}
        <ClickToCopy className="min-w-0 flex-1" feedback="toast" toastText={t("copied")} value={data.value}>
          <p className="break-all font-mono text-sm text-ink" dir="ltr">
            {data.value}
          </p>
        </ClickToCopy>
      </div>
    );
  }
  return (
    <p className="text-sm leading-relaxed text-ink" dir="auto">
      {text}
      {answer.url ? (
        <a
          href={answer.url}
          {...newTabLinkProps(settings.resultsOnNewTab)}
          className="ml-2 whitespace-nowrap text-xs text-accent hover:underline"
        >
          {hostname}
        </a>
      ) : null}
    </p>
  );
}
