// JSX scenario examples for the 4 component-role routes in paper-showcase.tsx.
// Imported ONLY by playground/src/demos/paper-showcase.tsx.
// Modal examples stay closed on initial mount (zero canvas compose / WebCrypto);
// SealedDossier example uses the public contentHtml branch (zero PBKDF2 work).

import {
  Badge,
  Button,
  composePolaroidPoster,
  POLAROID_POSTER_ASPECT,
  PolaroidCard,
  PosterShareSheet,
  SealedDossier,
  TagGraphCard,
} from "@hezhijie0327/zjdesign";
import { Markdown } from "@hezhijie0327/zjdesign/markdown";
import type { ReactNode } from "react";
import { useCallback, useMemo, useState } from "react";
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

/* ── PolaroidCard (2) ──────────────────────────────────────────────────── */

const POLAROID_TORQUE_CODE = buildModule(
  ['import { PolaroidCard } from "@hezhijie0327/zjdesign";'],
  "PolaroidTorqueCompareExample",
  [],
  [
    '<div className="grid grid-cols-1 w-full min-w-0 items-start gap-4 sm:grid-cols-2">',
    "<PolaroidCard",
    '  alt="Corner taped print"',
    '  src="/media/paper-photo.webp"',
    '  tape={{ corner: "start", seed: "polaroid-doc-auto" }}',
    '  tilt="auto"',
    ">",
    '<p className="font-serif text-base font-semibold text-ink">Start-corner tape tilts</p>',
    "</PolaroidCard>",
    "<PolaroidCard",
    '  alt="Center taped print"',
    '  src="/media/paper-photo.webp"',
    '  tape={{ corner: "center", seed: "polaroid-doc-center" }}',
    '  tilt="auto"',
    ">",
    '<p className="font-serif text-base font-semibold text-ink">Center tape stays 0°</p>',
    "</PolaroidCard>",
    "</div>",
  ],
);

const POLAROID_SLOTS_CODE = buildModule(
  ['import { Badge, PolaroidCard } from "@hezhijie0327/zjdesign";'],
  "PolaroidMultiTapeSlotsExample",
  [],
  [
    '<div className="w-full max-w-xs">',
    "<PolaroidCard",
    '  alt="Sticker with two corner tapes"',
    '  src="/icons/icon-512.png"',
    '  fit="contain"',
    '  tapes={[{ corner: "start", seed: "polaroid-pair-a" }, { corner: "end", seed: "polaroid-pair-b" }]}',
    '  tilt="auto"',
    '  badge={<Badge tone="accent" variant="solid">New</Badge>}',
    '  badgeEnd={<span className="rounded-full bg-paper px-2 py-0.5 font-mono text-xs text-ink shadow-card">×3</span>}',
    '  photoOverlay={<span className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink shadow-card">Preview</span>}',
    ">",
    '<p className="text-xs text-ink-2">Pair of tapes keeps auto tilt straight.</p>',
    "</PolaroidCard>",
    "</div>",
  ],
);

/* ── PosterShareSheet (1 closed-by-default example) ────────────────────── */

function PosterShareClosedSpecimen() {
  const [open, setOpen] = useState(false);
  const compose = useCallback(
    (qrSvg: string) =>
      composePolaroidPoster({
        cardTitle: "ZJDesign",
        subtitle: "Warm paper, ink and amber gold",
        kicker: "ZJDESIGN",
        footer: "zjdesign.example",
        metaRight: "NO. 2026",
        covers: [{ src: "/media/paper-photo.webp", caption: "Paper sample" }],
        linesKicker: "Highlights",
        lines: [
          { label: "Tokens", value: "39" },
          { label: "Theme tiers", value: "3" },
        ],
        note: "One shared design language.",
        moreLabel: "More",
        stamp: "SEALED",
        stampDate: "2026.12",
        scanLabel: "Scan to open",
        url: "https://example.com/zjdesign",
        qrSvg,
      }),
    [],
  );
  return (
    <div className="w-full max-w-md">
      <Button variant="primary" onClick={() => setOpen(true)}>
        Open poster share sheet
      </Button>
      <PosterShareSheet
        open={open}
        onClose={() => setOpen(false)}
        href="https://example.com/zjdesign"
        compose={compose}
        aspectRatio={POLAROID_POSTER_ASPECT}
        fileName="zjdesign-doc-poster.png"
        qrProps={{ dotStyle: "rounded", eyeStyle: "rounded" }}
        summary={
          <div className="rounded-field border border-line bg-surface p-3 text-xs text-ink-2">
            PNG poster · 1080 × 1580 · rounded QR dots
          </div>
        }
        shareTitle="ZJDesign poster"
        shareText="Shared from the ZJDesign playground"
        labels={{
          title: "Share poster",
          hint: "Save the composed PNG or copy the link.",
          saveCard: "Save PNG",
          copyLink: "Copy link",
          copied: "Copied",
          systemShare: "System share",
          cardMaking: "Composing poster…",
          cardAlt: "Composed poster preview",
          qrHint: "Scan to open link",
          sendImage: "Send image file",
        }}
      />
    </div>
  );
}

