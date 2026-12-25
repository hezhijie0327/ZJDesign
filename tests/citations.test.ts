import { describe, expect, it } from "vitest";
import { citedSourceNumbers, citeToLinks, renumberCitations } from "../src/ai/citations.ts";

describe("citation grammar", () => {
  it("splits multi-number citations into adjacent single #ref-n links", () => {
    expect(citeToLinks("claim [1,3] and [3, 1]")).toBe("claim [1](#ref-1)[3](#ref-3) and [3](#ref-3)[1](#ref-1)");
    expect(citeToLinks("claim [10,20]", new Map([[10, 2]]))).toBe("claim [10](#ref-2)[20](#ref-20)");
  });

  it("links the numeric members of a mixed [n,*] group and keeps the star literal", () => {
    expect(citeToLinks("claim [123,*] and [361,366,*] and [*]")).toBe(
      "claim [123](#ref-123)[*] and [361](#ref-361)[366](#ref-366)[*] and [*]",
    );
  });

  it("counts the numbers of mixed groups in citedSourceNumbers", () => {
    expect(citedSourceNumbers("a [123,*] b [361,366,*] c [*]")).toEqual([123, 361, 366]);
  });

  it("keeps the star in plain-text exports", () => {
    expect(renumberCitations("x [123,*]", new Map([[123, 1]]))).toBe("x [1][*]");
  });
});
