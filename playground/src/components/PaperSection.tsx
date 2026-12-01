import { Tape } from "@hezhijie0327/zjdesign/paper";
import { CARD, cn, GHOST_TEXT, META } from "@hezhijie0327/zjdesign/styles";

import { useT } from "../lib/i18n.tsx";

/** The family paper language: torn strips, seeded tape, hollow watermarks. */
export function PaperSection() {
  const { t } = useT();
  return (
    <div className="grid gap-[var(--card-gap)] xl:grid-cols-2">
      <section className={CARD} style={{ padding: "1.25rem" }}>
        <h3 className="mb-4 text-sm font-semibold text-ink">paper-strip / Tape</h3>
        <button
          type="button"
          className="paper-strip -rotate-1 inline-flex h-10 items-center gap-2 px-5 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:rotate-0 [--strip:var(--accent-strong)]"
        >
          {t("paper.goldStrip")}
        </button>
        <div className="paper-note relative mt-4 p-4" style={{ transform: "rotate(-0.35deg)" }}>
          <Tape seed="demo-note" corner="center" className="w-20 opacity-80" />
          <p className="font-serif text-lg">{t("paper.noteTitle")}</p>
          <p className={META}>{t("paper.noteMeta")}</p>
        </div>
      </section>

      <section className={cn(CARD, "relative overflow-hidden")} style={{ minHeight: "12rem" }}>
        <span aria-hidden="true" className={cn(GHOST_TEXT, "-bottom-4 -right-2 text-[6rem]")}>
          {t("brand.ghost")}
        </span>
      </section>
    </div>
  );
}
