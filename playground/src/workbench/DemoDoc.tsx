// Workbench component detail documentation shell. Playground is the only required
// section; every other section renders only when data/examples supply it. Sections
// render inside hash-safe deep-link anchors (#/<route>?section=<id>), never bare #hash.

import { usePageNav } from "@hezhijie0327/zjdesign/layout";
import { CARD_TITLE, CARD_TITLE_SM, cn } from "@hezhijie0327/zjdesign/styles";
import { type ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { collectDocDomains, DocCatalogProvider, useT } from "../lib/i18n.tsx";
import { CodePreview } from "./CodePreview.tsx";
import { DemoDocToc, type DemoDocTocItem } from "./DemoDocToc.tsx";
import { demoDocSectionHref, instantScrollToSection, resolveDocSectionFromHash } from "./demoDocSection.ts";
import {
  DEMO_DOC_SECTION_ORDER,
  DEMO_DOC_SECTION_TITLE_KEYS,
  type DemoDocData,
  type DemoDocExample,
  type DemoDocSectionId,
} from "./demoDocTypes.ts";

export interface DemoDocProps {
  data: DemoDocData;
  /** The component's live Workbench — required and rendered once inside Playground. */
  playground: ReactNode;
  examples?: readonly DemoDocExample[];
  /** Test/story override for cold-load section; defaults to reading window.location.hash. */
  initialSection?: DemoDocSectionId | null;
  className?: string;
}

function SectionHeading({ id }: { id: DemoDocSectionId }) {
  const { t } = useT();
  return <h2 className={cn(CARD_TITLE, "mb-4 text-ink")}>{t(DEMO_DOC_SECTION_TITLE_KEYS[id])}</h2>;
}

function DocSection({ id, children, className }: { id: DemoDocSectionId; children: ReactNode; className?: string }) {
  return (
    <section
      className={cn("outline-none", className)}
      data-doc-section={id}
      id={id}
      style={{ scrollMarginTop: "10rem" }}
      tabIndex={-1}
    >
      <SectionHeading id={id} />
      {children}
    </section>
  );
}

export function DemoDoc({ data, playground, examples, initialSection, className }: DemoDocProps) {
  const domains = useMemo(
    () =>
      collectDocDomains(
        data,
        examples?.map((ex) => [ex.titleKey, ex.rationaleKey]),
      ),
    [data, examples],
  );
  return (
    <DocCatalogProvider domains={domains}>
      <DemoDocBody
        className={className}
        data={data}
        examples={examples}
        initialSection={initialSection}
        playground={playground}
      />
    </DocCatalogProvider>
  );
}

function DemoDocBody({ data, playground, examples, initialSection, className }: DemoDocProps) {
  const { t } = useT();

  const availableIds = useMemo<DemoDocSectionId[]>(() => {
    const has: Record<DemoDocSectionId, boolean> = {
      overview: Boolean(data.overview),
      playground: true,
      examples: Boolean(examples && examples.length > 0),
      api: Boolean(data.api),
      behavior: Boolean(data.behavior && data.behavior.length > 0),
      materials: Boolean(data.materials),
      related: Boolean((data.related && data.related.length > 0) || data.sourcePath),
    };
    return DEMO_DOC_SECTION_ORDER.filter((id) => has[id]);
  }, [data, examples]);

  const [activeId, setActiveId] = useState<string | null>(
    () =>
      initialSection ??
      (typeof window !== "undefined" ? resolveDocSectionFromHash(window.location.hash, availableIds) : null),
  );

  // Bounded cold lazy-mount alignment passes (do NOT rely on App's single 60ms timer,
  // which fires before lazy demo chunks or font swaps settle). Cancelled on unmount.
  useEffect(() => {
    let timers: number[] = [];
    const clearPasses = () => {
      for (const timer of timers) window.clearTimeout(timer);
      timers = [];
    };
    const schedulePasses = () => {
      clearPasses();
      const target =
        initialSection ??
        (typeof window !== "undefined" ? resolveDocSectionFromHash(window.location.hash, availableIds) : null);
      if (!target) return;
      // Passes at 60/180/420ms: cover App's own 60ms jump and post-chunk/font layout shifts.
      timers = [60, 180, 420].map((ms) => window.setTimeout(() => instantScrollToSection(target), ms));
    };

    schedulePasses();
    const onHashChange = () => {
      const next = typeof window !== "undefined" ? resolveDocSectionFromHash(window.location.hash, availableIds) : null;
      setActiveId(next);
      schedulePasses();
    };
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      clearPasses();
    };
  }, [initialSection, availableIds]);

  const nav = usePageNav();
  const registerRail = nav?.registerRail;
  const setTocItems = nav?.setTocItems;
  const setTocOnSelect = nav?.setTocOnSelect;
  const railOpen = nav?.railOpen ?? true;
  const tocItems: DemoDocTocItem[] = useMemo(
    () =>
      availableIds.map((id) => ({
        id,
        label: t(DEMO_DOC_SECTION_TITLE_KEYS[id]),
        href: demoDocSectionHref(data.routeKey, id),
      })),
    [availableIds, data.routeKey, t],
  );

  const handleDockSelect = useCallback(
    (id: string) => {
      const item = tocItems.find((i) => i.id === id);
      if (!item) return;
      instantScrollToSection(item.id);
      const target = document.getElementById(item.id);
      if (target) {
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
      window.history.replaceState(null, "", item.href);
      setActiveId(id);
    },
    [tocItems],
  );

  useEffect(() => {
    if (!registerRail || tocItems.length === 0) return;
    return registerRail();
  }, [registerRail, tocItems.length]);

  useEffect(() => {
    if (tocItems.length === 0 || !setTocItems || !setTocOnSelect) return;
    setTocItems(tocItems.map(({ id, label, href }) => ({ id, text: label, href, depth: 2 as const })));
    setTocOnSelect(handleDockSelect);
    return () => {
      setTocItems(null);
      setTocOnSelect(undefined);
    };
  }, [tocItems, handleDockSelect, setTocItems, setTocOnSelect]);

  return (
    <div
      className={cn(
        "flex min-w-0 flex-col",
        railOpen && "lg:grid lg:grid-cols-[minmax(0,1fr)_11rem] lg:items-start lg:gap-6",
        className,
      )}
      data-demo-doc=""
    >
      {railOpen ? (
        <DemoDocToc
          activeId={activeId}
          className="hidden min-w-0 lg:col-start-2 lg:row-start-1 lg:sticky lg:top-28 lg:block lg:self-start"
          items={tocItems}
          label={t("workbench.docTocLabel")}
          onNavigate={setActiveId}
        />
      ) : null}

      <div className="min-w-0 space-y-10 lg:col-start-1 lg:row-start-1">
        {data.overview ? (
          <DocSection id="overview">
            <p className="max-w-3xl text-sm leading-relaxed text-ink-2 break-words">{t(data.overview.whenToUseKey)}</p>
            <ul className="mt-4 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2">
              {data.overview.variantGuide.map((item) => (
                <li className="min-w-0 rounded-field border border-line bg-surface p-3.5" key={item.label}>
                  <code className="font-mono text-xs font-semibold text-accent">{item.label}</code>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-2 break-words">{t(item.noteKey)}</p>
                </li>
              ))}
            </ul>
          </DocSection>
        ) : null}

        <DocSection id="playground">{playground}</DocSection>

        {examples && examples.length > 0 ? (
          <DocSection id="examples">
            <div className="grid grid-cols-1 gap-5 2xl:grid-cols-2">
              {examples.map((example) => (
                <article
                  className="min-w-0 rounded-card border border-line bg-surface p-4 paper-optics shadow-card sm:p-5"
                  data-doc-example={example.id}
                  key={example.id}
                >
                  <h3 className={cn(CARD_TITLE_SM, "text-ink")}>{t(example.titleKey)}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-2 break-words">{t(example.rationaleKey)}</p>
                  <div
                    className="my-4 rounded-field border border-line bg-paper p-4 paper-optics"
                    data-doc-example-stage={example.id}
                  >
                    {example.specimen}
                  </div>
                  <CodePreview code={example.code} filename={example.filename} lang="tsx" />
                </article>
              ))}
            </div>
          </DocSection>
        ) : null}

        {data.api ? (
          <DocSection id="api">
            <ul className="m-0 list-none space-y-3 p-0">
              {data.api.props.map((prop) => (
                <li
                  className="min-w-0 rounded-field border border-line bg-surface p-3.5 sm:p-4"
                  data-doc-prop={prop.name}
                  key={prop.name}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <code className="font-mono text-sm font-semibold text-ink">{prop.name}</code>
                      {prop.required ? (
                        <span className="rounded-xs bg-danger-soft px-1.5 py-0.5 text-xs text-danger">
                          {t("workbench.docRequired")}
                        </span>
                      ) : null}
                    </div>
                    <span className="text-xs text-ink-3">
                      {t("workbench.docDefaultLabel")} <code className="font-mono text-ink-2">{prop.defaultValue}</code>
                    </span>
                  </div>
                  <p className="mt-2 flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-xs text-ink-3">
                    <span>{t("workbench.docTypeLabel")}</span>
                    <code className="font-mono text-xs text-accent break-all">{prop.type}</code>
                  </p>
                  {prop.typeDetail ? (
                    <code className="mt-1 block font-mono text-xs text-ink-3 break-all">{prop.typeDetail}</code>
                  ) : null}
                  <p className="mt-2 text-xs leading-relaxed text-ink-2 sm:text-sm break-words">{t(prop.noteKey)}</p>
                </li>
              ))}
            </ul>

            {data.api.types && data.api.types.length > 0 ? (
              <div className="mt-6">
                <h3 className={cn(CARD_TITLE_SM, "mb-3 text-ink")}>{t("workbench.docTypesTitle")}</h3>
                <ul className="m-0 list-none space-y-2 p-0">
                  {data.api.types.map((typeDoc) => (
                    <li
                      className="min-w-0 rounded-field border border-line bg-surface-2/30 p-3"
                      data-doc-type={typeDoc.name}
                      key={typeDoc.name}
                    >
                      <code className="font-mono text-xs font-semibold text-ink">{typeDoc.name}</code>
                      <code className="mt-1 block font-mono text-xs text-ink-2 break-all">{typeDoc.definition}</code>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {data.api.inheritanceKeys && data.api.inheritanceKeys.length > 0 ? (
              <div className="mt-6">
                <h3 className={cn(CARD_TITLE_SM, "mb-3 text-ink")}>{t("workbench.docInheritanceTitle")}</h3>
                <ul className="m-0 list-disc space-y-2 ps-5 text-xs leading-relaxed text-ink-2 sm:text-sm break-words">
                  {data.api.inheritanceKeys.map((key) => (
                    <li key={key}>{t(key)}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </DocSection>
        ) : null}

        {data.behavior && data.behavior.length > 0 ? (
          <DocSection id="behavior">
            <ul className="m-0 list-disc space-y-2.5 ps-5 text-xs leading-relaxed text-ink-2 sm:text-sm break-words">
              {data.behavior.map((key) => (
                <li key={key}>{t(key)}</li>
              ))}
            </ul>
          </DocSection>
        ) : null}

        {data.materials ? (
          <DocSection id="materials">
            <p className="mb-4 max-w-3xl text-sm leading-relaxed text-ink-2 break-words">
              {t(data.materials.summaryKey)}
            </p>
            <ul className="m-0 list-none space-y-3 p-0">
              {data.materials.items.map((item) => (
                <li className="min-w-0 rounded-field border border-line bg-surface p-3.5" key={item.label}>
                  <span className="font-mono text-xs font-semibold text-ink">{item.label}</span>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-2 sm:text-sm break-words">{t(item.noteKey)}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-field border border-line bg-surface-2/30 p-3.5">
              <p className="text-xs font-medium text-ink-2">{t("workbench.docFragmentsLabel")}</p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {data.materials.fragments.map((fragment) => (
                  <code
                    className="rounded-xs bg-surface px-2 py-0.5 font-mono text-xs text-accent break-all"
                    key={fragment}
                  >
                    {fragment}
                  </code>
                ))}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-3">{t(data.materials.fragmentsNoteKey)}</p>
            </div>
          </DocSection>
        ) : null}

        {(data.related && data.related.length > 0) || data.sourcePath ? (
          <DocSection id="related">
            {data.related && data.related.length > 0 ? (
              <ul className="m-0 list-none space-y-3 p-0">
                {data.related.map((item) => (
                  <li
                    className="min-w-0 rounded-field border border-line bg-surface p-3.5"
                    data-doc-related={item.route}
                    key={item.route}
                  >
                    <a className="font-medium text-accent hover:underline" href={`#/${item.route}`}>
                      {item.label}
                    </a>
                    <p className="mt-1 text-xs leading-relaxed text-ink-2 sm:text-sm break-words">{t(item.noteKey)}</p>
                  </li>
                ))}
              </ul>
            ) : null}
            {data.sourcePath ? (
              <p className="mt-4 text-xs text-ink-3">
                <span>{t("workbench.docSourceLabel")}: </span>
                <code className="font-mono text-ink-2 break-all" data-doc-source-path="">
                  {data.sourcePath}
                </code>
              </p>
            ) : null}
          </DocSection>
        ) : null}
      </div>
    </div>
  );
}
