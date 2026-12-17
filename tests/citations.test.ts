import { describe, expect, it } from "vitest";
import { citedSourceNumbers, citeToLinks, renumberCitations } from "../src/ai/citations.ts";

describe("citation grammar", () => {
  it("links the numeric members of a mixed [n,*] group and keeps the star literal", () => {
    expect(citeToLinks("claim [123,*] and [361,366,*] and [*]")).toBe(
      "claim [123](#ref-123)[*] and [361,366](#refs-361.366)[*] and [*]",
    );
  });

  it("counts the numbers of mixed groups in citedSourceNumbers", () => {
    expect(citedSourceNumbers("a [123,*] b [361,366,*] c [*]")).toEqual([123, 361, 366]);
  });

  it("keeps the star in plain-text exports", () => {
    expect(renumberCitations("x [123,*]", new Map([[123, 1]]))).toBe("x [1][*]");
  });
});
