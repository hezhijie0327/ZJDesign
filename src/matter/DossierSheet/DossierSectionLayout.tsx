// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// Internal per-section layout renderers for DossierSheetView (not barrel
// exported). Each DossierSection is an independent MD segment: layout choice
// comes from `section.layout` / `section.variant` (the `<!-- layout: kind/variant
// -->` directive) so two sections of the same content kind can use different
// layouts. Rich body runs render through the host's Markdown `renderProse`
// pipeline (.dossier-body voice); inline term/chip strings wear .dossier-inline.

import { Fragment, type ReactNode } from "react";

import { Tag } from "../../atoms/Tag/Tag.tsx";
import { cn } from "../../styles/cn.ts";
import { CARD_FLAT, EYEBROW, META } from "../../styles/fragments.ts";
import type {
  DossierBlock,
  DossierChipGroup,
  DossierDef,
  DossierEntry,
  DossierLayoutKind,
  DossierSection,
} from "./dossier.ts";

const PERIOD_ONLY = /^\d{4}\.\d{2}\s*[–-]\s*[^·]+$/;
const DATE_LINE = /^\d{4}\.\d{2}(\.\d{2})?(\s*[–-]\s*(\d{4}\.\d{2}(\.\d{2})?|now|present|\u81f3\u4eca))?$/i;

function plainText(html: string): string {
  return html.replace(/<[^>]+>/g, "").trim();
}

function isPeriodLine(desc: string[]): boolean {
  const only = desc.length === 1 ? plainText(desc[0] ?? "") : "";
  return PERIOD_ONLY.test(only);
}

function isDateLine(desc: string): boolean {
  return DATE_LINE.test(plainText(desc));
}

interface DescSegment {
  date?: string;
  lines: string[];
}

function descSegments(desc: string[]): DescSegment[] {
  const out: DescSegment[] = [];
  for (const line of desc) {
    if (isDateLine(line)) {
      out.push({ date: plainText(line), lines: [] });
    } else {
      const last = out[out.length - 1];
      if (last) last.lines.push(line);
      else out.push({ lines: [line] });
    }
  }
  return out;
}

function JoinedLines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={`${i}-${line.slice(0, 12)}`}>
          {i > 0 ? <span className="mx-1.5 text-ink-3">·</span> : null}
          <span dangerouslySetInnerHTML={{ __html: line }} />
        </Fragment>
      ))}
    </>
  );
}

function FullSectionHead({ index, title, en }: { index?: string; title: string; en?: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 break-after-avoid">
      {index ? <span className={cn(META, "font-medium text-accent")}>{index}</span> : null}
      <h3 className="font-serif text-title text-ink">{title}</h3>
      {en ? <span className={cn(EYEBROW, "hidden @sm:inline")}>{en}</span> : null}
      <span aria-hidden="true" className="h-px min-w-8 flex-1 self-center bg-line" />
    </div>
  );
}

function CompactSectionHead({ index, title, en }: { index?: string; title: string; en?: string }) {
  return (
    <div className="break-after-avoid">
      {en ? <p className={EYEBROW}>{en}</p> : null}
      <div className={cn("flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5", en && "mt-1")}>
        {index ? <span className={cn(META, "font-medium text-accent")}>{index}</span> : null}
        <h3 className="font-serif text-subtitle text-ink">{title}</h3>
      </div>
    </div>
  );
}

function ProseRun({ html, renderProse }: { html: string; renderProse?: (html: string) => ReactNode }) {
  return (
    <div className="dossier-body">
      {renderProse ? renderProse(html) : <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />}
    </div>
  );
}

