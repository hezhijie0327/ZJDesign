// Skills & Guides reference page (#/skills/docs): a documentation reading
// experience — agent prompt + workflow, rendered/raw guides, real repo SKILL.md
// skills with lazy preview, machine-doc reader and all 267 static .md references.

import { Badge, BareLink, Button, CopyButton, IconButton, Input, Segmented, Skeleton } from "@hezhijie0327/zjdesign";
import { cn } from "@hezhijie0327/zjdesign/styles";
import { ArrowUpRight, ExternalLink, Search, Sparkles, X } from "lucide-react";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { AGENT_DOCS, REPO_SKILLS, type RepoSkill } from "../lib/agentSkills.ts";
import { FLAT_DEMOS } from "../lib/demos.ts";
import { RefSection, scrollToDocsSection } from "../lib/docsOutline.tsx";
import { BASE_EN } from "../lib/i18n/baseEn.ts";
import { BASE_ZH } from "../lib/i18n/baseZh.ts";
import { useT } from "../lib/i18n.tsx";
import {
  CATEGORY_ORDER,
  getCategoryLabelKey,
  getRouteCategory,
  getRouteTags,
  TASK_CATEGORIES,
  type TaskCategoryId,
} from "../lib/taxonomy.ts";

const LazyMarkdown = lazy(() => import("@hezhijie0327/zjdesign/markdown").then((m) => ({ default: m.Markdown })));

const DOC_CACHE = new Map<string, string>();

/** Fetch a markdown artifact lazily with module-level caching; safe on unmount and network failure. */
function useMarkdownDocument(path: string | null, enabled = true): { text: string | null; failed: boolean } {
  const [result, setResult] = useState<{
    path: string | null;
    text: string | null;
    failed: boolean;
  }>({ path: null, text: null, failed: false });

  useEffect(() => {
    if (!path || !enabled) return;
    const hit = DOC_CACHE.get(path);
    if (hit !== undefined) {
      setResult({ path, text: hit, failed: false });
      return;
    }
    let alive = true;
    fetch(path)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.text();
      })
      .then((body) => {
        if (alive) {
          DOC_CACHE.set(path, body);
          setResult({ path, text: body, failed: false });
        }
      })
      .catch(() => {
        if (alive) setResult({ path, text: null, failed: true });
      });
    return () => {
      alive = false;
    };
  }, [path, enabled]);

  const current = path !== null && result.path === path ? result : null;
  const cachedText = path ? DOC_CACHE.get(path) : undefined;
  return { text: current?.text ?? cachedText ?? null, failed: current?.failed ?? false };
}

function cleanMarkdownForPreview(raw: string, stripTitle = true): string {
  const withoutFrontmatter = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
  return stripTitle ? withoutFrontmatter.replace(/^\s*# [^\n]*\n+/, "") : withoutFrontmatter;
}

function defaultModeForPath(path: string): "preview" | "raw" {
  return path === "/skills.md" || path === "/llms.txt" ? "raw" : "preview";
}

function MarkdownSkeleton() {
  return (
    <div aria-busy="true" className="space-y-3">
      <Skeleton className="h-4 w-48 max-w-2/3 rounded" />
      <Skeleton className="h-24 w-full rounded-field" />
      <Skeleton className="h-32 w-full rounded-field" />
    </div>
  );
}

function DocBody({
  text,
  failed,
  mode,
  maxHeightClass = "max-h-[36rem]",
  stripTitle = true,
}: {
  text: string | null;
  failed: boolean;
  mode: "preview" | "raw";
  maxHeightClass?: string;
  stripTitle?: boolean;
}) {
  const { t } = useT();
  if (failed) {
    return <p className="rounded-field bg-danger-soft p-3 text-xs text-danger">{t("skillsPage.loadFailed")}</p>;
  }
  if (text === null) {
    return (
      <div className="rounded-card border border-line bg-paper p-4 sm:p-5">
        <MarkdownSkeleton />
      </div>
    );
  }
  if (mode === "raw") {
    return (
      <pre
        className={cn(
          maxHeightClass,
          "m-0 min-w-0 overflow-auto rounded-card border border-line bg-code-bg p-4 font-mono text-xs leading-relaxed text-code-fg sm:p-5",
        )}
      >
        {text}
      </pre>
    );
  }
  return (
    <div
      className={cn(
        maxHeightClass,
        "min-w-0 overflow-auto rounded-card border border-line bg-paper p-4 paper-optics sm:p-6",
      )}
    >
      <Suspense fallback={<MarkdownSkeleton />}>
        <LazyMarkdown>{cleanMarkdownForPreview(text, stripTitle)}</LazyMarkdown>
      </Suspense>
    </div>
  );
}

function ModeControls({
  mode,
  onModeChange,
  copyValue,
  rawHref,
}: {
  mode: "preview" | "raw";
  onModeChange: (next: "preview" | "raw") => void;
  copyValue: string;
  rawHref: string;
}) {
  const { t } = useT();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Segmented
        label={t("docs.previewMode")}
        onChange={(v) => onModeChange(v === "raw" ? "raw" : "preview")}
        options={[
          { value: "preview", label: t("docs.previewMode") },
          { value: "raw", label: t("docs.rawMode") },
        ]}
        size="sm"
        value={mode}
      />
      <CopyButton label={t("label.copy")} value={copyValue} variant="icon" />
      <BareLink
        ariaLabel={t("docs.openRaw")}
        className="inline-flex size-8 items-center justify-center rounded-field text-ink-3 transition-colors hover:bg-surface-2 hover:text-accent"
        href={rawHref}
        rel="noreferrer"
        target="_blank"
        title={t("docs.openRaw")}
      >
        <ExternalLink aria-hidden="true" className="size-4" />
      </BareLink>
    </div>
  );
}

