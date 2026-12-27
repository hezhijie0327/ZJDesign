import { ExportActions, PrintButton, printDocument } from "@hezhijie0327/zjdesign/print";
import { Printer } from "lucide-react";
import { useRef } from "react";
import { useT } from "../lib/i18n.tsx";
import { DemoDoc } from "../workbench/DemoDoc.tsx";
import { exportActionsDocData, printButtonDocData } from "./docs/docsDPrintDocData.ts";
import { exportActionsDocExamples, printButtonDocExamples } from "./docs/docsDPrintExamples.tsx";
import { DemoCard } from "./shared.tsx";

export function PrintDemo() {
  const { t } = useT();
  const sheetRef = useRef<HTMLDivElement>(null);
  const teardownRef = useRef<(() => void) | null>(null);

  const print = () => {
    const source = sheetRef.current;
    if (!source) {
      return;
    }
    teardownRef.current?.();
    teardownRef.current = printDocument({
      brand: "ZJDesign",
      closeLabel: t("print.close"),
      hint: t("print.hint"),
      source,
      sources: [],
      title: t("print.title"),
    });
  };

  return (
    <DemoCard>
      <div className="flex items-center justify-between gap-3 pb-4">
        <p className="text-xs text-ink-3">{t("print.note")}</p>
        <button
          className="inline-flex size-8 items-center justify-center rounded-full border border-line bg-surface text-ink-2 transition-colors hover:text-ink"
          onClick={print}
          title={t("print.title")}
          type="button"
        >
          <Printer aria-hidden="true" className="size-4" />
        </button>
      </div>
      <div ref={sheetRef}>
        <h3 className="font-serif text-xl font-semibold text-ink">{t("print.sheetTitle")}</h3>
        <p className="mt-2 text-sm text-ink-2">{t("print.sheetBody")}</p>
        <ul className="mt-3 list-disc space-y-1 ps-5 text-sm text-ink-2">
          <li>{t("print.sheetPoint1")}</li>
          <li>{t("print.sheetPoint2")}</li>
        </ul>
      </div>
    </DemoCard>
  );
}

export function PrintButtonDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <div className="flex items-center justify-between gap-3 pb-4">
        <p className="text-xs text-ink-3">
          {t("demo.print.pbNote1")} <code className="font-mono text-xs">[data-print-source]</code>{" "}
          {t("demo.print.pbNote2")}
        </p>
        <PrintButton brand="ZJDesign" title={t("demo.print.pbTitle")} />
      </div>
      <div data-print-source>
        <h3 className="font-serif text-xl font-semibold text-ink">{t("demo.print.pbSheetTitle")}</h3>
        <p className="mt-2 text-sm text-ink-2">{t("demo.print.pbSheetBody")}</p>
        <ul className="mt-3 list-disc space-y-1 ps-5 text-sm text-ink-2">
          <li>{t("demo.print.pbPoint1")}</li>
          <li>{t("demo.print.pbPoint2")}</li>
        </ul>
      </div>
    </DemoCard>
  );

  return <DemoDoc data={printButtonDocData} examples={printButtonDocExamples} playground={playground} />;
}

export function ExportActionsDemo() {
  const { t } = useT();
  const playground = (
    <DemoCard>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl font-bold text-ink">{t("demo.print.exportTitle")}</h3>
          <p className="mt-2 max-w-md text-sm text-ink-2">{t("demo.print.exportDesc")}</p>
        </div>
        <ExportActions brand="ZJDesign" markdownUrl="/llms.txt" title={t("demo.print.exportDemoTitle")} />
      </div>
      <div className="mt-6" data-print-source>
        <p className="text-sm text-ink-2">{t("demo.print.exportNote")}</p>
      </div>
    </DemoCard>
  );

  return <DemoDoc data={exportActionsDocData} examples={exportActionsDocExamples} playground={playground} />;
}
