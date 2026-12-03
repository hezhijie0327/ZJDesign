import { ExportActions, PrintButton, printDocument } from "@hezhijie0327/zjdesign/print";
import { Printer } from "lucide-react";
import { useRef } from "react";
import { useT } from "../lib/i18n.tsx";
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
  return (
    <DemoCard>
      <div className="flex items-center justify-between gap-3 pb-4">
        <p className="text-xs text-ink-3">
          PrintButton resolves the <code className="font-mono text-[11px]">[data-print-source]</code> selector, drives
          the same printDocument pipeline, and tears itself down on unmount.
        </p>
        <PrintButton brand="ZJDesign" title="Print button demo" />
      </div>
      <div data-print-source>
        <h3 className="font-serif text-xl font-semibold text-ink">One-click export</h3>
        <p className="mt-2 text-sm text-ink-2">
          The button above prints this sheet through the a4 preview bar — the clone drops the print-hide chrome.
        </p>
        <ul className="mt-3 list-disc space-y-1 ps-5 text-sm text-ink-2">
          <li>The brand wordmark line prints above the content</li>
          <li>Optional trailing source links ride printDocument options</li>
        </ul>
      </div>
    </DemoCard>
  );
}

export function ExportActionsDemo() {
  return (
    <DemoCard>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl font-black text-ink">Tape physics, annotated</h3>
          <p className="mt-2 max-w-md text-sm text-ink-2">
            ExportActions is the detail-page export pair: copy fetches the markdown sibling and fails loudly on a
            non-2xx response; print honours the paper switch.
          </p>
        </div>
        <ExportActions brand="ZJDesign" markdownUrl="/llms.txt" title="Export actions demo" />
      </div>
      <div className="mt-6" data-print-source>
        <p className="text-sm text-ink-2">
          The sheet body — the action pair above carries print-hide and drops out of the printed clone.
        </p>
      </div>
    </DemoCard>
  );
}