const GUIDE_DEFS = [
  {
    path: "/skills/design-tokens.md",
    title: "Design Tokens, Materials and Fragments",
  },
  {
    path: "/skills/setup-and-styling.md",
    title: "Consumer Setup, Subpaths and Styling",
  },
] as const;

function GuidePanel({ path, title }: { path: string; title: string }) {
  const { text, failed } = useMarkdownDocument(path);
  const [mode, setMode] = useState<"preview" | "raw">("preview");
  return (
    <article className="min-w-0 overflow-hidden rounded-card border border-line bg-paper shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/70 bg-surface px-4 py-3">
        <div className="min-w-0">
          <h3 className="font-serif text-base font-semibold text-ink">{title}</h3>
          <p className="font-mono text-micro text-ink-3">{path}</p>
        </div>
        <ModeControls copyValue={text ?? ""} mode={mode} onModeChange={setMode} rawHref={path} />
      </div>
      <div className="p-4 sm:p-5">
        <DocBody maxHeightClass="max-h-[42rem]" mode={mode} text={text} failed={failed} />
      </div>
    </article>
  );
}

function SkillCard({ skill }: { skill: RepoSkill }) {
  const { t } = useT();
  const Icon = skill.Icon;
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"preview" | "raw">("preview");
  const { text, failed } = useMarkdownDocument(skill.rawPath, open);
  const shortKey = skill.name === "zj-brand-deck" ? "landing.skills.deckShort" : "landing.skills.faviconShort";
  const summaryKey = skill.name === "zj-brand-deck" ? "landing.skills.deckSummary" : "landing.skills.faviconSummary";

  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-card border border-line bg-paper p-4 paper-optics shadow-card sm:p-5">
      <div className="flex min-w-0 items-start gap-3">
        <span
          className="grid size-10 shrink-0 place-items-center rounded-field bg-accent-soft text-accent"
          aria-hidden="true"
        >
          <Icon className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-sm font-semibold text-ink">{skill.name}</span>
            <Badge tone="accent" variant="soft">
              SKILL.md
            </Badge>
          </div>
          <p className="mt-1 text-xs font-medium text-ink-2">{t(shortKey)}</p>
        </div>
      </div>
      <p className="text-xs leading-relaxed text-ink-2">{t(summaryKey)}</p>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1 text-xs">
        <Button
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          size="xs"
          variant={open ? "primary" : "outline"}
        >
          {open ? t("skillsPage.hidePreview") : t("skillsPage.previewSkill")}
        </Button>
        <BareLink
          className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
          href={skill.liveHref}
        >
          {t("landing.skills.liveDemo")}
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </BareLink>
        <BareLink
          className="inline-flex items-center gap-1 text-ink-2 hover:text-accent"
          href={skill.rawPath}
          rel="noreferrer"
          target="_blank"
        >
          {t("skillsPage.rawMd")}
          <ExternalLink aria-hidden="true" className="size-3" />
        </BareLink>
        <BareLink
          ariaLabel={`${skill.name} GitHub`}
          className="inline-flex items-center gap-1 text-ink-2 hover:text-accent"
          href={skill.repoUrl}
          rel="noreferrer"
          target="_blank"
        >
          GitHub
          <ExternalLink aria-hidden="true" className="size-3" />
        </BareLink>
      </div>
      {open ? (
        <div className="space-y-2.5 border-t border-line/70 pt-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-micro text-ink-3">{skill.rawPath}</span>
            <ModeControls copyValue={text ?? ""} mode={mode} onModeChange={setMode} rawHref={skill.rawPath} />
          </div>
          <p className="text-micro text-ink-3">{t("skillsPage.skillFilesNote")}</p>
          <DocBody maxHeightClass="max-h-96" mode={mode} stripTitle={false} text={text} failed={failed} />
        </div>
      ) : null}
    </article>
  );
}

