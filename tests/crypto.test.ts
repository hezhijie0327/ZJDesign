import { strict as assert } from "node:assert";
import { describe, expect, it } from "vitest";

import { buildCitationMap, citeToLinks, renumberCitations } from "../src/ai/citations.ts";
import type { SecretRef } from "../src/crypto/node.ts";
import { createEnvPasswordLoader, deriveSecretKeys, seal } from "../src/crypto/node.ts";
import { unlockEnvelope } from "../src/crypto/unlock.ts";

describe("crypto node seal -> browser unlock", () => {
  it("roundtrips a sealed bundle through unlockEnvelope", async () => {
    const ref: SecretRef = { key: "blogs:roundtrip", context: "tests/roundtrip.md", secretName: "test_secret" };
    const loader = createEnvPasswordLoader({ prefix: "ZJ_" });
    process.env.ZJ_TEST_SECRET = "roundtrip-password";
    try {
      await deriveSecretKeys([ref], loader);
      const plaintext = JSON.stringify({ html: "<p>hello sealed world</p>", toc: [] });
      const locked = seal(ref.key, plaintext);
      expect(locked.v).toBe(1);
      const bundle = await unlockEnvelope("test:roundtrip", locked, "roundtrip-password");
      expect(bundle.html).toBe("<p>hello sealed world</p>");
      expect(bundle.toc).toEqual([]);
    } finally {
      delete process.env.ZJ_TEST_SECRET;
    }
  });

  it("rejects a wrong password", async () => {
    const ref: SecretRef = { key: "blogs:wrongpw", context: "tests/wrongpw.md", secretName: "test_secret" };
    const loader = createEnvPasswordLoader({ prefix: "ZJ_" });
    process.env.ZJ_TEST_SECRET = "roundtrip-password";
    try {
      await deriveSecretKeys([ref], loader);
      const locked = seal(ref.key, JSON.stringify({ html: "x", toc: [] }));
      await expect(unlockEnvelope("test:wrongpw", locked, "not-the-password")).rejects.toThrow();
    } finally {
      delete process.env.ZJ_TEST_SECRET;
    }
  });
});

describe("citations", () => {
  it("maps [1] [2,3] runs outside fences and inline code", () => {
    const text = ["alpha [1] beta", "```", "[99] inside a fence", "```", "gamma `see [7]` [2,3]"].join("\n");
    const map = buildCitationMap([text]);
    expect([...map.keys()].sort()).toEqual([1, 2, 3]);
    expect(map.get(1)).toBe(1);
    expect(map.get(2)).toBe(2);
    expect(map.get(3)).toBe(3);
  });

  it("honors a known-ns allowlist", () => {
    const map = buildCitationMap(["a [4] b [5]"], new Set([4]));
    expect(map.has(4)).toBe(true);
    expect(map.has(5)).toBe(false);
  });

  it("renumbers and links", () => {
    const map = buildCitationMap(["first [12], then [3]"]);
    const out = renumberCitations("again [12] and [3] and [9]", map, "#sources");
    expect(out).toContain("[1](##sources)");
    expect(out).toContain("[2](##sources)");
    // unknown n stays literal
    expect(out).toContain("[9]");
    assert.ok(out);
  });

  it("links a source list via citeToLinks", () => {
    const links = citeToLinks("[1] Example", new Map([[1, 1]]));
    expect(links).toContain("[1](#ref-1)");
  });
});
