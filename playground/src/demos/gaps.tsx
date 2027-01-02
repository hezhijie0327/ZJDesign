import { Block, Button, MotionProvider, ScrollShadow, ShareSheet, Tooltip } from "@hezhijie0327/zjdesign";
import { useMotionAllowed } from "@hezhijie0327/zjdesign/hooks";
import { Postmark } from "@hezhijie0327/zjdesign/paper";
import { cn } from "@hezhijie0327/zjdesign/styles";
import { useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import {
  blockDocData,
  postmarkDocData,
  scrollShadowDocData,
  shareSheetDocData,
  tooltipDocData,
} from "./docs/docsDGapsDocData.ts";
import {
  blockDocExamples,
  postmarkDocExamples,
  scrollShadowDocExamples,
  shareSheetDocExamples,
  tooltipDocExamples,
} from "./docs/docsDGapsExamples.tsx";
import { CodeSnippet, DemoCard, DemoRow } from "./shared.tsx";

/* The gap pages: components with no playground presence before the 2026-12
   restructure — Tooltip, the scroll-surface kit, ShareSheet, the Block
   family, and the Postmark component (its page previously rendered the
   raw .paper-postmark class instead). */

export function TooltipDemo() {
  const { t } = useT();
  const playground = (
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

  return <DemoDoc data={tooltipDocData} examples={tooltipDocExamples} playground={playground} />;
}

export function ScrollSurfacesDemo() {
  const rows = Array.from({ length: 14 }, (_, i) => `Row ${String(i + 1).padStart(2, "0")}`);
  const playground = (
    <DemoCard className="space-y-6">
      <DemoRow label="ScrollShadow (edge masks + optional bottom reach)">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ScrollShadow className="rounded-card border border-line" maxHeight="12rem">
            <ul className="divide-y divide-line/70">
              {rows.map((row) => (
                <li className="px-4 py-2 text-sm text-ink-2" key={row}>
                  {row}
                </li>
              ))}
            </ul>
          </ScrollShadow>
          <ScrollShadow className="rounded-card border border-line" fade={24} maxHeight="12rem" scrollbarNone>
            <ul className="divide-y divide-line/70">
              {[...rows, ...rows.map((r) => `${r} ·`)].map((row) => (
                <li className="px-4 py-2 text-sm text-ink-2" key={row}>
                  {row}
                </li>
              ))}
            </ul>
          </ScrollShadow>
        </div>
      </DemoRow>
      <DemoRow label="Usage">
        <CodeSnippet
          code={`import { ScrollShadow } from "@hezhijie0327/zjdesign";\n\n<ScrollShadow maxHeight="12rem" fade={16}>{rows}</ScrollShadow>`}
        />
      </DemoRow>
    </DemoCard>
  );

  return <DemoDoc data={scrollShadowDocData} examples={scrollShadowDocExamples} playground={playground} />;
}

export function ShareSheetDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard className="space-y-6">
      <ShareSheetDemoInner label={t("demo.gaps.shareOpen")} />
      <DemoRow label="Usage">
        <CodeSnippet
          code={`import { ShareSheet } from "@hezhijie0327/zjdesign";\n\n<ShareSheet cardSubtitle="ZJ family" cardTitle="Warm paper" covers={[url]}\n  href={location.href} onClose={close} open={open} />`}
        />
      </DemoRow>
    </DemoCard>
  );

  return <DemoDoc data={shareSheetDocData} examples={shareSheetDocExamples} playground={playground} />;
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
  const [motionOn, setMotionOn] = useState(true);
  const { t } = useT();
  const playground = (
    <DemoCard className="space-y-6">
      <DemoRow label="Block (titled panel)">
        <Block
          extra={<span className="font-mono text-xs text-ink-3">Block.tsx</span>}
          title={t("demo.gaps.blockTitle")}
        >
          <p className="text-sm text-ink-2">{t("demo.gaps.blockBody")}</p>
        </Block>
      </DemoRow>
      <DemoRow label="MotionProvider (context motion gate)">
        <div className="space-y-3 rounded-card border border-line p-4">
          <Button onClick={() => setMotionOn((v) => !v)} size="sm" variant="outline">
            {motionOn ? "Motion: on" : "Motion: off"}
          </Button>
          <MotionProvider enabled={motionOn}>
            <MotionProbe />
          </MotionProvider>
          <p className="text-xs text-ink-3">{t("demo.gaps.freezeNote")}</p>
        </div>
      </DemoRow>
      <DemoRow label="Usage">
        <CodeSnippet
          code={`import { Block, MotionProvider } from "@hezhijie0327/zjdesign";\n\n<Block title="Panel" extra={meta}>…</Block>\n<MotionProvider enabled={motionAllowed}>{children}</MotionProvider>`}
        />
      </DemoRow>
    </DemoCard>
  );

  return <DemoDoc data={blockDocData} examples={blockDocExamples} playground={playground} />;
}

function MotionProbe() {
  const allowed = useMotionAllowed();
  return (
    <div className="flex items-center gap-2 text-sm text-ink">
      <span className={cn("size-2.5 rounded-full", allowed ? "bg-ok" : "bg-ink-3")} />
      <span className="font-mono text-xs">useMotionAllowed = {String(allowed)}</span>
    </div>
  );
}

export function PostmarkComponentDemo() {
  const playground = (
    <DemoCard className="space-y-6">
      <DemoRow label="paper/Postmark (the component)">
        <div className="flex flex-wrap items-center gap-8 py-4">
          <Postmark className="size-28" date="2026" label="SEALED" tone="accent" />
          <Postmark className="size-24 -rotate-6" label="ZJ BLOG" tone="warning" />
        </div>
      </DemoRow>
      <DemoRow label="Usage">
        <CodeSnippet
          code={`import { Postmark } from "@hezhijie0327/zjdesign/paper";\n\n<Postmark label="SEALED" date="2026" />\n<Postmark className="size-24 -rotate-6" label="ZJ BLOG" />`}
        />
      </DemoRow>
    </DemoCard>
  );

  return <DemoDoc data={postmarkDocData} examples={postmarkDocExamples} playground={playground} />;
}