const POSTER_CLOSED_CODE = buildModule(
  [
    'import { Button, composePolaroidPoster, POLAROID_POSTER_ASPECT, PosterShareSheet } from "@hezhijie0327/zjdesign";',
    'import { useCallback, useMemo, useState } from "react";',
  ],
  "PosterShareClosedTriggerExample",
  [
    "const [open, setOpen] = useState(false);",
    "const compose = useCallback(",
    "  (qrSvg: string) =>",
    "    composePolaroidPoster({",
    '      cardTitle: "ZJDesign",',
    '      subtitle: "Warm paper, ink and amber gold",',
    '      kicker: "ZJDESIGN",',
    '      footer: "zjdesign.example",',
    '      metaRight: "NO. 2026",',
    '      covers: [{ src: "/media/paper-photo.webp", caption: "Paper sample" }],',
    '      linesKicker: "Highlights",',
    "      lines: [",
    '        { label: "Tokens", value: "39" },',
    '        { label: "Theme tiers", value: "3" },',
    "      ],",
    '      note: "One shared design language.",',
    '      moreLabel: "More",',
    '      stamp: "SEALED",',
    '      stampDate: "2026.12",',
    '      scanLabel: "Scan to open",',
    '      url: "https://example.com/zjdesign",',
    "      qrSvg,",
    "    }),",
    "  [],",
    ");",
  ],
  [
    '<div className="w-full max-w-md">',
    '<Button variant="primary" onClick={() => setOpen(true)}>',
    "        Open poster share sheet",
    "      </Button>",
    "      <PosterShareSheet",
    "        open={open}",
    "        onClose={() => setOpen(false)}",
    '        href="https://example.com/zjdesign"',
    "        compose={compose}",
    "        aspectRatio={POLAROID_POSTER_ASPECT}",
    '        fileName="zjdesign-doc-poster.png"',
    '        qrProps={{ dotStyle: "rounded", eyeStyle: "rounded" }}',
    "        summary={",
    '          <div className="rounded-field border border-line bg-surface p-3 text-xs text-ink-2">',
    "            PNG poster · 1080 × 1580 · rounded QR dots",
    "          </div>",
    "        }",
    '        shareTitle="ZJDesign poster"',
    '        shareText="Shared from the ZJDesign playground"',
    "        labels={{",
    '          title: "Share poster",',
    '          hint: "Save the composed PNG or copy the link.",',
    '          saveCard: "Save PNG",',
    '          copyLink: "Copy link",',
    '          copied: "Copied",',
    '          systemShare: "System share",',
    '          cardMaking: "Composing poster…",',
    '          cardAlt: "Composed poster preview",',
    '          qrHint: "Scan to open link",',
    '          sendImage: "Send image file",',
    "        }}",
    "      />",
    "    </div>",
  ],
);

/* ── TagGraphCard (2) ──────────────────────────────────────────────────── */

const TAG_FILTER_GRAPH_JSON =
  '{"nodes":[{"tag":"tokens","uses":4},{"tag":"paper","uses":3},{"tag":"motion","uses":2}],"edges":[{"a":"tokens","b":"paper","w":3},{"a":"paper","b":"motion","w":2}]}';

function TagGraphFilterSpecimen() {
  const [activeTag, setActiveTag] = useState<string | null>("tokens");
  const [focusTag, setFocusTag] = useState<string | null>(null);
  const graph = useMemo(
    () => ({
      nodes: [
        { tag: "tokens", uses: 4 },
        { tag: "paper", uses: 3 },
        { tag: "motion", uses: 2 },
      ],
      edges: [
        { a: "tokens", b: "paper", w: 3 },
        { a: "paper", b: "motion", w: 2 },
      ],
    }),
    [],
  );
  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setFocusTag("paper")}>
          Focus paper node
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setActiveTag(null)}>
          Clear filter
        </Button>
      </div>
      <TagGraphCard
        activeTag={activeTag}
        graph={graph}
        title="Co-tag lens"
        onFocusConsumed={() => setFocusTag(null)}
        focusTag={focusTag}
        onSelectTag={setActiveTag}
      />
    </div>
  );
}

