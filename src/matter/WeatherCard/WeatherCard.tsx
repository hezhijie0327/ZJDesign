import { Droplets, Sun, Wind } from "lucide-react";
import type { ReactNode } from "react";

import { CARD_HOVER_LIFT, cn, EYEBROW, ICON_TILE_SOFT } from "../../styles/index.ts";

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
    <article
      className={cn(
        CARD_HOVER_LIFT,
        "relative overflow-hidden bg-gradient-to-b from-surface to-surface-2/40 p-5",
        className,
      )}
    >
      <header className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={cn(EYEBROW, "truncate")}>{place}</p>
          <p className="mt-2 font-serif text-5xl font-bold leading-none tracking-tight tabular-nums text-ink">
            {temperature}
          </p>
          <p className="mt-2.5 font-serif text-[15px] italic text-ink-2">{condition}</p>
        </div>
        <span
          aria-hidden="true"
          className={cn(ICON_TILE_SOFT, "size-12 shadow-card transition-transform duration-300 [&>svg]:size-6")}
        >
          {icon ?? <Sun />}
        </span>
      </header>
      {details?.length ? (
        <dl className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-line/60 pt-3.5">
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
