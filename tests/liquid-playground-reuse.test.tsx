import { cleanup, fireEvent, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { SearchBoxDemo } from "../playground/src/demos/actions.tsx";
import { AiRunFooterDemo } from "../playground/src/demos/ai.tsx";
import { ChatKitDemo } from "../playground/src/demos/chat-kit.tsx";
import { CryptoDemo, UnlockSubmitDemo } from "../playground/src/demos/crypto-page.tsx";
import { AnimatedNumberDemo } from "../playground/src/demos/data.tsx";
import { FloatPanelDemo, InlineEditDemo } from "../playground/src/demos/display.tsx";
import { SiteNavDemo } from "../playground/src/demos/editorial.tsx";
import { MapShowcaseDemo } from "../playground/src/demos/map.tsx";
import { MonitorFrameDemo } from "../playground/src/demos/media.tsx";
import { StepsDemo } from "../playground/src/demos/navigation.tsx";
import { PopoverDemo } from "../playground/src/demos/overlay.tsx";
import { TagGraphShowcaseDemo } from "../playground/src/demos/paper-showcase.tsx";
import { PrintDemo } from "../playground/src/demos/print.tsx";
import { RunHeaderDemo } from "../playground/src/demos/run.tsx";
import { ProfileCardDemo } from "../playground/src/demos/scenes.tsx";
import { resolveRoute } from "../playground/src/lib/demos.ts";
import { EN } from "../playground/src/lib/i18n/en.ts";
import { renderInDocProviders } from "./docsBDocTestUtils.tsx";

const TYPO_CLASSES = ["font-serif", "text-xl", "font-semibold", "leading-8", "text-ink"] as const;

function activeStepIndex(list: HTMLElement): number {
  return [...list.querySelectorAll("li")].findIndex((li) => li.querySelector('[aria-current="step"]') !== null);
}

describe("Liquid playground reuse: InlineEdit, Steps/PhaseStrip, package controls", () => {
  beforeEach(() => {
    localStorage.setItem("zj-design-lang", "en");
    window.location.hash = "";
  });

  afterEach(() => {
    cleanup();
    localStorage.removeItem("zj-design-lang");
    window.location.hash = "";
  });

  it("InlineEditDemo self-manages rest↔edit on one line surface with zero typography or box jump", async () => {
    window.location.hash = "#/feedback/inline-edit";
    const view = renderInDocProviders(<InlineEditDemo />);
    const playground = view.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    expect(playground).not.toBeNull();

    const label = EN["demo.display.inlineLabel"];
    const initialValue = EN["demo.display.inlineValue"];

    // Rest state: package Button trigger (no hand-rolled host button), common wrapper carries line typography.
    const restTrigger = within(playground).getByRole("button", { name: label });
    const restWrapper = restTrigger.parentElement as HTMLElement;
    expect(restTrigger.textContent).toContain(initialValue);
    for (const cls of TYPO_CLASSES) expect(restWrapper.classList.contains(cls), `rest wrapper ${cls}`).toBe(true);
    for (const cls of ["border-b", "px-0", "py-0.5"]) {
      expect(restTrigger.classList.contains(cls), `rest trigger ${cls}`).toBe(true);
    }
    expect(within(playground).queryByRole("textbox")).toBeNull();

    // Open in place: editor sits in .zjs-editor-line inside the SAME typography wrapper geometry.
    fireEvent.click(restTrigger);
    const surface = within(playground).getByRole("textbox", { name: label }) as HTMLElement;
    const lineField = surface.closest(".zjs-editor-line") as HTMLElement;
    expect(lineField, ".zjs-editor-line ancestor").not.toBeNull();
    const editWrapper = lineField.parentElement as HTMLElement;
    for (const cls of TYPO_CLASSES) expect(editWrapper.classList.contains(cls), `edit wrapper ${cls}`).toBe(true);
    for (const cls of ["border-b", "px-0", "py-0.5"]) {
      expect(lineField.classList.contains(cls), `line field ${cls}`).toBe(true);
    }

    // Escape discards draft and closes back to rest trigger with unchanged committed value.
    fireEvent.keyDown(surface, { key: "Escape" });
    expect(within(playground).queryByRole("textbox")).toBeNull();
    const restAfterEscape = within(playground).getByRole("button", { name: label });
    expect(restAfterEscape.textContent).toContain(initialValue);

    // Reopen with a fresh draft from committed value, paste an edit, Enter saves and closes to trigger.
    fireEvent.click(restAfterEscape);
    const editSurface = within(playground).getByRole("textbox", { name: label }) as HTMLElement;
    expect(editSurface.textContent).toBe(initialValue);
    fireEvent.paste(editSurface, {
      clipboardData: {
        types: ["text/plain"],
        getData: (type: string) => (type === "text/plain" ? " revised" : ""),
      },
    });
    await waitFor(() => expect(editSurface.textContent).toContain("revised"));
    const nextTitle = (editSurface.textContent ?? "").trim();
    expect(nextTitle).not.toBe(initialValue);
    fireEvent.keyDown(editSurface, { key: "Enter" });

    await waitFor(() => expect(within(playground).queryByRole("textbox")).toBeNull());
    const savedTrigger = within(playground).getByRole("button", { name: label });
    expect(savedTrigger.textContent).toContain(nextTitle);
    for (const cls of TYPO_CLASSES) {
      expect(savedTrigger.parentElement!.classList.contains(cls), `saved wrapper ${cls}`).toBe(true);
    }

    // Next open seeds the draft from the newly committed title, not the original default.
    fireEvent.click(savedTrigger);
    expect(within(playground).getByRole("textbox", { name: label }).textContent).toBe(nextTitle);
    fireEvent.keyDown(within(playground).getByRole("textbox", { name: label }), { key: "Escape" });
    expect(within(playground).getByRole("button", { name: label }).textContent).toContain(nextTitle);
  });

  it("StepsDemo renders default vertical plus horizontal and sm Steps with package Button controls and PhaseStrip link", () => {
    window.location.hash = "#/navigation/steps";
    const view = renderInDocProviders(<StepsDemo />);
    const playground = view.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    expect(playground).not.toBeNull();

    const lists = [...playground.querySelectorAll("ol")] as HTMLElement[];
    expect(lists.some((ol) => ol.classList.contains("flex-col"))).toBe(true);
    const horizontalLists = lists.filter((ol) => ol.classList.contains("flex-row"));
    expect(horizontalLists.length).toBeGreaterThanOrEqual(1);
    for (const ol of horizontalLists) expect(ol.classList.contains("flex-col")).toBe(false);

    // No hand-rolled underline text buttons remain in playground.
    for (const btn of playground.querySelectorAll("button")) {
      expect(btn.classList.contains("underline")).toBe(false);
    }

    // Vertical default advance/reset drive aria-current="step".
    const advanceButtons = within(playground)
      .getAllByRole("button")
      .filter((b) => b.textContent?.includes(EN["demo.nav.stepAdvanceAction"]));
    const resetButtons = within(playground)
      .getAllByRole("button")
      .filter((b) => b.textContent?.trim() === EN["demo.nav.stepReset"]);
    expect(advanceButtons.length).toBeGreaterThanOrEqual(3);
    expect(resetButtons.length).toBeGreaterThanOrEqual(3);

    const verticalList = lists.find((ol) => ol.classList.contains("flex-col"))!;
    expect(activeStepIndex(verticalList)).toBe(1);
    fireEvent.click(advanceButtons[0]!);
    expect(activeStepIndex(verticalList)).toBe(2);
    fireEvent.click(resetButtons[0]!);
    expect(activeStepIndex(verticalList)).toBe(0);

    // Horizontal advance is independently wired.
    const horizontalList = horizontalLists[0]!;
    expect(activeStepIndex(horizontalList)).toBe(1);
    fireEvent.click(advanceButtons[1]!);
    expect(activeStepIndex(horizontalList)).toBe(2);

    // Cross-reference to the exact PhaseStrip / RunHeader route.
    const link = playground.querySelector('a[href="#/ai/run-header"]') as HTMLAnchorElement | null;
    expect(link, "PhaseStrip cross-reference link").not.toBeNull();
    expect(link!.textContent).toContain("PhaseStrip");
    expect(resolveRoute("ai/run-header")).not.toBeNull();
  });

  it("RunHeaderDemo keeps mounted PhaseStrip strips, state/stage Segmented controls and ZJSearch comparison note", () => {
    window.location.hash = "#/ai/run-header";
    const view = renderInDocProviders(<RunHeaderDemo />);
    const playground = view.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    expect(playground).not.toBeNull();
    expect(playground.querySelectorAll('[role="status"]').length).toBeGreaterThanOrEqual(2);
    expect(playground.textContent).toContain(EN["demo.run.phaseStripCompareHint"]);
    expect(within(playground).getAllByRole("radiogroup").length).toBeGreaterThanOrEqual(3);
    expect(
      within(playground)
        .getAllByRole("radio")
        .some((b) => b.getAttribute("aria-checked") === "true"),
    ).toBe(true);
  });

  it("InlineEditDemo keeps autoGrow and footer specimens closed on load with unique labels and clean close", () => {
    window.location.hash = "#/feedback/inline-edit";
    const view = renderInDocProviders(<InlineEditDemo />);
    const playground = view.container.querySelector('[data-doc-section="playground"]') as HTMLElement;

    // Zero editors pre-mounted on page load (no focus steal).
    expect(within(playground).queryAllByRole("textbox")).toHaveLength(0);

    // autoGrow variant opens on explicit click and closes on Escape back to its own trigger.
    const autoGrowLabel = EN["demo.display.inlineAutoGrowLabel"];
    fireEvent.click(within(playground).getByRole("button", { name: autoGrowLabel }));
    const autoGrowBox = within(playground).getByRole("textbox", { name: autoGrowLabel });
    expect(autoGrowBox.textContent).toContain(EN["demo.display.inlineAutoGrowValue"]);
    fireEvent.keyDown(autoGrowBox, { key: "Escape" });
    expect(within(playground).queryAllByRole("textbox")).toHaveLength(0);
    expect(within(playground).getByRole("button", { name: autoGrowLabel }).textContent).toContain(
      EN["demo.display.inlineAutoGrowValue"],
    );

    // Footer variant renders custom commit Button only while editing; Escape restores trigger.
    const footerLabel = EN["demo.display.inlineFooterLabel"];
    fireEvent.click(within(playground).getByRole("button", { name: footerLabel }));
    expect(within(playground).getByRole("textbox", { name: footerLabel })).toBeTruthy();
    expect(within(playground).getByRole("button", { name: EN["demo.display.inlineFooterApply"] })).toBeTruthy();
    fireEvent.keyDown(within(playground).getByRole("textbox", { name: footerLabel }), { key: "Escape" });
    expect(within(playground).queryAllByRole("textbox")).toHaveLength(0);
    expect(within(playground).queryByRole("button", { name: EN["demo.display.inlineFooterApply"] })).toBeNull();
  });

  it("FloatPanelDemo close IconButton opens/closes panel with package button and accessible label", async () => {
    window.location.hash = "#/feedback/float-panel";
    const view = renderInDocProviders(<FloatPanelDemo />);
    const playground = view.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    fireEvent.click(within(playground).getByRole("button", { name: EN["demo.display.floatOpen"] }));
    // FloatPanel portals to document.body.
    const closeSelector = `button[aria-label="${EN["demo.display.floatClose"]}"]`;
    const closeBtn = await waitFor(() => {
      const el = document.querySelector(closeSelector);
      expect(el).not.toBeNull();
      return el as HTMLButtonElement;
    });
    expect(closeBtn.getAttribute("type")).toBe("button");
    fireEvent.click(closeBtn);
    await waitFor(() => expect(document.querySelector(closeSelector)).toBeNull());
  });

  it("Converted demo controls use package Button/Switch/Segmented/Input with working handlers", () => {
    // ProfileCardDemo follow Button toggles aria-pressed via real handler.
    const profile = renderInDocProviders(<ProfileCardDemo />);
    const profilePlayground = profile.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    const follow = within(profilePlayground).getByRole("button", { name: EN["demo.scenes.profileFollow"] });
    expect(follow.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(follow);
    expect(follow.getAttribute("aria-pressed")).toBe("true");
    profile.unmount();

    // AnimatedNumberDemo shuffle uses ghost Button (no underline).
    const an = renderInDocProviders(<AnimatedNumberDemo />);
    const anPlayground = an.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    const shuffle = within(anPlayground).getByRole("button", { name: EN["demo.data.anShuffle"] });
    expect(shuffle.classList.contains("underline")).toBe(false);
    expect(shuffle.classList.contains("h-9")).toBe(true);
    an.unmount();

    // MapShowcaseDemo four zoom/fly IconButtons preserve accessible names and size-8.
    const map = renderInDocProviders(<MapShowcaseDemo />);
    for (const key of ["map.zoomIn", "map.zoomOut", "map.zoomWorld", "map.fly"] as const) {
      const btn = map.getByRole("button", { name: EN[key] });
      expect(btn.classList.contains("size-8"), key).toBe(true);
      expect(btn.getAttribute("title")).toBe(EN[key]);
    }
    map.unmount();

    // PrintDemo uses print-hide IconButton, keeps no DemoDoc and unmounts cleanly.
    const pr = renderInDocProviders(<PrintDemo />);
    expect(pr.container.querySelector("[data-demo-doc]")).toBeNull();
    expect(pr.getByRole("button", { name: EN["print.title"] }).classList.contains("print-hide")).toBe(true);
    pr.unmount();

    // CryptoDemo / UnlockSubmitDemo ride Input type=password + Button submit while keeping specimen-only shell.
    for (const Comp of [CryptoDemo, UnlockSubmitDemo]) {
      const c = renderInDocProviders(<Comp />);
      expect(c.container.querySelector("[data-demo-doc]")).toBeNull();
      const pw = c.container.querySelector('input[type="password"]') as HTMLInputElement;
      expect(pw).not.toBeNull();
      expect(pw.getAttribute("aria-label")).toBe(EN["crypto.passwordLabel"]);
      const submit = c.getByRole("button", { name: EN["crypto.unlock"] });
      expect(submit.getAttribute("type")).toBe("submit");
      c.unmount();
    }

    // AiRunFooterDemo variant picker is a package Segmented radiogroup driving AiRunFooter.
    const footer = renderInDocProviders(<AiRunFooterDemo />);
    const footerPlayground = footer.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    const group = within(footerPlayground).getByRole("radiogroup", { name: EN["demo.ai.rowRunFooter"] });
    const radios = within(group).getAllByRole("radio");
    expect(radios.length).toBeGreaterThanOrEqual(2);
    fireEvent.click(radios[1]!);
    expect(radios[1]!.getAttribute("aria-checked")).toBe("true");
    expect(radios[0]!.getAttribute("aria-checked")).toBe("false");
    footer.unmount();
  });

  it("chat-kit toolbar rides Switch and Segmented without touching workspace or template fibers", () => {
    const view = renderInDocProviders(<ChatKitDemo />);
    expect(view.container.querySelector("[data-chat-workspace]")).not.toBeNull();

    const motionSwitch = view.getByRole("switch", { name: EN["demo.ai.kit.motion"] });
    expect(motionSwitch.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(motionSwitch);
    expect(motionSwitch.getAttribute("aria-checked")).toBe("false");

    const readOnlySwitch = view.getByRole("switch", { name: EN["demo.ai.kit.readOnly"] });
    expect(readOnlySwitch.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(readOnlySwitch);
    expect(readOnlySwitch.getAttribute("aria-checked")).toBe("true");

    const modeGroup = view.getByRole("radiogroup", { name: EN["demo.ai.kit.edit"] });
    const dialogRadio = within(modeGroup).getByRole("radio", { name: EN["demo.ai.kit.dialog"] });
    expect(dialogRadio.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(dialogRadio);
    expect(dialogRadio.getAttribute("aria-checked")).toBe("true");

    const simApproval = view.getByRole("button", { name: EN["demo.ai.kit.simApproval"] });
    expect(simApproval.classList.contains("h-8")).toBe(true);
    fireEvent.click(simApproval);
    expect(view.container.querySelector("[data-chat-workspace]")).not.toBeNull();
  });

  it("PopoverDemo mounts package triggers plus glass Popover variant and Collapse/StatusRow Buttons", () => {
    window.location.hash = "#/feedback/popover";
    const view = renderInDocProviders(<PopoverDemo />);
    const playground = view.container.querySelector('[data-doc-section="playground"]') as HTMLElement;

    const glassTrigger = within(playground).getByRole("button", { name: EN["demo.overlay.popoverGlassTrigger"] });
    expect(glassTrigger.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(glassTrigger);
    expect(glassTrigger.getAttribute("aria-expanded")).toBe("true");
    const glassPanel = document.querySelector(".bg-glass");
    expect(glassPanel, "open glass Popover panel in portal").not.toBeNull();
    expect(glassPanel!.classList.contains("glass-optics")).toBe(true);

    const primaryTrigger = within(playground).getByRole("button", { name: EN["demo.overlay.popoverTrigger"] });
    expect(primaryTrigger.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(primaryTrigger);
    expect(primaryTrigger.getAttribute("aria-expanded")).toBe("true");

    view.unmount();
    expect(document.querySelector(".bg-glass")).toBeNull();
  });

  it("TagGraph row chips highlight the actual handover tag via Button bare", () => {
    window.location.hash = "#/scenes/tag-graph";
    const view = renderInDocProviders(<TagGraphShowcaseDemo />);
    const playground = view.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    const rowLabel = [...playground.querySelectorAll("p")].find((p) =>
      p.textContent?.includes(EN["demo.data.tagRowsLabel"]),
    );
    expect(rowLabel).toBeTruthy();
    const rowsSection = rowLabel!.parentElement as HTMLElement;
    const chips = [...rowsSection.querySelectorAll("button")] as HTMLButtonElement[];
    expect(chips.length).toBeGreaterThan(0);
    expect(chips.every((c) => !c.classList.contains("bg-accent-soft"))).toBe(true);

    fireEvent.click(chips[0]!);
    expect(chips[0]!.classList.contains("bg-accent-soft")).toBe(true);
    expect(rowsSection.textContent).toContain(EN["demo.data.tagLastHandover"]);
  });

  it("SiteNavDemo linkComponent renders real anchors with href that prevent route navigation on click", () => {
    window.location.hash = "#/navigation/site-nav";
    const view = renderInDocProviders(<SiteNavDemo />);
    const playground = view.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    const projectsLink = playground.querySelector('a[href="/projects/"]') as HTMLAnchorElement | null;
    expect(projectsLink, "SiteNav BareLink anchor").not.toBeNull();
    expect(projectsLink!.tagName).toBe("A");
    expect(projectsLink!.getAttribute("aria-current")).toBeNull();
    expect(projectsLink!.textContent).toContain("Projects");

    const notPrevented = fireEvent.click(projectsLink!, { button: 0 });
    expect(notPrevented).toBe(false);
    // Inline linkComponent remounts SiteNav links on active state change — re-query fresh anchor.
    const activeProjects = playground.querySelector('a[href="/projects/"]') as HTMLAnchorElement;
    expect(activeProjects.getAttribute("aria-current")).toBe("page");
    expect(window.location.hash).toBe("#/navigation/site-nav");
  });

  it("SearchBoxDemo adds bare variant and MonitorFrameDemo adds closed content MobileSheet specimen", async () => {
    window.location.hash = "#/controls/search-box";
    const sb = renderInDocProviders(<SearchBoxDemo />);
    const sbPlayground = sb.container.querySelector('[data-doc-section="playground"]') as HTMLElement;
    expect(sbPlayground.textContent).toContain(EN["demo.actions.searchBare"]);
    expect(sbPlayground.textContent).toContain(EN["demo.actions.searchPanel"]);
    await waitFor(() => expect(sbPlayground.querySelectorAll(".zjs-editor").length).toBeGreaterThanOrEqual(3));
    sb.unmount();

    window.location.hash = "#/media/monitor-frame";
    const mf = renderInDocProviders(<MonitorFrameDemo />);
    const trigger = mf.getByRole("button", { name: "Open content sheet" });
    expect(trigger).toBeTruthy();
    // Closed initially: no second dialog visible on page load.
    fireEvent.click(trigger);
    await waitFor(() => expect(document.body.textContent).toContain("Paper reading surface"));
    mf.unmount();
  });
});
