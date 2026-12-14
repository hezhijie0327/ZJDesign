import {
  AnimatedNumber,
  Avatar,
  Badge,
  type BadgeTone,
  type BadgeVariant,
  ElapsedTime,
  Image,
  ImageGrid,
  Meter,
  Skeleton,
  Spinner,
  Statistic,
  Text,
  Typewriter,
} from "@hezhijie0327/zjdesign";
import { useT } from "../lib/i18n.tsx";
import { CodeSnippet, DemoCard, DemoRow, KnobPanel, useKnobs, VariantGrid } from "./shared.tsx";

/* ── The atoms pages: the variant-matrix standard ─────────────────────────
   Every atom page sweeps its full variant × state space in VariantGrid
   cells, tunes live knobs, and carries its usage snippet — the pattern the
   element/scene pages follow. */

const BADGE_TONES: readonly BadgeTone[] = ["neutral", "accent", "ok", "danger", "warning"];
const BADGE_VARIANTS: readonly BadgeVariant[] = ["soft", "solid", "outline"];

export function BadgeDemo() {
  const { t } = useT();
  const knobs = useKnobs({ text: "Active", dot: false });
  return (
    <DemoCard className="space-y-6">
      <DemoRow label={t("demo.atoms.badge.matrix")}>
        <div className="space-y-3 overflow-x-auto">
          {BADGE_VARIANTS.map((variant) => (
            <div className="flex flex-wrap items-center gap-2" key={variant}>
              <span className="w-16 font-mono text-xs text-ink-3">{variant}</span>
              {BADGE_TONES.map((tone) => (
                <Badge key={tone} tone={tone} variant={variant}>
                  {tone}
                </Badge>
              ))}
            </div>
          ))}
        </div>
      </DemoRow>
      <DemoRow label="Knobs">
        <KnobPanel
          config={knobs.config}
          onConfigChange={knobs.setConfig}
          specs={[
            { key: "text", label: "text", type: "text" },
            { key: "dot", label: "dot", type: "boolean" },
          ]}
        />
        <div className="mt-4">
          <Badge tone="accent" variant="soft">
            {knobs.bool("dot") ? "● " : ""}
            {knobs.str("text")}
          </Badge>
        </div>
      </DemoRow>
      <DemoRow label="Usage">
        <CodeSnippet
          code={`import { Badge } from "@hezhijie0327/zjdesign";\n\n<Badge tone="accent" variant="soft">Active</Badge>;`}
        />
      </DemoRow>
    </DemoCard>
  );
}

export function AvatarDemo() {
  const SIZES = ["xs", "sm", "md", "lg"] as const;
  return (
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
  );
}

export function SpinnerSkeletonDemo() {
  return (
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
        <div className="flex w-full max-w-md flex-col gap-3">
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
      </DemoRow>
      <DemoRow label="Usage">
        <CodeSnippet
          code={`import { Skeleton, Spinner } from "@hezhijie0327/zjdesign";\n\n<Spinner size={3.5} />\n<Skeleton className="h-3 w-24" />`}
        />
      </DemoRow>
    </DemoCard>
  );
}

export function ImageAtomDemo() {
  return (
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
  );
}

export function ReadoutsDemo() {
  const { t } = useT();
  return (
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
  );
}