const TAG_FILTER_CODE = buildModule(
  ['import { Button, TagGraphCard } from "@hezhijie0327/zjdesign";', 'import { useMemo, useState } from "react";'],
  "TagGraphControlledFilterExample",
  [
    'const [activeTag, setActiveTag] = useState<string | null>("tokens");',
    "const [focusTag, setFocusTag] = useState<string | null>(null);",
    `const graph = useMemo(() => (${TAG_FILTER_GRAPH_JSON}), []);`,
  ],
  [
    '<div className="w-full space-y-3">',
    '<div className="flex flex-wrap items-center gap-2">',
    '<Button size="sm" variant="outline" onClick={() => setFocusTag("paper")}>',
    "          Focus paper node",
    "        </Button>",
    '<Button size="sm" variant="ghost" onClick={() => setActiveTag(null)}>',
    "          Clear filter",
    "        </Button>",
    "      </div>",
    "      <TagGraphCard",
    "        activeTag={activeTag}",
    "        graph={graph}",
    '        title="Co-tag lens"',
    "        onFocusConsumed={() => setFocusTag(null)}",
    "        focusTag={focusTag}",
    "        onSelectTag={setActiveTag}",
    "      />",
    "    </div>",
  ],
);

const TAG_STATES_CODE = buildModule(
  ['import { TagGraphCard } from "@hezhijie0327/zjdesign";'],
  "TagGraphStateMatrixExample",
  [],
  [
    '<div className="grid grid-cols-1 w-full min-w-0 gap-4 md:grid-cols-3">',
    '<div className="min-w-0">',
    '<TagGraphCard graph={null} onSelectTag={() => undefined} title="Loading graph" />',
    "</div>",
    '<div className="min-w-0">',
    '<TagGraphCard graph={{ nodes: [], edges: [] }} onSelectTag={() => undefined} title="Empty graph" />',
    "</div>",
    '<div className="min-w-0">',
    '<TagGraphCard error graph={null} onSelectTag={() => undefined} title="Error graph" />',
    "</div>",
    "</div>",
  ],
);

/* ── SealedDossier (1 unsealed public example — zero WebCrypto work) ────── */

function SealedOpenSpecimen() {
  const renderProse = useCallback((html: string) => <Markdown htmlMode="allow">{html}</Markdown>, []);
  return (
    <SealedDossier
      base={{
        slug: "doc-open-brief",
        title: "Design brief",
        date: "2026-12-18",
        contentHtml:
          "<p>This brief is <strong>public</strong>, so it renders immediately without a passphrase prompt.</p><ul><li>No WebCrypto derivation</li><li>Same renderProse host pipeline</li></ul>",
      }}
      brand="ZJDesign"
      namespace="docsD-open-example"
      labels={{
        sectionTitle: "Public design brief",
        sectionEn: "UNSEALED",
      }}
      postmarkLabel="BRIEF"
      renderProse={renderProse}
    />
  );
}

const SEALED_OPEN_CODE = buildModule(
  [
    'import { SealedDossier } from "@hezhijie0327/zjdesign";',
    'import { Markdown } from "@hezhijie0327/zjdesign/markdown";',
    'import { useCallback } from "react";',
  ],
  "SealedDossierOpenBriefExample",
  [
    "const renderProse = useCallback(",
    '  (html: string) => <Markdown htmlMode="allow">{html}</Markdown>,',
    "  [],",
    ");",
  ],
  [
    "  <SealedDossier",
    "    base={{",
    '      slug: "doc-open-brief",',
    '      title: "Design brief",',
    '      date: "2026-12-18",',
    "      contentHtml:",
    '        "<p>This brief is <strong>public</strong>, so it renders immediately without a passphrase prompt.</p><ul><li>No WebCrypto derivation</li><li>Same renderProse host pipeline</li></ul>",',
    "    }}",
    '    brand="ZJDesign"',
    '    namespace="docsD-open-example"',
    "    labels={{",
    '      sectionTitle: "Public design brief",',
    '      sectionEn: "UNSEALED",',
    "    }}",
    '    postmarkLabel="BRIEF"',
    "    renderProse={renderProse}",
    "  />",
  ],
);

