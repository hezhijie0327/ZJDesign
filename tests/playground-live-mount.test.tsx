import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { createPortal } from "react-dom";
import { afterEach, describe, expect, it } from "vitest";
import { App } from "../playground/src/App.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
import { Button } from "../src/atoms/Button/Button.tsx";
import { Barcode } from "../src/elements/Barcode/Barcode.tsx";
import { MotionProvider } from "../src/elements/MotionProvider/MotionProvider.tsx";
import * as mainBarrel from "../src/index.ts";
import { Toaster } from "../src/index.ts";
import * as resultsMapBarrel from "../src/results/map/index.ts";
import { getPublicComponents, getRegistryRoutes } from "./playgroundInventory.ts";

const subpathBarrels = import.meta.glob("../src/*/index.ts", { eager: true }) as Record<
  string,
  Record<string, unknown>
>;
const demoModules = import.meta.glob("../playground/src/demos/*.tsx", { eager: true }) as Record<
  string,
  Record<string, unknown>
>;

function barrelForSub(sub: string | null): Record<string, unknown> {
  if (sub === null) return mainBarrel as unknown as Record<string, unknown>;
  if (sub === "results/map") return resultsMapBarrel as unknown as Record<string, unknown>;
  return subpathBarrels[`../src/${sub}/index.ts`] ?? {};
}

function collectRefs(t: unknown, out: Set<unknown>, depth = 0): void {
  if (!t || (typeof t !== "function" && typeof t !== "object") || depth > 6 || out.has(t)) return;
  out.add(t);
  const o = t as Record<string, unknown>;
  if (o.type) collectRefs(o.type, out, depth + 1);
  if (o.render) collectRefs(o.render, out, depth + 1);
  const payload = o._payload as Record<string, unknown> | undefined;
  if (payload?._result) collectRefs(payload._result, out, depth + 1);
}

function isWorkbenchChromeHost(f: Record<string, unknown>): boolean {
  const node = f.stateNode as Element | null | undefined;
  return Boolean(node && typeof node.hasAttribute === "function" && node.hasAttribute("data-workbench-chrome"));
}

/**
 * Walk the mounted React fiber graph (HostRoot + alternate, DOM fiber anchors, portals via child/return links),
 * pruning any [data-workbench-chrome] subtree (Inspector, presets, code CopyButton) and its portals so Workbench
 * controls can never satisfy canonical specimen tokens. Stage/gallery subtrees are traversed in full.
 */
function collectMountedRefs(container: HTMLElement): Set<unknown> {
  const seeds: unknown[] = [];
  const cKey = Object.keys(container).find((k) => k.startsWith("__reactContainer$"));
  if (cKey) {
    const rootFiber = (container as unknown as Record<string, unknown>)[cKey] as Record<string, unknown> | null;
    if (rootFiber) seeds.push(rootFiber, rootFiber.alternate);
  }
  for (const el of [container, ...Array.from(container.querySelectorAll("*"))]) {
    if (el.closest("[data-workbench-chrome]")) continue;
    for (const k of Object.keys(el)) {
      if (k.startsWith("__reactFiber$")) seeds.push((el as unknown as Record<string, unknown>)[k]);
    }
  }
  const seenFibers = new Set<unknown>();
  const refs = new Set<unknown>();
  const stack: unknown[] = [...seeds];
  while (stack.length) {
    const f = stack.pop() as Record<string, unknown> | null;
    if (!f || typeof f !== "object" || seenFibers.has(f)) continue;
    seenFibers.add(f);
    if (isWorkbenchChromeHost(f)) {
      // Do not descend into chrome children; sibling links reach remaining branches and return
      // ascends past the pruned host (parent.child back-edge hits seenFibers and stops).
      if (f.sibling) stack.push(f.sibling);
      if (f.return) stack.push(f.return);
      continue;
    }
    if (f.type) collectRefs(f.type, refs);
    if (f.elementType) collectRefs(f.elementType, refs);
    if (f.child) stack.push(f.child);
    if (f.sibling) stack.push(f.sibling);
    if (f.return) stack.push(f.return);
  }
  return refs;
}

/**
 * Click-to-open probe buttons: on Workbench routes only stage/gallery buttons (never Inspector chrome);
 * on legacy non-Workbench routes, non-chrome buttons so existing click-to-open routes keep working unchanged.
 */
function probeButtons(container: HTMLElement): HTMLButtonElement[] {
  const candidates = Array.from(container.querySelectorAll("button")).filter(
    (btn) => !btn.closest("[data-workbench-chrome]"),
  );
  if (container.querySelector("[data-workbench]")) {
    return candidates.filter((btn) => btn.closest("[data-workbench-stage], [data-workbench-gallery]") !== null);
  }
  return candidates;
}

