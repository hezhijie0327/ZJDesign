import "katex/dist/katex.min.css";
import {
  Accordion,
  AgentAvatar,
  AnimatedNumber,
  Button,
  Citation,
  CodeDiff,
  ColorPicker,
  ComparisonTable,
  Descriptions,
  DiffStat,
  DownloadButton,
  ElapsedTime,
  EmojiPicker,
  EmptyState,
  Favicon,
  Field,
  FileTypeIcon,
  FollowUp,
  GroupAvatar,
  HtmlPreview,
  Input,
  LightboxRoot,
  List,
  MathFormula,
  Meta,
  ProTable,
  QRCode,
  Segmented,
  SortableList,
  Statistic,
  Switch,
  Tag,
  wifiQrValue,
} from "@hezhijie0327/zjdesign";
import { CodeCard } from "@hezhijie0327/zjdesign/markdown";
import { SiAlipay, SiWechat } from "@icons-pack/react-simple-icons";
import { Coffee, Heart, Link2, Star, Wifi } from "lucide-react";
import { type ComponentType, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

export function AccordionDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <Accordion
        items={[
          { content: t("demo.data.accA"), id: "a", title: t("demo.data.accATitle") },
          { content: t("demo.data.accB"), id: "b", title: t("demo.data.accBTitle") },
          { content: t("demo.data.accC"), id: "c", title: t("demo.data.accCTitle") },
        ]}
      />
    </DemoCard>
  );
}

export function AnimatedNumberDemo() {
  const [value, setValue] = useState(1280);
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-8">
        <Statistic label={t("demo.data.anLabel")} value={<AnimatedNumber value={value} />} />
        <Statistic
          label={t("demo.data.anLabelPct")}
          value={<AnimatedNumber decimals={1} suffix="%" value={value / 24} />}
        />
        <button
          className="text-[13px] text-accent underline"
          onClick={() => setValue(Math.round(200 + Math.random() * 4000))}
          type="button"
        >
          {t("demo.data.anShuffle")}
        </button>
      </div>
    </DemoCard>
  );
}

export function StatisticDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        <Statistic label={t("demo.data.statRuns")} tone="accent" value="12,845" />
        <Statistic delta={<span className="text-ok">+3.2%</span>} label={t("demo.data.statTokens")} value="4.2M" />
        <Statistic label={t("demo.data.statModels")} unit="models" value="18" />
        <Statistic label={t("demo.data.statUptime")} unit="ms" value="213" />
      </div>
    </DemoCard>
  );
}

export function ListDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <List
        items={[
          {
            description: t("demo.data.listADesc"),
            id: "1",
            title: t("demo.data.listA"),
            trailing: <Meta items={[{ value: "2h ago" }]} />,
          },
          { description: t("demo.data.listBDesc"), id: "2", title: t("demo.data.listB") },
          {
            description: t("demo.data.listCDesc"),
            id: "3",
            leading: <AgentAvatar size="sm" />,
            title: t("demo.data.listC"),
          },
        ]}
      />
    </DemoCard>
  );
}

export function MetaDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <Meta
        items={[
          { label: t("demo.data.metaDate"), value: "2026-12-05" },
          { label: t("demo.data.metaRead"), value: "6 min" },
          { label: t("demo.data.metaLang"), value: "zh-CN" },
          { value: "#paper" },
        ]}
      />
    </DemoCard>
  );
}

export function DescriptionsDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <Descriptions
        bordered
        columns={2}
        items={[
          { label: t("demo.data.descVersion"), value: "0.4.0" },
          { label: t("demo.data.descLicense"), value: "Apache-2.0 + Commons Clause" },
          { label: t("demo.data.descRuntime"), value: "React 19" },
          { label: t("demo.data.descStyles"), value: "Tailwind v4" },
        ]}
      />
    </DemoCard>
  );
}

export function ComparisonTableDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <ComparisonTable
        columns={[t("demo.data.colFree"), t("demo.data.colPro")]}
        highlightColumn={1}
        rows={[
          { feature: t("demo.data.featRuns"), values: [true, true] },
          { feature: t("demo.data.featDeep"), values: [false, true] },
          { feature: t("demo.data.featApi"), values: [null, "∞"] },
          { feature: t("demo.data.featSeats"), values: [1, 12] },
        ]}
      />
    </DemoCard>
  );
}

