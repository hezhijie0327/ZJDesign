import {
  AnimatedNumber,
  Avatar,
  Badge,
  type BadgeProps,
  type BadgeSize,
  type BadgeTone,
  type BadgeVariant,
  ElapsedTime,
  Image,
  ImageGrid,
  Meter,
  Skeleton,
  Spinner,
  Statistic,
  Switch,
  Text,
  Typewriter,
} from "@hezhijie0327/zjdesign";
import { CARD_TITLE } from "@hezhijie0327/zjdesign/styles";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { createFields, type FieldDef } from "../workbench/controls.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { formatJsxProps, formatJsxTextChild } from "../workbench/jsxCode.ts";
import { Workbench, type WorkbenchRenderContext } from "../workbench/Workbench.tsx";
import {
  avatarDocData,
  badgeDocData,
  imageAtomDocData,
  readoutsDocData,
  spinnerSkeletonDocData,
} from "./docs/atomsDocData.ts";
import { avatarExamples, badgeExamples, imageAtomExamples } from "./docs/atomsExamples.tsx";
import { CodeSnippet, DemoCard, DemoRow, VariantGrid } from "./shared.tsx";

/* ── The atoms pages: the variant-matrix standard ─────────────────────────
   Badge leads with the Workbench studio (parameter-driven Stage, Inspector,
   presets and runnable code); remaining atom pages keep VariantGrid matrices. */

const BADGE_TONES: readonly BadgeTone[] = ["neutral", "accent", "ok", "danger", "warning"];
const BADGE_VARIANTS: readonly BadgeVariant[] = ["soft", "solid", "outline"];
const BADGE_SIZES: readonly BadgeSize[] = ["sm", "xs"];

export interface BadgeModel {
  text: string;
  tone: BadgeTone;
  variant: BadgeVariant;
  size: BadgeSize;
  mono: boolean;
}

export const BADGE_DEFAULTS: BadgeModel = {
  text: "Active",
  tone: "accent",
  variant: "soft",
  size: "sm",
  mono: false,
};

/** Real Badge component defaults (Badge.tsx) — omitted in snippets only when equal. */
const BADGE_COMPONENT_DEFAULTS: Pick<BadgeProps, "tone" | "variant" | "size" | "mono"> = {
  tone: "neutral",
  variant: "soft",
  size: "sm",
  mono: false,
};

const BADGE_SNIPPET_ORDER = ["tone", "variant", "size", "mono"] as const;

/** Single pure model -> BadgeProps mapper feeding both Stage <Badge {...props}/> and code. */
export function toBadgeProps(model: BadgeModel): BadgeProps {
  return {
    tone: model.tone,
    variant: model.variant,
    size: model.size,
    mono: model.mono,
    children: model.text,
  };
}

/** Runnable Badge snippet from the same resolved BadgeProps as Stage; text children escaped safely. */
export function badgeSnippet({ props }: WorkbenchRenderContext<BadgeModel, BadgeProps>): string {
  const { children, ...rest } = props;
  const attrs = formatJsxProps(rest, { defaults: BADGE_COMPONENT_DEFAULTS, order: BADGE_SNIPPET_ORDER });
  const label = typeof children === "string" ? children : String(children ?? "");
  const openTag = attrs ? `<Badge\n${attrs}\n>` : "<Badge>";
  return [
    'import { Badge } from "@hezhijie0327/zjdesign";',
    "",
    `${openTag}\n  ${formatJsxTextChild(label)}\n</Badge>`,
  ].join("\n");
}

const bf = createFields<BadgeModel>();

function buildBadgeFields(t: ReturnType<typeof useT>["t"]): FieldDef<BadgeModel>[] {
  const contentGroup = t("demo.atoms.badgeSectionContent");
  const styleGroup = t("demo.atoms.badgeSectionStyle");
  return [
    bf.text("text", {
      label: t("demo.atoms.badgeTextLabel"),
      group: contentGroup,
      span: 2,
    }),
    bf.select("tone", {
      label: t("demo.atoms.badgeToneLabel"),
      group: styleGroup,
      options: BADGE_TONES.map((tone) => ({ value: tone, label: tone })),
    }),
    bf.segmented("variant", {
      label: t("demo.atoms.badgeVariantLabel"),
      group: styleGroup,
      span: 2,
      options: BADGE_VARIANTS.map((variant) => ({ value: variant, label: variant })),
    }),
    bf.segmented("size", {
      label: t("demo.atoms.badgeSizeLabel"),
      group: styleGroup,
      options: BADGE_SIZES.map((size) => ({ value: size, label: size })),
    }),
    bf.boolean("mono", {
      label: t("demo.atoms.badgeMonoLabel"),
      group: styleGroup,
    }),
  ];
}

