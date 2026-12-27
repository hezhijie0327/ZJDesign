// JSX scenario examples for brand.tsx component routes — imported ONLY by the
// lazy brand demo chunk. Never imported by ThemeGlyphsDemo or FaviconsDemo.

import { Button } from "@hezhijie0327/zjdesign";
import { FamilyMark, OgCard, Wordmark } from "@hezhijie0327/zjdesign/brand";
import { BackToTop } from "@hezhijie0327/zjdesign/layout";
import { useEffect, useRef, useState } from "react";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

// -------------------------------------------------------------- Wordmark

function WordmarkSizesSpecimen() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <Wordmark className="text-xl sm:text-2xl">ZJBlog</Wordmark>
      <Wordmark className="text-2xl sm:text-3xl">ZJDesign</Wordmark>
      <Wordmark className="text-3xl sm:text-4xl">ZJKVM</Wordmark>
    </div>
  );
}

const WM_SIZES_CODE = `import { Wordmark } from "@hezhijie0327/zjdesign/brand";

export function WordmarkFamilyLockups() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <Wordmark className="text-xl sm:text-2xl">ZJBlog</Wordmark>
      <Wordmark className="text-2xl sm:text-3xl">ZJDesign</Wordmark>
      <Wordmark className="text-3xl sm:text-4xl">ZJKVM</Wordmark>
    </div>
  );
}
`;

function WordmarkDotSpecimen() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <Wordmark className="text-2xl">ZJSearch</Wordmark>
      <Wordmark className="text-2xl text-ink" dotClassName="bg-ink-3">
        ZJSearch
      </Wordmark>
    </div>
  );
}

const WM_DOT_CODE = `import { Wordmark } from "@hezhijie0327/zjdesign/brand";

export function WordmarkCustomDotTone() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <Wordmark className="text-2xl">ZJSearch</Wordmark>
      <Wordmark className="text-2xl text-ink" dotClassName="bg-ink-3">
        ZJSearch
      </Wordmark>
    </div>
  );
}
`;

export const wordmarkDocExamples: readonly DemoDocExample[] = [
  {
    id: "family-lockups",
    filename: "WordmarkFamilyLockups.tsx",
    titleKey: "demo.docsA.wmExFamilyLockupsTitle",
    rationaleKey: "demo.docsA.wmExFamilyLockupsWhy",
    code: WM_SIZES_CODE,
    specimen: <WordmarkSizesSpecimen />,
  },
  {
    id: "dot-tone",
    filename: "WordmarkCustomDotTone.tsx",
    titleKey: "demo.docsA.wmExDotToneTitle",
    rationaleKey: "demo.docsA.wmExDotToneWhy",
    code: WM_DOT_CODE,
    specimen: <WordmarkDotSpecimen />,
  },
];

// ---------------------------------------------------------------- OgCard

function OgLightSpecimen() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.25);
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const sync = () => setScale(wrap.clientWidth / 1200 || 0.25);
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="aspect-[1200/630] w-full overflow-hidden rounded-field border border-line bg-bg" ref={wrapRef}>
      <div className="origin-top-left" style={{ transform: `scale(${scale})`, width: 1200, height: 630 }}>
        <OgCard
          author="ZHIJIE HE"
          host="www.zhijie.online"
          kicker="ZJDESIGN SYSTEM"
          motto="Stay Hungry, Stay Foolish."
          title="ZJDesign"
        />
      </div>
    </div>
  );
}

const OG_LIGHT_CODE = `import { OgCard } from "@hezhijie0327/zjdesign/brand";
import { useEffect, useRef, useState } from "react";

export function OgCardLightExportScale() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.25);
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const sync = () => setScale(wrap.clientWidth / 1200 || 0.25);
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="aspect-[1200/630] w-full overflow-hidden rounded-field border border-line bg-bg" ref={wrapRef}>
      <div className="origin-top-left" style={{ transform: "scale(" + scale + ")", width: 1200, height: 630 }}>
        <OgCard
          author="ZHIJIE HE"
          host="www.zhijie.online"
          kicker="ZJDESIGN SYSTEM"
          motto="Stay Hungry, Stay Foolish."
          title="ZJDesign"
        />
      </div>
    </div>
  );
}
`;

