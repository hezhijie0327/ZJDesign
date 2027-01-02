// JSX scenario examples for the 5 component-role routes in gaps.tsx.
// Imported ONLY by playground/src/demos/gaps.tsx.
// Tooltip examples omit `always` so no fixed bubble overlays the page on mount.
// Modal examples stay closed on initial mount; MotionProvider example starts enabled=true.

import { Block, Button, MotionProvider, ScrollShadow, ShareSheet, Tooltip } from "@hezhijie0327/zjdesign";
import { Postmark } from "@hezhijie0327/zjdesign/paper";
import { type ReactNode, useMemo, useState } from "react";
import type { StringKey } from "../../lib/i18n/en.ts";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

function buildModule(importLines: string[], exportName: string, bodyLines: string[], jsxLines: string[]): string {
  return [
    ...importLines,
    "",
    `export function ${exportName}() {`,
    ...bodyLines.map((line) => `  ${line}`),
    "  return (",
    ...jsxLines.map((line) => `    ${line}`),
    "  );",
    "}",
    "",
  ].join("\n");
}

function docExample(
  id: string,
  filename: string,
  titleKey: StringKey,
  rationaleKey: StringKey,
  code: string,
  specimen: ReactNode,
): DemoDocExample {
  return { id, filename, titleKey, rationaleKey, code, specimen };
}

/* ── Tooltip (2) ───────────────────────────────────────────────────────── */

const TOOLTIP_SIDES_CODE = buildModule(
  ['import { Button, Tooltip } from "@hezhijie0327/zjdesign";'],
  "TooltipSidesExample",
  [],
  [
    '<div className="flex flex-wrap items-center gap-4 py-4">',
    '<Tooltip content="Top placement tip" side="top"><Button variant="outline" size="sm">top</Button></Tooltip>',
    '<Tooltip content="Bottom placement tip" side="bottom"><Button variant="outline" size="sm">bottom</Button></Tooltip>',
    '<Tooltip content="Left placement tip" side="left"><Button variant="outline" size="sm">left</Button></Tooltip>',
    '<Tooltip content="Right placement tip" side="right"><Button variant="outline" size="sm">right</Button></Tooltip>',
    "</div>",
  ],
);

const TOOLTIP_PRESERVE_CODE = buildModule(
  ['import { Button, Tooltip } from "@hezhijie0327/zjdesign";'],
  "TooltipDescribedByExample",
  [],
  [
    '<div className="space-y-2">',
    '<p id="doc-tip-existing" className="sr-only">Draft autosaves every minute</p>',
    '<Tooltip content={<span><strong>Shortcut</strong> Ctrl+S saves now</span>} side="bottom">',
    '  <Button aria-describedby="doc-tip-existing" variant="primary" size="sm">Save draft</Button>',
    "</Tooltip>",
    "</div>",
  ],
);

/* ── ScrollShadow (2) ──────────────────────────────────────────────────── */

const SCROLL_HORIZ_CODE = buildModule(
  ['import { ScrollShadow } from "@hezhijie0327/zjdesign";'],
  "ScrollShadowHorizontalExample",
  [
    'const tags = ["Tokens", "Paper optics", "Amber gold", "Typography", "Fragments", "Motion", "Subpaths", "RTL safe"];',
  ],
  [
    '<div className="w-full max-w-sm">',
    '<ScrollShadow className="rounded-field border border-line" fade={20} orientation="horizontal" scrollbarNone>',
    '<div className="flex gap-2 p-2">',
    "{tags.map((tag) => (",
    '  <span className="shrink-0 rounded-full bg-surface-2 px-3 py-1 font-mono text-xs text-ink-2" key={tag}>{tag}</span>',
    "))}",
    "</div>",
    "</ScrollShadow>",
    "</div>",
  ],
);

const SCROLL_REACH_ITEMS = Array.from({ length: 12 }, (_, i) => `Log line ${String(i + 1).padStart(2, "0")}`);