export function ProTableDemo() {
  const { t } = useT();
  const rows = [
    { engine: "bocha", latency: 412, tier: "paid", calls: 128 },
    { engine: "bing", latency: 302, tier: "free", calls: 890 },
    { engine: "brave", latency: 355, tier: "free", calls: 431 },
    { engine: "tavily", latency: 488, tier: "paid", calls: 77 },
    { engine: "wikipedia", latency: 190, tier: "free", calls: 1024 },
  ];
  return (
    <DemoCard>
      <ProTable
        columns={[
          {
            key: "engine",
            render: (r) => r.engine,
            sortValue: (r) => r.engine,
            sortable: true,
            title: t("demo.data.tblEngine"),
          },
          {
            key: "tier",
            render: (r) => r.tier,
            sortValue: (r) => r.tier,
            sortable: true,
            title: t("demo.data.tblTier"),
          },
          {
            align: "end",
            key: "calls",
            render: (r) => r.calls,
            sortValue: (r) => r.calls,
            sortable: true,
            title: t("demo.data.tblCalls"),
          },
          {
            align: "end",
            key: "latency",
            render: (r) => `${r.latency} ms`,
            sortValue: (r) => r.latency,
            sortable: true,
            title: t("demo.data.tblLatency"),
          },
        ]}
        pageSize={3}
        rows={rows}
      />
    </DemoCard>
  );
}

export function TagDemo() {
  const [tags, setTags] = useState(["react", "tailwind", "paper"]);
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => (
          <Tag accent={tag === "paper"} key={tag} onClose={() => setTags((prev) => prev.filter((x) => x !== tag))}>
            {tag}
          </Tag>
        ))}
        {tags.length === 0 ? <span className="text-sm text-ink-3">{t("demo.data.tagsCleared")}</span> : null}
      </div>
    </DemoCard>
  );
}

type QrDemoIconKey = "wechat" | "alipay" | "wifi" | "coffee" | "link" | "heart" | "star";

interface QrDemoIconSpec {
  Comp: ComponentType<{ color?: string; className?: string }>;
  componentName: string;
  defaultColor: string;
  label: string;
}

const QR_DEMO_ICONS: Record<QrDemoIconKey, QrDemoIconSpec> = {
  wechat: { Comp: SiWechat, componentName: "SiWechat", defaultColor: "#07C160", label: "WeChat" },
  alipay: { Comp: SiAlipay, componentName: "SiAlipay", defaultColor: "#1677FF", label: "Alipay" },
  wifi: { Comp: Wifi, componentName: "Wifi", defaultColor: "#07C160", label: "Wi-Fi" },
  coffee: { Comp: Coffee, componentName: "Coffee", defaultColor: "#D97706", label: "Coffee" },
  link: { Comp: Link2, componentName: "Link2", defaultColor: "#3B82F6", label: "Link" },
  heart: { Comp: Heart, componentName: "Heart", defaultColor: "#EF4444", label: "Heart" },
  star: { Comp: Star, componentName: "Star", defaultColor: "#EAB308", label: "Star" },
};

const QR_DEMO_ICON_KEYS: readonly QrDemoIconKey[] = ["wechat", "alipay", "wifi", "coffee", "link", "heart", "star"];

const QR_INK_SWATCHES = [
  { color: "#1e1b16", name: "Ink" },
  { color: "#000000", name: "Black" },
  { color: "#07C160", name: "WeChat" },
  { color: "#1677FF", name: "Alipay" },
  { color: "#875B06", name: "Amber" },
] as const;

const QR_BG_SWATCHES = [
  { color: "#ffffff", name: "White" },
  { color: "#faf9f6", name: "Paper" },
  { color: "#fff7e6", name: "Cream" },
  { color: "#f3f4f6", name: "Cool gray" },
] as const;

const QR_ICON_COLOR_SWATCHES = [
  { color: "#07C160", name: "WeChat green" },
  { color: "#1677FF", name: "Alipay blue" },
  { color: "#D97706", name: "Amber" },
  { color: "#EF4444", name: "Red" },
  { color: "#3B82F6", name: "Blue" },
  { color: "#1e1b16", name: "Ink" },
  { color: "#ffffff", name: "White" },
] as const;