function OgFollowThemeSpecimen() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.25);
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const sync = () => setScale(wrap.clientWidth / 1200 || 0.25);
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="aspect-[1200/630] w-full overflow-hidden rounded-field border border-line bg-bg" ref={wrapRef}>
      <div className="origin-top-left" style={{ transform: `scale(${scale})`, width: 1200, height: 630 }}>
        <OgCard
          author="ZJ TEAM"
          forceLight={false}
          host="design.example.org"
          kicker="THEME NATIVE PREVIEW"
          lang="en"
          motto="Warm paper, ink and amber gold."
          title="ZJStudio"
        />
      </div>
    </div>
  );
}

const OG_THEME_CODE = `import { OgCard } from "@hezhijie0327/zjdesign/brand";
import { useEffect, useRef, useState } from "react";

export function OgCardFollowThemeScale() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.25);
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const sync = () => setScale(wrap.clientWidth / 1200 || 0.25);
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="aspect-[1200/630] w-full overflow-hidden rounded-field border border-line bg-bg" ref={wrapRef}>
      <div className="origin-top-left" style={{ transform: "scale(" + scale + ")", width: 1200, height: 630 }}>
        <OgCard
          author="ZJ TEAM"
          forceLight={false}
          host="design.example.org"
          kicker="THEME NATIVE PREVIEW"
          lang="en"
          motto="Warm paper, ink and amber gold."
          title="ZJStudio"
        />
      </div>
    </div>
  );
}
`;

export const ogCardDocExamples: readonly DemoDocExample[] = [
  {
    id: "light-export",
    filename: "OgCardLightExportScale.tsx",
    titleKey: "demo.docsA.ogExLightExportTitle",
    rationaleKey: "demo.docsA.ogExLightExportWhy",
    code: OG_LIGHT_CODE,
    specimen: <OgLightSpecimen />,
  },
  {
    id: "theme-follow",
    filename: "OgCardFollowThemeScale.tsx",
    titleKey: "demo.docsA.ogExThemeFollowTitle",
    rationaleKey: "demo.docsA.ogExThemeFollowWhy",
    code: OG_THEME_CODE,
    specimen: <OgFollowThemeSpecimen />,
  },
];

// ------------------------------------------------------------ FamilyMark

const PRODUCT_ITEMS = [
  { key: "blog", name: "ZJBlog" },
  { key: "search", name: "ZJSearch" },
  { key: "kvm", name: "ZJKVM" },
  { key: "studio", name: "ZJStudio" },
  { key: "design", name: "ZJDesign" },
] as const;

function FamilyMarkSetSpecimen() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      {PRODUCT_ITEMS.map((item) => (
        <div
          className="flex flex-col items-center gap-2 rounded-field border border-line bg-surface p-3"
          key={item.key}
        >
          <FamilyMark label={item.name} product={item.key} size={40} />
          <span className="text-xs text-ink-2">{item.name}</span>
        </div>
      ))}
    </div>
  );
}

const FM_SET_CODE = `import { FamilyMark } from "@hezhijie0327/zjdesign/brand";

export function FamilyMarkProductSet() {
  const marks = [
    { key: "blog", name: "ZJBlog" },
    { key: "search", name: "ZJSearch" },
    { key: "kvm", name: "ZJKVM" },
    { key: "studio", name: "ZJStudio" },
    { key: "design", name: "ZJDesign" },
  ] as const;
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      {marks.map((item) => (
        <div className="flex flex-col items-center gap-2 rounded-field border border-line bg-surface p-3" key={item.key}>
          <FamilyMark label={item.name} product={item.key} size={40} />
          <span className="text-xs text-ink-2">{item.name}</span>
        </div>
      ))}
    </div>
  );
}
`;

function FamilyMarkVariantsSpecimen() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <FamilyMark hideDot product="design" size={56} />
      <FamilyMark glyph="M24 50 L76 50 M50 24 L50 76" size={56} strokeWidth={6} />
      <FamilyMark glyph="M24 50 L76 50" product="search" size={56} strokeWidth={4} />
    </div>
  );
}

const FM_VARIANTS_CODE = `import { FamilyMark } from "@hezhijie0327/zjdesign/brand";

export function FamilyMarkHideDotAndPath() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <FamilyMark hideDot product="design" size={56} />
      <FamilyMark glyph="M24 50 L76 50 M50 24 L50 76" size={56} strokeWidth={6} />
      <FamilyMark glyph="M24 50 L76 50" product="search" size={56} strokeWidth={4} />
    </div>
  );
}
`;

