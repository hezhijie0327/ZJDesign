import {
  Badge,
  Button,
  composePolaroidPoster,
  coTagGraph,
  type DossierVariant,
  Input,
  type LockedEnvelope,
  POLAROID_POSTER_ASPECT,
  PolaroidCard,
  PosterShareSheet,
  type PosterShareSheetLabels,
  ReceiptCard,
  SealedDossier,
  type SealedDossierLabels,
  SectionHeading,
  Segmented,
  Switch,
  TagGraphCard,
} from "@hezhijie0327/zjdesign";
import { Markdown } from "@hezhijie0327/zjdesign/markdown";
import {
  CHIP_OUTLINE,
  CHIP_OUTLINE_ACTIVE,
  CHIP_OUTLINE_IDLE,
  cn,
  META,
  PAPER_CARD,
} from "@hezhijie0327/zjdesign/styles";
import { Crosshair, RotateCcw, Search, Share2, Sparkles, Stamp, Ticket, X } from "lucide-react";
import { type ReactNode, useCallback, useMemo, useState } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import {
  polaroidDocData,
  posterShareDocData,
  sealedDossierDocData,
  tagGraphDocData,
} from "./docs/docsDPaperShowcaseDocData.ts";
import {
  polaroidDocExamples,
  posterShareDocExamples,
  sealedDossierDocExamples,
  tagGraphDocExamples,
} from "./docs/docsDPaperShowcaseExamples.tsx";
import SEALED_ENVELOPES from "./sealed-dossier.json";
import { CodeSnippet, DemoCard, DemoRow, VariantGrid } from "./shared.tsx";

// All copy keys live in the playground wordbook JSON merged by the host.
const useDemoT = () => useT().t as unknown as (key: string) => string;

const POSTER_HREF = "https://www.zhijie.online/design";

interface ResearchRow {
  id: string;
  tags: string[];
}

const RESEARCH_ROWS: ResearchRow[] = [
  { id: "R-01", tags: ["tokens", "paper", "color", "theme"] },
  { id: "R-02", tags: ["tokens", "css", "motion", "layout"] },
  { id: "R-03", tags: ["paper", "motion", "layout"] },
  { id: "R-04", tags: ["stream", "react", "cache", "perf"] },
  { id: "R-05", tags: ["stream", "markdown", "perf", "cache"] },
  { id: "R-06", tags: ["editor", "tiptap", "ime", "react"] },
  { id: "R-07", tags: ["editor", "a11y", "keyboard"] },
  { id: "R-08", tags: ["crypto", "security", "cache"] },
  { id: "R-09", tags: ["crypto", "security", "print"] },
  { id: "R-10", tags: ["graph", "canvas", "layout", "perf"] },
  { id: "R-11", tags: ["canvas", "poster", "print"] },
  { id: "R-12", tags: ["motion", "css", "perf", "a11y"] },
  { id: "R-13", tags: ["tokens", "theme", "css"] },
  { id: "R-14", tags: ["tiptap", "markdown", "editor", "stream"] },
];

const TAG_GRAPH = coTagGraph(RESEARCH_ROWS);
const EMPTY_TAG_GRAPH = coTagGraph([]);

const ENVELOPES = SEALED_ENVELOPES as { base: LockedEnvelope; alt: LockedEnvelope };

const OPEN_CONTENT_HTML = [
  "<h3>Open letterhead note</h3>",
  "<p>This variant passes <code>contentHtml</code> without <code>locked</code>, so the sheet renders its prose immediately with no passphrase prompt. It shares the same <code>renderProse</code> pipeline as the decrypted body above.</p>",
  "<blockquote><p>Unsealed branches are for public briefs, prefaces and release notes that never enter the encryption envelope.</p></blockquote>",
  "<ul><li>Immediate first paint with zero key derivation work.</li><li>Host-owned prose rendering via <code>htmlMode=&quot;allow&quot;</code> sanitized markdown.</li><li>Same letterhead heading and brand props as the sealed controller.</li></ul>",
  "<table><thead><tr><th>Branch</th><th>Trigger</th><th>Renderer</th></tr></thead><tbody><tr><td>Sealed</td><td>locked envelope</td><td>DossierSheetView after unlock</td></tr><tr><td>Unsealed</td><td>contentHtml</td><td>renderProse directly</td></tr></tbody></table>",
].join("");

