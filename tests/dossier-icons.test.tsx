import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DossierSheetView } from "../src/matter/DossierSheet/DossierSheetView.tsx";
import { DOSSIER_ICON_NAMES, parseDossierSheet } from "../src/matter/DossierSheet/dossier.ts";

afterEach(() => {
  cleanup();
});

describe("DossierSheet contact icons", () => {
  it("registers wechat as a brand icon and renders the WeChat brand glyph", () => {
    expect(DOSSIER_ICON_NAMES).toContain("wechat");

    const sheet = parseDossierSheet(
      "<p>Ada</p><ul><li><code>wechat</code> ada123</li><li><code>message-circle</code> legacy</li></ul>",
    );
    expect(sheet.letterhead.contacts[0]).toMatchObject({ icon: "wechat", html: "ada123" });
    expect(sheet.letterhead.contacts[1]).toMatchObject({ icon: "message-circle" });

    const { container } = render(<DossierSheetView fallbackName="Ada" sheet={sheet} />);
    const icons = Array.from(container.querySelectorAll("header svg"));
    expect(icons).toHaveLength(2);
    expect(icons[0]?.getAttribute("aria-hidden")).toBe("true");
    expect(icons[0]?.getAttribute("class")).toContain("size-3.5");
  });
});
