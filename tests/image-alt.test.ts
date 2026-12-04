import { describe, expect, it } from "vitest";
import { imageAlt } from "../src/lib/format.ts";

describe("imageAlt", () => {
  it("reads title_text when present", () => {
    expect(imageAlt({ title_text: "A red apple", url: "https://x.com/a.jpg" })).toBe("A red apple");
  });

  it("falls back to title when title_text is missing (the infobox gallery entry)", () => {
    expect(imageAlt({ title: "Apple", url: "https://x.com/a.jpg" })).toBe("Apple");
  });

  it("survives both titles missing and a malformed url (the white-screen shape)", () => {
    expect(imageAlt({ url: "not a url" })).toBe("not a url");
    expect(imageAlt({ url: "https://x.com/pic.jpg" })).toBe("pic.jpg");
  });
});
