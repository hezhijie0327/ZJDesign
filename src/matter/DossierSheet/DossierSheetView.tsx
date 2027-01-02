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
import type { ComponentType, ReactNode } from "react";

import { Image } from "../../atoms/Image/Image.tsx";
import { Statistic } from "../../atoms/Statistic/Statistic.tsx";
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
      {/* Action chrome rides an in-flow row on the desk ABOVE the paper sheet
          (never overlaps letterhead text, never gets clipped by sticky track
          constraints), and is stripped off paper via zjs-print-hide. */}
      {actions && <div className="zjs-print-hide mb-4 flex flex-wrap items-center justify-end gap-2">{actions}</div>}

      {/* the sheet self-marks its containment: the band ladders below key
          off the width the sheet actually gets (it renders inside Modal/
          Drawer shells at arbitrary widths), never off the viewport */}
      <article
        className={cn(PAPER_CARD, "@container w-full min-w-0 px-5 pt-6 pb-8 @sm:px-8 @sm:pt-8 @sm:pb-10 @xl:px-10")}
      >
        {/* Open editorial masthead directly on the cotton sheet (no nested card
            box): eager portrait at the inline end, EYEBROW tag, serif h1, amber
            rule, headline, inline fact metadata and mono contact ledger. Only
            container-query variants (@sm/@md/@lg) — print.ts strips viewport
            classes on paper clones, so container queries keep preview == paper. */}
        <header className="dossier-plate paper-optics rounded-field">
          <div className="flex items-start justify-between gap-4 @sm:gap-6 @md:gap-8">
            <div className="min-w-0 flex-1">
              <p className={cn(EYEBROW, "leading-none tracking-[0.16em]")}>
                <span className="dossier-plate-gold font-semibold">§ </span>
                <span className="dossier-plate-muted">{postmarkLabel}</span>
              </p>
              <h1 className="mt-3 font-serif text-display text-ink">{name}</h1>
              <span aria-hidden="true" className="mt-3.5 block h-0.5 w-12 bg-accent-strong" />
              {letterhead.headline && (
                <p
                  className="dossier-plate-muted mt-3 font-sans text-body font-medium"
                  dangerouslySetInnerHTML={{ __html: letterhead.headline }}
                />
              )}
              {letterhead.facts.length > 0 && (
                <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-sans text-caption text-ink-2">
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
                      <span className="inline-flex items-center gap-1.5" key={fact.text}>
                        {fact.icon ? (
                          <DossierIcon
                            className="dossier-plate-gold size-3.5 shrink-0"
                            icons={icons}
                            name={fact.icon}
                          />
                        ) : null}
                        <span dangerouslySetInnerHTML={{ __html: text }} />
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
            {letterhead.photo && (
              <div className="shrink-0">
                <Image
                  alt={letterhead.photo.alt}
                  className="w-20 rounded-field border border-line bg-paper p-1 @sm:w-24 @lg:w-28"
                  decoding="sync"
                  fade={false}
                  loading="eager"
                  fallbackClassName="aspect-[3/4] w-20 rounded-field border border-line bg-surface @sm:w-24 @lg:w-28"
                  fit="cover"
                  height={letterhead.photo.height}
                  src={letterhead.photo.src}
                  width={letterhead.photo.width}
                />
              </div>
            )}
          </div>

          {letterhead.contacts.length > 0 && (
            <ul className="dossier-plate-muted dossier-plate-divider mt-5 grid grid-cols-1 gap-x-8 gap-y-2 pt-3.5 font-mono text-xs @md:grid-cols-2 @md:pt-4">
              {letterhead.contacts.map((contact) => (
                <li className="flex min-w-0 items-center gap-2" key={contact.html}>
                  {contact.icon && (
                    <DossierIcon className="dossier-plate-gold size-3.5 shrink-0" icons={icons} name={contact.icon} />
                  )}
                  <span className="truncate" dangerouslySetInnerHTML={{ __html: contact.html }} />
                </li>
              ))}
            </ul>
          )}
        </header>

        {/* Positioning statement + figures: open serif lede + flat figure columns */}
        {(letterhead.statement || letterhead.stats.length > 0) && (
          <section className="mt-6 border-t border-line pt-6 @sm:mt-7 @sm:pt-7">
            {letterhead.statement && (
              <p
                className="border-s-2 border-accent-strong ps-4 font-serif text-body text-pretty text-ink @md:ps-5 @lg:text-lead"
                dangerouslySetInnerHTML={{ __html: letterhead.statement }}
              />
            )}
            {letterhead.stats.length > 0 && (
              <div
                className={cn(
                  "grid gap-x-6 gap-y-5",
                  letterhead.stats.length === 1
                    ? "grid-cols-1"
                    : letterhead.stats.length === 2
                      ? "grid-cols-2"
                      : letterhead.stats.length === 3
                        ? "grid-cols-2 @lg:grid-cols-3"
                        : "grid-cols-2 @lg:grid-cols-4",
                  letterhead.statement && "mt-6 @sm:mt-7",
                )}
              >
                {letterhead.stats.map((stat, i) => {
                  // A figure cell written as an ISO start date renders the years
                  // computed from today (rounded up), so the strip never goes stale
                  const withDay = ISO_DAY.test(stat.value);
                  const dated = withDay || ISO_MONTH.test(stat.value);
                  const html = dated ? `${fullYearsSince(stat.value, withDay, true)} ${units.year}` : stat.value;
                  return (
                    <Statistic
                      className={cn(
                        i > 0 &&
                          (letterhead.stats.length <= 2
                            ? "border-line border-s ps-5"
                            : "border-line @lg:border-s @lg:ps-5"),
                      )}
                      key={`${stat.label}-${i}`}
                      label={<span className="text-caption" dangerouslySetInnerHTML={{ __html: stat.label }} />}
                      value={<span className="text-title" dangerouslySetInnerHTML={{ __html: html }} />}
                    />
                  );
                })}
              </div>
            )}
          </section>
        )}

        {bands.map((band) =>
          band.kind === "compact" ? (
            <section className="border-t border-line py-5 @sm:py-6" key={band.sections[0]?.title}>
              <ul
                className={cn(
                  "grid grid-cols-1 gap-x-10 gap-y-6",
                  band.sections.length > 1 ? "grid-cols-1 @md:grid-cols-2" : "grid-cols-1",
                )}
              >
                {band.sections.map((section) => (
                  <li className="min-w-0 break-inside-avoid" key={section.title}>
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
              className="border-t border-line py-5 @sm:py-6"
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
