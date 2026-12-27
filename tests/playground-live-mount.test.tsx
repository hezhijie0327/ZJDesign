import { act, cleanup, fireEvent, render } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { App } from "../playground/src/App.tsx";
import { DEMO_COMPONENTS } from "../playground/src/lib/demoComponents.ts";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";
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

/** Walk the mounted React fiber graph (HostRoot + alternate, DOM fiber anchors, portals via child/return links). */
function collectMountedRefs(container: HTMLElement): Set<unknown> {
  const seeds: unknown[] = [];
  const cKey = Object.keys(container).find((k) => k.startsWith("__reactContainer$"));
  if (cKey) {
    const rootFiber = (container as unknown as Record<string, unknown>)[cKey] as Record<string, unknown> | null;
    if (rootFiber) seeds.push(rootFiber, rootFiber.alternate);
  }
  for (const el of [container, ...Array.from(container.querySelectorAll("*"))]) {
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
    if (f.type) collectRefs(f.type, refs);
    if (f.elementType) collectRefs(f.elementType, refs);
    if (f.child) stack.push(f.child);
    if (f.sibling) stack.push(f.sibling);
    if (f.return) stack.push(f.return);
  }
  return refs;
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
            const buttonCount = probe.container.querySelectorAll("button").length;
            cleanup();

            for (let i = 0; i < buttonCount; i++) {
              const stillMissing = missingAfterInitial.filter((t) => !mountedTokens.has(t));
              if (stillMissing.length === 0) break;
              const attempt = mountWithProviders(Comp);
              await settleMountedRefs(attempt.container);
              const btn = attempt.container.querySelectorAll("button")[i];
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
