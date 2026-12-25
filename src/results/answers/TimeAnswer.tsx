// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { useEffect, useState } from "react";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { META, MONO_CHIP_TOUCH } from "../../styles/fragments.ts";
import { CopyValueRow } from "../CopyValueRow.tsx";
import type { DirectAnswerData } from "../types.ts";
import { ANSWER_CELL } from "./answerStyles.ts";

type TimeData = Extract<DirectAnswerData, { kind: "time" }>;

/** Parse the server-shipped wall-clock snapshot ("HH:mm" or "HH:mm:ss") into
 *  deterministic dial parts so SSR HTML and first client hydration render
 *  agree byte-for-byte (never `new Date()` during render). */
function snapshotParts(time: string): { h: number; m: number; s: number } {
  const match = /(\d{1,2}):(\d{2})(?::(\d{2}))?/.exec(time);
  if (!match) return { h: 0, m: 0, s: 0 };
  return {
    h: Number(match[1]) % 24,
    m: Number(match[2]) % 60,
    s: Number(match[3] ?? 0) % 60,
  };
}

/** Live clock after mount; the interval pauses while `document.hidden` so a
 *  backgrounded tab never burns timer wakeups on an unseen clock. */
function useMountedTicking(intervalMs: number): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    let id: number | null = null;
    const stop = () => {
      if (id !== null) {
        window.clearInterval(id);
        id = null;
      }
    };
    const start = () => {
      if (id !== null) return;
      setNow(new Date());
      id = window.setInterval(() => setNow(new Date()), intervalMs);
    };
    const sync = () => {
      if (document.hidden) stop();
      else start();
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", sync);
    };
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

/** The time-zone answer: a live dial beside the digital readout. Initial paint
 *  reads the deterministic `data.time` snapshot (hydration-safe); after mount
 *  the clock ticks live in the answer's zone while the tab is visible. */
export function TimeAnswer({ data, compact }: { data: TimeData; compact?: boolean }) {
  const t = useZjT();
  const now = useMountedTicking(1000);
  const { h, m, s } = now ? partsIn(data.zone, now) : snapshotParts(data.time);
  const hh = String(h).padStart(2, "0");
  const mm = String(m).padStart(2, "0");
  const ss = String(s).padStart(2, "0");
  const secondDeg = s * 6;
  const minuteDeg = m * 6 + s * 0.1;
  const hourDeg = (h % 12) * 30 + m * 0.5;
  return (
    <div className={cn(ANSWER_CELL, "flex items-center", compact ? "gap-3 px-3 py-2" : "gap-4 px-4 py-3")}>
      <svg aria-hidden="true" className={cn("shrink-0", compact ? "size-10" : "size-16")} viewBox="0 0 100 100">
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
          className="transition-transform dur-base"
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
          className="transition-transform dur-base"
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
          className="transition-transform dur-base"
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
      <div className="min-w-0 flex-1">
        <CopyValueRow value={`${hh}:${mm}:${ss}`} toastText={t("copied")}>
          <p
            className={cn("font-mono font-semibold tabular-nums text-ink", compact ? "text-xl" : "text-3xl")}
            dir="ltr"
          >
            {hh}:{mm}:{ss}
          </p>
        </CopyValueRow>
        <p className={cn(META, "mt-0.5 truncate")} dir="ltr">
          {data.zone || data.time}
          {data.abbr ? <span className={cn(MONO_CHIP_TOUCH, "ms-2")}>{data.abbr}</span> : null}
        </p>
      </div>
    </div>
  );
}