export const polaroidDocExamples: readonly DemoDocExample[] = [
  docExample(
    "torque-auto-start-vs-center",
    "PolaroidTorqueAutoCompare.tsx",
    "demo.docsD.polaroid.exTorqueTitle",
    "demo.docsD.polaroid.exTorqueWhy",
    POLAROID_TORQUE_CODE,
    <div className="grid grid-cols-1 w-full min-w-0 items-start gap-4 sm:grid-cols-2">
      <PolaroidCard
        alt="Corner taped print"
        src="/media/paper-photo.webp"
        tape={{ corner: "start", seed: "polaroid-doc-auto" }}
        tilt="auto"
      >
        <p className="font-serif text-base font-semibold text-ink">Start-corner tape tilts</p>
      </PolaroidCard>
      <PolaroidCard
        alt="Center taped print"
        src="/media/paper-photo.webp"
        tape={{ corner: "center", seed: "polaroid-doc-center" }}
        tilt="auto"
      >
        <p className="font-serif text-base font-semibold text-ink">Center tape stays 0°</p>
      </PolaroidCard>
    </div>,
  ),
  docExample(
    "multi-tape-overlays-contain",
    "PolaroidOverlaysContain.tsx",
    "demo.docsD.polaroid.exOverlaysTitle",
    "demo.docsD.polaroid.exOverlaysWhy",
    POLAROID_SLOTS_CODE,
    <div className="w-full max-w-xs">
      <PolaroidCard
        alt="Sticker with two corner tapes"
        src="/icons/icon-512.png"
        fit="contain"
        tapes={[
          { corner: "start", seed: "polaroid-pair-a" },
          { corner: "end", seed: "polaroid-pair-b" },
        ]}
        tilt="auto"
        badge={
          <Badge tone="accent" variant="solid">
            New
          </Badge>
        }
        badgeEnd={<span className="rounded-full bg-paper px-2 py-0.5 font-mono text-xs text-ink shadow-card">×3</span>}
        photoOverlay={
          <span className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink shadow-card">Preview</span>
        }
      >
        <p className="text-xs text-ink-2">Pair of tapes keeps auto tilt straight.</p>
      </PolaroidCard>
    </div>,
  ),
];

export const posterShareDocExamples: readonly DemoDocExample[] = [
  docExample(
    "closed-by-default-memoized-compose",
    "PosterShareSheetTrigger.tsx",
    "demo.docsD.poster.exOpenTitle",
    "demo.docsD.poster.exOpenWhy",
    POSTER_CLOSED_CODE,
    <PosterShareClosedSpecimen />,
  ),
];

export const tagGraphDocExamples: readonly DemoDocExample[] = [
  docExample(
    "controlled-active-and-focus-handover",
    "TagGraphHandover.tsx",
    "demo.docsD.tag.exFilterTitle",
    "demo.docsD.tag.exFilterWhy",
    TAG_FILTER_CODE,
    <TagGraphFilterSpecimen />,
  ),
  docExample(
    "null-empty-error-matrix",
    "TagGraphStateMatrix.tsx",
    "demo.docsD.tag.exStatesTitle",
    "demo.docsD.tag.exStatesWhy",
    TAG_STATES_CODE,
    <div className="grid grid-cols-1 w-full min-w-0 gap-4 md:grid-cols-3">
      <div className="min-w-0">
        <TagGraphCard graph={null} onSelectTag={() => undefined} title="Loading graph" />
      </div>
      <div className="min-w-0">
        <TagGraphCard graph={{ nodes: [], edges: [] }} onSelectTag={() => undefined} title="Empty graph" />
      </div>
      <div className="min-w-0">
        <TagGraphCard error graph={null} onSelectTag={() => undefined} title="Error graph" />
      </div>
    </div>,
  ),
];

export const sealedDossierDocExamples: readonly DemoDocExample[] = [
  docExample(
    "unsealed-content-html-branch",
    "SealedDossierOpenBrief.tsx",
    "demo.docsD.sealed.exOpenTitle",
    "demo.docsD.sealed.exOpenWhy",
    SEALED_OPEN_CODE,
    <SealedOpenSpecimen />,
  ),
];
