import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";

import type { LockedEnvelope, UnlockedBundle } from "../../crypto/types.ts";
import { createUnlockSubmit, getCachedUnlock, unlockCachedEnvelope } from "../../crypto/unlock.ts";
import { CopyButton } from "../../elements/CopyButton/CopyButton.tsx";
import { SectionHeading } from "../../elements/SectionHeading/SectionHeading.tsx";
import { animateScroll } from "../../hooks/animateScroll.ts";
import { usePointerSheen } from "../../hooks/usePointerSheen.ts";
import { useZjT } from "../../i18n/context.tsx";
import { PrintButton } from "../../print/PrintButton.tsx";
import { cn } from "../../styles/cn.ts";
import { TOOLBAR, TOOLBAR_DIVIDER } from "../../styles/fragments.ts";
import { DossierSheetView } from "../DossierSheet/DossierSheetView.tsx";
import { parseDossierSheet } from "../DossierSheet/dossier.ts";
import type { LockScreenLabels } from "../LockScreen/LockScreen.tsx";
import { LockScreen } from "../LockScreen/LockScreen.tsx";

export interface DossierVariant {
  slug: string;
  title: string;
  date?: string;
  locked?: LockedEnvelope;
  contentHtml?: string;
  needsKatex?: boolean;
}

export interface SealedDossierLabels {
  sectionTitle: string;
  sectionEn?: string;
  copyMarkdown?: string;
  print?: string;
  printClose?: string;
  printHint?: string;
  lock?: Partial<LockScreenLabels>;
  units?: { age?: string; experience?: string; year?: string };
}

export interface SealedDossierProps {
  /** Base document variant */
  base: DossierVariant;
  /** Optional sibling-language variant sealed under the same key material */
  alt?: DossierVariant;
  /** Active variant ("base" | "alt"); falls back to "base" when `alt` is absent */
  active?: "base" | "alt";
  /** Session cache namespace prefix (defaults to "dossier") */
  namespace?: string;
  /** Brand wordmark / filename prefix for printing */
  brand?: string;
  /** Postmark label stamped at the sheet's tail (defaults to "RESUME") */
  postmarkLabel?: string;
  /** Renderer for HTML prose runs inside the sheet and unsealed fallback */
  renderProse: (html: string, needsKatex?: boolean) => ReactNode;
  labels: SealedDossierLabels;
  className?: string;
}

/** Sealed bilingual dossier controller: renders `LockScreen` until unlocked,
 *  silently unlocks sibling-language variants sharing the same key material,
 *  scrolls back to the letterhead on tall screens, and renders `DossierSheetView`
 *  with Markdown copy + bare-sheet print actions. */