function PolaroidCaption({ meta, title }: { meta: string; title: string }) {
  return (
    <div className="space-y-1">
      <p className="font-serif text-base font-semibold text-ink">{title}</p>
      <p className="text-xs leading-relaxed text-ink-3">{meta}</p>
    </div>
  );
}

function polaroidCaptionRow(label: string, value: string): ReactNode {
  return (
    <div className="flex items-center justify-between gap-2 pt-1 text-xs">
      <span className="text-ink-2">{label}</span>
      <span className="font-mono text-ink-3">{value}</span>
    </div>
  );
}

export function PolaroidShowcaseDemo() {
  const t = useDemoT();
  const playground = (
    <div className="space-y-8">
      <section className="space-y-4">
        <SectionHeading className="mt-0" eyebrow="01" title={t("demo.scenes.polaroidGroupPrints")} />
        <DemoCard className="space-y-6">
          <VariantGrid
            cols={3}
            items={[
              {
                caption: t("demo.scenes.polaroidCapCover"),
                node: (
                  <div className="w-full">
                    <PolaroidCard alt={t("demo.scenes.polaroidAltPrint")} src="/media/paper-photo.webp">
                      <PolaroidCaption
                        meta={t("demo.scenes.polaroidMetaPaper")}
                        title={t("demo.scenes.polaroidTitleDesk")}
                      />
                    </PolaroidCard>
                  </div>
                ),
              },
              {
                caption: t("demo.scenes.polaroidCapContain"),
                node: (
                  <div className="w-full">
                    <PolaroidCard
                      alt={t("demo.scenes.polaroidAltSticker")}
                      fit="contain"
                      mediaClassName="bg-accent-soft/50"
                      src="/icons/icon-512.png"
                    >
                      <PolaroidCaption
                        meta={t("demo.scenes.polaroidMetaSticker")}
                        title={t("demo.scenes.polaroidTitleSticker")}
                      />
                    </PolaroidCard>
                  </div>
                ),
              },
              {
                caption: t("demo.scenes.polaroidCapAuto"),
                node: (
                  <div className="w-full">
                    <PolaroidCard
                      alt={t("demo.scenes.polaroidAltPrint")}
                      src="/media/paper-photo.webp"
                      tape={{ corner: "start", seed: "polaroid-auto-corner" }}
                      tilt="auto"
                    >
                      <PolaroidCaption
                        meta={t("demo.scenes.polaroidMetaPaper")}
                        title={t("demo.scenes.polaroidTitleAuto")}
                      />
                    </PolaroidCard>
                  </div>
                ),
              },
              {
                caption: t("demo.scenes.polaroidCapTwoTape"),
                node: (
                  <div className="w-full">
                    <PolaroidCard
                      alt={t("demo.scenes.polaroidAltPrint")}
                      src="/media/paper-photo.webp"
                      tapes={[
                        { corner: "start", seed: "polaroid-two-a" },
                        { corner: "end", seed: "polaroid-two-b" },
                      ]}
                      tilt="auto"
                    >
                      <PolaroidCaption
                        meta={t("demo.scenes.polaroidMetaPaper")}
                        title={t("demo.scenes.polaroidTitleTwoTape")}
                      />
                    </PolaroidCard>
                  </div>
                ),
              },
              {
                caption: t("demo.scenes.polaroidCapSlots"),
                node: (
                  <div className="w-full">
                    <PolaroidCard
                      alt={t("demo.scenes.polaroidAltPrint")}
                      badge={
                        <Badge tone="accent" variant="solid">
                          {t("demo.scenes.polaroidBadgeFresh")}
                        </Badge>
                      }
                      badgeEnd={
                        <span className="rounded-full bg-paper px-2 py-0.5 font-mono text-xs text-ink shadow-card">
                          ×3
                        </span>
                      }
                      photoOverlay={
                        <span className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink shadow-card">
                          {t("demo.scenes.polaroidOverlayPick")}
                        </span>
                      }
                      src="/media/paper-photo.webp"
                      tape={{ corner: "center", seed: "polaroid-slot-top" }}
                    >
                      <PolaroidCaption
                        meta={t("demo.scenes.polaroidSlotsMeta")}
                        title={t("demo.scenes.polaroidSlotsCaption")}
                      />
                      {polaroidCaptionRow(t("demo.scenes.polaroidBodyLabel"), "ISO 400")}
                    </PolaroidCard>
                  </div>
                ),
              },
              {
                caption: t("demo.scenes.polaroidCapBroken"),
                node: (
                  <div className="w-full">
                    <PolaroidCard
                      alt={t("demo.scenes.polaroidAltBroken")}
                      loading="eager"
                      src="/media/missing-polaroid-fixture.webp"
                      tape={{ corner: "start", seed: "polaroid-broken" }}
                    >
                      <PolaroidCaption
                        meta={t("demo.scenes.polaroidBrokenNote")}
                        title={t("demo.scenes.polaroidBrokenTitle")}
                      />
                    </PolaroidCard>
                  </div>
                ),
              },
            ]}
          />
          <DemoRow label={t("demo.scenes.polaroidTorqueLabel")}>
            <p className="text-sm leading-relaxed text-ink-2">{t("demo.scenes.polaroidTorqueNote")}</p>
          </DemoRow>
        </DemoCard>
      </section>

      <section className="space-y-4">
        <SectionHeading className="mt-0" eyebrow="02" title={t("demo.scenes.receiptGroupTitle")} />
        <DemoCard className="space-y-6">
          <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2">
            <div className="flex min-w-0 flex-col items-center gap-4">
              <div className="w-full max-w-sm">
                <ReceiptCard
                  className="w-full"
                  lines={[
                    { label: t("demo.scenes.receiptBareLine1"), value: "¥28.00" },
                    { label: t("demo.scenes.receiptBareLine2"), value: "¥14.00" },
                  ]}
                  title={t("demo.scenes.receiptBareMerchant")}
                  total="¥42.00"
                />
              </div>
              <p className={cn(META, "text-center")}>{t("demo.scenes.receiptCapBare")}</p>
            </div>

            <div className="flex min-w-0 flex-col items-center gap-4">
              <div className="w-full max-w-sm">
                <ReceiptCard
                  className="w-full"
                  lines={[
                    {
                      label: t("demo.scenes.receiptFullLinePaper"),
                      leading: (
                        <img
                          alt=""
                          className="size-7 rounded-field border border-line bg-surface object-contain p-1"
                          src="/icons/icon-192.png"
                        />
                      ),
                      value: "×2",
                    },
                    {
                      label: t("demo.scenes.receiptFullLinePrint"),
                      leading: (
                        <img
                          alt=""
                          className="size-7 rounded-field border border-line object-cover"
                          src="/media/paper-photo.webp"
                        />
                      ),
                      value: "×1",
                    },
                    {
                      label: t("demo.scenes.receiptFullLineStamp"),
                      leading: (
                        <span className="grid size-7 place-items-center rounded-field bg-accent-soft text-accent">
                          <Stamp aria-hidden="true" className="size-4" />
                        </span>
                      ),
                      value: "×1",
                    },
                    {
                      label: t("demo.scenes.receiptFullLineGift"),
                      leading: (
                        <span className="grid size-7 place-items-center rounded-field bg-surface-2 text-ink-3">
                          <Ticket aria-hidden="true" className="size-4" />
                        </span>
                      ),
                      muted: true,
                      value: "¥0.00",
                    },
                  ]}
                  meta={t("demo.scenes.receiptFullMeta")}
                  stamp={
                    <span className="paper-postmark grid size-16 place-items-center rounded-full font-mono text-xs font-medium tracking-widest text-ink-2">
                      {t("demo.scenes.receiptStampPaid")}
                    </span>
                  }
                  stampNote="NO. 20261225-0042"
                  tape={{ corner: "center", seed: "receipt-showcase-top" }}
                  title={t("demo.scenes.receiptFullMerchant")}
                  total="¥88.00"
                  totalLabel={t("demo.scenes.receiptFullTotalLabel")}
                />
              </div>
              <p className={cn(META, "text-center")}>{t("demo.scenes.receiptCapFull")}</p>
            </div>
          </div>
          <DemoRow label={t("demo.scenes.receiptSlotsLabel")}>
            <p className="text-sm leading-relaxed text-ink-2">{t("demo.scenes.receiptFullNote")}</p>
          </DemoRow>
        </DemoCard>
      </section>
    </div>
  );

  return <DemoDoc data={polaroidDocData} examples={polaroidDocExamples} playground={playground} />;
}

