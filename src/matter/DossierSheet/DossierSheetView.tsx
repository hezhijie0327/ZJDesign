import { SiGithub, SiWechat } from "@icons-pack/react-simple-icons";
import {
  Briefcase,
  Cake,
  CalendarClock,
  Flag,
  GraduationCap,
  House,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { ComponentType, CSSProperties, ReactNode } from "react";

import { Image } from "../../atoms/Image/Image.tsx";
import { Statistic } from "../../atoms/Statistic/Statistic.tsx";
import { DECK_PLATE_VARS_MAP } from "../../lib/brandDeck.ts";
import { cn } from "../../styles/cn.ts";
import { EYEBROW, PAPER_CARD } from "../../styles/fragments.ts";
import { Postmark } from "../Postmark/Postmark.tsx";
import { DossierSectionLayout } from "./DossierSectionLayout.tsx";
import type { DossierIconName, DossierSheet } from "./dossier.ts";

/** The icons a sheet may name (DOSSIER_ICON_NAMES order); brand marks (`github`,
 *  `wechat`) ride `@icons-pack/react-simple-icons` and can still be overridden
 *  via `icons`. */
const DEFAULT_ICONS: Partial<Record<DossierIconName, ComponentType<{ className?: string; "aria-hidden"?: "true" }>>> = {
  cake: Cake,
  briefcase: Briefcase,
  "graduation-cap": GraduationCap,
  "map-pin": MapPin,
  "calendar-clock": CalendarClock,
  house: House,
  flag: Flag,
  phone: Phone,
  mail: Mail,
  "message-circle": MessageCircle,
  github: SiGithub,
  wechat: SiWechat,
};

export interface DossierSheetViewProps {
  sheet: DossierSheet;
  /** Shown when the letterhead carries no name paragraph */
  fallbackName: string;
  /** Top-right action slot (copy / print — the host's own components,
   *  wrapped in `.zjs-print-hide` by the caller if they must stay off paper) */
  actions?: ReactNode;
  /** The closing postmark stamp ("2026.12.28" — SealedDossier passes the live
   *  viewing date; standalone view renders it only when provided) */
  postmark?: string;
  /** Postmark label ("RESUME") */
  postmarkLabel?: string;
  /** Unit words so dated chips never go stale ("yrs" / "years"); the
   *  defaults are the English forms */
  unitLabels?: { age?: string; experience?: string; year?: string };
  /** Host brand marks merged over the defaults (github, wechat) */
  icons?: Partial<Record<DossierIconName, ComponentType<{ className?: string; "aria-hidden"?: "true" }>>>;
  /** Prose runs: the host's article renderer (lightbox bindings, katex);
   *  receives `needsKatex` as the second argument; defaults to the plain HTML drop */
  renderProse?: (html: string, needsKatex?: boolean) => ReactNode;
  /** Forwarded to `renderProse` for prose runs carrying math */
  needsKatex?: boolean;
  className?: string;
}

/** The icons an author may name in the content (DOSSIER_ICON_NAMES) */
function DossierIcon({
  className,
  icons,
  name,
}: {
  className?: string;
  icons?: Partial<Record<DossierIconName, ComponentType<{ className?: string; "aria-hidden"?: "true" }>>>;
  name: DossierIconName;
}) {
  const Icon = icons?.[name] ?? DEFAULT_ICONS[name];
  if (!Icon) {
    return null;
  }
  // Decorative by contract: the text beside it says the same thing
  return <Icon aria-hidden="true" className={className} />;
}

/** A dated chip or figure computes its number from today so the fact never
 *  goes stale: cake carries an ISO birthdate ("2000-03-27") and renders the
 *  age (floored — age convention); briefcase and the stats strip carry an ISO
 *  start ("2021-07") and render years (rounded up — a partial year still
 *  counts). null when the text is not the expected shape — shown verbatim. */
const ISO_DAY = /^(\d{4})-(\d{2})-(\d{2})$/;
const ISO_MONTH = /^(\d{4})-(\d{2})$/;

export function fullYearsSince(text: string, withDay: boolean, roundUp: boolean): number | null {
  const match = (withDay ? ISO_DAY : ISO_MONTH).exec(text);
  const year = match?.[1];
  const month = match?.[2];
  const day = (withDay ? match?.[3] : undefined) ?? "01";
  if (!year || !month) {
    return null;
  }
  const start = new Date(Number(year), Number(month) - 1, Number(day));
  const today = new Date();
  const months =
    (today.getFullYear() - start.getFullYear()) * 12 +
    (today.getMonth() - start.getMonth()) -
    (today.getDate() < start.getDate() ? 1 : 0);
  return roundUp ? Math.ceil(months / 12) : Math.floor(months / 12);
}

/** The dossier sheet: a straight cotton paper sheet (`PAPER_CARD`, 0°, no
 *  tape) whose letterhead (portrait + name + headline + quick facts +
 *  contacts), positioning statement + figures, and ordered section bands
 *  render through DossierSectionLayout (each section's own MD segment and
 *  chosen layout). The chrome the host supplies (actions) rides an in-flow
 *  top row; `.zjs-print-hide` marks the pieces that stay off the paper. */
export function DossierSheetView({
  sheet,
  fallbackName,
  actions,
  postmark,
  postmarkLabel = "RESUME",
  unitLabels,
  icons,
  renderProse,
  needsKatex,
  className,
}: DossierSheetViewProps) {
  const { letterhead, bands } = sheet;
  const name = letterhead.name || fallbackName;
  const units = { age: "yrs", experience: "yrs", year: "years", ...unitLabels };
  const renderSheetProse = renderProse ? (html: string) => renderProse(html, needsKatex) : undefined;
  return (
    <div className={cn("relative w-full", className)} data-dossier-sheet="">
      {/* Floating action chrome sits on the desk ABOVE the paper sheet (glass
          never carries reading prose, never sits on the sheet's text), and is
          stripped off paper and print preview via zjs-print-hide. */}
      {actions && (
        <div className="zjs-print-hide sticky top-20 z-20 mb-4 ms-auto flex w-fit flex-wrap items-center justify-end gap-2">
          {actions}
        </div>
      )}

      {/* the sheet self-marks its containment: the band ladders below key
          off the width the sheet actually gets (it renders inside Modal/
          Drawer shells at arbitrary widths), never off the viewport */}
      <article className={cn(PAPER_CARD, "@container px-5 pb-8 pt-5 sm:px-8 sm:pb-10 sm:pt-8 xl:px-12")}>
        {/* Carbon ink-plate letterhead: static carbon ground + top-left
            key-light optical field, portrait on a bright cotton paper mat, PPT
            eyebrow (§ gold + muted label), gold accent bar and tonal plate chips.
            Print remaps --deck-plate-* vars to white paper + light ink. */}
        <header className="dossier-plate rounded-field p-5 sm:p-7" style={{ ...DECK_PLATE_VARS_MAP } as CSSProperties}>
          <div
            className={cn(
              "grid gap-x-5 gap-y-5 sm:gap-x-8",
              letterhead.photo ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1",
            )}
          >
            {letterhead.photo && (
              <div className="self-start">
                <Image
                  alt={letterhead.photo.alt}
                  className="w-24 rounded-field border border-line bg-paper p-1.5 shadow-card sm:w-36"
                  decoding="sync"
                  fade={false}
                  loading="eager"
                  fallbackClassName="aspect-[3/4] w-24 rounded-field border border-line bg-surface sm:w-36"
                  fit="cover"
                  height={letterhead.photo.height}
                  src={letterhead.photo.src}
                  width={letterhead.photo.width}
                />
              </div>
            )}
            <div className="min-w-0">
              <p className={cn(EYEBROW, "tracking-[0.14em]")}>
                <span className="dossier-plate-gold font-semibold">§ </span>
                <span className="dossier-plate-muted">{postmarkLabel}</span>
              </p>
              <h1 className="mt-2 font-serif text-3xl font-bold tracking-editorial sm:text-4xl">{name}</h1>
              {letterhead.headline && (
                <p
                  className="dossier-plate-muted mt-1.5 text-base font-medium sm:text-lg"
                  dangerouslySetInnerHTML={{ __html: letterhead.headline }}
                />
              )}
              <span aria-hidden="true" className="mt-4 block h-1 w-16 bg-accent-strong" />
              {letterhead.facts.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {letterhead.facts.map((fact) => {
                    // Dated chips (cake birthdate, briefcase start month) render the
                    // number computed from today, so the fact never goes stale
                    const icon = fact.icon;
                    const years =
                      icon === "cake"
                        ? fullYearsSince(fact.text, true, false)
                        : icon === "briefcase"
                          ? fullYearsSince(fact.text, false, true)
                          : null;
                    const unit = icon === "cake" ? units.age : icon === "briefcase" ? units.experience : "";
                    const text = years === null || unit === "" ? fact.text : `${years} ${unit}`;
                    return (
                      <span
                        className="dossier-plate-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs"
                        key={fact.text}
                      >
                        {fact.icon ? (
                          <DossierIcon className="size-3.5 shrink-0" icons={icons} name={fact.icon} />
                        ) : null}
                        <span dangerouslySetInnerHTML={{ __html: text }} />
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {letterhead.contacts.length > 0 && (
            <ul className="dossier-plate-muted dossier-plate-divider mt-5 grid grid-cols-1 gap-x-8 gap-y-2 pt-4 font-mono text-xs leading-relaxed sm:grid-cols-2 sm:text-sm">
              {letterhead.contacts.map((contact) => (
                <li className="flex min-w-0 items-center gap-2.5" key={contact.html}>
                  {contact.icon && (
                    <DossierIcon className="dossier-plate-gold size-3.5 shrink-0" icons={icons} name={contact.icon} />
                  )}
                  <span className="truncate" dangerouslySetInnerHTML={{ __html: contact.html }} />
                </li>
              ))}
            </ul>
          )}
        </header>

        {/* Positioning statement + figures: the ten-second read on cotton paper */}
        {(letterhead.statement || letterhead.stats.length > 0) && (
          <section className="mt-7 border-t border-line pt-7 sm:mt-8 sm:pt-8">
            {letterhead.statement && (
              // Cotton slip on paper with static paper-optics diffuse field +
              // amber bar + upright serif (print.css strips optical bg image)
              <p
                className="paper-optics rounded-field border-s-2 border-accent-strong bg-surface px-5 py-4 font-serif text-base leading-relaxed text-ink shadow-card sm:text-lg"
                dangerouslySetInnerHTML={{ __html: letterhead.statement }}
              />
            )}
            {letterhead.stats.length > 0 && (
              <div className={cn("grid grid-cols-2 gap-x-6 gap-y-6 @sm:grid-cols-4", letterhead.statement && "mt-7")}>
                {letterhead.stats.map((stat, i) => {
                  // A figure cell written as an ISO start date renders the years
                  // computed from today (rounded up), so the strip never goes stale
                  const withDay = ISO_DAY.test(stat.value);
                  const dated = withDay || ISO_MONTH.test(stat.value);
                  const html = dated ? `${fullYearsSince(stat.value, withDay, true)} ${units.year}` : stat.value;
                  return (
                    <Statistic
                      className={cn(i > 0 && "border-line sm:border-s sm:ps-6")}
                      key={`${stat.label}-${i}`}
                      label={
                        <span className="leading-relaxed sm:text-sm" dangerouslySetInnerHTML={{ __html: stat.label }} />
                      }
                      value={<span className="tracking-tight" dangerouslySetInnerHTML={{ __html: html }} />}
                    />
                  );
                })}
              </div>
            )}
          </section>
        )}

        {bands.map((band) =>
          band.kind === "compact" ? (
            <section className="border-t border-line py-7 sm:py-8 print:py-5" key={band.sections[0]?.title}>
              <ul
                className={cn(
                  "grid gap-x-10 gap-y-7",
                  band.sections.length > 1 ? "grid-cols-1 @sm:grid-cols-2" : "grid-cols-1",
                )}
              >
                {band.sections.map((section) => (
                  <li className="min-w-0 print:break-inside-avoid" key={section.title}>
                    <DossierSectionLayout
                      header="compact"
                      index={section.index}
                      layout={section.layout}
                      renderProse={renderSheetProse}
                      section={section}
                      variant={section.variant}
                    />
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            <section
              className="border-t border-line py-7 sm:py-8 print:py-5"
              key={`${band.kind}-${band.index}-${band.section.title}`}
            >
              <DossierSectionLayout
                autoGrid={band.kind === "narrative" && band.grid}
                header="full"
                index={band.index}
                layout={band.section.layout}
                renderProse={renderSheetProse}
                section={band.section}
                variant={band.section.variant}
              />
            </section>
          ),
        )}

        {/* Closing postmark: real viewing date, stamped in document flow at
            the end of the file — screen-only by family print contract. */}
        {postmark && (
          <footer className="flex justify-end pt-6">
            <Postmark animate className="zjs-print-hide" date={postmark} decorative={false} label={postmarkLabel} />
          </footer>
        )}
      </article>
    </div>
  );
}