function ScrollReachSpecimen() {
  const [reached, setReached] = useState(false);
  return (
    <div className="w-full max-w-sm space-y-2">
      <ScrollShadow
        className="rounded-field border border-line"
        fade={16}
        maxHeight="10rem"
        onReachBottom={() => setReached(true)}
      >
        <ul className="divide-y divide-line/60">
          {SCROLL_REACH_ITEMS.map((row) => (
            <li className="px-3 py-2 font-mono text-xs text-ink-2" key={row}>
              {row}
            </li>
          ))}
        </ul>
      </ScrollShadow>
      <p className="font-mono text-xs text-ink-3">reached: {String(reached)}</p>
    </div>
  );
}

const SCROLL_REACH_CODE = buildModule(
  ['import { ScrollShadow } from "@hezhijie0327/zjdesign";', 'import { useState } from "react";'],
  "ScrollShadowReachExample",
  [`const rows = ${JSON.stringify(SCROLL_REACH_ITEMS)};`, "const [reached, setReached] = useState(false);"],
  [
    '<div className="w-full max-w-sm space-y-2">',
    '<ScrollShadow className="rounded-field border border-line" fade={16} maxHeight="10rem" onReachBottom={() => setReached(true)}>',
    '<ul className="divide-y divide-line/60">',
    "  {rows.map((row) => (",
    '    <li className="px-3 py-2 font-mono text-xs text-ink-2" key={row}>{row}</li>',
    "  ))}",
    "</ul>",
    "</ScrollShadow>",
    '<p className="font-mono text-xs text-ink-3">reached: {String(reached)}</p>',
    "</div>",
  ],
);

/* ── ShareSheet (1 closed-by-default example) ──────────────────────────── */

function ShareSheetClosedSpecimen() {
  const [open, setOpen] = useState(false);
  const covers = useMemo(() => ["/media/paper-photo.webp", "/icons/icon-192.png"], []);
  return (
    <div>
      <Button onClick={() => setOpen(true)} variant="outline">
        Share article card
      </Button>
      <ShareSheet
        open={open}
        onClose={() => setOpen(false)}
        href="https://example.com/posts/warm-paper"
        cardTitle="Warm paper, ink and amber gold"
        cardSubtitle="One versioned design language"
        covers={covers}
        kicker="ZJBlog"
        footer="example.com"
        scanLabel="Scan to read"
        stamp="SEALED"
        fileName="warm-paper-share.png"
        labels={{
          title: "Share this article",
          eyebrow: "ZJ BLOG",
          hint: "Save the share card image or copy the link.",
          saveCard: "Save card",
          copyLink: "Copy link",
          copied: "Copied",
          systemShare: "System share",
          cardMaking: "Composing card…",
          cardAlt: "Composed share card",
        }}
      />
    </div>
  );
}

const SHARE_CLOSED_CODE = buildModule(
  ['import { Button, ShareSheet } from "@hezhijie0327/zjdesign";', 'import { useMemo, useState } from "react";'],
  "ShareSheetClosedExample",
  [
    "const [open, setOpen] = useState(false);",
    'const covers = useMemo(() => ["/media/paper-photo.webp", "/icons/icon-192.png"], []);',
  ],
  [
    "<div>",
    '<Button onClick={() => setOpen(true)} variant="outline">',
    "      Share article card",
    "    </Button>",
    "    <ShareSheet",
    "      open={open}",
    "      onClose={() => setOpen(false)}",
    '      href="https://example.com/posts/warm-paper"',
    '      cardTitle="Warm paper, ink and amber gold"',
    '      cardSubtitle="One versioned design language"',
    "      covers={covers}",
    '      kicker="ZJBlog"',
    '      footer="example.com"',
    '      scanLabel="Scan to read"',
    '      stamp="SEALED"',
    '      fileName="warm-paper-share.png"',
    "      labels={{",
    '        title: "Share this article",',
    '        eyebrow: "ZJ BLOG",',
    '        hint: "Save the share card image or copy the link.",',
    '        saveCard: "Save card",',
    '        copyLink: "Copy link",',
    '        copied: "Copied",',
    '        systemShare: "System share",',
    '        cardMaking: "Composing card…",',
    '        cardAlt: "Composed share card",',
    "      }}",
    "    />",
    "  </div>",
  ],
);

/* ── Block + MotionProvider (2) ────────────────────────────────────────── */

