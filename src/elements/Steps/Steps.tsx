import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "../../styles/cn.ts";

export interface StepItem {
  title: ReactNode;
  description?: ReactNode;
}

export interface StepsProps {
  items: readonly StepItem[];
  /** 0-based index of the active step; steps before it render complete */
  current: number;
  /** "vertical" (default — stacked timeline rows with a vertical connector
   *  channel) or "horizontal" (equal-column stepper strip with connectors
   *  aligned to disc centers). */
  orientation?: "vertical" | "horizontal";
  /** "md" (default — 32px discs, 14px titles) or "sm" (compact 24px discs,
   *  12px titles and tighter row rhythm). */
  size?: "md" | "sm";
  className?: string;
}

/** Steps: the numbered waypoint strip — complete steps carry the gold check
 *  disc, the active one the hollow ink ring, pending stay muted; state changes
 *  crossfade the check/numeral in place and wet the connector channels with
 *  transform-only liquid fill. Vertical by default (`orientation="vertical"`);
 *  pass `orientation="horizontal"` for form/checkout steppers on wide strips.
 *  For compact AI run macro-stages (plan / research / write with ping/warn states),
 *  prefer `PhaseStrip` from `./ai` (or main `.`). Non-interactive readout: pair
 *  with caller-owned Back/Next controls. */
export function Steps({ items, current, orientation = "vertical", size = "md", className }: StepsProps) {
  const sm = size === "sm";
  const discClass = (done: boolean, active: boolean) =>
    cn(
      "relative grid shrink-0 place-items-center rounded-full border font-medium transition-[background-color,border-color,color,box-shadow] dur-base ease-standard",
      sm ? "size-6 text-xs" : "size-8 text-control",
      done && "border-accent-strong bg-accent-strong text-accent-contrast",
      active && "border-ink bg-surface text-ink ring-2 ring-accent/20",
      !done && !active && "border-line bg-surface text-ink-3",
    );
  const renderDisc = (i: number, done: boolean, active: boolean) => (
    <span aria-current={active ? "step" : undefined} className={discClass(done, active)}>
      <span
        className={cn(
          "col-start-1 row-start-1 transition-[opacity,scale] dur-base ease-standard",
          done ? "scale-75 opacity-0" : "scale-100 opacity-100",
        )}
      >
        {i + 1}
      </span>
      <Check
        aria-hidden="true"
        className={cn(
          "absolute inset-0 m-auto transition-[opacity,scale] dur-base ease-standard",
          sm ? "size-3" : "size-4",
          done ? "scale-100 opacity-100" : "scale-50 opacity-0",
        )}
      />
    </span>
  );
  const titleClass = (done: boolean, active: boolean) =>
    cn(
      "font-medium transition-colors dur-fast ease-standard",
      sm ? "text-xs leading-5" : "text-sm leading-6",
      active ? "text-ink" : done ? "text-ink-2" : "text-ink-3",
    );

  if (orientation === "horizontal") {
    return (
      <ol className={cn("flex w-full flex-row items-start", className)}>
        {items.map((item, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li className="relative flex min-w-0 flex-1 flex-col items-center text-center" key={i}>
              {i < items.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute h-px bg-line",
                    sm
                      ? "start-[calc(50%+0.875rem)] end-[calc(-50%+0.875rem)] top-3"
                      : "start-[calc(50%+1.25rem)] end-[calc(-50%+1.25rem)] top-4",
                  )}
                >
                  <span
                    className={cn(
                      "block h-full w-full origin-left liquid-channel-fill transition-transform dur-slow ease-enter rtl:origin-right",
                      done ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </span>
              ) : null}
              {renderDisc(i, done, active)}
              <div className={cn("flex w-full flex-col items-center px-1", sm ? "mt-2" : "mt-3")}>
                <p className={cn("max-w-full break-words", titleClass(done, active))}>{item.title}</p>
                {item.description ? (
                  <p className="mt-0.5 max-w-full break-words text-xs leading-relaxed text-ink-3">{item.description}</p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <ol className={cn("flex flex-col gap-0", className)}>
      {items.map((item, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li className={sm ? "flex gap-2.5 pb-4 last:pb-0 sm:gap-3" : "flex gap-3 pb-6 last:pb-0 sm:gap-4"} key={i}>
            <div className="flex flex-col items-center">
              {renderDisc(i, done, active)}
              {i < items.length - 1 ? (
                <span aria-hidden="true" className="relative mt-1 w-px flex-1 bg-line">
                  <span
                    className={cn(
                      "absolute inset-0 origin-top liquid-channel-fill transition-transform dur-slow ease-enter",
                      done ? "scale-y-100" : "scale-y-0",
                    )}
                  />
                </span>
              ) : null}
            </div>
            <div className={sm ? "pb-1.5 pt-0.5" : "pb-2 pt-1"}>
              <p className={titleClass(done, active)}>{item.title}</p>
              {item.description ? <p className="mt-1 text-xs leading-relaxed text-ink-3">{item.description}</p> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