export function QRCodeDemo() {
  const { t } = useT();
  const [mode, setMode] = useState<"text" | "wifi">("wifi");
  const [textValue, setTextValue] = useState("https://zj.design");
  const [ssid, setSsid] = useState("ZJFamily-5G");
  const [password, setPassword] = useState("paper-amber-2026");
  const [encryption, setEncryption] = useState<"WPA" | "WEP" | "nopass">("WPA");
  const [hidden, setHidden] = useState(false);
  const [placement, setPlacement] = useState<"corners" | "center" | "none">("corners");
  const [iconKey, setIconKey] = useState<QrDemoIconKey>("wifi");
  const [color, setColor] = useState("#1e1b16");
  const [bg, setBg] = useState("#ffffff");
  const [iconColor, setIconColor] = useState("#07C160");
  const [iconBadgeBg, setIconBadgeBg] = useState("#ffffff");
  const [iconShape, setIconShape] = useState<"circle" | "rounded">("circle");
  const [ecc, setEcc] = useState<"auto" | "L" | "M" | "Q" | "H">("auto");

  const qrValue = mode === "wifi" ? wifiQrValue({ ssid, password, encryption, hidden }) : textValue;
  const iconSpec = QR_DEMO_ICONS[iconKey];
  const IconComp = iconSpec.Comp;
  const badgeBgJsx = placement === "center" && iconBadgeBg !== bg ? `\n  iconBadgeBg="${iconBadgeBg}"` : "";
  const shapeJsx = placement === "center" && iconShape !== "circle" ? `\n  iconShape="${iconShape}"` : "";
  const eccJsx = ecc !== "auto" ? `\n  ecc="${ecc}"` : "";
  const iconJsx =
    placement === "corners"
      ? `\n  cornerIcon={<${iconSpec.componentName} color="${iconColor}" />}`
      : placement === "center"
        ? `\n  icon={<${iconSpec.componentName} color="${iconColor}" />}`
        : "";
  const jsxSnippet = `<QRCode\n  value={${JSON.stringify(qrValue)}}\n  bg="${bg}"\n  color="${color}"${iconJsx}${badgeBgJsx}${shapeJsx}${eccJsx}\n  lightbox\n/>`;

  return (
    <DemoCard>
      <p className="mb-4 text-xs text-ink-3">{t("demo.data.qrCodeLightboxNote")}</p>
      <LightboxRoot>
        <div className="flex flex-wrap items-center gap-8">
          <figure className="m-0 flex w-40 flex-col items-center gap-2">
            <QRCode lightbox value="https://zj.design" />
            <figcaption className="font-mono text-xs text-ink-3">zj.design · 128px</figcaption>
          </figure>
          <figure className="m-0 flex w-40 flex-col items-center gap-2">
            <QRCode bg="white" color="black" lightbox margin={4} size={160} value="https://github.com/hezhijie0327" />
            <figcaption className="font-mono text-xs text-ink-3">github.com · 160px</figcaption>
          </figure>
          <figure className="m-0 flex w-40 flex-col items-center gap-2">
            <div className="aspect-square w-40 rounded-xl border border-line bg-white p-3">
              <QRCode
                bg="#ffffff"
                className="size-full"
                color="#1e1b16"
                cornerIcon={<SiWechat color="#07C160" />}
                lightbox
                value="wxp://f2f0TEvZy4xqQLu0w9-rNxAk0JtYbf5IEG4a"
              />
            </div>
            <figcaption className="font-mono text-xs text-ink-3">WeChat · cornerIcon</figcaption>
          </figure>
          <figure className="m-0 flex w-40 flex-col items-center gap-2">
            <div className="aspect-square w-40 rounded-xl border border-line bg-white p-3">
              <QRCode
                bg="#ffffff"
                className="size-full"
                color="#1e1b16"
                cornerIcon={<SiAlipay color="#1677FF" />}
                lightbox
                value="https://qr.alipay.com/fkx19124qzdcw5pj0ee0h8a"
              />
            </div>
            <figcaption className="font-mono text-xs text-ink-3">Alipay · cornerIcon</figcaption>
          </figure>
        </div>
      </LightboxRoot>

      <div className="mt-8 border-t border-line pt-6">
        <p className="mb-3 font-serif text-sm font-semibold text-ink">{t("demo.data.qrCodeCustomTitle")}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Segmented
            label={t("demo.data.qrCodeModeLabel")}
            onChange={setMode}
            options={[
              { value: "wifi", label: t("demo.data.qrCodeModeWifi") },
              { value: "text", label: t("demo.data.qrCodeModeText") },
            ]}
            value={mode}
          />
          <Segmented
            label={t("demo.data.qrCodeBadgePlacement")}
            onChange={setPlacement}
            options={[
              { value: "corners", label: t("demo.data.qrCodePlaceCorners") },
              { value: "center", label: t("demo.data.qrCodePlaceCenter") },
              { value: "none", label: t("demo.data.qrCodePlaceNone") },
            ]}
            value={placement}
          />
        </div>

        {mode === "wifi" ? (
          <div className="mt-4 max-w-2xl">
            <div className="grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
              <Field label={t("demo.data.qrCodeWifiSsid")}>
                <Input onChange={(event) => setSsid(event.target.value)} placeholder="ZJFamily-5G" value={ssid} />
              </Field>
              <Field label={t("demo.data.qrCodeWifiPassword")}>
                <Input
                  disabled={encryption === "nopass"}
                  onChange={(event) => setPassword(event.target.value)}
                  value={password}
                />
              </Field>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Segmented
                label={t("demo.data.qrCodeWifiEncryption")}
                onChange={setEncryption}
                options={[
                  { value: "WPA", label: "WPA / WPA2" },
                  { value: "WEP", label: "WEP" },
                  { value: "nopass", label: "nopass" },
                ]}
                value={encryption}
              />
              <div className="flex items-center gap-2 text-sm text-ink-2">
                <Switch checked={hidden} label={t("demo.data.qrCodeWifiHidden")} onChange={setHidden} />
                <span>{t("demo.data.qrCodeWifiHidden")}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-4 max-w-2xl">
            <Field label={t("demo.data.qrCodeTextLabel")}>
              <Input onChange={(event) => setTextValue(event.target.value)} value={textValue} />
            </Field>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button onClick={() => setTextValue("https://zj.design")} size="xs" variant="outline">
                zj.design
              </Button>
              <Button
                onClick={() => setTextValue("wxp://f2f0TEvZy4xqQLu0w9-rNxAk0JtYbf5IEG4a")}
                size="xs"
                variant="outline"
              >
                WeChat payload
              </Button>
              <Button
                onClick={() => setTextValue("https://qr.alipay.com/fkx19124qzdcw5pj0ee0h8a")}
                size="xs"
                variant="outline"
              >
                Alipay payload
              </Button>
            </div>
          </div>
        )}

        {placement !== "none" && (
          <Field className="mt-4" label={t("demo.data.qrCodeIconLabel")}>
            <div className="flex flex-wrap gap-2">
              {QR_DEMO_ICON_KEYS.map((key) => {
                const spec = QR_DEMO_ICONS[key];
                const SpecIcon = spec.Comp;
                const active = iconKey === key;
                return (
                  <Button
                    key={key}
                    onClick={() => {
                      setIconKey(key);
                      setIconColor(spec.defaultColor);
                    }}
                    size="xs"
                    variant={active ? "primary" : "outline"}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <SpecIcon aria-hidden="true" className="size-3.5" />
                      {spec.label}
                    </span>
                  </Button>
                );
              })}
            </div>
          </Field>
        )}

        <div className="mt-4 flex flex-wrap items-start gap-x-6 gap-y-4">
          <Field label={t("demo.data.qrCodeInkLabel")}>
            <ColorPicker
              colors={QR_INK_SWATCHES}
              label={t("demo.data.qrCodeInkLabel")}
              onValueChange={setColor}
              value={color}
            />
          </Field>
          <Field label={t("demo.data.qrCodeBgLabel")}>
            <ColorPicker
              colors={QR_BG_SWATCHES}
              label={t("demo.data.qrCodeBgLabel")}
              onValueChange={setBg}
              value={bg}
            />
          </Field>
          {placement !== "none" && (
            <Field label={t("demo.data.qrCodeIconColorLabel")}>
              <ColorPicker
                colors={QR_ICON_COLOR_SWATCHES}
                label={t("demo.data.qrCodeIconColorLabel")}
                onValueChange={setIconColor}
                value={iconColor}
              />
            </Field>
          )}
          {placement === "center" && (
            <Field label={t("demo.data.qrCodeBadgeBgLabel")}>
              <ColorPicker
                colors={QR_BG_SWATCHES}
                label={t("demo.data.qrCodeBadgeBgLabel")}
                onValueChange={setIconBadgeBg}
                value={iconBadgeBg}
              />
            </Field>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Segmented
            label={t("demo.data.qrCodeEccLabel")}
            onChange={setEcc}
            options={[
              { value: "auto", label: t("demo.data.qrCodeAuto") },
              { value: "L", label: "L" },
              { value: "M", label: "M" },
              { value: "Q", label: "Q" },
              { value: "H", label: "H" },
            ]}
            value={ecc}
          />
          {placement === "center" && (
            <Segmented
              label={t("demo.data.qrCodeShapeLabel")}
              onChange={setIconShape}
              options={[
                { value: "circle", label: t("demo.data.qrCodeShapeCircle") },
                { value: "rounded", label: t("demo.data.qrCodeShapeRounded") },
              ]}
              value={iconShape}
            />
          )}
        </div>

        <p className="mt-4 text-xs text-ink-3">{t("demo.data.qrCodeScanHint")}</p>
        <div className="mt-3 flex flex-wrap items-start gap-6">
          <div
            className="aspect-square w-44 shrink-0 rounded-xl border border-line p-3"
            style={{ backgroundColor: bg }}
          >
            <QRCode
              bg={bg}
              className="size-full"
              color={color}
              cornerIcon={placement === "corners" ? <IconComp color={iconColor} /> : undefined}
              ecc={ecc === "auto" ? undefined : ecc}
              icon={placement === "center" ? <IconComp color={iconColor} /> : undefined}
              iconBadgeBg={iconBadgeBg}
              iconShape={iconShape}
              lightbox
              value={qrValue}
            />
          </div>
          <div className="min-w-0 flex-1 basis-72 space-y-3">
            <div>
              <p className="mb-1 font-mono text-xs text-ink-3">{t("demo.data.qrCodePayloadLabel")}</p>
              <pre className="overflow-x-auto rounded-lg bg-surface-2 p-3 font-mono text-xs break-all whitespace-pre-wrap text-ink">
                {qrValue}
              </pre>
            </div>
            <div>
              <p className="mb-1 font-mono text-xs text-ink-3">{t("demo.data.qrCodeJsxLabel")}</p>
              <pre className="overflow-x-auto rounded-lg bg-surface-2 p-3 font-mono text-xs text-ink">{jsxSnippet}</pre>
            </div>
          </div>
        </div>
      </div>
    </DemoCard>
  );
}

export function GroupAvatarDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-8">
        <GroupAvatar
          items={[
            { fallback: "A" },
            { fallback: "B" },
            { fallback: "C" },
            { fallback: "D" },
            { fallback: "E" },
            { fallback: "F" },
          ]}
        />
        <span className="flex items-center gap-2 text-sm text-ink-2">
          <AgentAvatar /> {t("demo.data.withAgent")}
        </span>
      </div>
    </DemoCard>
  );
}

