import { Droplets, Sun, Wind } from "lucide-react";
import type { ReactNode } from "react";

import { CARD, cn } from "../../styles/index.ts";

export interface WeatherCardProps {
  /** The place (city, district) */
  place: ReactNode;
  /** The big temperature (serif, with unit) */
  temperature: ReactNode;
  /** The weather line (sunny / cloudy…) */
  condition: ReactNode;
  /** Weather glyph (icon slot; defaults to the sun) */
  icon?: ReactNode;
  /** Detail pairs (humidity %, wind km/h, high/low…) */
  details?: readonly { icon?: ReactNode; label: ReactNode; value: ReactNode }[];
  className?: string;
}

/** WeatherCard: the day's weather face — big serif temperature, the
 *  condition line, detail chips with glyphs. The snapshot face for a
 *  place-and-day. */
export function WeatherCard({ place, temperature, condition, icon, details, className }: WeatherCardProps) {
  return (
    <article className={cn(CARD, "p-5", className)}>
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-ink">{place}</h3>
          <p className="mt-1 font-serif text-4xl font-bold leading-none tabular-nums text-ink">{temperature}</p>
          <p className="mt-2 text-[13px] text-ink-2">{condition}</p>
        </div>
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent [&>svg]:size-6"
        >
          {icon ?? <Sun />}
        </span>
      </header>
      {details?.length ? (
        <dl className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-line/60 pt-3">
          {details.map((detail, i) => (
            <div className="flex items-center gap-1.5 text-xs text-ink-3" key={i}>
              {detail.icon ?? <Droplets aria-hidden="true" className="size-3.5" />}
              <dt>{detail.label}</dt>
              <dd className="font-mono tabular-nums text-ink-2">{detail.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </article>
  );
}

export { Droplets as WeatherDropletsIcon, Wind as WeatherWindIcon };