export const familyMarkDocExamples: readonly DemoDocExample[] = [
  {
    id: "product-grid",
    filename: "FamilyMarkProductSet.tsx",
    titleKey: "demo.docsA.fmExProductGridTitle",
    rationaleKey: "demo.docsA.fmExProductGridWhy",
    code: FM_SET_CODE,
    specimen: <FamilyMarkSetSpecimen />,
  },
  {
    id: "hide-dot-glyph",
    filename: "FamilyMarkHideDotAndPath.tsx",
    titleKey: "demo.docsA.fmExHideDotGlyphTitle",
    rationaleKey: "demo.docsA.fmExHideDotGlyphWhy",
    code: FM_VARIANTS_CODE,
    specimen: <FamilyMarkVariantsSpecimen />,
  },
];

// ------------------------------------------------------------- BackToTop

function BackToTopDirectionsSpecimen() {
  const [topClicks, setTopClicks] = useState(0);
  const [bottomClicks, setBottomClicks] = useState(0);
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-4">
        <div className="relative h-36 overflow-hidden rounded-field border border-line bg-surface">
          <BackToTop
            className="bottom-4"
            direction="top"
            label="Back to top disc"
            onJump={() => setTopClicks((n) => n + 1)}
            position="absolute"
            visible
          />
        </div>
        <div className="relative h-36 overflow-hidden rounded-field border border-line bg-surface">
          <BackToTop
            className="bottom-4"
            direction="bottom"
            label="Jump to bottom disc"
            onJump={() => setBottomClicks((n) => n + 1)}
            position="absolute"
            visible
          />
        </div>
      </div>
      <p className="font-mono text-xs text-ink-3">
        top: {topClicks} · bottom: {bottomClicks}
      </p>
    </div>
  );
}

const BTT_DIRECTIONS_CODE = `import { BackToTop } from "@hezhijie0327/zjdesign/layout";
import { useState } from "react";

export function BackToTopJumpDirections() {
  const [topClicks, setTopClicks] = useState(0);
  const [bottomClicks, setBottomClicks] = useState(0);
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-4">
        <div className="relative h-36 overflow-hidden rounded-field border border-line bg-surface">
          <BackToTop
            className="bottom-4"
            direction="top"
            label="Back to top disc"
            onJump={() => setTopClicks((n) => n + 1)}
            position="absolute"
            visible
          />
        </div>
        <div className="relative h-36 overflow-hidden rounded-field border border-line bg-surface">
          <BackToTop
            className="bottom-4"
            direction="bottom"
            label="Jump to bottom disc"
            onJump={() => setBottomClicks((n) => n + 1)}
            position="absolute"
            visible
          />
        </div>
      </div>
      <p className="font-mono text-xs text-ink-3">
        top: {topClicks} · bottom: {bottomClicks}
      </p>
    </div>
  );
}
`;

function BackToTopControlledSpecimen() {
  const [show, setShow] = useState(true);
  return (
    <div className="space-y-3">
      <Button onClick={() => setShow((s) => !s)} size="sm" variant="outline">
        Toggle jump disc
      </Button>
      <div className="relative h-32 overflow-hidden rounded-field border border-line bg-surface">
        <BackToTop
          className="bottom-3"
          label="Controlled back to top"
          onJump={() => {}}
          position="absolute"
          visible={show}
        />
      </div>
    </div>
  );
}

const BTT_CONTROLLED_CODE = `import { Button } from "@hezhijie0327/zjdesign";
import { BackToTop } from "@hezhijie0327/zjdesign/layout";
import { useState } from "react";

export function BackToTopControlledVisible() {
  const [show, setShow] = useState(true);
  return (
    <div className="space-y-3">
      <Button onClick={() => setShow((s) => !s)} size="sm" variant="outline">
        Toggle jump disc
      </Button>
      <div className="relative h-32 overflow-hidden rounded-field border border-line bg-surface">
        <BackToTop
          className="bottom-3"
          label="Controlled back to top"
          onJump={() => {}}
          position="absolute"
          visible={show}
        />
      </div>
    </div>
  );
}
`;

export const backToTopDocExamples: readonly DemoDocExample[] = [
  {
    id: "directions-local",
    filename: "BackToTopJumpDirections.tsx",
    titleKey: "demo.docsA.bttExDirectionsLocalTitle",
    rationaleKey: "demo.docsA.bttExDirectionsLocalWhy",
    code: BTT_DIRECTIONS_CODE,
    specimen: <BackToTopDirectionsSpecimen />,
  },
  {
    id: "controlled-visible",
    filename: "BackToTopControlledVisible.tsx",
    titleKey: "demo.docsA.bttExControlledVisibleTitle",
    rationaleKey: "demo.docsA.bttExControlledVisibleWhy",
    code: BTT_CONTROLLED_CODE,
    specimen: <BackToTopControlledSpecimen />,
  },
];