export function BadgeDemo() {
  const { t } = useT();
  const fields = buildBadgeFields(t);
  const presets = [
    {
      id: "accent-soft",
      label: t("demo.atoms.badgePresetAccentSoft"),
      state: { tone: "accent", variant: "soft", size: "sm", mono: false },
    },
    {
      id: "ok-solid-mono",
      label: t("demo.atoms.badgePresetOkSolidMono"),
      state: { tone: "ok", variant: "solid", size: "sm", mono: true },
    },
    {
      id: "danger-outline",
      label: t("demo.atoms.badgePresetDangerOutline"),
      state: { tone: "danger", variant: "outline", size: "sm", mono: false },
    },
    {
      id: "xs-neutral-mono",
      label: t("demo.atoms.badgePresetXsNeutralMono"),
      state: { tone: "neutral", variant: "soft", size: "xs", mono: true },
    },
  ] satisfies readonly { id: string; label: string; state: Partial<BadgeModel> }[];

  const gallery = (
    <div className="space-y-3">
      <p className={CARD_TITLE}>{t("demo.atoms.badge.matrix")}</p>
      <div className="space-y-2.5 rounded-card border border-line p-4">
        {BADGE_VARIANTS.map((variant) => (
          <div className="flex flex-wrap items-center gap-2" key={variant}>
            <span className="w-14 shrink-0 font-mono text-xs text-ink-3">{variant}</span>
            {BADGE_TONES.map((tone) => (
              <Badge key={tone} tone={tone} variant={variant}>
                {tone}
              </Badge>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <DemoDoc
      data={badgeDocData}
      examples={badgeExamples}
      playground={
        <Workbench<BadgeModel, BadgeProps>
          code={badgeSnippet}
          codeFilename="Badge.tsx"
          codeLang="typescript"
          defaults={BADGE_DEFAULTS}
          fields={fields}
          gallery={gallery}
          presets={presets}
          renderStage={({ props }) => (
            <div className="flex min-h-32 items-center justify-center rounded-card border border-line p-6">
              <Badge {...props} />
            </div>
          )}
          toProps={toBadgeProps}
        />
      }
    />
  );
}

export function AvatarDemo() {
  const SIZES = ["xs", "sm", "md", "lg"] as const;
  return (
    <DemoDoc
      data={avatarDocData}
      examples={avatarExamples}
      playground={
        <DemoCard className="space-y-6">
          <DemoRow label="size × tone">
            <VariantGrid
              cols={4}
              items={SIZES.map((size) => ({
                caption: `${size} · accent`,
                node: <Avatar name="Zhijie He" size={size} src="https://avatar.example/zhijie.png" />,
              })).concat(
                SIZES.map((size) => ({
                  caption: `${size} · neutral · initial`,
                  node: <Avatar name="Mo Lin" size={size} tone="neutral" />,
                })),
              )}
            />
          </DemoRow>
          <DemoRow label="Usage">
            <CodeSnippet
              code={`import { Avatar } from "@hezhijie0327/zjdesign";\n\n<Avatar name="Zhijie He" src="/me.png" size="md" />;`}
            />
          </DemoRow>
        </DemoCard>
      }
    />
  );
}

export function SpinnerSkeletonDemo() {
  const { t } = useT();
  const [skeletonBusy, setSkeletonBusy] = useState(true);
  return (
    <DemoDoc
      data={spinnerSkeletonDocData}
      playground={
        <DemoCard className="space-y-6">
          <DemoRow label="Spinner sizes">
            <VariantGrid
              cols={4}
              items={[
                { caption: "size-3", node: <Spinner size={3} /> },
                { caption: "size-3.5", node: <Spinner size={3.5} /> },
                { caption: "size-4", node: <Spinner size={4} /> },
                { caption: "size-5 · labelled", node: <Spinner label="Loading" size={5} /> },
              ]}
            />
          </DemoRow>
          <DemoRow label="Skeleton slots">
            <div className="w-full max-w-md space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <Switch
                  checked={skeletonBusy}
                  label={t("demo.atoms.skeletonActivityLabel")}
                  onChange={setSkeletonBusy}
                />
                <span className="text-xs text-ink-3">{t("demo.atoms.skeletonActivityHint")}</span>
              </div>
              <div aria-busy={skeletonBusy} className="flex w-full flex-col gap-3" data-skeleton-region="">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-16 w-full rounded-2xl" />
                <div className="flex gap-3">
                  <Skeleton className="size-10 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              </div>
            </div>
          </DemoRow>
          <DemoRow label="Usage">
            <CodeSnippet
              code={`import { Skeleton, Spinner } from "@hezhijie0327/zjdesign";\n\n<Spinner size={3.5} />\n<Skeleton className="h-3 w-24" />`}
            />
          </DemoRow>
        </DemoCard>
      }
    />
  );
}

export function ImageAtomDemo() {
  return (
    <DemoDoc
      data={imageAtomDocData}
      examples={imageAtomExamples}
      playground={
        <DemoCard className="space-y-6">
          <DemoRow label="Image (load-aware img)">
            <VariantGrid
              cols={2}
              items={[
                {
                  caption: "loaded",
                  node: (
                    <Image
                      alt="Paper"
                      className="h-28 w-full rounded-lg"
                      fit="cover"
                      src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400"
                    />
                  ),
                },
                {
                  caption: "failed → fallback slot",
                  node: (
                    <Image
                      alt="Missing"
                      className="h-28 w-full rounded-lg"
                      fallback={<span className="text-xs">—</span>}
                      src="/no-such-image.png"
                    />
                  ),
                },
              ]}
            />
          </DemoRow>
          <DemoRow label="ImageGrid">
            <ImageGrid
              items={[
                { alt: "A", src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300" },
                { alt: "B", src: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=300" },
                { alt: "C", src: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=300" },
                { alt: "Dead", src: "/no-such.png" },
              ]}
            />
          </DemoRow>
          <DemoRow label="Usage">
            <CodeSnippet
              code={`import { Image, ImageGrid } from "@hezhijie0327/zjdesign";\n\n<Image alt="Paper" src="/paper.jpg" fallback={<ImageOff />} />\n<ImageGrid items={items} onImageClick={(i) => open(i)} />`}
            />
          </DemoRow>
        </DemoCard>
      }
    />
  );
}

export function ReadoutsDemo() {
  const { t } = useT();
  return (
    <DemoDoc
      data={readoutsDocData}
      playground={
        <DemoCard className="space-y-6">
          <DemoRow label="Statistic / AnimatedNumber / Meter">
            <VariantGrid
              cols={3}
              items={[
                { caption: "Statistic", node: <Statistic label={t("demo.atoms.readouts.words")} value={1284} /> },
                { caption: "AnimatedNumber", node: <AnimatedNumber value={99.5} suffix="%" /> },
                {
                  caption: "Meter",
                  node: <Meter fillClassName="bg-accent-strong" max={100} trackClassName="h-1.5 w-40" value={62} />,
                },
              ]}
            />
          </DemoRow>
          <DemoRow label="ElapsedTime / Typewriter">
            <VariantGrid
              cols={2}
              items={[
                { caption: "ElapsedTime (from 1h ago)", node: <ElapsedTime from={new Date(Date.now() - 3600_000)} /> },
                { caption: "Typewriter", node: <Typewriter text={t("demo.atoms.readouts.typeLine")} /> },
              ]}
            />
          </DemoRow>
          <DemoRow label="Text triad">
            <div className="space-y-2">
              <Text font="serif" size="lg" tone="ink">
                Serif editorial voice
              </Text>
              <Text size="base" tone="ink">
                Sans body at the base tier
              </Text>
              <Text font="mono" size="xs" tone="ink-3">
                mono meta 2026-12-14
              </Text>
              <Text size="sm" tone="accent">
                accent link-ish text
              </Text>
            </div>
          </DemoRow>
          <DemoRow label="Usage">
            <CodeSnippet
              code={`import { AnimatedNumber, Statistic, Text } from "@hezhijie0327/zjdesign";\n\n<Statistic label="Words" value={1284} />\n<AnimatedNumber value={99.5} suffix="%" />\n<Text font="serif" size="lg">Voice</Text>`}
            />
          </DemoRow>
        </DemoCard>
      }
    />
  );
}