type PosterMode = "slip" | "note";

export function PosterShareShowcaseDemo() {
  const t = useDemoT();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<PosterMode>("slip");

  const compose = useCallback(
    (qrSvg: string) =>
      composePolaroidPoster({
        cardTitle: t("demo.scenes.posterCardTitle"),
        footer: "zhijie.online/design",
        subtitle: t("demo.scenes.posterSubtitle"),
        kicker: t("demo.scenes.posterKicker"),
        metaRight: "NO. 1225",
        covers: [
          { src: "/media/paper-photo.webp", caption: t("demo.scenes.posterCoverOne") },
          { src: "/icons/icon-512.png", caption: t("demo.scenes.posterCoverTwo") },
          { src: "/icons/icon-192.png", caption: t("demo.scenes.posterCoverThree") },
          { src: "/icons/icon-maskable-512.png", caption: t("demo.scenes.posterCoverFour") },
        ],
        linesKicker: t("demo.scenes.posterLinesKicker"),
        lines:
          mode === "note"
            ? []
            : [
                { label: t("demo.scenes.posterLineTokens"), value: "24" },
                { label: t("demo.scenes.posterLinePrints"), value: "4" },
                { label: t("demo.scenes.posterLineTapes"), value: "5" },
                { label: t("demo.scenes.posterLineSeal"), value: "1" },
              ],
        moreLabel: t("demo.scenes.posterMoreLabel"),
        note: t("demo.scenes.posterNote"),
        totalLabel: t("demo.scenes.posterTotalLabel"),
        totalValue: t("demo.scenes.posterTotalValue"),
        stamp: t("demo.scenes.posterStamp"),
        stampDate: "2026.12.25",
        scanLabel: t("demo.scenes.posterScanLabel"),
        url: POSTER_HREF,
        qrSvg,
      }),
    [mode, t],
  );

  const labels = useMemo<PosterShareSheetLabels>(
    () => ({
      title: t("demo.scenes.posterModalTitle"),
      eyebrow: t("demo.scenes.posterEyebrow"),
      hint: t("demo.scenes.posterHint"),
      saveCard: t("demo.scenes.posterSave"),
      copyLink: t("demo.scenes.posterCopyLink"),
      copied: t("demo.scenes.posterCopied"),
      systemShare: t("demo.scenes.posterSystemShare"),
      cardMaking: t("demo.scenes.posterMaking"),
      cardAlt: t("demo.scenes.posterCardAlt"),
      qrHint: t("demo.scenes.posterQrHint"),
      sendImage: t("demo.scenes.posterSendImage"),
    }),
    [t],
  );

  const summary = (
    <div className={cn(PAPER_CARD, "space-y-2.5 rounded-card border border-line p-4")}>
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="text-ink-3">{t("demo.scenes.posterSummaryMode")}</span>
        <Badge tone="accent" variant="soft">
          {mode === "slip" ? t("demo.scenes.posterModeSlip") : t("demo.scenes.posterModeNote")}
        </Badge>
      </div>
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="text-ink-3">{t("demo.scenes.posterSummaryPrints")}</span>
        <span className="font-mono text-ink">4</span>
      </div>
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="text-ink-3">{t("demo.scenes.posterSummaryFormat")}</span>
        <span className="font-mono text-ink">PNG · 1080 × 1580</span>
      </div>
    </div>
  );

  const usageCode = [
    "const compose = useCallback((qrSvg: string) => composePolaroidPoster({ ...options, qrSvg }), [options]);",
    '<PosterShareSheet open={open} onClose={close} href="https://www.zhijie.online/design"',
    "  compose={compose} aspectRatio={POLAROID_POSTER_ASPECT} labels={labels} summary={summary} />",
  ].join("\n");

  const playground = (
    <DemoCard className="space-y-6">
      <DemoRow label={t("demo.scenes.posterControlsLabel")}>
        <div className="flex flex-wrap items-center gap-4">
          <Segmented
            label={t("demo.scenes.posterModeLabel")}
            onChange={setMode}
            options={[
              { value: "slip", label: t("demo.scenes.posterModeSlip") },
              { value: "note", label: t("demo.scenes.posterModeNote") },
            ]}
            value={mode}
          />
          <Button onClick={() => setOpen(true)} variant="primary">
            <Share2 aria-hidden="true" className="size-4" />
            {t("demo.scenes.posterOpen")}
          </Button>
        </div>
      </DemoRow>

      <DemoRow label={t("demo.scenes.posterTargetLabel")}>
        <div className="grid grid-cols-1 max-w-xl gap-2">
          <Input aria-label={t("demo.scenes.posterTargetLabel")} readOnly value={POSTER_HREF} />
          <p className="font-mono text-xs text-ink-3">
            aspectRatio = {POLAROID_POSTER_ASPECT} · fileName = zjdesign-poster.png
          </p>
        </div>
      </DemoRow>

      <DemoRow label={t("demo.scenes.posterNotesLabel")}>
        <ul className="space-y-1.5 text-sm leading-relaxed text-ink-2">
          <li>{t("demo.scenes.posterNoteCompose")}</li>
          <li>{t("demo.scenes.posterNativeNote")}</li>
          <li>{t("demo.scenes.posterModeNoteHint")}</li>
        </ul>
      </DemoRow>

      <DemoRow label="composePolaroidPoster">
        <CodeSnippet code={usageCode} />
      </DemoRow>

      <PosterShareSheet
        aspectRatio={POLAROID_POSTER_ASPECT}
        compose={compose}
        fileName="zjdesign-poster.png"
        href={POSTER_HREF}
        labels={labels}
        onClose={() => setOpen(false)}
        open={open}
        shareText={t("demo.scenes.posterShareText")}
        shareTitle={t("demo.scenes.posterShareTitle")}
        summary={summary}
      />
    </DemoCard>
  );

  return <DemoDoc data={posterShareDocData} examples={posterShareDocExamples} playground={playground} />;
}

