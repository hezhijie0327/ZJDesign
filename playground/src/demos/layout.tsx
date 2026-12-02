import { BackToTop, Footer } from "@hezhijie0327/zjdesign/layout";
import { ChevronUp } from "lucide-react";
import { useT } from "../lib/i18n.tsx";
import { DemoCard, DemoRow } from "./shared.tsx";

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
  const { t } = useT();
  return (
    <DemoCard>
      <div className="space-y-6">
        <DemoRow label={t("layout.footerBordered")}>
          <div className="overflow-hidden rounded-lg border border-line/60">
            <Footer>
              <p className="text-center font-mono text-xs text-ink-3">© 2026 ZJ Design</p>
            </Footer>
          </div>
        </DemoRow>
        <DemoRow label={t("layout.footerBare")}>
          <Footer bordered={false}>
            <span>© 2026 ZJ Design</span>
          </Footer>
        </DemoRow>
      </div>
    </DemoCard>
  );
}