/** The demonstration the component tier no longer carries: the SOURCE
    belongs to the caller (a public favicon service here), the component
    only renders — and a failed load lands on FaviconMark, the Tor glyph
    for .onion addresses. */

export function FaviconDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-4 sm:gap-5">
        {[
          "github.com",
          "developer.mozilla.org",
          "lobehub.com",
          "not-a-real-domain.invalid",
          "2gzyxa5ihm7nsggfxnu52rck2vv4rvmdlkiu3zzui5du4xyclen53wid.onion",
        ].map((site) => (
          <span className="flex min-w-0 max-w-full items-center gap-2 font-mono text-xs text-ink-2" key={site}>
            <span className="shrink-0">
              <Favicon
                address={site}
                className="size-4 shrink-0 rounded"
                src={`https://icons.duckduckgo.com/ip3/${site}.ico`}
              />
            </span>
            <span className="min-w-0 break-all">{site}</span>
          </span>
        ))}
        <span
          className="flex items-center gap-2 rounded-field border border-line bg-surface px-2.5 py-1.5"
          title="Favicon fallback marks"
        >
          <Favicon address="github.com" className="size-4" fallbackClassName="size-4" />
          <Favicon
            address="2gzyxa5ihm7nsggfxnu52rck2vv4rvmdlkiu3zzui5du4xyclen53wid.onion"
            className="size-4"
            fallbackClassName="size-4"
          />
          <Favicon
            address="custom.lane"
            fallbackIcon={<Star aria-hidden="true" className="size-3.5 text-accent" />}
            fallbackClassName="size-4 rounded-full bg-accent-soft"
          />
        </span>
        <span className="flex min-w-0 max-w-full flex-wrap items-center gap-2 font-mono text-xs text-ink-2">
          <FileTypeIcon name="report.pdf" /> {t("demo.data.filePdf")}
          <FileTypeIcon name="budget.xlsx" /> {t("demo.data.fileSheet")}
          <FileTypeIcon name="scene.mp4" /> {t("demo.data.fileVideo")}
        </span>
      </div>
    </DemoCard>
  );
}

