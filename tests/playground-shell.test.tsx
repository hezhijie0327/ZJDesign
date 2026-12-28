import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../playground/src/App.tsx";
import { I18nProvider } from "../playground/src/lib/i18n.tsx";

function renderShell() {
  return render(
    <I18nProvider>
      <App />
    </I18nProvider>,
  );
}

describe("Playground shell & i18n behavior", () => {
  beforeEach(() => {
    localStorage.clear();
    window.location.hash = "";
    document.documentElement.className = "";
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    window.location.hash = "";
    vi.restoreAllMocks();
  });

  it("toggles CommandPalette on Ctrl+K and closes on the second Ctrl+K (no double-fire)", async () => {
    renderShell();
    expect(screen.queryByRole("dialog")).toBeNull();
    const footer = document.querySelector("footer");
    expect(footer?.textContent?.trim()).toBe(`© ${new Date().getFullYear()} Zhijie Online`);
    expect(footer?.querySelectorAll("a")).toHaveLength(0);

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    // The palette lazy-loads the TipTap chunk — needs real time under load.
    await waitFor(() => expect(screen.getByRole("dialog")).toBeTruthy(), { timeout: 10_000 });

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull(), { timeout: 5000 });
  });

  it("round-trips UI language between zh and en via the bench toolbar and syncs html[lang]", async () => {
    localStorage.setItem("zj-design-lang", "zh");
    renderShell();
    await act(async () => {
      window.location.hash = "#/i18n/lab";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });

    await waitFor(() => expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("i18n 实验室"), {
      timeout: 4000,
    });
    expect(document.documentElement.lang).toBe("zh-CN");

    fireEvent.click(screen.getAllByRole("radio", { name: "EN" })[0]!);
    await waitFor(() => expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("i18n Lab"));
    expect(document.documentElement.lang).toBe("en");

    fireEvent.click(screen.getAllByRole("radio", { name: "中文" })[0]!);
    await waitFor(() => expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("i18n 实验室"));
    expect(document.documentElement.lang).toBe("zh-CN");
  });

  it("shows both the unconfigured placeholder and ZJBlog-configured GiscusComments states", async () => {
    localStorage.setItem("zj-design-lang", "zh");
    window.location.hash = "#/feedback/giscus-comments";
    renderShell();

    await waitFor(() => expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Giscus 评论区"), {
      timeout: 4000,
    });
    const headings = await screen.findAllByRole("heading", { name: "评论与讨论" }, { timeout: 4000 });
    expect(headings).toHaveLength(2);
    const texts = headings.map((h) => h.closest("section")?.textContent ?? "");
    expect(texts.some((text) => text.includes("评论区准备中"))).toBe(true);
    expect(texts.some((text) => !text.includes("评论区准备中"))).toBe(true);
  });

  it("keeps home triptych palette cards local — never mutates html theme or persisted zj-theme", async () => {
    localStorage.setItem("zj-theme", "dark");
    renderShell();
    const cards = await waitFor(
      () => {
        const found = document.querySelectorAll("[data-local-theme]");
        expect(found).toHaveLength(3);
        return found;
      },
      { timeout: 4000 },
    );

    const htmlBefore = document.documentElement.className;
    expect(localStorage.getItem("zj-theme")).toBe("dark");

    for (const card of Array.from(cards)) {
      const beforeTier = card.getAttribute("data-local-theme");
      const buttons = card.querySelectorAll("button");
      expect(buttons.length).toBeGreaterThanOrEqual(2);
      // Inner primary demo action: local meter/indicator state only
      fireEvent.click(buttons[0]!);
      expect(card.getAttribute("data-local-theme")).toBe(beforeTier);
      // Bottom cycle button: changes only this card's local tier
      fireEvent.click(buttons[buttons.length - 1]!);
      expect(card.getAttribute("data-local-theme")).not.toBe(beforeTier);
      expect(document.documentElement.className).toBe(htmlBefore);
      expect(localStorage.getItem("zj-theme")).toBe("dark");
    }
  });
});