function mountWithProviders(Component: ComponentType) {
  return render(
    <I18nProvider>
      <MotionProvider enabled>
        <Component />
      </MotionProvider>
    </I18nProvider>,
  );
}

async function flushAsync(ms = 20) {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, ms));
  });
}

async function settleMountedRefs(container: HTMLElement): Promise<Set<unknown>> {
  let prev = -1;
  let refs = collectMountedRefs(container);
  for (let round = 0; round < 6 && refs.size !== prev; round++) {
    prev = refs.size;
    await flushAsync(20);
    refs = collectMountedRefs(container);
  }
  return refs;
}

function hasTokenRefs(mounted: Set<unknown>, candidates: Set<unknown>): boolean {
  for (const r of candidates) if (mounted.has(r)) return true;
  return false;
}

describe("Playground real-mount component coverage (live React fibers, never token-only)", () => {
  afterEach(() => {
    cleanup();
    window.location.hash = "";
  });

  it("never counts Workbench chrome (Inspector/Button/Barcode or its portals) toward canonical specimen tokens", () => {
    const buttonRefs = new Set<unknown>();
    const barcodeRefs = new Set<unknown>();
    collectRefs(Button, buttonRefs);
    collectRefs(Barcode, barcodeRefs);

    // Positive control: identical components (including a React portal and Barcode) outside chrome ARE found.
    const positive = render(
      <div>
        <div data-workbench-stage="">
          <Button variant="primary">Stage Button</Button>
          <Barcode value="ZJDesign-2026" />
        </div>
        {createPortal(<Button variant="outline">Portaled stage Button</Button>, document.body)}
      </div>,
    );
    const positiveRefs = collectMountedRefs(positive.container);
    expect(hasTokenRefs(positiveRefs, buttonRefs)).toBe(true);
    expect(hasTokenRefs(positiveRefs, barcodeRefs)).toBe(true);
    cleanup();

    // Negative case: Button and Barcode really mount (in DOM and in a body portal), only inside chrome.
    render(
      <div data-workbench="">
        <div data-workbench-stage="">
          <button type="button">Stage trigger only</button>
        </div>
        <div data-workbench-chrome="">
          <Button variant="primary">Inspector Button</Button>
          <Barcode value="5901234123457" />
          <button type="button">Inspector native button</button>
          {createPortal(<Button variant="outline">Portaled chrome Button</Button>, document.body)}
        </div>
      </div>,
    );
    expect(screen.getByRole("button", { name: "Inspector Button" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Portaled chrome Button" })).toBeTruthy();
    expect(document.querySelector("[data-workbench-chrome] svg")).not.toBeNull();

    // Check the Workbench container (chrome-only refs excluded), not stray DOM in body.
    const wbContainer = document.querySelector("[data-workbench]")?.parentElement as HTMLElement;
    const refs = collectMountedRefs(wbContainer);
    expect(hasTokenRefs(refs, buttonRefs), "chrome-only Button must not count").toBe(false);
    expect(hasTokenRefs(refs, barcodeRefs), "chrome-only Barcode must not count").toBe(false);
    expect(probeButtons(wbContainer).map((b) => b.textContent?.trim())).toEqual(["Stage trigger only"]);
    cleanup();

    // Stage/gallery buttons remain clickable probes alongside their specimens; legacy routes keep all non-chrome buttons.
    const mixed = render(
      <div data-workbench="">
        <div data-workbench-stage="">
          <Button>Open stage specimen</Button>
        </div>
        <div data-workbench-gallery="">
          <button type="button">Gallery trigger</button>
        </div>
        <div data-workbench-chrome="">
          <button type="button">Preset chip</button>
          <Barcode value="ZJDesign-2026" />
        </div>
      </div>,
    );
    const mixedRefs = collectMountedRefs(mixed.container);
    expect(hasTokenRefs(mixedRefs, buttonRefs)).toBe(true);
    expect(hasTokenRefs(mixedRefs, barcodeRefs)).toBe(false);
    expect(probeButtons(mixed.container).map((b) => b.textContent?.trim())).toEqual([
      "Open stage specimen",
      "Gallery trigger",
    ]);
    cleanup();

    const legacy = render(
      <div>
        <button type="button">Legacy trigger</button>
      </div>,
    );
    expect(probeButtons(legacy.container)).toHaveLength(1);
  });

  it("every listed public component is really mounted on its canonical route (initially, via global shell, or after real clicks on that route)", async () => {
    const prevHash = window.location.hash;
    const origMediaDevices = Object.getOwnPropertyDescriptor(navigator, "mediaDevices");
    // Keep camera preview in its live state after clicking start (jsdom has no real webcam).
    Object.defineProperty(navigator, "mediaDevices", {
      configurable: true,
      value: { getUserMedia: () => new Promise(() => {}) },
    });
    const origConsoleError = console.error;
    const silenceBenignConsole = () => {
      console.error = (...args: unknown[]) => {
        const first = String(args[0] ?? "");
        if (first.includes("not wrapped in act") || first.includes("React does not recognize")) return;
        origConsoleError(...args);
      };
    };

    try {
      const components = getPublicComponents();
      const tokenRefs = new Map<string, Set<unknown>>();
      const unresolved: string[] = [];
      for (const c of components) {
        const idx = c.token.indexOf(":");
        const mod = barrelForSub(idx === -1 ? null : c.token.slice(0, idx));
        const name = idx === -1 ? c.token : c.token.slice(idx + 1);
        const ref = mod[name];
        if (!ref) {
          unresolved.push(c.token);
          continue;
        }
        const s = new Set<unknown>();
        collectRefs(ref, s);
        tokenRefs.set(c.token, s);
      }
      expect(unresolved, "every token resolves a runtime export reference").toEqual([]);

      const tokensMountedIn = (refs: Set<unknown>): Set<string> => {
        const out = new Set<string>();
        for (const [token, candidates] of tokenRefs) {
          if (hasTokenRefs(refs, candidates)) out.add(token);
        }
        return out;
      };

      // Global shell mounts (AppShell, BackToTop, Toaster, LanguageToggle, etc.)
      let shellTokens = new Set<string>();
      window.location.hash = "";
      silenceBenignConsole();
      try {
        const { container } = render(
          <I18nProvider>
            <App />
            <Toaster />
          </I18nProvider>,
        );
        await settleMountedRefs(container);
        shellTokens = tokensMountedIn(collectMountedRefs(container));
      } finally {
        console.error = origConsoleError;
        cleanup();
      }

      const routesByKey = new Map(getRegistryRoutes().map((r) => [r.routeKey, r]));
      const missingByRoute: Record<string, string[]> = {};
      const routeErrors: string[] = [];

      for (const [rk, listedTokens] of Object.entries(DEMO_COMPONENTS)) {
        if (listedTokens.length === 0) continue;
        const meta = routesByKey.get(rk);
        if (!meta) continue;
        const Comp = demoModules[`../playground/src/demos/${meta.file}.tsx`]?.[meta.exportName] as
          | ComponentType
          | undefined;
        expect(Comp, `demo component export for ${rk}`).toBeTypeOf("function");
        if (!Comp) continue;

        window.location.hash = `#/${rk}`;
        silenceBenignConsole();
        try {
          const r = mountWithProviders(Comp);
          const mountedRefs = await settleMountedRefs(r.container);
          let mountedTokens = tokensMountedIn(mountedRefs);
          cleanup();

          const missingAfterInitial = listedTokens.filter((t) => !mountedTokens.has(t) && !shellTokens.has(t));
          if (missingAfterInitial.length > 0) {
            // Click-to-open specimens (drawers, lightboxes, camera, floating touchpad, inline edit):
            // render fresh and click each trigger button individually, unioning real mounted fibers.
            const probe = mountWithProviders(Comp);
            await settleMountedRefs(probe.container);
            const buttonCount = probeButtons(probe.container).length;
            cleanup();

            for (let i = 0; i < buttonCount; i++) {
              const stillMissing = missingAfterInitial.filter((t) => !mountedTokens.has(t));
              if (stillMissing.length === 0) break;
              const attempt = mountWithProviders(Comp);
              await settleMountedRefs(attempt.container);
              const btn = probeButtons(attempt.container)[i];
              if (btn) {
                await act(async () => {
                  fireEvent.click(btn);
                });
                await flushAsync(15);
              }
              const afterRefs = await settleMountedRefs(attempt.container);
              mountedTokens = new Set([...mountedTokens, ...tokensMountedIn(afterRefs)]);
              cleanup();
            }
          }

          const missingFinal = listedTokens.filter((t) => !mountedTokens.has(t) && !shellTokens.has(t));
          if (missingFinal.length > 0) missingByRoute[rk] = missingFinal;
        } catch (err) {
          routeErrors.push(`${rk}: ${String(err)}`);
          cleanup();
        } finally {
          console.error = origConsoleError;
        }
      }

      expect(routeErrors).toEqual([]);
      expect(missingByRoute).toEqual({});
    } finally {
      window.location.hash = prevHash;
      console.error = origConsoleError;
      if (origMediaDevices) Object.defineProperty(navigator, "mediaDevices", origMediaDevices);
      else Reflect.deleteProperty(navigator, "mediaDevices");
    }
  }, 180_000);
});
