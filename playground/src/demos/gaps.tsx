import {
  Block,
  Button,
  FocusScope,
  Freeze,
  MaskShadow,
  MotionProvider,
  ProgressiveBlur,
  ScrollArea,
  ScrollShadow,
  ShareSheet,
  Tooltip,
} from "@hezhijie0327/zjdesign";
import { Postmark } from "@hezhijie0327/zjdesign/paper";
import { useEffect, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { CodeSnippet, DemoCard, DemoRow } from "./shared.tsx";

/* The gap pages: components with no playground presence before the 2026-12
   restructure — Tooltip, the scroll-surface kit, ShareSheet, the Block
   family, and the Postmark component (its page previously rendered the
   raw .paper-postmark class instead). */

export function TooltipDemo() {
  const { t } = useT();
  return (
    <DemoCard className="space-y-6">
      <DemoRow label="sides">
        <div className="flex flex-wrap gap-6 py-6">
          {(["top", "bottom", "left", "right"] as const).map((side) => (
            <Tooltip content={t("demo.gaps.tooltipBody")} key={side} side={side}>
              <Button variant="outline">{side}</Button>
            </Tooltip>
          ))}
        </div>
      </DemoRow>
      <DemoRow label="Usage">
        <CodeSnippet
          code={`import { Tooltip } from "@hezhijie0327/zjdesign";\n\n<Tooltip content="Copied to clipboard" side="top">\n  <IconButton label="Copy"><Copy /></IconButton>\n</Tooltip>`}
        />
      </DemoRow>
    </DemoCard>
  );
}

export function ScrollSurfacesDemo() {
  const rows = Array.from({ length: 14 }, (_, i) => `Row ${String(i + 1).padStart(2, "0")}`);
  return (
    <DemoCard className="space-y-6">
      <DemoRow label="ScrollShadow / ScrollArea">
        <div className="grid gap-4 sm:grid-cols-2">
          <ScrollShadow className="rounded-xl border border-line" maxHeight="12rem">
            <ul className="divide-y divide-line/70">
              {rows.map((row) => (
                <li className="px-4 py-2 text-sm text-ink-2" key={row}>
                  {row}
                </li>
              ))}
            </ul>
          </ScrollShadow>
          <ScrollArea className="rounded-xl border border-line" maxHeight="12rem">
            <ul className="divide-y divide-line/70">
              {rows.map((row) => (
                <li className="px-4 py-2 text-sm text-ink-2" key={row}>
                  {row}
                </li>
              ))}
            </ul>
          </ScrollArea>
        </div>
      </DemoRow>
      <DemoRow label="MaskShadow / ProgressiveBlur">
        <div className="grid gap-4 sm:grid-cols-2">
          <MaskShadow className="rounded-xl border border-line" fade={24}>
            <ul className="px-1 py-1">
              {rows.slice(0, 8).map((row) => (
                <li className="px-3 py-2 text-sm text-ink-2" key={row}>
                  {row}
                </li>
              ))}
            </ul>
          </MaskShadow>
          <div className="relative overflow-hidden rounded-xl border border-line">
            <ul className="px-1 py-1">
              {rows.slice(0, 8).map((row) => (
                <li className="px-3 py-2 text-sm text-ink-2" key={row}>
                  {row}
                </li>
              ))}
            </ul>
            <ProgressiveBlur className="absolute inset-x-0 bottom-0" height={48} side="bottom">
              {null}
            </ProgressiveBlur>
          </div>
        </div>
      </DemoRow>
      <DemoRow label="Usage">
        <CodeSnippet
          code={`import { MaskShadow, ProgressiveBlur, ScrollArea, ScrollShadow } from "@hezhijie0327/zjdesign";\n\n<ScrollShadow maxHeight="12rem">{rows}</ScrollShadow>\n<ProgressiveBlur height={48} side="bottom" />`}
        />
      </DemoRow>
    </DemoCard>
  );
}

export function ShareSheetDemo() {
  const { t } = useT();
  return (
    <DemoCard className="space-y-6">
      <ShareSheetDemoInner label={t("demo.gaps.shareOpen")} />
      <DemoRow label="Usage">
        <CodeSnippet
          code={`import { ShareSheet } from "@hezhijie0327/zjdesign";\n\n<ShareSheet cardSubtitle="ZJ family" cardTitle="Warm paper" covers={[url]}\n  href={location.href} onClose={close} open={open} />`}
        />
      </DemoRow>
    </DemoCard>
  );
}

function ShareSheetDemoInner({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="outline">
        {label}
      </Button>
      <ShareSheet
        cardSubtitle="The ZJ family design system"
        cardTitle="ZJDesign — warm paper, ink, amber gold"
        covers={[
          "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600",
          "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600",
        ]}
        footer="zjdesign.dev"
        href="https://github.com/hezhijie0327/ZJDesign"
        kicker="ZJDesign"
        labels={{
          cardAlt: "Composed share card",
          cardMaking: "Making the card…",
          copyLink: "Copy link",
          copied: "Copied",
          hint: "Share this page with the composed card or the plain link.",
          saveCard: "Save card",
          systemShare: "System share",
          title: "Share",
        }}
        onClose={() => setOpen(false)}
        open={open}
        scanLabel="Scan to open"
        stamp="SEALED · 2026"
      />
    </>
  );
}

export function BlockFamilyDemo() {
  const { t } = useT();
  return (
    <DemoCard className="space-y-6">
      <DemoRow label="Block (titled panel)">
        <Block
          extra={<span className="font-mono text-xs text-ink-3">block.tsx</span>}
          title={t("demo.gaps.blockTitle")}
        >
          <p className="text-sm text-ink-2">{t("demo.gaps.blockBody")}</p>
        </Block>
      </DemoRow>
      <DemoRow label="FocusScope (trap + loop)">
        <FocusScope className="rounded-xl border border-line p-4" trap>
          <p className="mb-3 text-xs text-ink-3">{t("demo.gaps.focusNote")}</p>
          <div className="flex gap-2">
            <Button variant="outline">first</Button>
            <Button variant="outline">second</Button>
          </div>
        </FocusScope>
      </DemoRow>
      <DemoRow label="Freeze / MotionProvider">
        <FreezeDemo />
        <p className="mt-3 text-xs text-ink-3">{t("demo.gaps.freezeNote")}</p>
        <p className="mt-1 text-xs text-ink-3">MotionProvider wraps the app; useMotionEnabled reads it.</p>
      </DemoRow>
      <DemoRow label="Usage">
        <CodeSnippet
          code={`import { Block, FocusScope, Freeze, MotionProvider } from "@hezhijie0327/zjdesign";\n\n<Block title="Panel" extra={meta}>…</Block>\n<FocusScope trap>{fields}</FocusScope>\n<Freeze frozen={streaming}>{log}</Freeze>`}
        />
      </DemoRow>
    </DemoCard>
  );
}

function FreezeDemo() {
  const [frozen, setFrozen] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={() => setFrozen((v) => !v)} variant="outline">
        {frozen ? "unfreeze" : "freeze"}
      </Button>
      <Freeze frozen={frozen}>
        <Tick />
      </Freeze>
    </div>
  );
}

function Tick() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setN((v) => v + 1), 500);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="font-mono text-sm text-ink">{n}</span>;
}

export function PostmarkComponentDemo() {
  const { t } = useT();
  return (
    <DemoCard className="space-y-6">
      <DemoRow label="paper/Postmark (the component)">
        <div className="flex flex-wrap items-center gap-8 py-4">
          <Postmark className="size-24 rotate-12" label="SEALED · 2026" tone="accent" />
          <Postmark className="size-20 -rotate-6" label="ZJ BLOG" tone="warning" />
        </div>
      </DemoRow>
      <DemoRow label="Usage">
        <CodeSnippet
          code={`import { Postmark } from "@hezhijie0327/zjdesign/paper";\n\n<Postmark className="size-24 rotate-12" label="SEALED · 2026" />`}
        />
      </DemoRow>
    </DemoCard>
  );
}
