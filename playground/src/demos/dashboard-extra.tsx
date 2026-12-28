import {
  Badge,
  Button,
  Input,
  LabelWithKey,
  PageSkeleton,
  StatTile,
  Switch,
  TitleWithTips,
  useIsMac,
} from "@hezhijie0327/zjdesign";
import { CodeCard } from "@hezhijie0327/zjdesign/markdown";
import { CARD_FLAT, cn, EYEBROW, META, MONO_CHIP } from "@hezhijie0327/zjdesign/styles";
import { Clock, Coins, Database, Gauge, Search } from "lucide-react";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { dashboardPartsDocData } from "./docs/dashboardExtraDocData.ts";
import { DemoCard, DemoRow } from "./shared.tsx";

const useDemoT = () => useT().t as unknown as (key: string) => string;

const APP_SHELL_SNIPPET = `import { AppShell, LocaleProvider } from "@hezhijie0327/zjdesign";

export function App({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider initialLocale="en" storageKey="zj-app-locale">
      <AppShell brand="ZJSearch" backToTopLabel="Back to top" footer={null}>
        {children}
      </AppShell>
    </LocaleProvider>
  );
}`;

const INSTALL_SNIPPET = `pnpm add @hezhijie0327/zjdesign
pnpm add react react-dom lucide-react
pnpm add -D tailwindcss @tailwindcss/vite`;