const BLOCK_SHELLS_CODE = buildModule(
  ['import { Block } from "@hezhijie0327/zjdesign";'],
  "BlockShellCompareExample",
  [],
  [
    '<div className="grid grid-cols-1 w-full min-w-0 items-start gap-4 sm:grid-cols-2">',
    '<Block extra={<span className="font-mono text-xs text-ink-3">v0.12</span>} title="Version panel"><p className="text-sm text-ink-2">Card shell with divided header.</p></Block>',
    '<Block bare padding="p-3" title="Bare section"><p className="text-sm text-ink-2">Eyebrow header and no card chrome.</p></Block>',
    "</div>",
  ],
);

function MotionToggleSpecimen() {
  const [motionOn, setMotionOn] = useState(true);
  return (
    <div className="w-full space-y-3">
      <Button onClick={() => setMotionOn((v) => !v)} size="sm" variant="outline">
        Toggle motion enabled ({String(motionOn)})
      </Button>
      <MotionProvider enabled={motionOn}>
        <Block title="Motion-aware subtree">
          <p className="text-sm text-ink-2">Context enabled = {String(motionOn)}</p>
        </Block>
      </MotionProvider>
    </div>
  );
}

const MOTION_GATE_CODE = buildModule(
  ['import { Block, Button, MotionProvider } from "@hezhijie0327/zjdesign";', 'import { useState } from "react";'],
  "MotionProviderGateExample",
  ["const [motionOn, setMotionOn] = useState(true);"],
  [
    '<div className="w-full space-y-3">',
    '<Button onClick={() => setMotionOn((v) => !v)} size="sm" variant="outline">',
    "      Toggle motion enabled ({String(motionOn)})",
    "    </Button>",
    "    <MotionProvider enabled={motionOn}>",
    '      <Block title="Motion-aware subtree">',
    '        <p className="text-sm text-ink-2">Context enabled = {String(motionOn)}</p>',
    "      </Block>",
    "    </MotionProvider>",
    "  </div>",
  ],
);

/* ── Postmark (2 examples — imports from ./paper ONLY) ─────────────────── */

const POSTMARK_TONES_CODE = buildModule(
  ['import { Postmark } from "@hezhijie0327/zjdesign/paper";'],
  "PostmarkTonesExample",
  [],
  [
    '<div className="flex flex-wrap items-center gap-6 py-2">',
    '<Postmark date="2026.12" label="SEALED" />',
    '<Postmark className="size-24 rotate-3" date="2026.06" label="ARCHIVED" tone="warning" />',
    "</div>",
  ],
);

const POSTMARK_INFO_CODE = buildModule(
  ['import { Postmark } from "@hezhijie0327/zjdesign/paper";'],
  "PostmarkInformativeExample",
  [],
  [
    '<div className="flex flex-wrap items-center gap-6 py-2">',
    '<Postmark date="2026-12-27" decorative={false} label="VERIFIED" />',
    '<Postmark animate className="size-24" label="SEAL" />',
    "</div>",
  ],
);

export const tooltipDocExamples: readonly DemoDocExample[] = [
  docExample(
    "four-sides-intent-closed",
    "TooltipPlacementSides.tsx",
    "demo.docsD.tooltip.exSidesTitle",
    "demo.docsD.tooltip.exSidesWhy",
    TOOLTIP_SIDES_CODE,
    <div className="flex flex-wrap items-center gap-4 py-4">
      <Tooltip content="Top placement tip" side="top">
        <Button variant="outline" size="sm">
          top
        </Button>
      </Tooltip>
      <Tooltip content="Bottom placement tip" side="bottom">
        <Button variant="outline" size="sm">
          bottom
        </Button>
      </Tooltip>
      <Tooltip content="Left placement tip" side="left">
        <Button variant="outline" size="sm">
          left
        </Button>
      </Tooltip>
      <Tooltip content="Right placement tip" side="right">
        <Button variant="outline" size="sm">
          right
        </Button>
      </Tooltip>
    </div>,
  ),
  docExample(
    "preserve-existing-describedby",
    "TooltipRichDescription.tsx",
    "demo.docsD.tooltip.exPreserveTitle",
    "demo.docsD.tooltip.exPreserveWhy",
    TOOLTIP_PRESERVE_CODE,
    <div className="space-y-2">
      <p id="doc-tip-existing" className="sr-only">
        Draft autosaves every minute
      </p>
      <Tooltip
        content={
          <span>
            <strong>Shortcut</strong> Ctrl+S saves now
          </span>
        }
        side="bottom"
      >
        <Button aria-describedby="doc-tip-existing" variant="primary" size="sm">
          Save draft
        </Button>
      </Tooltip>
    </div>,
  ),
];

