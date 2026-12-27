// Curated JSX examples for the paper demo family — imported ONLY by the lazy
// paper.tsx demo module. Every specimen starts with no open overlay and uses
// deterministic seeds so live renders match evaluated module source.

import { PaperSheet } from "@hezhijie0327/zjdesign";
import { NoteRow, Tape } from "@hezhijie0327/zjdesign/paper";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

export const paperTapeExamples: readonly DemoDocExample[] = [
  {
    id: "tape-explicit-corners",
    titleKey: "demo.docsC.tapeExCornersTitle",
    rationaleKey: "demo.docsC.tapeExCornersWhy",
    filename: "TapeCornerPresets.tsx",
    code: [
      'import { Tape } from "@hezhijie0327/zjdesign/paper";',
      "",
      "export function TapeCornerPresets() {",
      "  return (",
      '    <div className="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-3">',
      '      {(["start", "center", "end"] as const).map((corner) => (',
      '        <div className="rounded-field border border-line bg-surface-2/30 p-4 pt-8 text-center" key={corner}>',
      '          <div className="relative">',
      '            <Tape className="w-20" corner={corner} seed={"preset-" + corner} />',
      '            <span className="font-mono text-xs text-ink-3">{corner}</span>',
      "          </div>",
      "        </div>",
      "      ))}",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-3">
        {(["start", "center", "end"] as const).map((corner) => (
          <div className="rounded-field border border-line bg-surface-2/30 p-4 pt-8 text-center" key={corner}>
            <div className="relative">
              <Tape className="w-20" corner={corner} seed={"preset-" + corner} />
              <span className="font-mono text-xs text-ink-3">{corner}</span>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "tape-seed-driven-side",
    titleKey: "demo.docsC.tapeExSeedTitle",
    rationaleKey: "demo.docsC.tapeExSeedWhy",
    filename: "TapeSeedDrivenSide.tsx",
    code: [
      'import { Tape } from "@hezhijie0327/zjdesign/paper";',
      "",
      "export function TapeSeedDrivenSide() {",
      '  const seeds = ["folio-alpha", "folio-beta"];',
      "  return (",
      '    <div className="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-2">',
      "      {seeds.map((seed) => (",
      '        <div className="rounded-field border border-line bg-surface p-4 pt-8" key={seed}>',
      '          <div className="relative">',
      '            <Tape className="w-24" seed={seed} />',
      '            <p className="font-mono text-xs text-ink-2">{seed}</p>',
      '            <p className="mt-1 text-xs text-ink-3">corner omitted — side follows seed hash</p>',
      "          </div>",
      "        </div>",
      "      ))}",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-2">
        {["folio-alpha", "folio-beta"].map((seed) => (
          <div className="rounded-field border border-line bg-surface p-4 pt-8" key={seed}>
            <div className="relative">
              <Tape className="w-24" seed={seed} />
              <p className="font-mono text-xs text-ink-2">{seed}</p>
              <p className="mt-1 text-xs text-ink-3">corner omitted — side follows seed hash</p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
];

export const paperSheetExamples: readonly DemoDocExample[] = [
  {
    id: "paper-torque-single-vs-pair",
    titleKey: "demo.docsC.paperExTorqueTitle",
    rationaleKey: "demo.docsC.paperExTorqueWhy",
    filename: "PaperSheetTorqueTapes.tsx",
    code: [
      'import { PaperSheet } from "@hezhijie0327/zjdesign";',
      "",
      "export function PaperSheetTorqueTapes() {",
      "  return (",
      '    <div className="grid grid-cols-1 gap-8 rounded-card border border-line bg-surface-2/30 p-4 pt-8 sm:grid-cols-2">',
      "      <PaperSheet",
      '        className="p-4"',
      '        tape={{ corner: "start", seed: "single-slip-7" }}',
      '        tilt="auto"',
      "      >",
      '        <p className="font-serif text-base font-semibold text-ink">Single corner tape</p>',
      '        <p className="mt-1 text-xs text-ink-2">tilt=&quot;auto&quot; uses cardTilt of the tape seed (−0.35° or +0.45°).</p>',
      "      </PaperSheet>",
      "      <PaperSheet",
      '        className="p-4"',
      "        tapes={[",
      '          { corner: "start", seed: "pair-left-3" },',
      '          { corner: "end", seed: "pair-right-8" },',
      "        ]}",
      '        tilt="auto"',
      "      >",
      '        <p className="font-serif text-base font-semibold text-ink">Two corner tapes</p>',
      '        <p className="mt-1 text-xs text-ink-2">Two or more tapes stay level under tilt=&quot;auto&quot;.</p>',
      "      </PaperSheet>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="grid grid-cols-1 gap-8 rounded-card border border-line bg-surface-2/30 p-4 pt-8 sm:grid-cols-2">
        <PaperSheet className="p-4" tape={{ corner: "start", seed: "single-slip-7" }} tilt="auto">
          <p className="font-serif text-base font-semibold text-ink">Single corner tape</p>
          <p className="mt-1 text-xs text-ink-2">
            tilt=&quot;auto&quot; uses cardTilt of the tape seed (−0.35° or +0.45°).
          </p>
        </PaperSheet>
        <PaperSheet
          className="p-4"
          tapes={[
            { corner: "start", seed: "pair-left-3" },
            { corner: "end", seed: "pair-right-8" },
          ]}
          tilt="auto"
        >
          <p className="font-serif text-base font-semibold text-ink">Two corner tapes</p>
          <p className="mt-1 text-xs text-ink-2">Two or more tapes stay level under tilt=&quot;auto&quot;.</p>
        </PaperSheet>
      </div>
    ),
  },
  {
    id: "paper-ruled-list-vs-blank",
    titleKey: "demo.docsC.paperExBlankTitle",
    rationaleKey: "demo.docsC.paperExBlankWhy",
    filename: "PaperSheetBlankSuppressesRuled.tsx",
    code: [
      'import { PaperSheet } from "@hezhijie0327/zjdesign";',
      "",
      "export function PaperSheetBlankSuppressesRuled() {",
      "  return (",
      '    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">',
      '      <div className="rounded-card border border-line bg-surface-2/30 p-4">',
      '        <PaperSheet className="p-4" list ruled tape={{ corner: "center", seed: "ruled-list-4" }}>',
      '          <p className="px-2 py-1.5 text-sm text-ink-2">Ruled row one (28px line pitch)</p>',
      '          <p className="px-2 py-1.5 text-sm text-ink-2">Ruled row two (list dividers)</p>',
      "        </PaperSheet>",
      "      </div>",
      '      <div className="rounded-card border border-line bg-surface-2/30 p-4">',
      '        <PaperSheet blank className="p-4" ruled tape={{ corner: "center", seed: "blank-note-2" }}>',
      '          <p className="font-serif text-base font-semibold text-ink">blank + ruled</p>',
      '          <p className="mt-1 text-xs text-ink-2">blank suppresses the ruled modifier and keeps base cotton optics.</p>',
      "        </PaperSheet>",
      "      </div>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="rounded-card border border-line bg-surface-2/30 p-4">
          <PaperSheet className="p-4" list ruled tape={{ corner: "center", seed: "ruled-list-4" }}>
            <p className="px-2 py-1.5 text-sm text-ink-2">Ruled row one (28px line pitch)</p>
            <p className="px-2 py-1.5 text-sm text-ink-2">Ruled row two (list dividers)</p>
          </PaperSheet>
        </div>
        <div className="rounded-card border border-line bg-surface-2/30 p-4">
          <PaperSheet blank className="p-4" ruled tape={{ corner: "center", seed: "blank-note-2" }}>
            <p className="font-serif text-base font-semibold text-ink">blank + ruled</p>
            <p className="mt-1 text-xs text-ink-2">blank suppresses the ruled modifier and keeps base cotton optics.</p>
          </PaperSheet>
        </div>
      </div>
    ),
  },
];

export const noteRowExamples: readonly DemoDocExample[] = [
  {
    id: "note-row-metadata-flags",
    titleKey: "demo.docsC.noteRowExMetaTitle",
    rationaleKey: "demo.docsC.noteRowExMetaWhy",
    filename: "NoteRowDateRangeStates.tsx",
    code: [
      'import { PaperSheet } from "@hezhijie0327/zjdesign";',
      'import { NoteRow } from "@hezhijie0327/zjdesign/paper";',
      "",
      "export function NoteRowDateRangeStates() {",
      "  return (",
      '    <div className="rounded-card border border-line bg-surface-2/30 p-4 pt-8">',
      '      <PaperSheet className="p-2 sm:p-3" list tape={{ corner: "start", seed: "note-index-5" }}>',
      '        <NoteRow category="research" date="2026-12-01" dateEnd="2026-12-20" href="#/paper/paper-note" title="Date range with category chip" />',
      '        <NoteRow date="2026-11-18" deck href="#/paper/paper-note" title="Deck-linked note entry" />',
      '        <NoteRow date="2026-11-02" href="#/paper/paper-note" labels={{ locked: "Encrypted note" }} locked title="Sealed note entry" />',
      "      </PaperSheet>",
      "    </div>",
      "  );",
      "}",
      "",
    ].join("\n"),
    specimen: (
      <div className="rounded-card border border-line bg-surface-2/30 p-4 pt-8">
        <PaperSheet className="p-2 sm:p-3" list tape={{ corner: "start", seed: "note-index-5" }}>
          <NoteRow
            category="research"
            date="2026-12-01"
            dateEnd="2026-12-20"
            href="#/paper/paper-note"
            title="Date range with category chip"
          />
          <NoteRow date="2026-11-18" deck href="#/paper/paper-note" title="Deck-linked note entry" />
          <NoteRow
            date="2026-11-02"
            href="#/paper/paper-note"
            labels={{ locked: "Encrypted note" }}
            locked
            title="Sealed note entry"
          />
        </PaperSheet>
      </div>
    ),
  },
];
