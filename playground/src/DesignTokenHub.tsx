import { Badge, BareLink, Button, SpotlightCard } from "@hezhijie0327/zjdesign";
import { CARD, CHIP, cn, EYEBROW, MEASURE, META } from "@hezhijie0327/zjdesign/styles";
import { ArrowUpRight, Layers, Palette, Shapes, Stamp, WandSparkles, Zap } from "lucide-react";
import { type DemoEntry, FLAT_DEMOS } from "./lib/demos.ts";
import { useT } from "./lib/i18n.tsx";
import { buildDirectoryHref, DESIGN_TOKEN_HUB_GROUPS } from "./lib/taxonomy.ts";

const ENTRY_BY_ROUTE = new Map<string, DemoEntry>(FLAT_DEMOS.map((f) => [f.route, f.entry]));

const GROUP_ICONS = {
  color: Palette,
  phi: Layers,
  motion: Zap,
  materials: Stamp,
  fragments: Shapes,
  "paper-css": WandSparkles,
} as const;

/** Lightweight #/tokens hub linking the 15 design-token routes (never loads demo modules). */
export function DesignTokenHub() {
  const { t } = useT();
  return (
    <div className={cn(MEASURE, "space-y-8 py-8 sm:py-12")}>
      <header className="space-y-4 border-b border-line pb-7">
        <p className={EYEBROW}>{t("nav.tokens")}</p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{t("hub.title")}</h1>
          <Button
            onClick={() => {
              window.location.hash = buildDirectoryHref({ role: "design-token" });
            }}
            variant="outline"
          >
            {t("hub.filterInDirectory")}
          </Button>
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-ink-2 sm:text-base">{t("hub.lead")}</p>
      </header>

      {DESIGN_TOKEN_HUB_GROUPS.map((group) => {
        const Icon = GROUP_ICONS[group.id];
        return (
          <section className="space-y-4" key={group.id}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-field bg-accent-soft text-accent">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <h2 className="font-serif text-xl font-semibold text-ink">{t(group.labelKey)}</h2>
                <Badge size="xs" tone="neutral" variant="outline">
                  {t("hub.pageCount", { n: group.routes.length })}
                </Badge>
              </div>
              <BareLink
                className="font-mono text-xs text-accent hover:underline"
                href={buildDirectoryHref({ role: "design-token" })}
              >
                {t("hub.filterInDirectory")}
              </BareLink>
            </div>
            <p className="text-sm text-ink-2">{t(group.descKey)}</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.routes.map((routeId) => {
                const entry = ENTRY_BY_ROUTE.get(routeId);
                if (!entry) return null;
                const title = t(entry.titleKey);
                return (
                  <SpotlightCard className="h-full p-0" href={`#/${routeId}`} key={routeId}>
                    <div className="flex h-full flex-col p-5">
                      <div className="flex items-center justify-between gap-2">
                        <code className="truncate font-mono text-xs text-accent">{entry.title}</code>
                        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-ink-3" />
                      </div>
                      <h3 className="mt-2 font-serif text-base font-semibold text-ink">{title}</h3>
                      <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-2">
                        {t(entry.descKey)}
                      </p>
                      {entry.subpath ? (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          <span className={cn(CHIP, "font-mono text-xs")}>
                            {entry.subpath === "." ? "." : `./${entry.subpath.replace(/^\.\//, "")}`}
                          </span>
                        </div>
                      ) : null}
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </section>
        );
      })}

      <footer className={cn(CARD, "flex flex-wrap items-center justify-between gap-3 p-4")}>
        <p className={META}>{t("landing.directoryLead")}</p>
        <BareLink className="text-sm font-medium text-accent hover:underline" href="#/components">
          {t("nav.components")}
        </BareLink>
      </footer>
    </div>
  );
}