export function TagGraphShowcaseDemo() {
  const t = useDemoT();
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [focusTag, setFocusTag] = useState<string | null>(null);
  const [lastHandover, setLastHandover] = useState<string | null>(null);
  const [showNullGraph, setShowNullGraph] = useState(false);
  const [showEmptyGraph, setShowEmptyGraph] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleSelectTag = useCallback((tag: string | null) => setActiveTag(tag), []);
  const handleFocusConsumed = useCallback(() => setFocusTag(null), []);

  const handOver = useCallback((tag: string) => {
    setShowNullGraph(false);
    setShowEmptyGraph(false);
    setShowError(false);
    setFocusTag(tag);
    setLastHandover(tag);
  }, []);

  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESEARCH_ROWS.filter((row) => {
      const tagOk = !activeTag || row.tags.includes(activeTag);
      const queryOk = !q || row.tags.some((tag) => tag.toLowerCase().includes(q)) || row.id.toLowerCase().includes(q);
      return tagOk && queryOk;
    });
  }, [activeTag, query]);

  const graph = showNullGraph ? null : showEmptyGraph ? EMPTY_TAG_GRAPH : TAG_GRAPH;

  const playground = (
    <DemoCard className="space-y-6">
      <DemoRow label={t("demo.data.tagControlsLabel")}>
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="min-w-56 flex-1 sm:max-w-sm">
              <Input
                aria-label={t("demo.data.tagQueryLabel")}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("demo.data.tagQueryPh")}
                prefix={<Search aria-hidden="true" />}
                value={query}
              />
            </div>
            <Button disabled={query.length === 0} onClick={() => setQuery("")} variant="outline">
              <X aria-hidden="true" className="size-3.5" />
              {t("demo.data.tagQueryClear")}
            </Button>
            {activeTag ? (
              <Button onClick={() => setActiveTag(null)} variant="ghost">
                {t("demo.data.tagClearActive")}
              </Button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={() => handOver("motion")} variant="outline">
              <Crosshair aria-hidden="true" className="size-4" />
              {t("demo.data.tagFocusMotion")}
            </Button>
            <Button onClick={() => handOver("tokens")} variant="ghost">
              {t("demo.data.tagFocusTokens")}
            </Button>
            <Button onClick={() => handOver("crypto")} variant="ghost">
              {t("demo.data.tagFocusCrypto")}
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
            <div className="flex items-center gap-2.5">
              <Switch checked={showNullGraph} label={t("demo.data.tagNullLabel")} onChange={setShowNullGraph} />
              <span className="text-sm text-ink-2">{t("demo.data.tagNullLabel")}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Switch checked={showEmptyGraph} label={t("demo.data.tagEmptyLabel")} onChange={setShowEmptyGraph} />
              <span className="text-sm text-ink-2">{t("demo.data.tagEmptyLabel")}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Switch checked={showError} label={t("demo.data.tagErrorLabel")} onChange={setShowError} />
              <span className="text-sm text-ink-2">{t("demo.data.tagErrorLabel")}</span>
            </div>
          </div>
        </div>
      </DemoRow>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-field border border-line bg-surface-2/50 px-3 py-2">
          <p className="text-xs text-ink-3">{t("demo.data.tagActiveReadout")}</p>
          <p className="mt-0.5 truncate font-mono text-sm font-medium text-ink">
            {activeTag ?? t("demo.data.tagNone")}
          </p>
        </div>
        <div className="rounded-field border border-line bg-surface-2/50 px-3 py-2">
          <p className="text-xs text-ink-3">{t("demo.data.tagQueryReadout")}</p>
          <p className="mt-0.5 truncate font-mono text-sm font-medium text-ink">{query || "—"}</p>
        </div>
        <div className="rounded-field border border-line bg-surface-2/50 px-3 py-2">
          <p className="text-xs text-ink-3">{t("demo.data.tagFocusReadout")}</p>
          <p className="mt-0.5 truncate font-mono text-sm font-medium text-ink">
            {focusTag ?? t("demo.data.tagFocusConsumed")}
          </p>
        </div>
        <div className="rounded-field border border-line bg-surface-2/50 px-3 py-2">
          <p className="text-xs text-ink-3">{t("demo.data.tagFilteredReadout")}</p>
          <p className="mt-0.5 font-mono text-sm font-medium text-ink">
            {filteredRows.length} / {RESEARCH_ROWS.length}
          </p>
        </div>
      </div>

      <TagGraphCard
        activeTag={activeTag}
        error={showError}
        focusTag={focusTag}
        graph={graph}
        onFocusConsumed={handleFocusConsumed}
        onSelectTag={handleSelectTag}
        query={query}
        title={t("demo.data.tagGraphTitle")}
      />

      <DemoRow label={t("demo.data.tagRowsLabel")}>
        <div className="space-y-3">
          <p className="text-xs leading-relaxed text-ink-3">
            {t("demo.data.tagHandoverHint")}
            {lastHandover ? ` (${t("demo.data.tagLastHandover")}: ${lastHandover})` : ""}
          </p>
          {filteredRows.length === 0 ? (
            <p className="rounded-field border border-line bg-surface-2/40 px-4 py-6 text-center text-sm text-ink-3">
              {t("demo.data.tagNoRows")}
            </p>
          ) : (
            <ul className="grid grid-cols-1 gap-2 md:grid-cols-2">
              {filteredRows.map((row) => (
                <li
                  className="flex flex-wrap items-center gap-1.5 rounded-field border border-line/70 bg-surface px-3 py-2"
                  key={row.id}
                >
                  <span className="me-2 font-mono text-xs font-medium text-ink-3">{row.id}</span>
                  {row.tags.map((tag) => (
                    <Button
                      className={cn(
                        CHIP_OUTLINE,
                        "h-6 px-2 text-control",
                        tag === lastHandover ? CHIP_OUTLINE_ACTIVE : CHIP_OUTLINE_IDLE,
                      )}
                      key={tag}
                      onClick={() => handOver(tag)}
                      title={t("demo.data.tagChipHandoverTitle")}
                      variant="bare"
                    >
                      {tag}
                    </Button>
                  ))}
                </li>
              ))}
            </ul>
          )}
        </div>
      </DemoRow>
    </DemoCard>
  );

  return <DemoDoc data={tagGraphDocData} examples={tagGraphDocExamples} playground={playground} />;
}

