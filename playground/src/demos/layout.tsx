import { BackToTop, Footer } from "@hezhijie0327/zjdesign/layout";
import { ChevronUp } from "lucide-react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard } from "./shared.tsx";

export function BackToTopDemo() {
  const { t } = useT();
  return (
    <DemoCard>
      <div className="flex flex-col items-center gap-3">
        <span
          aria-hidden="true"
          className="grid size-9 place-items-center rounded-full border border-line bg-surface shadow-pop"
        >
          <ChevronUp className="size-4" />
        </span>
        <p className="text-xs text-ink-3">{t("layout.backToTopNote")}</p>
      </div>
      {/* the live button: floats at the viewport corner once the page scrolls past the fold */}
      <BackToTop label={t("layout.backToTop")} />
    </DemoCard>
  );
}

export function FooterDemo() {
  return (
    <DemoCard>
      <div className="space-y-4">
        {/* the default band: © {year} Zhijie Online, no props needed */}
        <div className="overflow-hidden rounded-lg border border-line/60">
          <Footer />
        </div>
        {/* a custom holder rides the same band */}
        <div className="overflow-hidden rounded-lg border border-line/60">
          <Footer copyright="ZJDesign" />
        </div>
      </div>
    </DemoCard>
  );
}
