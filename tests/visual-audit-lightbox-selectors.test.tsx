import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { lightboxDirectDocData } from "../playground/src/demos/docs/mediaLightboxDocData.ts";
import { lightboxDirectExamples } from "../playground/src/demos/docs/mediaLightboxExamples.tsx";
import { DirectLightboxShowcaseDemo } from "../playground/src/demos/media-lightbox.tsx";
import { imageResults } from "../playground/src/demos/resultsFixtures.ts";
import { DemoRow } from "../playground/src/demos/shared.tsx";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { DemoDoc } from "../playground/src/workbench/DemoDoc.tsx";
import type { DemoDocExample } from "../playground/src/workbench/demoDocTypes.ts";
import {
  LIGHTBOX_OPEN_DIALOG_SELECTOR,
  LIGHTBOX_SPECIMEN_CARD_SELECTOR,
  selectLightboxSpecimenCards,
} from "../scripts/visual-audit-selectors.ts";
import { Button } from "../src/atoms/Button/Button.tsx";

function renderRealLightboxRoute() {
  return render(
    <I18nProvider>
      <main>
        <DirectLightboxShowcaseDemo />
      </main>
    </I18nProvider>,
  );
}

const hostileExample: DemoDocExample = {
  id: "hostile-section-with-buttons",
  titleKey: "demo.docsC.lbShellExTitle",
  rationaleKey: "demo.docsC.lbShellExWhy",
  filename: "HostileSection.tsx",
  code: "export const Hostile = () => <section><button>example</button></section>;",
  specimen: (
    <section data-probe="example-section">
      <button type="button">example-section-opener</button>
    </section>
  ),
};

function specimenCardsFixture() {
  return (
    <>
      <section data-specimen="shell">
        <DemoRow label="shell">
          <div>
            <Button variant="primary">shell-open</Button>
            <section data-probe="nested-in-shell">
              <button type="button">nested-in-shell-opener</button>
            </section>
          </div>
        </DemoRow>
      </section>
      <section data-specimen="viewer">
        <DemoRow label="viewer">
          <Button variant="primary">viewer-open</Button>
        </DemoRow>
      </section>
      <section data-specimen="results">
        <DemoRow label="results">
          <Button variant="primary">results-open</Button>
        </DemoRow>
      </section>
    </>
  );
}