export function SealedDossierShowcaseDemo() {
  const t = useDemoT();
  const [active, setActive] = useState<"base" | "alt">("base");
  const [mountId, setMountId] = useState(1);

  const labels = useMemo<SealedDossierLabels>(
    () => ({
      sectionTitle: t("demo.scenes.dossierSectionTitle"),
      sectionEn: t("demo.scenes.dossierSectionEn"),
      copyMarkdown: t("demo.scenes.dossierCopy"),
      print: t("demo.scenes.dossierPrint"),
      printClose: t("demo.scenes.dossierPrintClose"),
      printHint: t("demo.scenes.dossierPrintHint"),
      lock: {
        eyebrow: t("demo.scenes.dossierLockEyebrow"),
        title: t("demo.scenes.dossierLockTitle"),
        description: t("demo.scenes.dossierLockDesc"),
        label: t("demo.scenes.dossierLockLabel"),
        placeholder: t("demo.scenes.dossierLockPh"),
        show: t("demo.scenes.dossierLockShow"),
        hide: t("demo.scenes.dossierLockHide"),
        submit: t("demo.scenes.dossierLockSubmit"),
        pending: t("demo.scenes.dossierLockPending"),
        wrong: t("demo.scenes.dossierLockWrong"),
        stamp: t("demo.scenes.dossierLockStamp"),
      },
      units: {
        age: t("demo.scenes.dossierUnitAge"),
        experience: t("demo.scenes.dossierUnitExp"),
        year: t("demo.scenes.dossierUnitYear"),
      },
    }),
    [t],
  );

  const openLabels = useMemo<SealedDossierLabels>(
    () => ({ ...labels, sectionTitle: t("demo.scenes.dossierOpenSection") }),
    [labels, t],
  );

  const renderProse = useCallback(
    (html: string) => (
      <Markdown className="font-serif text-sm leading-relaxed text-ink-2" htmlMode="allow">
        {html}
      </Markdown>
    ),
    [],
  );

  const base: DossierVariant = useMemo(
    () => ({
      slug: "cv-en",
      title: t("demo.scenes.dossierBaseTitle"),
      date: "2026-12-18",
      locked: ENVELOPES.base,
    }),
    [t],
  );

  const alt: DossierVariant = useMemo(
    () => ({
      slug: "cv-en-alt",
      title: t("demo.scenes.dossierAltTitle"),
      date: "2026-12-18",
      locked: ENVELOPES.alt,
    }),
    [t],
  );

  const openBase: DossierVariant = useMemo(
    () => ({
      slug: "cv-open",
      title: t("demo.scenes.dossierOpenTitle"),
      date: "2026-12-18",
      contentHtml: OPEN_CONTENT_HTML,
    }),
    [t],
  );

  const playground = (
    <div className="space-y-8">
      <DemoCard className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Segmented
            label={t("demo.scenes.dossierVariantLabel")}
            onChange={setActive}
            options={[
              { value: "base", label: t("demo.scenes.dossierOptBase") },
              { value: "alt", label: t("demo.scenes.dossierOptAlt") },
            ]}
            value={active}
          />
          <Button
            onClick={() => {
              setActive("base");
              setMountId((n) => n + 1);
            }}
            variant="outline"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            {t("demo.scenes.dossierRemount")}
          </Button>
        </div>

        <div className="rounded-field border border-line bg-accent-soft/40 px-4 py-3 text-sm leading-relaxed text-ink-2">
          <p className="flex items-start gap-2">
            <Sparkles aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
            <span>{t("demo.scenes.dossierHint")}</span>
          </p>
        </div>

        <SealedDossier
          active={active}
          alt={alt}
          base={base}
          brand="ZJDesign"
          key={mountId}
          labels={labels}
          namespace={`playground-sealed-dossier-${mountId}`}
          postmarkLabel={t("demo.scenes.dossierPostmark")}
          renderProse={renderProse}
        />
      </DemoCard>

      <section className="space-y-4">
        <SectionHeading className="mt-0" eyebrow="02" title={t("demo.scenes.dossierOpenHeading")} />
        <DemoCard className="space-y-4">
          <p className="text-sm leading-relaxed text-ink-2">{t("demo.scenes.dossierOpenNote")}</p>
          <SealedDossier
            active="base"
            base={openBase}
            brand="ZJDesign"
            labels={openLabels}
            namespace="playground-dossier-open"
            postmarkLabel={t("demo.scenes.dossierPostmark")}
            renderProse={renderProse}
          />
        </DemoCard>
      </section>
    </div>
  );

  return <DemoDoc data={sealedDossierDocData} examples={sealedDossierDocExamples} playground={playground} />;
}