function ChipGroups({ groups, variant }: { groups: DossierChipGroup[]; variant: "pills" | "soft" | "columns" }) {
  const clean = groups.filter((g) => g.items.length > 0);
  if (clean.length === 0) return null;

  if (variant === "columns") {
    const cols =
      clean.length <= 1
        ? "grid-cols-1"
        : clean.length === 2
          ? "grid-cols-1 @sm:grid-cols-2"
          : clean.length === 3
            ? "grid-cols-1 @sm:grid-cols-2 @xl:grid-cols-3"
            : "grid-cols-1 @sm:grid-cols-2 @xl:grid-cols-4";
    return (
      <div className={cn("grid grid-cols-1 gap-x-8 gap-y-6", cols)}>
        {clean.map((group, gi) => (
          <div className="min-w-0 border-t border-line pt-3" key={`${group.label ?? "group"}-${gi}`}>
            {group.label ? (
              <p
                className="mb-2.5 font-serif text-body font-semibold text-ink dossier-inline"
                dangerouslySetInnerHTML={{ __html: group.label }}
              />
            ) : null}
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item, ii) => (
                <Tag className="max-w-full" key={`${item.slice(0, 12)}-${ii}`} size="sm">
                  <span className="dossier-inline" dangerouslySetInnerHTML={{ __html: item }} />
                </Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (clean.length === 1 && !clean[0]?.label) {
    const items = clean[0]?.items ?? [];
    return (
      <div className="flex flex-wrap gap-2">
        {items.map((item, ii) =>
          variant === "soft" ? (
            <Tag className="rounded-field bg-surface-2 text-ink" key={`${item.slice(0, 12)}-${ii}`} mono size="sm">
              <span className="dossier-inline" dangerouslySetInnerHTML={{ __html: item }} />
            </Tag>
          ) : (
            <Tag key={`${item.slice(0, 12)}-${ii}`} size="sm">
              <span className="dossier-inline" dangerouslySetInnerHTML={{ __html: item }} />
            </Tag>
          ),
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {clean.map((group, gi) => (
        <div key={`${group.label ?? "group"}-${gi}`}>
          {group.label ? (
            <p className={cn(META, "mb-2 dossier-inline")} dangerouslySetInnerHTML={{ __html: group.label }} />
          ) : null}
          <div className="flex flex-wrap gap-2">
            {group.items.map((item, ii) =>
              variant === "soft" ? (
                <Tag className="rounded-field bg-surface-2 text-ink" key={`${item.slice(0, 12)}-${ii}`} mono size="sm">
                  <span className="dossier-inline" dangerouslySetInnerHTML={{ __html: item }} />
                </Tag>
              ) : (
                <Tag key={`${item.slice(0, 12)}-${ii}`} size="sm">
                  <span className="dossier-inline" dangerouslySetInnerHTML={{ __html: item }} />
                </Tag>
              ),
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Term/description rows — three clean shapes:
 *  - `roles` (or single pure-period rows): role title left in serif semibold,
 *    mono period right on ONE row (multi-role companies stay aligned);
 *  - `ledger` rows: hairline-separated editorial rows — institution/term in
 *    serif semibold, secondary lines beside it and date flush end on one
 *    baseline; multi-date groups list dated items under the group title;
 *  - `grid` ledger: two-up reference blocks. */
function DefsView({ items, mode }: { items: DossierDef[]; mode: "roles" | "ledger" | "grid" }) {
  if (items.length === 0) return null;

  if (mode === "grid") {
    const cols = items.length >= 3 ? "grid-cols-1 @sm:grid-cols-2 @xl:grid-cols-3" : "grid-cols-1 @sm:grid-cols-2";
    return (
      <div className={cn("grid grid-cols-1 gap-x-8 gap-y-5", cols)}>
        {items.map((item, i) => {
          const segments = descSegments(item.desc);
          return (
            <dl className="min-w-0 break-inside-avoid" key={`${i}-${item.term.slice(0, 12)}`}>
              <dt
                className="dossier-inline text-sm font-semibold text-ink"
                dangerouslySetInnerHTML={{ __html: item.term }}
              />
              {segments.map((seg, si) => (
                <dd className="mt-0.5 text-sm text-ink-2 dossier-inline" key={`${si}-${seg.date ?? ""}`}>
                  {seg.date ? <span className={cn(META, "me-2 text-ink-2")}>{seg.date}</span> : null}
                  {seg.lines.length > 0 ? <JoinedLines lines={seg.lines} /> : null}
                </dd>
              ))}
            </dl>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-3", mode === "ledger" && "divide-y divide-line gap-0")}>
      {items.map((item, ii) => {
        if (isPeriodLine(item.desc)) {
          return (
            <dl className="min-w-0" key={`${ii}-${item.term.slice(0, 12)}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                <dt
                  className={cn(
                    "dossier-inline text-ink",
                    mode === "roles" ? "font-serif text-body font-semibold" : "text-sm font-medium",
                  )}
                  dangerouslySetInnerHTML={{ __html: item.term }}
                />
                <dd
                  className={cn(META, "shrink-0 tabular-nums text-ink-2")}
                  dangerouslySetInnerHTML={{ __html: item.desc[0] ?? "" }}
                />
              </div>
            </dl>
          );
        }
        const segments = descSegments(item.desc);
        if (segments.length <= 1) {
          const seg = segments[0] ?? { lines: item.desc };
          if (mode === "ledger") {
            return (
              <dl
                className="min-w-0 break-inside-avoid py-2.5 first:pt-0 last:pb-0"
                key={`${ii}-${item.term.slice(0, 12)}`}
              >
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5">
                  <dt
                    className="dossier-inline shrink-0 font-serif text-body font-semibold text-ink"
                    dangerouslySetInnerHTML={{ __html: item.term }}
                  />
                  {seg.lines.length > 0 ? (
                    <dd className="dossier-inline min-w-0 flex-1 text-sm text-ink-2">
                      <JoinedLines lines={seg.lines} />
                    </dd>
                  ) : null}
                  {seg.date ? (
                    <dd className={cn(META, "ms-auto shrink-0 tabular-nums text-ink-2")}>{seg.date}</dd>
                  ) : null}
                </div>
              </dl>
            );
          }
          return (
            <dl className="min-w-0" key={`${ii}-${item.term.slice(0, 12)}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <dt
                  className="dossier-inline font-serif text-body font-semibold text-ink"
                  dangerouslySetInnerHTML={{ __html: item.term }}
                />
                {seg.date ? <dd className={cn(META, "shrink-0 tabular-nums text-ink-2")}>{seg.date}</dd> : null}
              </div>
              {seg.lines.length > 0 ? (
                <dd className="dossier-inline mt-0.5 text-sm text-ink-2">
                  <JoinedLines lines={seg.lines} />
                </dd>
              ) : null}
            </dl>
          );
        }
        return (
          <div
            className={cn("min-w-0", mode === "ledger" && "py-2.5 first:pt-0 last:pb-0")}
            key={`${ii}-${item.term.slice(0, 12)}`}
          >
            <p
              className="mb-2 font-serif text-body font-semibold text-ink dossier-inline"
              dangerouslySetInnerHTML={{ __html: item.term }}
            />
            <dl className="flex flex-col gap-1.5">
              {segments.map((seg, si) => (
                <div
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5"
                  key={`${si}-${seg.date ?? ""}`}
                >
                  <dt className="dossier-inline min-w-0 text-sm text-ink">
                    <JoinedLines lines={seg.lines} />
                  </dt>
                  {seg.date ? <dd className={cn(META, "shrink-0 tabular-nums text-ink-2")}>{seg.date}</dd> : null}
                </div>
              ))}
            </dl>
          </div>
        );
      })}
    </div>
  );
}

interface BlockGroup {
  key: number;
  role?: DossierBlock;
  body: DossierBlock[];
}

/** Pair each pure-period role header with the prose/chip runs that belong to
 *  it so spacing expresses hierarchy (title close to its bullets, breathing
 *  room between roles) instead of uniform gaps + heavy cross rules. */
function groupBlocks(blocks: DossierBlock[]): BlockGroup[] {
  const groups: BlockGroup[] = [];
  blocks.forEach((block, i) => {
    const isRole =
      block.kind === "defs" && block.items.length > 0 && block.items.every((item) => isPeriodLine(item.desc));
    if (isRole) {
      groups.push({ key: i, role: block, body: [] });
      return;
    }
    const last = groups[groups.length - 1];
    if (last?.role && block.kind !== "defs") {
      last.body.push(block);
    } else {
      groups.push({ key: i, body: [block] });
    }
  });
  return groups;
}

function BlockRuns({ blocks, renderProse }: { blocks: DossierBlock[]; renderProse?: (html: string) => ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      {blocks.map((block, i) => {
        if (block.kind === "prose") return <ProseRun html={block.html} key={i} renderProse={renderProse} />;
        if (block.kind === "chips") return <ChipGroups groups={block.groups} key={i} variant="pills" />;
        return <DefsView items={block.items} key={i} mode="ledger" />;
      })}
    </div>
  );
}

function BlocksFlow({ blocks, renderProse }: { blocks: DossierBlock[]; renderProse?: (html: string) => ReactNode }) {
  if (blocks.length === 0) return null;
  const groups = groupBlocks(blocks);
  if (!groups.some((g) => g.role)) {
    return <BlockRuns blocks={blocks} renderProse={renderProse} />;
  }
  return (
    <div className="flex flex-col gap-5">
      {groups.map((group) =>
        group.role ? (
          <div className="min-w-0" key={group.key}>
            <div className="break-after-avoid">
              {group.role.kind === "defs" ? <DefsView items={group.role.items} mode="roles" /> : null}
            </div>
            {group.body.length > 0 ? (
              <div className="mt-2">
                <BlockRuns blocks={group.body} renderProse={renderProse} />
              </div>
            ) : null}
          </div>
        ) : (
          <BlockRuns blocks={group.body} key={group.key} renderProse={renderProse} />
        ),
      )}
    </div>
  );
}

function EntryHeader({ entry }: { entry: DossierEntry }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 break-after-avoid">
      <h4
        className="font-serif text-subtitle text-ink dossier-inline"
        dangerouslySetInnerHTML={{ __html: entry.title }}
      />
      {entry.period ? <span className={cn(META, "shrink-0 tabular-nums text-ink-2")}>{entry.period}</span> : null}
    </div>
  );
}

function EntriesView({
  entries,
  variant,
  autoGrid = false,
  renderProse,
}: {
  entries: DossierEntry[];
  variant: "rail" | "inline" | "grid" | "list" | "compact";
  autoGrid?: boolean;
  renderProse?: (html: string) => ReactNode;
}) {
  if (entries.length === 0) return null;

  if (variant === "rail") {
    return (
      <ul className="flex flex-col gap-8 @lg:gap-10">
        {entries.map((entry, i) => (
          <li className="min-w-0" key={`${i}-${entry.title.slice(0, 12)}`}>
            <div className="flex flex-col gap-2 @md:flex-row @md:gap-5 @lg:gap-6">
              {entry.period ? (
                <div className="shrink-0 @md:w-28 @md:pt-1 @lg:w-32">
                  <span className={cn(META, "font-medium tabular-nums text-ink-2")}>{entry.period}</span>
                </div>
              ) : null}
              <div
                className={cn(
                  "relative min-w-0 flex-1",
                  entry.period && "@md:border-s @md:border-line @md:ps-5 @lg:ps-6",
                )}
              >
                {entry.period ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 -start-1 hidden size-2 rounded-full bg-accent-strong @md:block"
                  />
                ) : null}
                <h4
                  className="font-serif text-subtitle text-ink dossier-inline"
                  dangerouslySetInnerHTML={{ __html: entry.title }}
                />
                {entry.context ? (
                  <p
                    className="mt-1 text-sm font-medium text-ink-2 dossier-inline"
                    dangerouslySetInnerHTML={{ __html: entry.context }}
                  />
                ) : null}
                {entry.blocks.length > 0 ? (
                  <div className="mt-3">
                    <BlocksFlow blocks={entry.blocks} renderProse={renderProse} />
                  </div>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ul>
    );
  }

  if (variant === "grid" || variant === "compact" || variant === "list") {
    const cols =
      variant === "list"
        ? "grid-cols-1"
        : variant === "compact"
          ? "grid-cols-1 @sm:grid-cols-2 @xl:grid-cols-3"
          : "grid-cols-1 @md:grid-cols-2";
    if (variant === "compact") {
      return (
        <ul className={cn("grid grid-cols-1 gap-4 @md:gap-5", cols)}>
          {entries.map((entry, i) => (
            <li
              className={cn(CARD_FLAT, "flex min-w-0 flex-col p-5 break-inside-avoid")}
              key={`${i}-${entry.title.slice(0, 12)}`}
            >
              <div className="flex items-center justify-between gap-x-3 break-after-avoid">
                <span className={cn(META, "font-medium text-accent")}>{String(i + 1).padStart(2, "0")}</span>
                {entry.period ? (
                  <span className={cn(META, "shrink-0 tabular-nums text-ink-2")}>{entry.period}</span>
                ) : null}
              </div>
              <h4
                className="mt-2 font-serif text-subtitle text-ink dossier-inline"
                dangerouslySetInnerHTML={{ __html: entry.title }}
              />
              {entry.context ? (
                <p
                  className="mt-1 text-sm text-ink-2 dossier-inline"
                  dangerouslySetInnerHTML={{ __html: entry.context }}
                />
              ) : null}
              {entry.blocks.length > 0 ? (
                <div className="mt-3">
                  <BlocksFlow blocks={entry.blocks} renderProse={renderProse} />
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      );
    }
    // `grid` and `list` ride open hairline columns (same editorial grammar as
    // chip columns) rather than nested boxes on the cotton sheet
    return (
      <ul className={cn("grid grid-cols-1 gap-x-8 gap-y-6", cols)}>
        {entries.map((entry, i) => (
          <li className="min-w-0 border-t border-line pt-4 break-inside-avoid" key={`${i}-${entry.title.slice(0, 12)}`}>
            <div className="flex items-center justify-between gap-x-3 break-after-avoid">
              <span className={cn(META, "font-medium text-accent")}>{String(i + 1).padStart(2, "0")}</span>
              {entry.period ? (
                <span className={cn(META, "shrink-0 tabular-nums text-ink-2")}>{entry.period}</span>
              ) : null}
            </div>
            <h4
              className="mt-2 font-serif text-subtitle text-ink dossier-inline"
              dangerouslySetInnerHTML={{ __html: entry.title }}
            />
            {entry.context ? (
              <p
                className="mt-1 text-sm text-ink-2 dossier-inline"
                dangerouslySetInnerHTML={{ __html: entry.context }}
              />
            ) : null}
            {entry.blocks.length > 0 ? (
              <div className="mt-2.5">
                <BlocksFlow blocks={entry.blocks} renderProse={renderProse} />
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    );
  }

  // `inline` (classic title-left / period-right entries) and unboxed auto flow
  return (
    <ul className={cn(autoGrid ? "grid grid-cols-1 gap-x-10 gap-y-6 @md:grid-cols-2" : "flex flex-col gap-6")}>
      {entries.map((entry, i) => (
        <li className="flex min-w-0 flex-col break-inside-avoid" key={`${i}-${entry.title.slice(0, 12)}`}>
          <EntryHeader entry={entry} />
          {entry.context ? (
            <p className="mt-1 text-sm text-ink-2 dossier-inline" dangerouslySetInnerHTML={{ __html: entry.context }} />
          ) : null}
          {entry.blocks.length > 0 ? (
            <div className="mt-2.5">
              <BlocksFlow blocks={entry.blocks} renderProse={renderProse} />
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

interface SectionLayoutProps {
  section: DossierSection;
  layout?: DossierLayoutKind;
  variant?: string;
  index?: string;
  header: "full" | "compact";
  autoGrid?: boolean;
  renderProse?: (html: string) => ReactNode;
}

/** One resume MD section rendered with its own chosen layout. */
export function DossierSectionLayout({
  section,
  layout,
  variant,
  index,
  header,
  autoGrid = false,
  renderProse,
}: SectionLayoutProps) {
  const head =
    header === "full" ? (
      <FullSectionHead en={section.en} index={index} title={section.title} />
    ) : (
      <CompactSectionHead en={section.en} index={index} title={section.title} />
    );

  let body: ReactNode;
  if (!layout) {
    body = (
      <>
        <BlocksFlow blocks={section.blocks} renderProse={renderProse} />
        {section.entries.length > 0 ? (
          <div className={section.blocks.length > 0 ? "mt-5" : undefined}>
            <EntriesView autoGrid={autoGrid} entries={section.entries} renderProse={renderProse} variant="inline" />
          </div>
        ) : null}
      </>
    );
  } else if (layout === "prose") {
    const html = section.bodyHtml ?? section.blocks.map((block) => (block.kind === "prose" ? block.html : "")).join("");
    body = (
      <div className={cn("dossier-body", variant === "columns" && "@md:columns-2 @md:gap-10")}>
        {renderProse ? renderProse(html) : <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />}
      </div>
    );
  } else if (layout === "quote") {
    const html = section.bodyHtml ?? section.blocks.map((block) => (block.kind === "prose" ? block.html : "")).join("");
    body = (
      <div
        className={cn(
          "dossier-quote",
          variant === "bar"
            ? "border-s-2 border-accent-strong ps-4"
            : "rounded-field border-s-2 border-accent-strong bg-accent-soft px-5 py-4",
        )}
      >
        {renderProse ? renderProse(html) : <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />}
      </div>
    );
  } else if (layout === "cards") {
    body = (
      <>
        <BlocksFlow blocks={section.blocks} renderProse={renderProse} />
        <div className={section.blocks.length > 0 ? "mt-4" : undefined}>
          <EntriesView
            entries={section.entries}
            renderProse={renderProse}
            variant={variant === "list" || variant === "compact" ? variant : "grid"}
          />
        </div>
      </>
    );
  } else if (layout === "timeline") {
    body = (
      <>
        <BlocksFlow blocks={section.blocks} renderProse={renderProse} />
        <div className={section.blocks.length > 0 ? "mt-4" : undefined}>
          <EntriesView
            entries={section.entries}
            renderProse={renderProse}
            variant={variant === "inline" ? "inline" : "rail"}
          />
        </div>
      </>
    );
  } else if (layout === "chips") {
    const groups = section.blocks.flatMap((block) => (block.kind === "chips" ? block.groups : []));
    const chipVariant = variant === "soft" || variant === "columns" ? variant : "pills";
    body = (
      <div className="flex flex-col gap-5">
        <ChipGroups groups={groups} variant={chipVariant} />
        <BlocksFlow blocks={section.blocks.filter((block) => block.kind !== "chips")} renderProse={renderProse} />
      </div>
    );
  } else {
    // ledger
    const items = section.blocks.flatMap((block) => (block.kind === "defs" ? block.items : []));
    const nonDefs = section.blocks.filter((block) => block.kind !== "defs");
    body = (
      <div className="flex flex-col gap-5">
        <DefsView items={items} mode={variant === "grid" ? "grid" : "ledger"} />
        <BlocksFlow blocks={nonDefs} renderProse={renderProse} />
      </div>
    );
  }

  return (
    <div className="min-w-0">
      {head}
      <div className={header === "compact" ? "mt-3" : undefined}>{body}</div>
    </div>
  );
}