export function ElapsedTimeDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap items-center gap-8 text-sm text-ink-2">
        <span>
          {t("demo.data.elapsedLive")}: <ElapsedTime from={Date.now() - 83_000} /> ({t("demo.data.elapsedRunning")})
        </span>
        <span>
          {t("demo.data.elapsedFixed")}: <ElapsedTime from={Date.now() - 3600_000} to={Date.now()} />
        </span>
      </div>
    </DemoCard>
  );
}

export function EmojiPickerDemo() {
  const [emoji, setEmoji] = useState("😀");
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex items-center gap-4">
        <span className="text-3xl">{emoji}</span>
        <EmojiPicker label={t("demoTitle.data.emojiPicker")} onValueChange={setEmoji} value={emoji} />
      </div>
    </DemoCard>
  );
}

export function HighlighterDemo() {
  return (
    <DemoCard>
      <CodeCard
        code={["function greet(name: string) {", "  return 'hello ' + name;", "}"].join("\n")}
        filename="greet.ts"
        lang="typescript"
      />
    </DemoCard>
  );
}

export function CodeDiffDemo() {
  return (
    <DemoCard>
      <CodeDiff
        after={"function greet(name: string) {\n  return 'hello ' + name;\n}"}
        before={"function greet(name) {\n  return 'hi ' + name;\n}"}
        filename="greet.ts"
      />
      <p className="mt-3">
        <DiffStat adds={2} dels={3} />
      </p>
    </DemoCard>
  );
}