export const scrollShadowDocExamples: readonly DemoDocExample[] = [
  docExample(
    "horizontal-tags-fade",
    "ScrollShadowHorizontalTags.tsx",
    "demo.docsD.scroll.exHorizTitle",
    "demo.docsD.scroll.exHorizWhy",
    SCROLL_HORIZ_CODE,
    <div className="w-full max-w-sm">
      <ScrollShadow className="rounded-field border border-line" fade={20} orientation="horizontal" scrollbarNone>
        <div className="flex gap-2 p-2">
          {["Tokens", "Paper optics", "Amber gold", "Typography", "Fragments", "Motion", "Subpaths", "RTL safe"].map(
            (tag) => (
              <span className="shrink-0 rounded-full bg-surface-2 px-3 py-1 font-mono text-xs text-ink-2" key={tag}>
                {tag}
              </span>
            ),
          )}
        </div>
      </ScrollShadow>
    </div>,
  ),
  docExample(
    "vertical-reach-callback",
    "ScrollShadowReachBottom.tsx",
    "demo.docsD.scroll.exReachTitle",
    "demo.docsD.scroll.exReachWhy",
    SCROLL_REACH_CODE,
    <ScrollReachSpecimen />,
  ),
];

export const shareSheetDocExamples: readonly DemoDocExample[] = [
  docExample(
    "closed-local-covers-card",
    "ShareSheetLocalCovers.tsx",
    "demo.docsD.share.exOpenTitle",
    "demo.docsD.share.exOpenWhy",
    SHARE_CLOSED_CODE,
    <ShareSheetClosedSpecimen />,
  ),
];

export const blockDocExamples: readonly DemoDocExample[] = [
  docExample(
    "card-vs-bare-shell",
    "BlockCardVsBare.tsx",
    "demo.docsD.block.exShellTitle",
    "demo.docsD.block.exShellWhy",
    BLOCK_SHELLS_CODE,
    <div className="grid grid-cols-1 w-full min-w-0 items-start gap-4 sm:grid-cols-2">
      <Block extra={<span className="font-mono text-xs text-ink-3">v0.12</span>} title="Version panel">
        <p className="text-sm text-ink-2">Card shell with divided header.</p>
      </Block>
      <Block bare padding="p-3" title="Bare section">
        <p className="text-sm text-ink-2">Eyebrow header and no card chrome.</p>
      </Block>
    </div>,
  ),
  docExample(
    "motion-provider-gate-toggle",
    "MotionProviderGate.tsx",
    "demo.docsD.block.exMotionTitle",
    "demo.docsD.block.exMotionWhy",
    MOTION_GATE_CODE,
    <MotionToggleSpecimen />,
  ),
];

export const postmarkDocExamples: readonly DemoDocExample[] = [
  docExample(
    "tones-date-angle-override",
    "PostmarkToneDateSeal.tsx",
    "demo.docsD.postmark.exToneTitle",
    "demo.docsD.postmark.exToneWhy",
    POSTMARK_TONES_CODE,
    <div className="flex flex-wrap items-center gap-6 py-2">
      <Postmark date="2026.12" label="SEALED" />
      <Postmark className="size-24 rotate-3" date="2026.06" label="ARCHIVED" tone="warning" />
    </div>,
  ),
  docExample(
    "informative-and-animate",
    "PostmarkInformativeSeal.tsx",
    "demo.docsD.postmark.exInfoTitle",
    "demo.docsD.postmark.exInfoWhy",
    POSTMARK_INFO_CODE,
    <div className="flex flex-wrap items-center gap-6 py-2">
      <Postmark date="2026-12-27" decorative={false} label="VERIFIED" />
      <Postmark animate className="size-24" label="SEAL" />
    </div>,
  ),
];