export function SealedDossier({
  base,
  alt,
  active = "base",
  namespace = "dossier",
  brand,
  postmarkLabel = "RESUME",
  renderProse,
  labels,
  className,
}: SealedDossierProps) {
  const t = useZjT();
  const toolbarSheen = usePointerSheen<HTMLDivElement>();
  type Variant = "base" | "alt";
  const variants: Array<[Variant, DossierVariant]> = alt
    ? [
        ["base", base],
        ["alt", alt],
      ]
    : [["base", base]];

  const unlockKeyFor = (variant: Variant): string => `${namespace}:${base.slug}${variant === "alt" ? "-alt" : ""}`;

  const [bundles, setBundles] = useState<Partial<Record<Variant, UnlockedBundle>>>(() => {
    const initial: Partial<Record<Variant, UnlockedBundle>> = {};
    for (const [variant] of variants) {
      const cached = getCachedUnlock(unlockKeyFor(variant));
      if (cached) {
        initial[variant] = cached;
      }
    }
    return initial;
  });

  const lang: Variant = active === "alt" && alt ? "alt" : "base";
  const post = lang === "alt" && alt ? alt : base;
  const unlocked = bundles[lang] ?? null;
  const sheet = useMemo(() => (unlocked ? parseDossierSheet(unlocked.html) : null), [unlocked]);
  // The stamp marks when the reader viewed the sheet (not the publish date),
  // computed once per unlocked sheet instance in local YYYY.MM.DD form.
  const viewingDate = useMemo(() => {
    if (!sheet) return undefined;
    const now = new Date();
    return `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;
  }, [sheet]);
  const sheetRef = useRef<HTMLDivElement>(null);
  const revealSheet = useRef(false);

  useEffect(() => {
    if (sheet && revealSheet.current) {
      revealSheet.current = false;
      const top = sheetRef.current?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY;
      const appBar = document.querySelector(".app-bar");
      const clear = (appBar?.getBoundingClientRect().height ?? 0) + 40;
      if (top < clear) {
        // animateScroll tweens with instant frames and jumps immediately
        // under reduced motion (DESIGN.md §6 programmatic scroll contract)
        animateScroll(window, { top: window.scrollY + top - clear });
      }
    }
  }, [sheet]);

  // Sibling variant shares the same key material: switching languages opens it
  // silently once either variant is unlocked in this session.
  useEffect(() => {
    const target = lang === "alt" ? alt : base;
    const cacheKey = `${namespace}:${base.slug}${lang === "alt" ? "-alt" : ""}`;
    if (!target?.locked || bundles[lang] || Object.keys(bundles).length === 0) {
      return;
    }
    void unlockCachedEnvelope(cacheKey, target.locked, "", { assetSlug: base.slug })
      .then((bundle) => setBundles((prev) => ({ ...prev, [lang]: bundle })))
      .catch(() => {});
  }, [lang, bundles, alt, base, namespace]);

  return (
    <div className={className}>
      <SectionHeading className="print-hide" en={labels.sectionEn} title={labels.sectionTitle} variant="plain" />
      {sheet ? (
        <div data-print-source="" ref={sheetRef}>
          <DossierSheetView
            actions={
              // Floating strong optical glass toolbar: glass-optics rim
              // refraction + observer-as-view glass-sheen driven by the damped
              // spring in usePointerSheen (never on reading text, never printed).
              <div
                className={cn(TOOLBAR, "gap-1 px-1.5 py-1")}
                onPointerLeave={toolbarSheen.onPointerLeave}
                onPointerMove={toolbarSheen.onPointerMove}
              >
                {unlocked?.markdown !== undefined && (
                  <CopyButton label={labels.copyMarkdown ?? t("copy.markdown")} value={unlocked.markdown} />
                )}
                {unlocked?.markdown !== undefined && <span aria-hidden="true" className={TOOLBAR_DIVIDER} />}
                <PrintButton
                  brand={brand}
                  closeLabel={labels.printClose}
                  hint={labels.printHint}
                  label={labels.print}
                  title={post.title}
                  wordmark={false}
                />
              </div>
            }
            fallbackName={post.title}
            needsKatex={post.needsKatex}
            postmark={viewingDate}
            postmarkLabel={postmarkLabel}
            renderProse={renderProse}
            sheet={sheet}
            unitLabels={{
              age: labels.units?.age ?? t("dossier.ageUnit"),
              experience: labels.units?.experience ?? t("dossier.expUnit"),
              year: labels.units?.year ?? t("dossier.yearUnit"),
            }}
          />
        </div>
      ) : (
        <div className="mx-auto max-w-3xl">
          {post.locked ? (
            <LockScreen
              key={post.slug}
              labels={labels.lock}
              onSubmit={createUnlockSubmit(
                unlockKeyFor(lang),
                post.locked,
                (bundle) => {
                  revealSheet.current = true;
                  setBundles((prev) => ({ ...prev, [lang]: bundle }));
                },
                { assetSlug: base.slug },
              )}
              seed={base.slug}
            />
          ) : (
            renderProse(post.contentHtml ?? "", post.needsKatex)
          )}
        </div>
      )}
    </div>
  );
}
