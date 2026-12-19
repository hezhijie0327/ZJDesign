import { describe, expect, it } from "vitest";
import { coTagGraph } from "../src/matter/TagGraphCard/coTagGraph.ts";

describe("coTagGraph", () => {
  it("sizes nodes by use count and keeps the top 40", () => {
    const rows = [{ tags: ["a", "b"] }, { tags: ["a"] }, { tags: ["a", "b", "c"] }];
    const graph = coTagGraph(rows);
    expect(graph.nodes.map((n) => n.tag)).toEqual(["a", "b", "c"]);
    expect(graph.nodes.find((n) => n.tag === "a")?.uses).toBe(3);
  });

  it("weights edges by the number of shared rows (order-insensitive)", () => {
    const graph = coTagGraph([{ tags: ["x", "y"] }, { tags: ["y", "x"] }, { tags: ["z"] }]);
    expect(graph.edges).toEqual([{ a: "x", b: "y", w: 2 }]);
    expect(graph.nodes.map((n) => n.tag)).toEqual(["x", "y", "z"]);
  });

  it("caps the node set at 40 and drops edges outside it", () => {
    const rows = Array.from({ length: 45 }, (_, i) => ({ tags: [`t${i}`] }));
    rows.push({ tags: ["t0", "ghost"] });
    const graph = coTagGraph(rows);
    expect(graph.nodes.length).toBe(40);
    expect(graph.edges).toEqual([]);
  });

  it("returns an empty graph for tagless rows", () => {
    expect(coTagGraph([{ tags: [] }, { tags: [] }])).toEqual({ nodes: [], edges: [] });
  });
});
