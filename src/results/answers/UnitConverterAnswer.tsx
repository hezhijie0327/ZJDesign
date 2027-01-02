// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** Interactive unit/currency converter (the "unit_converter" and
    "currency_convert" plugins): Kagi-style twin panels — from/to unit
    dropdowns with live recomputation and a swap button.  The server payload
    lists the sibling units of the resolved dimension (same SI unit) or the
    fetched rate table; special (callable) converters — °C / °F / Bft — are
    implemented here, the server can't ship them as factors. */

import { ArrowLeftRight } from "lucide-react";
import { useMemo, useState } from "react";
import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import type { DropdownOption } from "../../elements/Dropdown/Dropdown.tsx";
import { Dropdown } from "../../elements/Dropdown/Dropdown.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { COPY_REVEAL } from "../CopyValueRow.tsx";

import type { DirectAnswerData, UnitEntry } from "../types.ts";
import { ANSWER_CELL } from "./answerStyles.ts";

type UnitConversionData = Extract<DirectAnswerData, { kind: "unit_conversion" }>;

/** Beaufort scale in m/s — mirrors searx/wikidata_units.Beaufort. */
const BFT_SCALE = [0.2, 1.5, 3.3, 5.4, 7.9, 10.7, 13.8, 17.1, 20.7, 24.4, 28.4, 32.6, 32.7, 41.1, 45.8, 50.8, 55.6];

const SPECIAL_UNITS: Record<string, { toSI: (v: number) => number; fromSI: (v: number) => number }> = {
  "°C": { toSI: (v) => v + 273.15, fromSI: (v) => v - 273.15 },
  "°F": { toSI: (v) => ((v + 459.67) * 5) / 9, fromSI: (v) => (v * 9) / 5 - 459.67 },
  Bft: {
    toSI: (v) => {
      const idx = Math.round(v);
      return idx >= 0 && idx <= 16 ? (BFT_SCALE[idx] ?? Number.NaN) : Number.NaN;
    },
    fromSI: (v) => {
      const idx = BFT_SCALE.findIndex((mps) => mps >= v);
      return idx === -1 ? 16 : idx;
    },
  },
};

function toSI(value: number, unit: UnitEntry): number {
  if (unit.special) {
    return SPECIAL_UNITS[unit.symbol]?.toSI(value) ?? Number.NaN;
  }
  return value * (unit.to_si ?? 1);
}

function fromSI(value: number, unit: UnitEntry): number {
  if (unit.special) {
    return SPECIAL_UNITS[unit.symbol]?.fromSI(value) ?? Number.NaN;
  }
  return value / (unit.to_si ?? 1);
}

/** Same number language as the server: grouping, up to 10 decimals. */
function formatValue(value: number, maxFraction = 10): string {
  if (!Number.isFinite(value)) {
    return "–";
  }
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: maxFraction }).format(value);
}

