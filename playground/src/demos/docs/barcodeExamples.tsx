// JSX scenario examples for Barcode documentation — imported ONLY by the lazy
// barcode demo chunk. Examples omit lightbox so they never join the Workbench's
// shared 5-item LightboxRoot gallery or add data-zjs-figure hooks.

import { Barcode } from "@hezhijie0327/zjdesign";
import type { DemoDocExample } from "../../workbench/demoDocTypes.ts";

export const barcodeExamples: readonly DemoDocExample[] = [
  {
    id: "barcode-three-symbologies",
    titleKey: "demo.docsB.bcCodeExFormatsTitle",
    rationaleKey: "demo.docsB.bcCodeExFormatsWhy",
    filename: "BarcodeThreeSymbologies.tsx",
    code: `import { Barcode } from "@hezhijie0327/zjdesign";

export function BarcodeThreeSymbologies() {
  return (
    <div className="w-full max-w-full space-y-4">
      <div className="flex flex-col items-start gap-1">
        <span className="font-mono text-xs text-ink-3">Code 128 · quiet zone 10</span>
        <Barcode className="h-auto max-w-full" format="code128" showText value="ZJDesign-2026" />
      </div>
      <div className="flex flex-col items-start gap-1">
        <span className="font-mono text-xs text-ink-3">EAN-13 · amber guards · quiet zone 11</span>
        <Barcode className="h-auto max-w-full" format="ean13" showText value="5901234123457" />
      </div>
      <div className="flex flex-col items-start gap-1">
        <span className="font-mono text-xs text-ink-3">Code 39 · uppercase · quiet zone 10</span>
        <Barcode className="h-auto max-w-full" format="code39" showText value="ZJ-DESIGN-2026" />
      </div>
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full space-y-4">
        <div className="flex flex-col items-start gap-1">
          <span className="font-mono text-xs text-ink-3">Code 128 · quiet zone 10</span>
          <Barcode className="h-auto max-w-full" format="code128" showText value="ZJDesign-2026" />
        </div>
        <div className="flex flex-col items-start gap-1">
          <span className="font-mono text-xs text-ink-3">EAN-13 · amber guards · quiet zone 11</span>
          <Barcode className="h-auto max-w-full" format="ean13" showText value="5901234123457" />
        </div>
        <div className="flex flex-col items-start gap-1">
          <span className="font-mono text-xs text-ink-3">Code 39 · uppercase · quiet zone 10</span>
          <Barcode className="h-auto max-w-full" format="code39" showText value="ZJ-DESIGN-2026" />
        </div>
      </div>
    ),
  },
  {
    id: "barcode-rounded-text-ink",
    titleKey: "demo.docsB.bcCodeExRoundedTitle",
    rationaleKey: "demo.docsB.bcCodeExRoundedWhy",
    filename: "BarcodeRoundedTerminals.tsx",
    code: `import { Barcode } from "@hezhijie0327/zjdesign";

export function BarcodeRoundedTerminals() {
  return (
    <div className="w-full max-w-full space-y-3">
      <Barcode
        barStyle="rounded"
        className="h-auto max-w-full"
        height={72}
        moduleWidth={3}
        showText
        textColor="var(--accent)"
        value="INV-2026-042"
      />
      <p className="m-0 text-xs text-ink-3">moduleWidth 3 · height 72 · barStyle rounded</p>
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full space-y-3">
        <Barcode
          barStyle="rounded"
          className="h-auto max-w-full"
          height={72}
          moduleWidth={3}
          showText
          textColor="var(--accent)"
          value="INV-2026-042"
        />
        <p className="m-0 text-xs text-ink-3">moduleWidth 3 · height 72 · barStyle rounded</p>
      </div>
    ),
  },
  {
    id: "barcode-retail-synth-check-digit",
    titleKey: "demo.docsB.bcCodeExCheckDigitTitle",
    rationaleKey: "demo.docsB.bcCodeExCheckDigitWhy",
    filename: "BarcodeRetailCheckDigit.tsx",
    code: `import { Barcode } from "@hezhijie0327/zjdesign";

export function BarcodeRetailCheckDigit() {
  return (
    <div className="w-full max-w-full space-y-3">
      <Barcode
        className="h-auto max-w-full"
        color="var(--ink)"
        format="ean13"
        guardColor="var(--ink)"
        height={56}
        moduleWidth={1.5}
        showText
        value="590123412345"
      />
      <p className="m-0 text-xs text-ink-3">12 input digits synthesize check digit 7 (…23457)</p>
    </div>
  );
}
`,
    specimen: (
      <div className="w-full max-w-full space-y-3">
        <Barcode
          className="h-auto max-w-full"
          color="var(--ink)"
          format="ean13"
          guardColor="var(--ink)"
          height={56}
          moduleWidth={1.5}
          showText
          value="590123412345"
        />
        <p className="m-0 text-xs text-ink-3">12 input digits synthesize check digit 7 (…23457)</p>
      </div>
    ),
  },
];