export function DashboardPrimitivesDemo() {
  const t = useDemoT();
  const isMac = useIsMac();
  const [digestOn, setDigestOn] = useState(true);
  const [skeletonOn, setSkeletonOn] = useState(true);

  const mockBars = [
    { id: "search", label: t("demo.data.dashBarSearch"), width: "w-4/5", value: "84%" },
    { id: "chat", label: t("demo.data.dashBarChat"), width: "w-3/5", value: "61%" },
    { id: "index", label: t("demo.data.dashBarIndex"), width: "w-2/5", value: "42%" },
  ];

  return (
    <DemoDoc
      data={dashboardPartsDocData}
      playground={
        <div className="space-y-6">
          <DemoCard>
            <div className="space-y-6">
              <DemoRow label={t("demo.data.dashSurfaceRow")}>
                <div className="grid gap-4 md:grid-cols-2">
                  <section className={cn(CARD_FLAT, "p-5")}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="m-0 text-sm font-medium text-ink">{t("demo.data.dashSurfaceSettingTitle")}</p>
                        <p className="m-0 mt-1 text-xs text-ink-3">{t("demo.data.dashSurfaceSettingDesc")}</p>
                      </div>
                      <Switch
                        checked={digestOn}
                        label={t("demo.data.dashSurfaceSettingTitle")}
                        onChange={setDigestOn}
                      />
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className={META}>CARD_FLAT section</span>
                      <span className={MONO_CHIP}>p-5</span>
                    </div>
                  </section>
                  <section className={cn(CARD_FLAT, "p-5", "p-8")}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs text-ink-3">{t("demo.data.dashSurfaceMetricLabel")}</span>
                      <Badge tone="ok">{t("demo.data.dashSurfaceMetricBadge")}</Badge>
                    </div>
                    <p className="m-0 mt-2 font-serif text-3xl font-semibold text-ink">18,420</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className={META}>Surface className=&quot;p-8&quot;</span>
                      <span className={MONO_CHIP}>p-8</span>
                    </div>
                  </section>
                </div>
              </DemoRow>

              <DemoRow label={t("demo.data.dashTipsRow")}>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="flex flex-col justify-between gap-3 rounded-card border border-line/60 bg-surface-2/40 p-4">
                    <h2 className="m-0 font-serif text-lg font-semibold text-ink">{t("demo.data.dashPlainHeading")}</h2>
                    <p className={cn(META, "m-0")}>{t("demo.data.dashPlainHeadingNote")}</p>
                  </div>
                  <div className="flex flex-col justify-between gap-3 rounded-card border border-line/60 bg-surface-2/40 p-4">
                    <TitleWithTips title={t("demo.data.dashTipsTitle")} tips={t("demo.data.dashTipsString")} />
                    <p className={cn(META, "m-0")}>{t("demo.data.dashTipsStringNote")}</p>
                  </div>
                  <div className="flex flex-col justify-between gap-3 rounded-card border border-line/60 bg-surface-2/40 p-4">
                    <TitleWithTips
                      tips={<span className="font-medium">{t("demo.data.dashTipsRichText")}</span>}
                      title={t("demo.data.dashTipsRichTitle")}
                    />
                    <p className={cn(META, "m-0")}>{t("demo.data.dashTipsRichNote")}</p>
                  </div>
                </div>
              </DemoRow>

              <DemoRow label={t("demo.data.dashLabelKeyRow")}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <LabelWithKey label={t("demo.data.dashPaletteLabel")} keys={isMac ? ["⌘", "K"] : ["Ctrl", "K"]} />
                    <Input
                      aria-label={t("demo.data.dashPaletteLabel")}
                      className="w-full"
                      placeholder={t("demo.data.dashPalettePh")}
                      prefix={<Search aria-hidden="true" />}
                    />
                  </div>
                  <div className="space-y-2">
                    <LabelWithKey
                      label={t("demo.data.dashCommandLabel")}
                      keys={isMac ? ["⌘", "Shift", "P"] : ["Ctrl", "Shift", "P"]}
                    />
                    <Input
                      aria-label={t("demo.data.dashCommandLabel")}
                      className="w-full"
                      placeholder={t("demo.data.dashCommandPh")}
                    />
                  </div>
                </div>
              </DemoRow>

              <DemoRow label={t("demo.data.dashStatTileRow")}>
                <dl className="m-0 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <StatTile
                    className="min-w-0"
                    icon={<Clock aria-hidden="true" className="size-3.5" />}
                    label={t("demo.data.dashStatLatency")}
                    mono
                    unit="ms"
                    value="142"
                  />
                  <StatTile
                    className="min-w-0"
                    icon={<Gauge aria-hidden="true" className="size-3.5" />}
                    label={t("demo.data.dashStatSuccess")}
                    unit="%"
                    value="99.4"
                  />
                  <StatTile
                    className="min-w-0"
                    icon={<Coins aria-hidden="true" className="size-3.5" />}
                    label={t("demo.data.dashStatTokens")}
                    mono
                    unit="tokens"
                    value="48.2k"
                  />
                  <StatTile
                    className="min-w-0"
                    icon={<Database aria-hidden="true" className="size-3.5" />}
                    label={t("demo.data.dashStatTotal")}
                    mono
                    title="128,409,931,200 tokens (full unrounded counter)"
                    unit="tokens"
                    value="128,409,931,200"
                  />
                </dl>
              </DemoRow>
            </div>
          </DemoCard>

          <DemoCard>
            <div className="space-y-6">
              <DemoRow label={t("demo.data.dashCodeRow")}>
                <div className="grid gap-4 lg:grid-cols-2">
                  <CodeCard className="min-w-0" code={APP_SHELL_SNIPPET} lang="tsx" />
                  <CodeCard className="min-w-0" code={INSTALL_SNIPPET} lang="bash" />
                </div>
              </DemoRow>

              <DemoRow label={t("demo.data.dashSkeletonRow")}>
                <div className="mb-4 flex items-center gap-2">
                  <Switch checked={skeletonOn} label={t("demo.data.dashSkeletonToggle")} onChange={setSkeletonOn} />
                  <span className="text-sm text-ink-2">{t("demo.data.dashSkeletonToggle")}</span>
                </div>
                <div className="rounded-card border border-line bg-bg p-3 sm:p-4">
                  {skeletonOn ? (
                    <PageSkeleton />
                  ) : (
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <p className={EYEBROW}>{t("demo.data.dashMockEyebrow")}</p>
                        <h2 className="font-serif text-2xl font-semibold text-ink">{t("demo.data.dashMockTitle")}</h2>
                      </div>
                      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                        <StatTile
                          className="min-w-0"
                          label={t("demo.data.dashStatLatency")}
                          mono
                          unit="ms"
                          value="118"
                        />
                        <StatTile className="min-w-0" label={t("demo.data.dashStatSuccess")} unit="%" value="99.8" />
                        <StatTile
                          className="min-w-0"
                          label={t("demo.data.dashStatTokens")}
                          mono
                          unit="tokens"
                          value="52.6k"
                        />
                        <StatTile className="min-w-0" label={t("demo.data.dashStatTotal")} mono value="1,284" />
                      </dl>
                      <section className={cn(CARD_FLAT, "p-5", "h-64")}>
                        <div className="flex items-center justify-between gap-2">
                          <p className="m-0 text-sm font-medium text-ink">{t("demo.data.dashMockPanelTitle")}</p>
                          <Button variant="outline">{t("demo.data.dashMockAction")}</Button>
                        </div>
                        <div className="mt-5 space-y-4">
                          {mockBars.map((bar) => (
                            <div key={bar.id}>
                              <div className="mb-1.5 flex items-center justify-between text-xs text-ink-2">
                                <span>{bar.label}</span>
                                <span className="font-mono">{bar.value}</span>
                              </div>
                              <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                                <div className={cn("h-full rounded-full bg-accent-strong", bar.width)} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                  )}
                </div>
              </DemoRow>
            </div>
          </DemoCard>
        </div>
      }
    />
  );
}