function parseValue(raw: string): number | null {
  const cleaned = raw.replaceAll(",", "").trim();
  if (!cleaned) {
    return null;
  }
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export function UnitConverterAnswer({ data, compact = false }: { data: UnitConversionData; compact?: boolean }) {
  const t = useZjT();
  const units = useMemo<UnitEntry[]>(
    () => [...(data.units ?? [])].sort((a, b) => a.symbol.localeCompare(b.symbol)),
    [data.units],
  );
  const [fromUnit, setFromUnit] = useState(data.from_unit);
  const [toUnit, setToUnit] = useState(data.to_unit);
  const [fromInput, setFromInput] = useState(data.from_value);

  const fromEntry = units.find((unit) => unit.symbol === fromUnit);
  const toEntry = units.find((unit) => unit.symbol === toUnit);
  const value = parseValue(fromInput);
  const converted = value !== null && fromEntry && toEntry ? fromSI(toSI(value, fromEntry), toEntry) : null;

  // "1 X = Y Z" only makes sense for linear (factor) dimensions, not for
  // affine ones like temperature
  const linear = Boolean(fromEntry && toEntry && !fromEntry.special && !toEntry.special);
  const rate = linear && fromEntry && toEntry ? formatValue(fromSI(toSI(1, fromEntry), toEntry), 6) : null;
  const rateInverse = linear && fromEntry && toEntry ? formatValue(fromSI(toSI(1, toEntry), fromEntry), 6) : null;

  const swap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    // carry the converted value over, like Kagi's swap
    if (converted !== null) {
      setFromInput(formatValue(converted));
    }
  };

  const unitOptions: DropdownOption[] = units.map((unit) => ({ value: unit.symbol, label: unit.symbol }));
  // unit triggers read as text, not as boxed form controls — the panel is the
  // frame; the negative margin lines the trigger up with the value below it
  const unitTrigger =
    "-ms-2 px-2 text-control font-medium text-ink transition-colors dur-fast ease-standard hover:text-accent";
  const panelClass = cn(ANSWER_CELL, "min-w-0");
  // Numeric results never ellipsize (`6.2…` hides precision): text-base on narrow
  // panels stepping to text-lg at sm+, nowrap with horizontal scroll fallback.
  const valueClass = "h-9 text-end text-base font-semibold leading-9 tabular-nums text-ink sm:text-lg";
  const resultValueClass = "overflow-x-auto whitespace-nowrap";
  const rateNoteClass = "mt-2 break-words border-t border-line pt-2 text-xs leading-5 text-ink-3";

  // the Answers list wrapper (or DirectAnswerCard) already draws the accent
  // card — render only the twin panels, no container of our own (a nested
  // shell reads as rings). Unit label and value share ONE baseline row when
  // space allows and wrap onto a full value row before starving the value.
  return (
    <div className="flex min-h-0 flex-1 flex-col justify-center">
      <div className="grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-1">
        <div className={panelClass}>
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            <Dropdown
              align="start"
              ariaLabel={t("unit_from")}
              className="shrink-0"
              onChange={setFromUnit}
              options={unitOptions}
              triggerClassName={unitTrigger}
              value={fromUnit}
              variant="bare"
            />
            <input
              aria-label={t("unit_value")}
              className={cn(
                valueClass,
                "min-w-0 flex-1 basis-18 rounded-md bg-transparent outline-none transition-[box-shadow] dur-fast ease-standard focus-visible:ring-2 focus-visible:ring-accent/35",
              )}
              dir="ltr"
              type="text"
              inputMode="decimal"
              onChange={(event) => {
                setFromInput(event.target.value);
              }}
              spellCheck={false}
              value={fromInput}
            />
          </div>
          {compact ? null : (
            <p className={rateNoteClass} dir="ltr">
              {rate !== null ? `1 ${fromUnit} = ${rate} ${toUnit}` : "\u00A0"}
            </p>
          )}
        </div>
        <div className="grid place-items-center">
          <IconButton label={t("unit_swap")} onClick={swap} size={compact ? "sm" : "md"}>
            <ArrowLeftRight aria-hidden="true" className="size-4" />
          </IconButton>
        </div>
        <div className={panelClass}>
          <div className="group flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            <Dropdown
              align="start"
              ariaLabel={t("unit_to")}
              className="shrink-0"
              onChange={setToUnit}
              options={unitOptions}
              triggerClassName={unitTrigger}
              value={toUnit}
              variant="bare"
            />
            {/* CopyButton orders before value in wrap order so a wrapped value owns its full row (no 3rd line); inline flex order keeps unit first and value growing into free space >= basis. */}
            <p
              className={cn(valueClass, resultValueClass, "order-2 min-w-0 flex-1", compact ? "basis-18" : "basis-24")}
              dir="ltr"
              title={converted === null ? undefined : formatValue(converted)}
            >
              {converted === null ? "–" : formatValue(converted, compact ? 4 : 6)}
            </p>
            <CopyButton
              className={cn(COPY_REVEAL, "order-1 ms-auto shrink-0 self-center")}
              feedback="toast"
              size="sm"
              toastText={t("copied")}
              value={converted === null ? "" : formatValue(converted)}
            />
          </div>
          {compact ? null : (
            <p className={rateNoteClass} dir="ltr">
              {rateInverse !== null ? `1 ${toUnit} = ${rateInverse} ${fromUnit}` : "\u00A0"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
