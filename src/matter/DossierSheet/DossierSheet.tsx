import { SiGithub } from "@icons-pack/react-simple-icons";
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
import { SectionHeading } from "../../elements/SectionHeading/index.ts";
import { Tape } from "../../paper/index.ts";
import { CARD, CHIP, cn, EYEBROW, META } from "../../styles/index.ts";
import type { DossierBand, DossierBlock, DossierEntry, DossierIconName, DossierSheet } from "./dossier.ts";

/** The icons a sheet may name (DOSSIER_ICON_NAMES order); `github` rides
 *  `@icons-pack/react-simple-icons` and can still be overridden via `icons`. */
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
};

export interface DossierSheetViewProps {
  sheet: DossierSheet;
  /** Shown when the letterhead carries no name paragraph */
  fallbackName: string;
  /** Top-right action slot (copy / print — the host's own components,
   *  wrapped in `.zjs-print-hide` by the caller if they must stay off paper) */
  actions?: ReactNode;
  /** The closing postmark stamp ("2026.06" — the sheet's own public date) */
  postmark?: string;
  /** Postmark label ("RESUME") */
  postmarkLabel?: string;
  /** Unit words so dated chips never go stale ("yrs" / "years"); the
   *  defaults are the English forms */
  unitLabels?: { age?: string; experience?: string; year?: string };
  /** Host brand marks merged over the lucide defaults (github) */
  icons?: Partial<Record<DossierIconName, ComponentType<{ className?: string; "aria-hidden"?: "true" }>>>;
  /** Prose runs: the host's article renderer (lightbox bindings, katex);
   *  defaults to the plain HTML drop */
  renderProse?: (html: string) => ReactNode;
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

/** The dossier sheet: a taped paper card whose letterhead (portrait +
 *  name + headline + quick facts + contacts), positioning statement +
 *  figures, reference blocks and numbered sections read structurally from
 *  the parsed sheet (parseDossierSheet). The chrome the host supplies
 *  (actions) rides the top-right slot; `.zjs-print-hide` marks the pieces
 *  that stay off the paper (the sheet itself is the printout). */
export function DossierSheetView({
  sheet,
  fallbackName,
  actions,
  postmark,
  postmarkLabel = "RESUME",
  unitLabels,
  icons,
  renderProse,
  className,
}: DossierSheetViewProps) {
  const { letterhead, bands } = sheet;
  const name = letterhead.name || fallbackName;
  const units = { age: "yrs", experience: "yrs", year: "years", ...unitLabels };
  return (
    <div className={cn("relative mx-auto max-w-4xl xl:max-w-6xl", className)} data-dossier-sheet="">
      {/* Wide paper gets a single top-center tape (§7 composition tiers).
          zjs-print-hide: the tape straddles the sheet's top edge
          (top: -6..-9px), and the paper margin would clip its poking half —
          it is screen-only decoration; the portrait's tape stays on the
          paper (it physically sits ON the photo, nothing pokes past an edge) */}
      <Tape className="zjs-print-hide w-32 bg-accent-soft/80" corner="center" seed="resume" />
      {/* the sheet self-marks its containment: the band ladders below key
          off the width the sheet actually gets (it renders inside Modal/
          Drawer shells at arbitrary widths), never off the viewport */}
      <article className={cn(CARD, "@container px-6 pb-8 pt-12 sm:px-10 sm:pb-12 sm:pt-16 xl:px-14")}>
        {/* Host actions (unlocked content only, never on paper) */}
        {actions && (
          <div className="zjs-print-hide absolute top-4 right-4 flex items-center gap-1 sm:top-6 sm:right-6">
            {actions}
          </div>
        )}

        {/* Letterhead grid: the portrait lies tilted on the sheet (its own short
            tape across the top edge) beside the name. From sm up the quick facts
            and the contact lines sit under the name; on a phone that column is
            too narrow for them, so they span the full width instead */}
        <header
          className={cn(
            "mb-8 grid gap-x-5 gap-y-5 sm:mb-10 sm:gap-x-10",
            letterhead.photo ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1",
          )}
        >
          {letterhead.photo && (
            <div className="relative -rotate-2 self-start sm:row-span-3">
              <Tape className="w-16 bg-accent-soft/80" corner="center" seed="resume-portrait" />
              <img
                alt={letterhead.photo.alt}
                className="w-24 rounded-lg border border-line bg-surface p-1.5 shadow-card sm:w-36"
                decoding="async"
                height={letterhead.photo.height}
                src={letterhead.photo.src}
                width={letterhead.photo.width}
              />
            </div>
          )}
          <div className="min-w-0">
            <SectionHeading as="p" className="mb-0" level={1} title={name} />
            {letterhead.headline && (
              <p
                className="mt-2 text-base text-ink-2 sm:mt-3 sm:text-lg"
                dangerouslySetInnerHTML={{ __html: letterhead.headline }}
              />
            )}
          </div>
          {letterhead.facts.length > 0 && (
            <ul className={cn("flex flex-wrap gap-2", letterhead.photo && "col-span-2 sm:col-span-1")}>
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
                  <li className={cn(CHIP, "gap-1")} key={fact.text}>
                    {fact.icon && <DossierIcon className="size-3.5 shrink-0" icons={icons} name={fact.icon} />}
                    <span dangerouslySetInnerHTML={{ __html: text }} />
                  </li>
                );
              })}
            </ul>
          )}
          {letterhead.contacts.length > 0 && (
            <ul
              className={cn(
                "grid gap-x-8 gap-y-1 font-mono text-xs leading-relaxed text-ink-2 sm:text-sm md:grid-cols-2 [&_a]:underline [&_a]:decoration-line [&_a]:underline-offset-4 [&_a]:transition-colors [&_a]:hover:text-accent",
                letterhead.photo && "col-span-2 sm:col-span-1",
              )}
            >
              {letterhead.contacts.map((contact) => (
                <li className="flex min-w-0 items-center gap-2" key={contact.html}>
                  {contact.icon && (
                    <DossierIcon className="size-3.5 shrink-0 text-ink-3" icons={icons} name={contact.icon} />
                  )}
                  <span className="truncate" dangerouslySetInnerHTML={{ __html: contact.html }} />
                </li>
              ))}
            </ul>
          )}
        </header>

        {/* Positioning statement + figures: the ten-second read */}
        {(letterhead.statement || letterhead.stats.length > 0) && (
          <section className="border-t border-line py-8 sm:py-10">
            {letterhead.statement && (
              // Same voice as the home hero motto: amber bar + serif italics
              <p
                className="border-accent-strong border-l-2 pl-4 font-serif text-base leading-relaxed text-ink-2 italic sm:text-lg"
                dangerouslySetInnerHTML={{ __html: letterhead.statement }}
              />
            )}
            {letterhead.stats.length > 0 && (
              <dl className={cn("grid grid-cols-2 gap-x-6 gap-y-8 @sm:grid-cols-4", letterhead.statement && "mt-8")}>
                {letterhead.stats.map((stat, i) => {
                  // A figure cell written as an ISO start date renders the years
                  // computed from today (rounded up), so the strip never goes stale
                  const withDay = ISO_DAY.test(stat.value);
                  const dated = withDay || ISO_MONTH.test(stat.value);
                  const html = dated ? `${fullYearsSince(stat.value, withDay, true)} ${units.year}` : stat.value;
                  return (
                    // DOM keeps term before description; the figure reads on top
                    <div
                      className={cn("flex flex-col-reverse", i > 0 && "border-line sm:border-l sm:pl-6")}
                      key={stat.label}
                    >
                      <dt
                        className="mt-1 text-xs leading-relaxed text-ink-3 sm:text-sm"
                        dangerouslySetInnerHTML={{ __html: stat.label }}
                      />
                      <dd
                        className="font-serif text-3xl font-black tracking-tight text-ink sm:text-4xl"
                        dangerouslySetInnerHTML={{ __html: html }}
                      />
                    </div>
                  );
                })}
              </dl>
            )}
          </section>
        )}

        {bands.map((band) =>
          band.kind === "compact" ? (
            <CompactBand band={band} key={band.sections[0]?.title} renderProse={renderProse} />
          ) : (
            <NarrativeBand band={band} key={band.section.title} renderProse={renderProse} />
          ),
        )}

        {/* Closing postmark: the sheet's own date, stamped at the end of the file */}
        {postmark && (
          <footer className="mt-2 flex justify-end border-t border-line pt-6">
            <div
              aria-hidden="true"
              className="paper-postmark zjs-print-hide pointer-events-none hidden size-16 rotate-12 text-ink-3 sm:grid"
            >
              <span className="font-mono text-xs font-semibold">{postmark}</span>
              {/* Negative right margin cancels the trailing tracking gap so the
                  postmark text sits optically centered */}
              <span className="-mr-[0.22em] font-mono text-[8px] leading-none tracking-[0.22em]">{postmarkLabel}</span>
            </div>
          </footer>
        )}
      </article>
    </div>
  );
}

