// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useEffect, useState } from "react";
import { ClickToCopy } from "../../elements/CopyButton/CopyButton.tsx";
import { useZjT } from "../../i18n/index.ts";
import { cn, META, MONO_CHIP_TOUCH } from "../../styles/index.ts";
import type { DirectAnswerData } from "../types.ts";
import { ANSWER_CELL } from "./answerStyles.ts";

type TimeData = Extract<DirectAnswerData, { kind: "time" }>;

/** The answer's clock runs: the server ships a snapshot, but a clock should
    tick — one shared second, every second. */
function useTicking(intervalMs: number): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

/** The zone's wall-clock parts; an unusable zone falls back to the local one. */
function partsIn(zone: string | undefined, now: Date): { h: number; m: number; s: number } {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      hour12: false,
      minute: "2-digit",
      second: "2-digit",
      timeZone: zone,
    }).formatToParts(now);
    const get = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
    return { h: get("hour") % 24, m: get("minute"), s: get("second") };
  } catch {
    return { h: now.getHours(), m: now.getMinutes(), s: now.getSeconds() };
  }
}

/** The time-zone answer: a live dial beside the digital readout. The zone
    name and the abbreviation sit under the clock; the server snapshot is
    only the fallback for a payload without a usable zone. */
export function TimeAnswer({ data, compact }: { data: TimeData; compact?: boolean }) {
  const t = useZjT();
  const now = useTicking(1000);
  const { h, m, s } = partsIn(data.zone, now);
  const hh = String(h).padStart(2, "0");
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");
  const secondDeg = s * 6;
  const minuteDeg = m * 6 + s * 0.1;
  const hourDeg = (h % 12) * 30 + m * 0.5;
  return (
    <div className={cn(ANSWER_CELL, "flex items-center", compact ? "gap-3 px-3 py-2" : "gap-4 px-4 py-3")}>
      <svg aria-hidden="true" className={`shrink-0 ${compact ? "size-10" : "size-16"}`} viewBox="0 0 100 100">
        <circle cx="50" cy="50" fill="var(--surface)" r="46" stroke="var(--line)" strokeWidth="3" />
        {Array.from({ length: 12 }, (_, i) => (
          <line
            key={i}
            stroke="var(--line)"
            strokeWidth="3"
            transform={`rotate(${i * 30} 50 50)`}
            x1="50"
            x2="50"
            y1="10"
            y2="16"
          />
        ))}
        <line
          stroke="var(--ink)"
          strokeLinecap="round"
          strokeWidth="5"
          transform={`rotate(${hourDeg} 50 50)`}
          x1="50"
          x2="50"
          y1="50"
          y2="28"
        />
        <line
          stroke="var(--ink-2)"
          strokeLinecap="round"
          strokeWidth="3.5"
          transform={`rotate(${minuteDeg} 50 50)`}
          x1="50"
          x2="50"
          y1="50"
          y2="18"
        />
        <line
          stroke="var(--accent)"
          strokeLinecap="round"
          strokeWidth="2"
          transform={`rotate(${secondDeg} 50 50)`}
          x1="50"
          x2="50"
          y1="56"
          y2="14"
        />
        <circle cx="50" cy="50" fill="var(--accent)" r="2.5" />
      </svg>
      <div className="min-w-0">
        <ClickToCopy feedback="toast" toastText={t("copied")} value={`${hh}:${mm}:${ss}`}>
          <p className={`font-mono font-semibold tabular-nums text-ink ${compact ? "text-xl" : "text-3xl"}`} dir="ltr">
            {hh}:{mm}:{ss}
          </p>
        </ClickToCopy>
        <p className={cn(META, "mt-0.5 truncate")} dir="ltr">
          {data.zone || data.time}
          {data.abbr ? <span className={`${MONO_CHIP_TOUCH} ms-2`}>{data.abbr}</span> : null}
        </p>
      </div>
    </div>
  );
}