export function HtmlPreviewDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <HtmlPreview
        html="<h1 style='font-family:serif'>Paper HTML</h1><p style='color:#6b675c'>Sandboxed fragment — no scripts.</p>"
        title={t("demoTitle.data.htmlPreview")}
      />
    </DemoCard>
  );
}

export function MathFormulaDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <MathFormula tex="E = mc^2" />
      <MathFormula tex={String.raw`\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}`} />
      <p className="mt-2 text-xs text-ink-3">{t("demo.data.mathNote")}</p>
    </DemoCard>
  );
}

export function SortableListDemo() {
  const [order, setOrder] = useState<readonly string[]>(["alpha", "beta", "gamma", "delta"]);
  return (
    <DemoCard>
      <div className="max-w-md">
        <SortableList items={order.map((id) => ({ content: id, id }))} onOrderChange={setOrder} />
        <p className="mt-2 font-mono text-xs text-ink-3">[{order.join(" → ")}]</p>
      </div>
    </DemoCard>
  );
}

export function CitationDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <p className="text-sm leading-loose text-ink-2">
        {t("demo.data.citeLead")} <Citation n={1} onClick={() => {}} /> {t("demo.data.citeMid")}{" "}
        <Citation n={7} onClick={() => {}} /> {t("demo.data.citePhantom")} <Citation n={3} />
      </p>
    </DemoCard>
  );
}

export function FollowUpDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <FollowUp
        onPick={() => {}}
        questions={[t("demo.data.follow1"), t("demo.data.follow2"), t("demo.data.follow3")]}
      />
    </DemoCard>
  );
}

export function ResultDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <EmptyState
        action={
          <Button size="sm" variant="primary">
            {t("demo.data.resultAction")}
          </Button>
        }
        bare
        icon={<span className="font-mono text-lg">⟲</span>}
        line={t("demo.data.resultSub")}
        title={t("demo.data.resultTitle")}
      />
    </DemoCard>
  );
}

export function DownloadButtonDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-wrap gap-3">
        <DownloadButton href="data:text/plain,hello" size="solid">
          {t("demo.data.downloadSolid")}
        </DownloadButton>
        <DownloadButton href="data:text/plain,hello">{t("demo.data.downloadOutline")}</DownloadButton>
      </div>
    </DemoCard>
  );
}
