import { printDocument } from "@hezhijie0327/zjdesign/print";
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