/** Reference-block bands: as many columns as there are blocks — one block
 *  spans the width, up to four abreast (the class strings stay literal so
 *  Tailwind sees them). Four-abreast bands also carry the `band-wide` hook:
 *  on wide print paper (landscape chosen in the dialog) they keep the
 *  four-column composition */
const BAND_COLUMNS = [
  "grid-cols-1",
  "grid-cols-1",
  "grid-cols-1 @sm:grid-cols-2",
  "grid-cols-1 @sm:grid-cols-3",
  "grid-cols-1 @sm:grid-cols-2 @xl:grid-cols-4",
] as const;

/** A run of entry-less sections: reference blocks flowing side by side. */
function CompactBand({
  band,
  renderProse,
}: {
  band: Extract<DossierBand, { kind: "compact" }>;
  renderProse?: (html: string) => ReactNode;
}) {
  return (
    <section className="border-t border-line py-8 sm:py-10">
      <ul
        className={cn(
          "grid gap-x-10 gap-y-8",
          band.sections.length >= 4 && "band-wide",
          BAND_COLUMNS[Math.min(band.sections.length, 4)],
        )}
      >
        {band.sections.map((section) => (
          <li className="print:break-inside-avoid" key={section.title}>
            {section.en && <p className={EYEBROW}>{section.en}</p>}
            <h3
              className={cn(
                "font-serif text-base font-semibold tracking-tight text-ink sm:text-lg",
                section.en && "mt-1",
              )}
            >
              {section.title}
            </h3>
            <DossierBlocks blocks={section.blocks} className="mt-4" renderProse={renderProse} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A section with entries: numbered, full width. */
function NarrativeBand({
  band,
  renderProse,
}: {
  band: Extract<DossierBand, { kind: "narrative" }>;
  renderProse?: (html: string) => ReactNode;
}) {
  const { section } = band;
  return (
    <section className="border-t border-line py-8 sm:py-10">
      {/* The heading never strands at a page bottom on paper */}
      <SectionHeading
        as="h3"
        className="mb-6 print:break-after-avoid"
        eyebrow={band.index}
        en={section.en}
        title={section.title}
      />
      <DossierBlocks blocks={section.blocks} className="mb-6" renderProse={renderProse} />
      {section.entries.length > 0 && (
        <ul className={band.grid ? "grid gap-x-12 gap-y-8 @sm:grid-cols-2" : "flex flex-col gap-8 sm:gap-10"}>
          {section.entries.map((entry, i) => (
            // Grid entries stay whole on paper; the grid itself may break between rows
            <DossierEntryView
              className={band.grid ? "print:break-inside-avoid" : undefined}
              entry={entry}
              key={`${i}-${entry.title}`}
              renderProse={renderProse}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

function DossierEntryView({
  className,
  entry,
  renderProse,
}: {
  className?: string;
  entry: DossierEntry;
  renderProse?: (html: string) => ReactNode;
}) {
  return (
    <li className={cn("flex flex-col gap-2", className)}>
      {/* Title with the period on the right; never stranded at a page bottom */}
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 print:break-after-avoid">
        <h4
          className="font-serif text-xl font-semibold tracking-tight text-ink sm:text-2xl"
          dangerouslySetInnerHTML={{ __html: entry.title }}
        />
        {entry.period && <span className={cn(META, "sm:text-sm")}>{entry.period}</span>}
      </div>
      {entry.context && <p className="text-sm text-ink-2" dangerouslySetInnerHTML={{ __html: entry.context }} />}
      <DossierBlocks blocks={entry.blocks} renderProse={renderProse} />
    </li>
  );
}

/** A description that is nothing but a date range (`2025.01 – 2026.03`, an open
 *  end included): the term's period, drawn on
 *  the term's own line (a company with several dated roles). */
const PERIOD_ONLY = /^\d{4}\.\d{2}\s*[–-]\s*[^·]+$/;

function isPeriodLine(desc: string[]): boolean {
  const only = desc.length === 1 ? (desc[0] ?? "").replace(/<[^>]+>/g, "").trim() : "";
  return PERIOD_ONLY.test(only);
}

/** A description line that is nothing but a date (`2025.12.18`) or a date
 *  range (`2018.09 – 2021.06`): that item's date stamp, drawn small above
 *  the name it belongs to. */
const DATE_LINE = /^\d{4}\.\d{2}(\.\d{2})?(\s*[–-]\s*(\d{4}\.\d{2}(\.\d{2})?|now|present))?$/;

function isDateLine(desc: string): boolean {
  return DATE_LINE.test(desc.replace(/<[^>]+>/g, "").trim());
}

function DossierBlocks({
  blocks,
  className,
  renderProse,
}: {
  blocks: DossierBlock[];
  className?: string;
  renderProse?: (html: string) => ReactNode;
}) {
  if (blocks.length === 0) {
    return null;
  }
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {blocks.map((block, i) => {
        if (block.kind === "prose") {
          return renderProse ? (
            <div key={i}>{renderProse(block.html)}</div>
          ) : (
            // the plain drop: the host renderer is preferred — a dossier
            // body may carry anything the app's prose pipeline styles
            <div className="prose" dangerouslySetInnerHTML={{ __html: block.html }} key={i} />
          );
        }
        if (block.kind === "defs") {
          return (
            <dl className="flex flex-col gap-3" key={i}>
              {block.items.map((item, j) =>
                isPeriodLine(item.desc) ? (
                  // A dated role reads on one line: name left, period right
                  <div className="flex items-baseline justify-between gap-4" key={`${j}-${item.term}`}>
                    <dt className="text-sm font-medium text-ink" dangerouslySetInnerHTML={{ __html: item.term }} />
                    <dd className={cn(META, "shrink-0")} dangerouslySetInnerHTML={{ __html: item.desc[0] ?? "" }} />
                  </div>
                ) : (
                  <div key={`${j}-${item.term}`}>
                    <dt className="text-sm font-medium text-ink" dangerouslySetInnerHTML={{ __html: item.term }} />
                    {item.desc.map((desc, k) => {
                      // One line per description: a school with two dated roles, for
                      // instance. A date stamp opens a new item (its name follows in
                      // mono-right-under); a bold-led line opens one unless its stamp
                      // just did; anything else is a continuation
                      const dateLine = isDateLine(desc);
                      const prevDate = k > 0 && isDateLine(item.desc[k - 1] ?? "");
                      const opens = dateLine || (desc.startsWith("<strong>") && !prevDate);
                      const spacing = opens ? (k === 0 ? "mt-0.5" : "mt-2.5") : k === 0 ? "mt-0.5" : "mt-1";
                      return (
                        <dd
                          className={cn(
                            dateLine
                              ? "font-mono text-xs leading-relaxed text-ink-3"
                              : "text-sm leading-relaxed text-ink-2",
                            spacing,
                          )}
                          dangerouslySetInnerHTML={{ __html: desc }}
                          key={`${k}-${desc}`}
                        />
                      );
                    })}
                  </div>
                ),
              )}
            </dl>
          );
        }
        return (
          <ul className="flex flex-col gap-3" key={i}>
            {block.groups.map((group, j) => (
              <li className="flex flex-col gap-2 sm:flex-row sm:gap-4" key={j}>
                {group.label && <span className={cn(EYEBROW, "shrink-0 sm:w-10 sm:pt-1.5")}>{group.label}</span>}
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item, k) => (
                    <li className={CHIP} key={`${k}-${item}`}>
                      <span dangerouslySetInnerHTML={{ __html: item }} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}