const INDEX_ITEMS = FLAT_DEMOS.map(({ entry, route }) => ({
  route,
  entry,
  category: getRouteCategory(route) ?? "general",
  path: `/skills/${route}.md`,
}));

export function SkillsDocsDemo() {
  const { t } = useT();
  const [readerPath, setReaderPath] = useState<string>(AGENT_DOCS[0]!.path);
  const [readerMode, setReaderMode] = useState<"preview" | "raw">(() => defaultModeForPath(AGENT_DOCS[0]!.path));
  const { text: readerText, failed: readerFailed } = useMarkdownDocument(readerPath);

  const [indexQuery, setIndexQuery] = useState("");
  const [indexCategory, setIndexCategory] = useState<TaskCategoryId | null>(null);
  const [showAllIndex, setShowAllIndex] = useState(false);

  const origin =
    typeof window !== "undefined" && window.location.origin.startsWith("http") ? window.location.origin : "";
  const promptText = `Read ${origin}/skills.md and use it when building UI with @hezhijie0327/zjdesign. Fetch each linked /skills/<group>/<demo>.md reference before writing code, and follow its tokens, fragments and material rules.`;
  const installCmd = "pnpm add --save-exact @hezhijie0327/zjdesign";

  const openInReader = (path: string) => {
    setReaderPath(path);
    setReaderMode(defaultModeForPath(path));
    window.setTimeout(() => scrollToDocsSection("skill-reader"), 0);
  };

  const endpointCards = [
    { path: "/skills.md", label: "/skills.md", descKey: "skillsPage.epSkillsMd" as const },
    { path: "/llms.txt", label: "/llms.txt", descKey: "skillsPage.epLlmsTxt" as const },
    { path: "/skills/design-tokens.md", label: "/skills/design-tokens.md", descKey: "skillsPage.epTokensMd" as const },
    {
      path: "/skills/setup-and-styling.md",
      label: "/skills/setup-and-styling.md",
      descKey: "skillsPage.epSetupMd" as const,
    },
  ];

  const workflow = [
    { titleKey: "skillsPage.wf1Title" as const, bodyKey: "skillsPage.wf1Body" as const },
    { titleKey: "skillsPage.wf2Title" as const, bodyKey: "skillsPage.wf2Body" as const },
    { titleKey: "skillsPage.wf3Title" as const, bodyKey: "skillsPage.wf3Body" as const },
    { titleKey: "skillsPage.wf4Title" as const, bodyKey: "skillsPage.wf4Body" as const },
  ];

  const filteredIndex = useMemo(() => {
    const q = indexQuery.trim().toLowerCase();
    return INDEX_ITEMS.filter((item) => {
      if (indexCategory && item.category !== indexCategory) return false;
      if (!q) return true;
      const hay = [
        item.entry.title,
        t(item.entry.titleKey),
        BASE_EN[item.entry.titleKey] ?? "",
        BASE_ZH[item.entry.titleKey] ?? "",
        t(item.entry.descKey),
        item.path,
        item.route,
        ...(item.entry.components ?? []),
        ...getRouteTags(item.route),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [indexQuery, indexCategory, t]);

  const visibleIndex = showAllIndex ? filteredIndex : filteredIndex.slice(0, 24);
  const isKnownTab = AGENT_DOCS.some((d) => d.path === readerPath);

  return (
    <div className="min-w-0" data-skills-page="">
      <RefSection first id="skill-overview" labelKey="skillsPage.secOverview">
        <div className="rounded-card border border-line bg-paper p-4 paper-optics shadow-card sm:p-6">
          <div className="flex min-w-0 items-start gap-3.5">
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-field bg-accent-soft text-accent"
            >
              <Sparkles className="size-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-lg font-semibold text-ink">{t("landing.skills.agentTitle")}</h3>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-ink-2">{t("skillsPage.agentCardDesc")}</p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <div>
              <p className="mb-1.5 text-xs font-medium text-ink-2">{t("skillsPage.promptLabel")}</p>
              <div className="flex min-w-0 flex-col gap-2 rounded-field border border-line bg-code-bg p-3 sm:flex-row sm:items-center">
                <code className="min-w-0 flex-1 break-words font-mono text-xs leading-relaxed text-code-fg">
                  {promptText}
                </code>
                <CopyButton className="shrink-0" label={t("label.copy")} value={promptText} variant="pill" />
              </div>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-medium text-ink-2">{t("skillsPage.installLabel")}</p>
              <div className="flex min-w-0 items-center justify-between gap-3 rounded-field border border-line bg-code-bg px-3 py-2">
                <code className="min-w-0 break-all font-mono text-xs text-code-fg">{installCmd}</code>
                <CopyButton className="shrink-0" label={t("label.copy")} value={installCmd} variant="icon" />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-serif text-base font-semibold text-ink">{t("skillsPage.workflowTitle")}</h3>
          <ol className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 xl:grid-cols-4">
            {workflow.map((step, i) => (
              <li className="min-w-0 rounded-field border border-line bg-surface p-3.5" key={step.titleKey}>
                <div className="flex items-center gap-2">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent-soft font-mono text-xs font-semibold text-accent">
                    {i + 1}
                  </span>
                  <span className="min-w-0 text-xs font-semibold text-ink">{t(step.titleKey)}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-2">{t(step.bodyKey)}</p>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="mb-3 font-serif text-base font-semibold text-ink">{t("skillsPage.endpointLabel")}</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {endpointCards.map((doc) => (
              <div
                className="flex min-w-0 flex-col gap-2 rounded-field border border-line bg-surface p-3.5"
                key={doc.path}
              >
                <p className="font-mono text-xs font-semibold break-all text-ink">{doc.label}</p>
                <p className="text-xs leading-relaxed text-ink-2">{t(doc.descKey)}</p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
                  <Button onClick={() => openInReader(doc.path)} size="xs" variant="outline">
                    {t("skillsPage.readHere")}
                  </Button>
                  <BareLink
                    className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                    href={doc.path}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {t("docs.openRaw")}
                    <ExternalLink aria-hidden="true" className="size-3" />
                  </BareLink>
                  <CopyButton className="ml-auto" label={t("label.copy")} value={doc.path} variant="icon" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </RefSection>

      <RefSection id="skill-guides" labelKey="skillsPage.secGuides" leadKey="skillsPage.guidesLead">
        <div className="space-y-4">
          {GUIDE_DEFS.map((g) => (
            <GuidePanel key={g.path} path={g.path} title={g.title} />
          ))}
        </div>
      </RefSection>

      <RefSection id="skill-brand" labelKey="skillsPage.secBrandSkills" leadKey="landing.skills.lead">
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
          {REPO_SKILLS.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </div>
      </RefSection>

      <RefSection id="skill-reader" labelKey="skillsPage.secReader" leadKey="skillsPage.readerLead">
        <div className="rounded-card border border-line bg-surface p-3 shadow-card sm:p-4">
          <div className="flex min-w-0 flex-wrap items-center gap-1.5" data-reader-tabs="">
            {AGENT_DOCS.map((doc) => {
              const active = doc.path === readerPath;
              return (
                <Button
                  aria-pressed={active}
                  className={cn(
                    "h-auto min-h-8 font-mono text-xs break-all",
                    active && "border-accent-strong/50 bg-accent-soft text-accent",
                  )}
                  key={doc.path}
                  onClick={() => {
                    setReaderPath(doc.path);
                    setReaderMode(defaultModeForPath(doc.path));
                  }}
                  size="xs"
                  variant={active ? "outline" : "ghost"}
                >
                  {doc.label}
                </Button>
              );
            })}
            {!isKnownTab ? (
              <span className="inline-flex h-auto min-h-8 items-center rounded-field border border-accent-strong/50 bg-accent-soft px-2.5 font-mono text-xs break-all text-accent">
                {readerPath}
              </span>
            ) : null}
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-3">
            <span className="min-w-0 font-mono text-micro text-ink-3 break-all">{readerPath}</span>
            <ModeControls
              copyValue={readerText ?? ""}
              mode={readerMode}
              onModeChange={setReaderMode}
              rawHref={readerPath}
            />
          </div>
        </div>
        <DocBody maxHeightClass="max-h-[44rem]" mode={readerMode} text={readerText} failed={readerFailed} />
        <p className="text-micro text-ink-3">{t("skillsPage.servingNote")}</p>
      </RefSection>

      <RefSection id="skill-index" labelKey="skillsPage.secIndex" leadKey="skillsPage.indexLead">
        <div className="rounded-card border border-line bg-surface p-3 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Input
              aria-label={t("skillsPage.indexSearchLabel")}
              className="min-w-0 w-full sm:max-w-md"
              onChange={(e) => {
                setIndexQuery(e.target.value);
                setShowAllIndex(false);
              }}
              placeholder={t("skillsPage.indexSearchPh")}
              prefix={<Search aria-hidden="true" className="size-4" />}
              suffix={
                indexQuery ? (
                  <IconButton
                    className="size-6"
                    label={t("search.clear")}
                    onClick={() => {
                      setIndexQuery("");
                      setShowAllIndex(false);
                    }}
                  >
                    <X aria-hidden="true" className="size-3.5" />
                  </IconButton>
                ) : undefined
              }
              value={indexQuery}
            />
            <span className="font-mono text-xs text-ink-3">
              {t("skillsPage.resultsCount", { n: filteredIndex.length })}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Button
              aria-pressed={indexCategory === null}
              className={cn(indexCategory === null && "border-accent-strong/50 bg-accent-soft text-accent")}
              onClick={() => {
                setIndexCategory(null);
                setShowAllIndex(false);
              }}
              size="xs"
              variant={indexCategory === null ? "outline" : "ghost"}
            >
              {t("skillsPage.allCategories")}
            </Button>
            {CATEGORY_ORDER.map((catId) => {
              const meta = TASK_CATEGORIES.find((c) => c.id === catId);
              if (!meta) return null;
              const active = indexCategory === catId;
              return (
                <Button
                  aria-pressed={active}
                  className={cn(active && "border-accent-strong/50 bg-accent-soft text-accent")}
                  key={catId}
                  onClick={() => {
                    setIndexCategory(active ? null : catId);
                    setShowAllIndex(false);
                  }}
                  size="xs"
                  variant={active ? "outline" : "ghost"}
                >
                  {t(meta.labelKey)}
                </Button>
              );
            })}
          </div>
        </div>

        {visibleIndex.length === 0 ? (
          <div className="rounded-card border border-line bg-surface p-6 text-center text-xs text-ink-3">
            {t("search.noResults")}
          </div>
        ) : (
          <div className="divide-y divide-line/70 overflow-hidden rounded-card border border-line bg-surface">
            {visibleIndex.map((item) => (
              <div
                className="flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5"
                data-ref-doc={item.route}
                key={item.route}
              >
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-ink">{t(item.entry.titleKey)}</p>
                  <p className="font-mono text-micro text-ink-3 break-all">{item.path}</p>
                  <p className="text-micro text-ink-3">{t(getCategoryLabelKey(item.category))}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <Button onClick={() => openInReader(item.path)} size="xs" variant="outline">
                    {t("skillsPage.readDoc")}
                  </Button>
                  <BareLink
                    ariaLabel={t("skillsPage.openRawLabel", { path: item.path })}
                    className="inline-flex size-8 items-center justify-center rounded-field text-ink-3 transition-colors hover:bg-surface-2 hover:text-accent"
                    href={item.path}
                    rel="noreferrer"
                    target="_blank"
                    title={t("skillsPage.rawMd")}
                  >
                    <ExternalLink aria-hidden="true" className="size-3.5" />
                  </BareLink>
                  <CopyButton className="size-8" label={t("label.copy")} value={item.path} variant="icon" />
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredIndex.length > 24 ? (
          <div className="flex justify-center">
            <Button onClick={() => setShowAllIndex((v) => !v)} size="sm" variant="ghost">
              {showAllIndex ? t("skillsPage.showLess") : t("skillsPage.showAll", { n: filteredIndex.length })}
            </Button>
          </div>
        ) : null}
      </RefSection>
    </div>
  );
}