describe("visual-audit lightbox specimen card & dialog selectors", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", window.location.pathname);
    localStorage.setItem("zj-design-lang", "en");
  });

  afterEach(() => {
    cleanup();
    window.history.replaceState(null, "", window.location.pathname);
    localStorage.removeItem("zj-design-lang");
  });

  it("selects exactly the 3 DemoCard specimens (shell, LightboxViewer, results ImageLightbox) in order on the DemoDoc-wrapped route", () => {
    const { container } = renderRealLightboxRoute();

    // Fixture must genuinely exercise the B1 failure conditions:
    // multiple sibling DocSection <section>s plus button-bearing Example cards.
    const docSections = Array.from(container.querySelectorAll("main section[data-doc-section]"));
    expect(docSections.length).toBeGreaterThan(3);
    expect(docSections.some((s) => s.getAttribute("data-doc-section") === "playground")).toBe(true);
    expect(docSections.some((s) => s.getAttribute("data-doc-section") === "examples")).toBe(true);
    expect(
      container.querySelectorAll('[data-doc-section="examples"] [data-doc-example] button').length,
    ).toBeGreaterThan(0);

    // Old positional global `main section` selector is polluted by DocSections on this fixture.
    const legacySections = Array.from(container.querySelectorAll("main section")).filter(
      (s) => s.querySelectorAll("button").length > 0,
    );
    expect(legacySections.length).toBeGreaterThan(3);
    expect(legacySections[0]?.getAttribute("data-doc-section")).toBe("playground");

    // Semantic selector returns the 3 outermost specimen cards inside playground, in order.
    const cards = selectLightboxSpecimenCards(container);
    expect(cards).toHaveLength(3);
    expect(Array.from(container.querySelectorAll(LIGHTBOX_SPECIMEN_CARD_SELECTOR))).toEqual(cards);

    const playground = container.querySelector('[data-doc-section="playground"]');
    expect(playground).not.toBeNull();
    for (const card of cards) {
      expect(card.tagName).toBe("SECTION");
      expect(card.hasAttribute("data-doc-section")).toBe(false);
      expect(card.hasAttribute("data-doc-example")).toBe(false);
      expect(card.closest('[data-doc-section="examples"]')).toBeNull();
      // Nearest ancestor <section> is the playground DocSection itself — never nested in another card/DocSection.
      expect(card.parentElement?.closest("section")).toBe(playground);
    }

    const expected = [
      {
        labelKey: "demo.media.lightboxDirect.shellLabel",
        openerKey: "demo.media.lightboxDirect.openShellImage",
      },
      {
        labelKey: "demo.media.lightboxDirect.viewerLabel",
        openerKey: "demo.media.lightboxDirect.openViewerFirst",
      },
      {
        labelKey: "demo.media.lightboxDirect.resultsLightboxLabel",
        openerKey: "demo.media.lightboxDirect.openResultsLightbox",
      },
    ] as const;
    const allLabels = expected.map((e) => EN[e.labelKey]);
    cards.forEach((card, i) => {
      const spec = expected[i];
      expect(spec).toBeDefined();
      if (!spec) return;
      // Only this card's own label appears (catches selecting the shared playground DocSection wrapper).
      expect(card.textContent).toContain(EN[spec.labelKey]);
      for (const otherLabel of allLabels.filter((l) => l !== EN[spec.labelKey])) {
        expect(card.textContent).not.toContain(otherLabel);
      }
      expect(card.querySelector("button")?.textContent?.trim()).toBe(EN[spec.openerKey]);
    });
  });

  it("never mistakes DocSections, Example sections, outer main sections, or nested card sections for specimens", () => {
    const examples: readonly DemoDocExample[] = [...lightboxDirectExamples, hostileExample];
    for (const wrapInDiv of [true, false]) {
      const playgroundContent = specimenCardsFixture();
      const view = render(
        <I18nProvider>
          <main>
            <section data-probe="main-before">
              <button type="button">before-opener</button>
            </section>
            <DemoDoc
              data={lightboxDirectDocData}
              examples={examples}
              playground={wrapInDiv ? <div className="space-y-6">{playgroundContent}</div> : playgroundContent}
            />
            <section data-probe="main-after">
              <button type="button">after-opener</button>
            </section>
          </main>
        </I18nProvider>,
      );

      try {
        const cards = selectLightboxSpecimenCards(view.container);
        expect(cards.map((c) => c.getAttribute("data-specimen"))).toEqual(["shell", "viewer", "results"]);
        expect(cards.map((c) => c.querySelector("button")?.textContent?.trim())).toEqual([
          "shell-open",
          "viewer-open",
          "results-open",
        ]);
        for (const card of cards) {
          expect(card.hasAttribute("data-doc-section")).toBe(false);
          expect(card.hasAttribute("data-probe")).toBe(false);
        }
        // Confirm the decoys really exist and carry buttons inside <main> (non-vacuous fixture).
        expect(view.container.querySelectorAll("main section[data-doc-section]").length).toBeGreaterThan(3);
        expect(view.container.querySelector('[data-probe="example-section"] button')).not.toBeNull();
        expect(view.container.querySelector('[data-probe="nested-in-shell"] button')).not.toBeNull();
        expect(view.container.querySelector('[data-probe="main-before"] button')).not.toBeNull();
      } finally {
        view.unmount();
      }
    }
  });

  it("card index 0 clicks shell opener and opens the stage Lightbox <dialog open>", () => {
    const { container } = renderRealLightboxRoute();
    const cards = Array.from(container.querySelectorAll(LIGHTBOX_SPECIMEN_CARD_SELECTOR)).filter(
      (s) => s.querySelectorAll("button").length > 0,
    );
    expect(cards).toHaveLength(3);
    const btn = cards[0]?.querySelector("button");
    expect(btn).not.toBeNull();
    if (btn) fireEvent.click(btn);

    const dlg = document.querySelector("dialog.lightbox[open]");
    expect(dlg).not.toBeNull();
    expect(dlg?.getAttribute("aria-label")).toBe(EN["demo.media.lightboxDirect.shellDialogLabel"]);
    expect(dlg?.classList.contains("fixed")).toBe(false);
    expect(dlg?.firstElementChild?.classList.contains("bg-surface")).toBe(true);
  });

  it("card index 1 clicks viewer opener and opens role-less native LightboxViewer <dialog open>", () => {
    const { container } = renderRealLightboxRoute();
    const cards = Array.from(container.querySelectorAll(LIGHTBOX_SPECIMEN_CARD_SELECTOR)).filter(
      (s) => s.querySelectorAll("button").length > 0,
    );
    expect(cards).toHaveLength(3);
    const btn = cards[1]?.querySelector("button");
    expect(btn).not.toBeNull();
    if (btn) fireEvent.click(btn);

    const dlg = document.querySelector("dialog.lightbox[open]");
    expect(dlg).not.toBeNull();
    expect(dlg?.getAttribute("aria-label")).toBe(EN["demo.media.lightboxDirect.itemAltPaper"]);
    expect(dlg?.classList.contains("fixed")).toBe(true);
    expect(dlg?.querySelector("img")).not.toBeNull();
    // LightboxViewer uses native <dialog> without a role attribute: [role="dialog"] misses it, dialog[open] matches.
    expect(dlg?.hasAttribute("role")).toBe(false);
    expect(dlg?.matches('[role="dialog"]')).toBe(false);
    expect(document.querySelector('dialog[open][role="dialog"]')).toBeNull();
    expect(dlg?.matches(LIGHTBOX_OPEN_DIALOG_SELECTOR)).toBe(true);
  });

  it("card index 2 clicks results opener and opens results ImageLightbox desk dialog via LIGHTBOX_OPEN_DIALOG_SELECTOR", () => {
    const { container } = renderRealLightboxRoute();
    const cards = Array.from(container.querySelectorAll(LIGHTBOX_SPECIMEN_CARD_SELECTOR)).filter(
      (s) => s.querySelectorAll("button").length > 0,
    );
    expect(cards).toHaveLength(3);
    const btn = cards[2]?.querySelector("button");
    expect(btn).not.toBeNull();
    if (btn) fireEvent.click(btn);

    // jsdom does not load Tailwind CSS, so `variant="desk"` positioning is checked via its `fixed` class.
    const root = Array.from(document.querySelectorAll(LIGHTBOX_OPEN_DIALOG_SELECTOR)).find((d) =>
      d.classList.contains("fixed"),
    );
    expect(root).toBeDefined();
    expect(root?.tagName).toBe("DIALOG");
    expect(root?.hasAttribute("open")).toBe(true);
    expect(root?.matches("dialog[open]")).toBe(true);
    expect(root?.parentElement).toBe(document.body);
    expect(root?.classList.contains("bg-bg")).toBe(true);
    expect(root?.getAttribute("aria-label")).toBe(imageResults[0]?.title_text);
  });

  it("matches native <dialog open> for fixed open-dialog lookup and ignores closed <dialog>", () => {
    const host = document.createElement("div");
    document.body.append(host);
    try {
      const closedDlg = document.createElement("dialog");
      closedDlg.className = "lightbox fixed";
      closedDlg.style.position = "fixed";
      closedDlg.setAttribute("aria-label", "closed-native");
      host.append(closedDlg);

      const openDlg = document.createElement("dialog");
      openDlg.className = "lightbox fixed";
      openDlg.setAttribute("open", "");
      openDlg.style.position = "fixed";
      openDlg.setAttribute("aria-label", "open-native-no-role");
      host.append(openDlg);

      const ariaDlg = document.createElement("div");
      ariaDlg.setAttribute("role", "dialog");
      ariaDlg.style.position = "fixed";
      ariaDlg.setAttribute("aria-label", "aria-fallback");
      host.append(ariaDlg);

      const fixedRoot = Array.from(document.querySelectorAll(LIGHTBOX_OPEN_DIALOG_SELECTOR)).find(
        (d) => getComputedStyle(d).position === "fixed",
      );
      expect(fixedRoot).toBe(openDlg);

      ariaDlg.remove();
      expect(document.querySelector('[role="dialog"]')).toBeNull();
      const roleOnlyRoot = Array.from(document.querySelectorAll('[role="dialog"]')).find(
        (d) => getComputedStyle(d).position === "fixed",
      );
      expect(roleOnlyRoot).toBeUndefined();

      const nativeRoot = Array.from(document.querySelectorAll(LIGHTBOX_OPEN_DIALOG_SELECTOR)).find(
        (d) => getComputedStyle(d).position === "fixed",
      );
      expect(nativeRoot).toBe(openDlg);
      expect(nativeRoot?.getAttribute("aria-label")).toBe("open-native-no-role");
    } finally {
      host.remove();
    }
  });
});
